from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from fastapi.responses import JSONResponse
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware

from app.api import access, admin, admin_costs, admin_design, auth_email, bills, alerts, pipeline, health, federal, companies, webhooks, billing, design, user, compliance, referrals, insights, research, evaluate, scope, estimates, producer_charges, jurisdictions
from app.api.federal import litigation_router, public_litigation_router
from app.ratelimit import limiter
from app.utils.logging_config import configure_logging
from app.utils.request_logging import RequestLoggingMiddleware
from app.utils.security_headers import SecurityHeadersMiddleware

# Configure structlog once, at import time, before anything logs — JSON on Cloud Run, console locally.
configure_logging()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Start scheduler
    from app.scheduler.jobs import setup_scheduler
    scheduler = setup_scheduler()
    scheduler.start()
    yield
    scheduler.shutdown(wait=False)


app = FastAPI(
    # Internal service name (SignalScout) stays in infra identifiers; the public brand is Atlas Circular.
    title="Atlas Circular API",
    description="Track circular-economy legislation and regulatory instruments across jurisdictions",
    version="0.1.0",
    lifespan=lifespan,
)

ALLOWED_ORIGINS = [
    "https://ce-bill-tracker.web.app",
    "https://ce-bill-tracker.firebaseapp.com",
    # Atlas Circular public domain (primary going forward).
    "https://atlascircular.com",
    "https://www.atlascircular.com",
    # Legacy domain — kept through the 301-redirect window so existing links keep working.
    "https://battleofbills.com",
    "https://www.battleofbills.com",
    # Dev lane frontend (Firebase hosting site ce-bill-tracker-dev) — the dev API shares this image,
    # so the dev origin must be allow-listed or every cross-origin call from the dev site is blocked.
    "https://ce-bill-tracker-dev.web.app",
    "https://ce-bill-tracker-dev.firebaseapp.com",
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    # PUT is needed: /me/watchlist/prefs and /me/settings save with it. Without it the browser's
    # preflight 400s and the save never leaves the page (the alert checkboxes "flashed" and reverted).
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

# Response compression. The homepage fetches the whole relevant corpus in one call
# (/bills?ce_relevant=true&region=all&limit=5000) and that response was going out RAW: 2,634,807
# bytes per visitor, ~2-5s, with the client's `Accept-Encoding: gzip` ignored because nothing was
# installed to honour it. gzip takes the same payload to 355,538 bytes — 7.4x — which is the
# difference between 13 GB and 1.8 GB of egress on a 5,000-visit traffic spike, and the difference
# between a 4-second and a sub-second first paint for someone arriving from a link.
#
# minimum_size=1000 leaves small responses alone (compressing a 200-byte 204/error costs more CPU
# than it saves bytes). Added BEFORE the security/logging middlewares so it sits inside them: the
# logger still sees the real status, and the security headers still land on the compressed response.
app.add_middleware(GZipMiddleware, minimum_size=1000)

# Per-IP rate limiting (H-1). The blanket default lives on the limiter; abuse-prone POSTs tighten it
# with @limiter.limit(...) decorators in their routers.
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)
app.add_middleware(SlowAPIMiddleware)

# Security headers on every response (nosniff, frame-deny, HSTS, referrer/permissions policy).
app.add_middleware(SecurityHeadersMiddleware)

# Added last so it's the OUTERMOST middleware: it wraps SlowAPI and the exception handler, so every
# request is logged with its final status — including 429s the limiter rejects and 500s the handler
# returns. See app/utils/request_logging.py.
app.add_middleware(RequestLoggingMiddleware)

@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception) -> JSONResponse:
    # Reflect the Origin only when it's on the allowlist (M-2) — never echo an arbitrary caller's
    # Origin, even on error responses, so the CORS allowlist holds for error bodies too.
    origin = request.headers.get("origin", "")
    headers = {"Access-Control-Allow-Origin": origin} if origin in ALLOWED_ORIGINS else {}
    return JSONResponse(status_code=500, content={"detail": "Internal server error"}, headers=headers)


app.include_router(health.router)
app.include_router(bills.router)
app.include_router(alerts.router)
app.include_router(access.router)
app.include_router(pipeline.router)
app.include_router(federal.router)
app.include_router(companies.router)
app.include_router(companies.bills_exposure_router)
app.include_router(companies.queue_router)
app.include_router(webhooks.router)
# Same /litigation-cases prefix, two routers: the single-case GET is public (it's what litigation
# alert emails link to, and those reach free subscribers), the bulk feed stays CAP_FEDERAL.
app.include_router(public_litigation_router)
app.include_router(litigation_router)
app.include_router(billing.router)
app.include_router(referrals.router)
app.include_router(design.router)
app.include_router(user.router)
app.include_router(auth_email.router)
app.include_router(admin.router)
app.include_router(admin_design.router)
app.include_router(admin_costs.router)
app.include_router(producer_charges.router)
app.include_router(compliance.router)
app.include_router(insights.router)
app.include_router(research.router)
app.include_router(evaluate.router)
app.include_router(scope.router)
app.include_router(jurisdictions.router)
app.include_router(estimates.router)


# Keep operator-only routes out of the public OpenAPI schema (/openapi.json, /docs). Scanners read the
# schema and then try every route it lists, which fired the sec_sensitive_probe alert for nothing.
# The routes still work and are still auth-gated; they are just no longer advertised.
_HIDDEN_ROUTE_PREFIXES = ("/admin", "/pipeline", "/research/admin")


def _public_openapi():
    if app.openapi_schema:
        return app.openapi_schema
    from fastapi.openapi.utils import get_openapi

    schema = get_openapi(title=app.title, version=app.version, description=app.description, routes=app.routes)
    schema["paths"] = {
        path: ops for path, ops in schema.get("paths", {}).items()
        if not path.startswith(_HIDDEN_ROUTE_PREFIXES)
    }
    app.openapi_schema = schema
    return schema


app.openapi = _public_openapi

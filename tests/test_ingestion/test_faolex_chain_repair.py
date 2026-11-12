"""FAOLEX seed fetch: the AIA chain repair runs only on a certificate-chain failure, and never trusts a
root downloaded from the network (only certifi's)."""
import httpx
import pytest

from app.ingestion import foreign
from app.ingestion.foreign import IndiaFaolexClient


def _client(handler):
    c = IndiaFaolexClient()
    c._client = httpx.AsyncClient(transport=httpx.MockTransport(handler))
    return c


@pytest.mark.asyncio
async def test_non_certificate_errors_do_not_trigger_the_repair(monkeypatch):
    called = []

    async def fake_ctx(http, host):
        called.append(host)

    monkeypatch.setattr(foreign, "_aia_ssl_context", fake_ctx)

    def refuse(req):
        raise httpx.ConnectError("connection refused")

    with pytest.raises(httpx.ConnectError):
        await _client(refuse)._get_repairing_chain("https://egazette.gov.in/x.pdf")
    assert called == []


@pytest.mark.asyncio
async def test_unrepairable_chain_reraises_the_original_error(monkeypatch):
    async def no_ctx(http, host):
        return None

    monkeypatch.setattr(foreign, "_aia_ssl_context", no_ctx)

    def bad_chain(req):
        raise httpx.ConnectError("[SSL: CERTIFICATE_VERIFY_FAILED] unable to get local issuer certificate")

    with pytest.raises(httpx.ConnectError, match="CERTIFICATE_VERIFY_FAILED"):
        await _client(bad_chain)._get_repairing_chain("https://egazette.gov.in/x.pdf")


@pytest.mark.asyncio
async def test_a_fetched_root_is_never_added_as_a_trust_anchor(monkeypatch):
    """The leaf's AIA points at a self-signed cert: nothing is trusted, so no repair context."""
    import datetime

    from cryptography import x509
    from cryptography.hazmat.primitives import hashes
    from cryptography.hazmat.primitives.asymmetric import ec
    from cryptography.hazmat.primitives.serialization import Encoding
    from cryptography.x509.oid import AuthorityInformationAccessOID, NameOID

    def make(subject, issuer, key, signer, aia=None):
        now = datetime.datetime.now(datetime.timezone.utc)
        b = (x509.CertificateBuilder().subject_name(subject).issuer_name(issuer)
             .public_key(key.public_key()).serial_number(x509.random_serial_number())
             .not_valid_before(now).not_valid_after(now + datetime.timedelta(days=1)))
        if aia:
            b = b.add_extension(x509.AuthorityInformationAccess([x509.AccessDescription(
                AuthorityInformationAccessOID.CA_ISSUERS, x509.UniformResourceIdentifier(aia))]), False)
        return b.sign(signer, hashes.SHA256())

    root_key, leaf_key = ec.generate_private_key(ec.SECP256R1()), ec.generate_private_key(ec.SECP256R1())
    root_name = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, "Evil Root")])
    leaf_name = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, "example.test")])
    root = make(root_name, root_name, root_key, root_key)
    leaf = make(leaf_name, root_name, leaf_key, root_key, aia="http://ca.example.test/root")

    monkeypatch.setattr(foreign, "_peer_cert_der", lambda host, port=443: leaf.public_bytes(Encoding.DER))
    http = httpx.AsyncClient(transport=httpx.MockTransport(
        lambda req: httpx.Response(200, content=root.public_bytes(Encoding.DER))))
    assert await foreign._aia_ssl_context(http, "evil.example.test") is None

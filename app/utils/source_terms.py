"""Publishers whose reuse terms don't let us republish their law text.

Atlas Circular's own layer (classifications, extracted compliance data, summaries) is CC BY 4.0, but
the law text we ingest stays under its publisher's terms (decision 2026-12-18; /data-license,
docs/data-source-licences.md). Most publishers allow reuse. The ones below don't allow commercial reuse
(non-commercial Creative Commons, "study or legal use only", prior authorization, or site terms that bar
republishing), so for their laws we keep the text for our own analysis but don't serve it: the text
endpoint returns no text plus the publisher's name, and the page links to the official source.

Only list a publisher when its terms are known to forbid it. "Terms not found" is not a reason to withhold.
Matching is by the foreign adapter's source tag (foreign_id = "<REGION>:<source>:<id>") and, for rows
without one (US city ordinances, mirror seeds), by the host of the bill's source_url.
"""
from urllib.parse import urlparse

# Foreign adapter source tag -> publisher name shown to readers.
_RESTRICTED_SOURCES: dict[str, str] = {
    "lawsafrica": "Laws.Africa",        # Content API CC BY-NC-SA; commercial by agreement
    "kenyalaw": "Kenya Law",            # CC BY-NC / BY-NC-SA per document
    "africanlii": "AfricanLII",         # national LIIs (ZambiaLII, MalawiLII, ...): CC BY-NC 4.0 default
    "mblaws": "Manitoba King's Printer",  # free copying only for study, legal proceedings or advice
    "legisquebec": "LégisQuébec",       # reproduction needs prior authorization
    "impo": "IMPO",                     # database terms bar copying and commercial use
}

# Source-URL host (or parent domain) -> publisher name.
_RESTRICTED_HOSTS: dict[str, str] = {
    "laws.africa": "Laws.Africa",
    "lawlibrary.org.za": "Laws.Africa",
    "kenyalaw.org": "Kenya Law",
    "africanlii.org": "AfricanLII",
    "zambialii.org": "ZambiaLII",
    "malawilii.org": "MalawiLII",
    "rwandalii.org": "RwandaLII",
    "sierralii.org": "SierraLII",
    "sierralii.gov.sl": "SierraLII",
    "web2.gov.mb.ca": "Manitoba King's Printer",
    "legisquebec.gouv.qc.ca": "LégisQuébec",
    "impo.com.uy": "IMPO",
    "municode.com": "Municode",         # site terms bar copying/republishing (ordinances are public law)
    "austlii.edu.au": "AustLII",        # non-commercial terms on its consolidated copies
}


def withheld_by(foreign_id: str | None, source_url: str | None) -> str | None:
    """The publisher whose terms stop us republishing this law's text, or None if we may serve it."""
    if foreign_id:
        parts = foreign_id.split(":")
        if len(parts) >= 3 and parts[1] in _RESTRICTED_SOURCES:
            return _RESTRICTED_SOURCES[parts[1]]
    if source_url:
        host = (urlparse(source_url).hostname or "").lower()
        for domain, publisher in _RESTRICTED_HOSTS.items():
            if host == domain or host.endswith("." + domain):
                return publisher
    return None

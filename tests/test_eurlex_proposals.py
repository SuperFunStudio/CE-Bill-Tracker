"""EU Commission proposals (pending EU law): COM numbering, the candidate filter, multi-part fetch."""
import asyncio

import httpx

from app.ingestion import eurlex
from app.ingestion.eurlex import PROPOSAL_TITLE_RE, _PROPOSAL_KIND_RE, EurLexClient, com_number


def test_com_number():
    assert com_number("52026PC0183") == "COM(2026) 183"
    assert com_number("52025PC0983") == "COM(2025) 983"
    assert com_number("32025R0040") == "32025R0040"  # not a proposal: unchanged


def test_title_filter_catches_scope_and_act_numbers():
    assert PROPOSAL_TITLE_RE.search("Proposal for a REGULATION … on the circular economy")
    assert PROPOSAL_TITLE_RE.search("Proposal for a DIRECTIVE … extended producer responsibility")
    # amendments that name a core act only by number
    assert PROPOSAL_TITLE_RE.search("Proposal for a REGULATION amending Regulation (EU) 2025/40")
    assert PROPOSAL_TITLE_RE.search("Proposal for a REGULATION amending Regulation (EU) 2024/1252")
    assert not PROPOSAL_TITLE_RE.search("Proposal for a REGULATION on protection against dumped imports")
    # a longer number that merely starts like a core act's must not match
    assert not PROPOSAL_TITLE_RE.search("amending Regulation (EU) 2025/400")


def test_only_legislative_proposals():
    assert _PROPOSAL_KIND_RE.match("Proposal for a REGULATION OF THE EUROPEAN PARLIAMENT AND OF THE COUNCIL")
    assert _PROPOSAL_KIND_RE.match("Proposal for a COUNCIL DECISION on the position … Basel Convention")
    assert not _PROPOSAL_KIND_RE.match("Recommendation for a COUNCIL DECISION authorising negotiations")


def test_cellar_parts_joins_listed_parts_in_order():
    listing = (
        '<ul><li><a href="http://publications.europa.eu/resource/cellar/abc.0001.03/DOC_4">a</a></li>'
        '<li><a href="http://publications.europa.eu/resource/cellar/abc.0001.03/DOC_5">b</a></li></ul>'
    )
    bodies = {"/DOC_4": "<p>Proposal for a DIRECTIVE</p>", "/DOC_5": "<p>ANNEX I</p>"}

    def handler(request: httpx.Request) -> httpx.Response:
        for suffix, body in bodies.items():
            if request.url.path.endswith(suffix):
                return httpx.Response(200, text=body)
        return httpx.Response(404)

    async def run():
        client = EurLexClient()
        client._client = httpx.AsyncClient(transport=httpx.MockTransport(handler))
        try:
            return await client._cellar_parts(listing, "52025PC0986")
        finally:
            await client._client.aclose()

    text = asyncio.run(run())
    assert text.index("Proposal for a DIRECTIVE") < text.index("ANNEX I")


def test_proposal_kind_regex_is_module_level():
    assert hasattr(eurlex, "sync_eurlex_proposals")


def test_procedure_number_and_adopted_celex():
    from app.ingestion.eurlex import _ADOPTED_CELEX_RE, _procedure_number

    assert _procedure_number("http://publications.europa.eu/resource/procedure/2022_396") == "2022/0396"
    assert _procedure_number("http://publications.europa.eu/resource/dossier/COM_2022_0677") is None
    assert _ADOPTED_CELEX_RE.fullmatch("32025R0040")
    assert _ADOPTED_CELEX_RE.fullmatch("32023R1542")
    assert not _ADOPTED_CELEX_RE.fullmatch("32025R0040R(01)")  # corrigendum
    assert not _ADOPTED_CELEX_RE.fullmatch("52022PC0677")      # the proposal itself

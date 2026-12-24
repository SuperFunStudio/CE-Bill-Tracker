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


def test_cover_procedure_reads_the_cover_only():
    from app.ingestion.eurlex import _cover_procedure

    cover = "EUROPEAN COMMISSION Strasbourg, 15.12.2026 COM(2026) 1164 final/2 2026/0104(COD) Circular Economy Act"
    assert _cover_procedure(cover) == "2026/0104"
    assert _cover_procedure("no procedure here") is None
    assert _cover_procedure(None) is None
    assert _cover_procedure("x" * 2000 + " 2022/0104(COD)") is None  # later pages cite other files


def test_choose_link_refuses_cellar_misfiling():
    from app.ingestion.eurlex import _choose_link

    # COM(2026) 1164: CELLAR files it under 2022/0104 (industrial emissions), whose act is 2024/1785.
    assert _choose_link("52026PC1164", "2022/0104", "2026/0104", "32024L1785", None) == ("2026/0104", None)


def test_choose_link_refuses_act_older_than_proposal():
    from app.ingestion.eurlex import _choose_link

    assert _choose_link("52026PC1164", "2022/0104", None, "32024L1785", None) == ("2022/0104", None)
    assert _choose_link("52026PC1164", None, None, None, "32024L1785") == (None, None)


def test_choose_link_keeps_real_adoptions():
    from app.ingestion.eurlex import _choose_link

    assert _choose_link("52022PC0677", "2022/0396", "2022/0396", "32025R0040", None) == ("2022/0396", "32025R0040")
    # Batteries: not in the dossier, found through the act that adopts the proposal.
    assert _choose_link("52020PC0798", "2020/0353", None, None, "32023R1542") == ("2020/0353", "32023R1542")
    # Same-year adoption is fine (COM(2026) 183 -> Regulation 2026/1703).
    assert _choose_link("52026PC0183", "2026/0099", "2026/0099", "32026R1703", None) == ("2026/0099", "32026R1703")
    # Cover fills a missing CELLAR procedure.
    assert _choose_link("52026PC1162", None, "2026/0399", None, None) == ("2026/0399", None)


CEA_COVER = ("EUROPEAN COMMISSION\nStrasbourg, 15.12.2026\nCOM(2026) {n} final\n{proc}(COD)\n\n"
             "Circular Economy Act\nProposal for a\n{kind} OF THE EUROPEAN PARLIAMENT AND OF THE COUNCIL\n{subj}\n")


def _cea(n, proc, kind, subj):
    title = f"Proposal for a {kind} OF THE EUROPEAN PARLIAMENT AND OF THE COUNCIL {subj}"
    return title, CEA_COVER.format(n=n, proc=proc, kind=kind, subj=subj)


def test_short_title_core_proposal_gets_the_cover_label():
    from app.ingestion.eurlex import eu_short_title

    title, text = _cea(1162, "2026/0399", "REGULATION", "on the circular economy")
    assert eu_short_title("52026PC1162", title, text) == "Circular Economy Act"


def test_short_title_package_siblings_are_told_apart():
    from app.ingestion.eurlex import eu_short_title

    t, x = _cea(1163, "2026/0398", "REGULATION",
                "on waste electrical and electronic equipment and repealing Directive 2012/19/EU")
    assert eu_short_title("52026PC1163", t, x) == "Circular Economy Act: Regulation on waste electrical and electronic equipment"
    t, x = _cea(1165, "2026/0397", "DIRECTIVE",
                "amending Directive 2006/21/EC of the European Parliament and of the Council on the management "
                "of waste from extractive industries and Directive 2008/98/EC")
    assert eu_short_title("52026PC1165", t, x) == (
        "Circular Economy Act: Directive amending the rules on the management of waste from extractive industries")


def test_short_title_curated_and_self_named_acts():
    from app.ingestion.eurlex import eu_short_title

    assert eu_short_title("32025R0040", "Regulation (EU) 2025/40 … on packaging and packaging waste") == (
        "Packaging and Packaging Waste Regulation (PPWR)")
    assert eu_short_title("32024R1735", "Regulation (EU) 2024/1735 … (Net-Zero Industry Act)") == "Net-Zero Industry Act"


def test_short_title_none_without_a_name():
    from app.ingestion.eurlex import eu_short_title

    cover = "EUROPEAN COMMISSION\nBrussels, 10.12.2025\nCOM(2025) 981 final\n2025/0397(COD)\nProposal for a\nREGULATION …"
    assert eu_short_title("52025PC0981", "Proposal for a REGULATION … amending Regulation (EU) 2023/1542", cover) is None
    assert eu_short_title("32019R2021", "Commission Regulation (EU) 2019/2021 laying down ecodesign requirements") is None
    assert eu_short_title(None, None) is None

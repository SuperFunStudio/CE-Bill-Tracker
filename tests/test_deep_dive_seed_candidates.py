import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))

import deep_dive_seed_candidates as S  # noqa: E402
from app.ingestion import foreign as F  # noqa: E402


def test_resolves_national_portal_urls():
    assert S.resolve("ES", "https://www.boe.es/buscar/act.php?id=BOE-A-2018-6651") == ("ES", "BOE-A-2018-6651")
    assert S.resolve("UK", "https://www.legislation.gov.uk/uksi/2024/1332/regulation/38") == ("UK", "uksi/2024/1332")
    assert S.resolve("CA-BC", "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/254_2023") == \
        ("CA_BC", "254_2023")
    assert S.resolve("CA-QC", "https://www.legisquebec.gouv.qc.ca/en/document/cr/Q-2,%20r.%2040.1") == \
        ("CA_QC", "cr/Q-2, r. 40.1")
    assert S.resolve("BR", "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/D12688.htm") == \
        ("BR", "_ato2023-2026/2025/decreto/D12688.htm")


def test_italy_drops_version_and_article_suffixes():
    assert S.resolve("IT", "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2026-08-07;143!vig=2026-12-04") == \
        ("IT", "decreto.legge:2026-08-07;143")
    assert S.resolve("IT", "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2006-04-03;152~art226b") == \
        ("IT", "decreto.legislativo:2006-04-03;152")


def test_faolex_routes_by_prefix_not_by_cited_jurisdiction():
    assert S.resolve("BG", "https://faolex.fao.org/docs/pdf/bul207012.pdf") == ("BG", "207012")
    assert S.resolve("IN", "https://faolex.fao.org/docs/pdf/IND225108.pdf") == ("IN", "225108")
    assert S.resolve("XX", "https://faolex.fao.org/docs/pdf/zzz1.pdf") is None  # no client for that prefix


def test_unresolvable_urls_return_none():
    assert S.resolve("SG", "https://www.nea.gov.sg/our-services/waste-management/disposable-carrier-bag-charge") is None
    assert S.resolve("ES", "https://www.boe.es/") is None


def test_extra_seeds_reads_valid_rows_only(tmp_path, monkeypatch):
    monkeypatch.setattr(F, "EXTRA_SEEDS_DIR", tmp_path)
    (tmp_path / "ZZ.json").write_text(json.dumps([{"id": "a", "en": "A"}, {"en": "no id"}, "junk"]), encoding="utf-8")
    (tmp_path / "YY.json").write_text("{not json", encoding="utf-8")
    assert F.extra_seeds("ZZ") == [{"id": "a", "en": "A"}]
    assert F.extra_seeds("YY") == []
    assert F.extra_seeds("NONE") == []

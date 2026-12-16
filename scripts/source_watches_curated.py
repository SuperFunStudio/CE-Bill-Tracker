"""Regulator feeds and fee pages watched for fee-program news (source_watch, migration 059).

Polled daily by app/alerts/source_watch.py; new matching feed items and changed pages are reported in the
Monday admin reminder. Loaded by scripts/load_producer_charges.py, upserted by `key` (state is kept).

Every URL here was fetched successfully on 2026-12-03 with the watcher's client. Not watchable that way:
CalRecycle's own pages (403; its GovDelivery feed is used instead), Maine DEP (403), MPCA (renders by
script), EU TRIS (rate-limited), Ecoembes (403), and the Oregon/Washington/Maryland/Colorado GovDelivery
feeds (not at the public.govdelivery.com/accounts/<CODE>/feed.rss address; their PRO pages are watched).

Keywords: case-insensitive; terms of five characters or fewer match whole words only ("REP", "SB 54").
General words must be in the title; title_only=True ignores summaries entirely (CalRecycle's feed carries
a daily newsletter whose summary mentions SB 54 in most issues).
"""

CALRECYCLE_FEED = "https://public.govdelivery.com/accounts/CALRECYCLE/feed.rss"
DEFRA_FEED = "https://www.gov.uk/government/organisations/department-for-environment-food-rural-affairs.atom"
FR_NEWS_FEED = "https://ecologie.gouv.fr/rss-actualites.xml"
FR_PRESS_FEED = "https://ecologie.gouv.fr/rss-presse.xml"


def _feed(key, jurisdiction, category, url, label, keywords, title_only=False):
    return {"key": key, "jurisdiction": jurisdiction, "category": category, "kind": "feed", "url": url,
            "label": label, "keywords": keywords, "title_only": title_only}


def _page(key, jurisdiction, category, url, label):
    return {"key": key, "jurisdiction": jurisdiction, "category": category, "kind": "page", "url": url,
            "label": label, "keywords": [], "title_only": False}


WATCHES = [
    # ── Feeds ────────────────────────────────────────────────────────────────────────────────────
    _feed("US-CA:packaging:calrecycle", "US-CA", "packaging", CALRECYCLE_FEED, "CalRecycle updates",
          ["SB 54", "SB54", "Plastic Pollution Prevention", "packaging", "Circular Action Alliance", "program plan"], title_only=True),
    _feed("US-CA:textiles:calrecycle", "US-CA", "textiles", CALRECYCLE_FEED, "CalRecycle updates",
          ["SB 707", "textile", "Landbell", "apparel"], title_only=True),
    _feed("US-CA:batteries:calrecycle", "US-CA", "batteries", CALRECYCLE_FEED, "CalRecycle updates",
          ["battery-embedded", "SB 1215", "batteries"], title_only=True),
    _feed("US-CA:furniture:calrecycle", "US-CA", "furniture", CALRECYCLE_FEED, "CalRecycle updates",
          ["mattress", "carpet"], title_only=True),
    _feed("US-CA:chemicals:calrecycle", "US-CA", "chemicals", CALRECYCLE_FEED, "CalRecycle updates",
          ["paint", "PaintCare"], title_only=True),
    _feed("UK:packaging:defra", "UK", "packaging", DEFRA_FEED, "Defra on GOV.UK",
          ["packaging", "extended producer responsibility", "pEPR", "PackUK", "deposit return"]),
    _feed("FR:packaging:ministere-actu", "FR", "packaging", FR_NEWS_FEED, "Ministère de la Transition écologique (actualités)",
          ["emballage", "REP", "éco-organisme", "Citeo", "PPWR"]),
    _feed("FR:packaging:ministere-presse", "FR", "packaging", FR_PRESS_FEED, "Ministère de la Transition écologique (presse)",
          ["emballage", "REP", "éco-organisme", "Citeo", "PPWR"]),
    _feed("FR:textiles:ministere-actu", "FR", "textiles", FR_NEWS_FEED, "Ministère de la Transition écologique (actualités)",
          ["textile", "Refashion", "fast fashion", "fast-fashion"]),
    _feed("FR:textiles:ministere-presse", "FR", "textiles", FR_PRESS_FEED, "Ministère de la Transition écologique (presse)",
          ["textile", "Refashion", "fast fashion", "fast-fashion"]),

    # ── Pages (fingerprinted) ────────────────────────────────────────────────────────────────────
    _page("US-CA:packaging:caa", "US-CA", "packaging", "https://circularactionalliance.org/california", "CAA California"),
    _page("US-OR:packaging:caa", "US-OR", "packaging", "https://circularactionalliance.org/oregon", "CAA Oregon"),
    _page("US-CO:packaging:caa", "US-CO", "packaging", "https://circularactionalliance.org/colorado", "CAA Colorado"),
    _page("US-WA:packaging:caa", "US-WA", "packaging", "https://circularactionalliance.org/washington", "CAA Washington"),
    _page("US-WA:packaging:caa-early-fees", "US-WA", "packaging", "https://circularactionalliance.org/wa-2027-early-fees",
          "CAA Washington early fees"),
    _page("US-MD:packaging:caa", "US-MD", "packaging", "https://circularactionalliance.org/circular-action-alliance-maryland",
          "CAA Maryland"),
    _page("US-MN:packaging:caa", "US-MN", "packaging", "https://circularactionalliance.org/minnesota", "CAA Minnesota"),
    _page("US-CA:textiles:act-tracker", "US-CA", "textiles",
          "https://www.americancirculartextiles.com/sb-707-implementation-tracker", "SB 707 implementation tracker"),
    _page("US:chemicals:paintcare", "US", "chemicals", "https://www.paintcare.org/fee", "PaintCare fees"),
    _page("US:furniture:mrc-news", "US", "furniture", "https://mattressrecyclingcouncil.org/news/", "Mattress Recycling Council news"),
    _page("FR:packaging:citeo-tarifs", "FR", "packaging", "https://www.citeo.com/telechargement-des-tarifs-emballages-et-papiers/",
          "Citeo tariff downloads"),
    _page("FR:packaging:ademe-epro", "FR", "packaging", "https://filieres-rep.ademe.fr/filieres-REP/filiere-EPRO",
          "ADEME, professional packaging scheme"),
    _page("FR:textiles:refashion-fees", "FR", "textiles", "https://pro.refashion.fr/en/marketer/eco-fees", "Refashion eco-fees"),
    _page("NL:textiles:stupv", "NL", "textiles", "https://www.stichtingupvtextiel.nl/producenten/", "Stichting UPV Textiel, producers"),
    _page("ES:packaging:eprrates-2027", "ES", "packaging", "https://eprrates.com/spain/2027/", "Spain rates (eprrates.com)"),
    _page("UK:packaging:packuk-fees", "UK", "packaging",
          "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027",
          "PackUK confirmed fees 2026/27"),
    _page("DE-POTSDAM:packaging:city", "DE-BB-POTSDAM", "packaging",
          "https://www.potsdam.de/de/wichtige-informationen-zur-verpackungssteuer", "Potsdam packaging tax"),
    _page("CZ:packaging:ekokom", "CZ", "packaging", "https://www.ekokom.cz/cz/klienti/poplatky/", "EKO-KOM fees"),
    _page("CL:packaging:resimple", "CL", "packaging", "https://resimple.cl/empresas/tarifas/", "ReSimple tarifas"),
    _page("CA-BC:packaging:recyclebc", "CA-BC", "packaging", "https://recyclebc.ca/producers/reporting-fees/fee-schedule/",
          "Recycle BC fee schedule"),
    _page("CA:packaging:circular-materials", "CA", "packaging",
          "https://knowledge.werecycle.ca/?title=Producers/03_Fees/Annual_Producer_Meetings_%26_Fee_Consultations",
          "Circular Materials fee consultations"),
    _page("KE:packaging:nema", "KE", "packaging", "https://nema.go.ke/extended-producer-responsibility-epr/", "NEMA EPR"),
]

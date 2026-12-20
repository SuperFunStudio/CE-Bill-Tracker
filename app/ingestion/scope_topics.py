"""One scope-topic map for every foreign adapter's discovery, so each region searches the same scope.

The corpus is scoped by the material categories and butterfly-diagram steps (app/classification/
butterfly.py, cycles.py): producer responsibility for every product stream, the biological cycle,
repair and design, deposit return and waste shipments, not only packaging. Discovery decides what an
adapter fetches before the classifier ever sees it, so a topic missing from an adapter's search terms
is a topic that country never gets.

Every adapter in FOREIGN_CLIENTS has a DISCOVERY_MODE:

  * "topic_search" - it searches a portal by terms. DISCOVERY[key] maps EVERY topic in TOPICS to the
    portal's native-language terms, or to na("reason") when that topic genuinely has no law at that
    level (e.g. Australian federal tyre law: tyres are state law). The adapter's term constant is
    built from this map (discovery_terms / keep_regex), never typed by hand.
  * "seed" - it can only fetch laws whose ids we know (no usable search). Coverage comes from the
    LEAP / FAOLEX topic pass and the dive-to-seeds script, filtered with LEAP_TOPIC_RE.
  * "category" - it browses a whole subject category (complete by construction).

EU law (app/ingestion/eurlex.py, not a FOREIGN_CLIENTS adapter) follows the same topics through its
EUROVOC_CONCEPTS list; topics without a usable EuroVoc concept (batteries, vehicles) arrive via the
waste concepts their acts carry.

tests/test_scope_topics.py fails when an adapter has no mode, or a topic_search adapter leaves a topic
with neither terms nor a reason.
"""
from __future__ import annotations

import re
from dataclasses import dataclass


@dataclass(frozen=True)
class NA:
    """A topic with no law at this adapter's level, with the reason written down."""
    reason: str


def na(reason: str) -> NA:
    return NA(reason)


# Topic id -> English description and the English terms used for the LEAP / FAOLEX list filter and
# for English-language portals. Ordered roughly by how the butterfly diagram reads.
TOPICS: dict[str, tuple[str, list[str]]] = {
    "framework": ("Waste framework, circular economy, producer responsibility in general",
                  ["waste", "circular economy", "producer responsibility", "product stewardship",
                   "recycling", "resource efficiency", "landfill", "litter"]),
    "packaging": ("Packaging and packaging waste", ["packaging", "containers"]),
    "single_use_plastics": ("Single-use plastics, bags, microplastics",
                            ["plastic", "single-use", "carrier bag", "microbead", "polystyrene"]),
    "electronics": ("Electrical and electronic equipment, e-waste",
                    ["electrical and electronic", "e-waste", "electronic waste", "weee"]),
    "batteries": ("Batteries and accumulators", ["batter", "accumulator"]),
    "vehicles": ("End-of-life vehicles", ["end-of-life vehicle", "vehicle recycling", "scrap vehicle"]),
    "tyres": ("Tyres", ["tyre", "tire"]),
    "textiles": ("Textiles and clothing", ["textile", "clothing", "apparel"]),
    "organics": ("Food waste, bio-waste, compost, biobased materials, the biological cycle",
                 ["food waste", "food loss", "bio-waste", "biowaste", "organic waste", "compost",
                  "biodegradable", "sewage sludge", "biobased"]),
    "construction": ("Construction and demolition waste, construction products",
                     ["construction and demolition", "construction waste", "building materials",
                      "demolition"]),
    "furniture": ("Furniture and mattresses", ["furniture", "mattress"]),
    "hazardous_products": ("Hazardous products: oils, paint, pharmaceuticals, chemicals waste, PCBs",
                           ["hazardous waste", "used oil", "waste oil", "lubricant", "paint",
                            "pharmaceutical", "pcb", "pesticide container"]),
    "solar_pv": ("Solar panels and renewable-energy equipment at end of life",
                 ["solar panel", "photovoltaic"]),
    "sharing": ("Sharing: car-sharing, bike and scooter sharing, product libraries, product-as-a-service",
                ["car-sharing", "car sharing", "carsharing", "car club", "bike-sharing", "bicycle sharing",
                 "bike share", "shared mobility", "sharing economy", "product-as-a-service",
                 "lending library", "tool library"]),
    "repair_design": ("Repair, durability, ecodesign, product passports",
                      ["repair", "ecodesign", "eco-design", "durability", "obsolescence",
                       "spare parts"]),
    "deposit_return": ("Deposit-return schemes", ["deposit", "refund", "returnable"]),
    "waste_shipment": ("Transboundary waste shipments (Basel)",
                       ["shipment of waste", "transboundary", "import and export of waste",
                        "basel convention"]),
}

# English list filter for LEAP / FAOLEX record titles (seed-mode countries). Deliberately broad: the
# classifier is the judge; this only stops obviously unrelated records (fisheries quotas, seed lists).
LEAP_TOPIC_RE = re.compile("|".join(re.escape(t) for _d, terms in TOPICS.values() for t in terms), re.I)


# ------------------------------------------------------------------------------------------------
# Topic-search adapters: native-language terms per topic. Term granularity follows the mechanism:
#   title-substring filters over a whole catalogue (JP, DE) take specific compounds; portal search
#   APIs take phrases. Every list keeps the adapter's earlier terms, so nothing it found before is lost.
# ------------------------------------------------------------------------------------------------
_EU_LEVEL = "harmonised at EU level; the national transposition is found by the framework terms"

DISCOVERY: dict[str, dict[str, list[str] | NA]] = {
    # Japan: substring match over e-Gov law names (Acts only).
    "JP": {
        "framework": ["リサイクル", "再資源化", "再生利用", "再生資源", "資源循環", "再商品化", "使用済",
                      "資源の有効", "循環型社会", "廃棄物の処理"],
        "packaging": ["容器包装"],
        "single_use_plastics": ["プラスチック"],
        "electronics": ["家庭用機器", "電子機器"],
        "batteries": ["蓄電池"],
        "vehicles": ["使用済自動車"],
        "tyres": na("no tyre act; tyres sit under the Waste Management Act and voluntary industry schemes"),
        "textiles": ["繊維製品"],
        "organics": ["食品循環", "食品ロス", "食品廃棄"],
        "construction": ["建設工事に係る資材", "建設リサイクル"],
        "furniture": na("no furniture or mattress act"),
        "hazardous_products": ["特定有害廃棄物", "ポリ塩化ビフェニル"],
        "solar_pv": ["太陽電池"],
        "sharing": ["シェアリング", "自転車活用"],
        "repair_design": na("no repair or ecodesign act; design duties sit in the Effective Utilization "
                            "of Resources Act (seeded)"),
        "deposit_return": na("no deposit-return law"),
        "waste_shipment": ["特定有害廃棄物等の輸出入"],
    },
    # Germany: substring match (lower-case) over the gesetze-im-internet table of contents.
    "DE": {
        "framework": ["kreislaufwirtschaft", "produktverantwortung", "herstellerverantwortung",
                      "gewerbeabf"],
        "packaging": ["verpackung"],
        "single_use_plastics": ["einwegkunststoff"],
        "electronics": ["elektro- und elektronik", "elektro-altger", "elektroaltger"],
        "batteries": ["batterien und akkumulatoren", "batterien und altbatterien", "batterierecht"],
        "vehicles": ["altfahrzeug"],
        "tyres": na("no tyre ordinance; tyres fall under the general KrWG duties"),
        "textiles": ["textil"],
        "organics": ["bioabf", "klärschlamm", "düngemittel"],
        "construction": ["ersatzbaustoff", "altholz"],
        "furniture": na("no furniture or mattress law"),
        "hazardous_products": ["altöl", "pcb-abfall"],
        "solar_pv": na("photovoltaic modules are in ElektroG scope (electronics terms)"),
        "sharing": ["carsharing"],
        "repair_design": ["energieverbrauchsrelevant", "ökodesign"],
        "deposit_return": na("deposit duty sits in VerpackG §31 (packaging terms)"),
        "waste_shipment": ["abfallverbringung"],
    },
    # Netherlands: SRU title search on BWB.
    "NL": {
        "framework": ["producentenverantwoordelijkheid", "afvalstoffen", "circulaire economie"],
        "packaging": ["verpakkingen"],
        "single_use_plastics": ["kunststofproducten voor eenmalig gebruik", "plastic tassen"],
        "electronics": ["elektrische en elektronische apparatuur"],
        "batteries": ["batterijen"],
        "vehicles": ["autowrakken"],
        "tyres": ["autobanden"],
        "textiles": ["textiel"],
        "organics": ["compost", "voedselverspilling", "zuiveringsslib"],
        "construction": ["bouwstoffen", "bouw- en sloopafval"],
        "furniture": ["matrassen"],
        "hazardous_products": ["gevaarlijke afvalstoffen", "afgewerkte olie"],
        "solar_pv": na("photovoltaic panels are in the WEEE scope (electronics terms)"),
        "sharing": ["deelmobiliteit", "deelauto", "deelfiets"],
        "repair_design": ["ecologisch ontwerp"],
        "deposit_return": ["statiegeld"],
        "waste_shipment": ["overbrenging van afvalstoffen"],
    },
    # Poland: ELI title search.
    "PL": {
        "framework": ["odpadach", "rozszerzonej odpowiedzialności producenta",
                      "obowiązkach przedsiębiorców w zakresie gospodarowania niektórymi odpadami"],
        "packaging": ["gospodarce opakowaniami", "opakowaniach"],
        "single_use_plastics": ["tworzyw sztucznych"],
        "electronics": ["zużytym sprzęcie elektrycznym"],
        "batteries": ["bateriach i akumulatorach"],
        "vehicles": ["pojazdach wycofanych z eksploatacji"],
        "tyres": na("tyres are covered by the act on entrepreneurs' duties for certain waste (framework)"),
        "textiles": ["tekstyli"],
        "organics": ["marnowaniu żywności", "bioodpad", "komunalnych osadów ściekowych"],
        "construction": ["odpadów budowlanych"],
        "furniture": na("no furniture or mattress law"),
        "hazardous_products": ["odpadów niebezpiecznych", "olejów odpadowych"],
        "solar_pv": na("photovoltaic panels are in the WEEE act scope (electronics terms)"),
        "sharing": ["współdzielon", "car-sharing", "carsharing"],
        "repair_design": ["ekoprojekt"],
        "deposit_return": ["systemu kaucyjnego"],
        "waste_shipment": ["międzynarodowym przemieszczaniu odpadów"],
    },
    # Sweden: Riksdagen free-text search over SFS.
    "SE": {
        "framework": ["producentansvar", "avfallsförordning", "cirkulär ekonomi"],
        "packaging": ["förpackningar"],
        "single_use_plastics": ["engångsplast", "plastbärkassar"],
        "electronics": ["elutrustning"],
        "batteries": ["batterier"],
        "vehicles": ["uttjänta bilar"],
        "tyres": ["däck"],
        "textiles": ["textil"],
        "organics": ["matavfall", "biologiskt avfall"],
        "construction": ["bygg- och rivningsavfall"],
        "furniture": na("no furniture or mattress ordinance"),
        "hazardous_products": ["farligt avfall", "spillolja"],
        "solar_pv": na("photovoltaic panels are in the electrical-equipment ordinance (electronics terms)"),
        "sharing": ["bilpool", "delningsekonomi", "lånecykel"],
        "repair_design": ["ekodesign"],
        "deposit_return": ["retursystem"],
        "waste_shipment": ["gränsöverskridande transporter av avfall"],
    },
    # United Kingdom: legislation.gov.uk title search.
    "UK": {
        "framework": ["producer responsibility", "extended producer responsibility", "circular economy",
                      "recycling", "waste and resources", "landfill", "waste (england", "waste (scotland",
                      "waste (wales"],
        "packaging": ["packaging waste", "packaging and packaging waste"],
        "single_use_plastics": ["single use plastic", "carrier bag", "microbeads"],
        "electronics": ["waste electrical and electronic"],
        "batteries": ["waste batteries", "batteries and accumulators"],
        "vehicles": ["end-of-life vehicles"],
        "tyres": na("no UK tyre producer-responsibility instrument; tyres are under general waste law"),
        "textiles": na("no textile producer-responsibility instrument in force"),
        "organics": ["food waste", "separate collection", "biodegradable waste"],
        "construction": ["site waste management"],
        "furniture": na("no furniture or mattress producer-responsibility instrument"),
        "hazardous_products": ["hazardous waste", "waste oils"],
        "solar_pv": na("photovoltaic panels are in the WEEE Regulations (electronics terms)"),
        "sharing": ["car club", "electric scooter trial", "cycle hire", "bike share"],
        "repair_design": ["ecodesign", "energy-related products"],
        "deposit_return": ["deposit and return scheme", "deposit return scheme"],
        "waste_shipment": ["transfrontier shipment of waste"],
    },
    # France: Legifrance title search (the full-text "ALL" terms live in FR_ALL_FIELD_TERMS).
    "FR": {
        "framework": ["économie circulaire", "responsabilité élargie", "lutte contre le gaspillage",
                      "réemploi", "recyclage", "déchets", "valorisation"],
        "packaging": ["emballages"],
        "single_use_plastics": ["plastique", "sacs"],
        "electronics": ["équipements électriques et électroniques"],
        "batteries": ["piles et accumulateurs"],
        "vehicles": ["véhicules hors d'usage"],
        "tyres": ["pneumatiques"],
        "textiles": ["textiles"],
        "organics": ["biodéchets", "gaspillage alimentaire", "compost"],
        "construction": ["produits et matériaux de construction"],
        "furniture": ["éléments d'ameublement"],
        "hazardous_products": ["huiles usagées", "produits chimiques", "médicaments non utilisés"],
        "solar_pv": na("photovoltaic panels are in the DEEE scope (electronics terms)"),
        "sharing": ["autopartage", "orientation des mobilités", "véhicules partagés", "économie du partage"],
        "repair_design": ["obsolescence", "réparabilité"],
        "deposit_return": ["consigne"],
        "waste_shipment": ["transferts transfrontaliers de déchets"],
    },
    # Korea: law.go.kr name search.
    "KR": {
        "framework": ["자원순환", "재활용", "순환경제", "폐기물"],
        "packaging": ["포장재"],
        "single_use_plastics": ["일회용"],
        "electronics": ["전기·전자제품"],
        "batteries": na("batteries are an EPR product under the Resource Recycling Act (framework terms)"),
        "vehicles": ["자동차의 자원순환"],
        "tyres": na("tyres are an EPR product under the Resource Recycling Act (framework terms)"),
        "textiles": na("no textile waste or EPR law"),
        "organics": ["음식물", "바이오가스"],
        "construction": ["건설폐기물"],
        "furniture": na("no furniture or mattress law"),
        "hazardous_products": ["잔류성유기오염물질"],
        "solar_pv": na("photovoltaic panels are in the EEE and vehicles act (electronics terms)"),
        "sharing": ["공유경제", "공유촉진", "공유 촉진", "자전거 이용 활성화"],
        "repair_design": na("no repair or ecodesign law"),
        "deposit_return": ["보증금"],
        "waste_shipment": ["폐기물의 국가 간 이동"],
    },
    # China: flk full-text search (CN_GOV policy search shares this map).
    "CN": {
        "framework": ["循环经济", "生产者责任延伸", "固体废物", "再生资源", "清洁生产", "再生资源回收"],
        "packaging": ["包装"],
        "single_use_plastics": ["塑料污染", "塑料污染治理"],
        "electronics": ["电器电子产品"],
        "batteries": ["动力蓄电池"],
        "vehicles": ["报废机动车"],
        "tyres": na("no tyre regulation at national level"),
        "textiles": ["废旧纺织品"],
        "organics": ["餐厨垃圾", "厨余垃圾", "粮食节约"],
        "construction": ["建筑垃圾"],
        "furniture": na("no furniture or mattress regulation"),
        "hazardous_products": ["危险废物"],
        "solar_pv": na("no national photovoltaic end-of-life regulation"),
        "sharing": ["共享单车", "互联网租赁自行车", "共享经济", "分时租赁"],
        "repair_design": na("no repair or ecodesign law"),
        "deposit_return": na("no deposit-return law"),
        "waste_shipment": ["固体废物进口"],
    },
    # Brazil federal bills (Câmara and Senado keyword search; pending bills).
    "BR": {
        "framework": ["logística reversa", "responsabilidade compartilhada", "acordo setorial",
                      "responsabilidade estendida do produtor", "economia circular", "resíduos sólidos",
                      "reciclagem"],
        "packaging": ["embalagem"],
        "single_use_plastics": ["plástico"],
        "electronics": ["eletroeletrônicos"],
        "batteries": ["pilhas e baterias"],
        "vehicles": ["veículos em fim de vida"],
        "tyres": ["pneus inservíveis"],
        "textiles": ["resíduos têxteis"],
        "organics": ["compostagem", "desperdício de alimentos"],
        "construction": ["resíduos da construção civil"],
        "furniture": na("no furniture or mattress bills tracked federally"),
        "hazardous_products": ["óleo lubrificante", "descarte de medicamentos"],
        "solar_pv": ["painéis solares"],
        "sharing": ["compartilhamento de veículos", "bicicletas compartilhadas", "economia compartilhada", "carsharing"],
        "repair_design": ["obsolescência programada"],
        "deposit_return": ["retornáveis"],
        "waste_shipment": ["importação de resíduos"],
    },
    # Russia: IPS title search (RU_TEXT_QUERIES stays a separate full-text list).
    "RU": {
        "framework": ["об отходах производства и потребления", "утилизации отходов от использования товаров",
                      "экологического сбора", "вторичных ресурсов", "обращения с отходами"],
        "packaging": ["упаковки"],
        "single_use_plastics": na("no single-use plastics law"),
        "electronics": na("EEE is in the goods-utilization (EPR) lists (framework terms)"),
        "batteries": na("batteries are in the goods-utilization (EPR) lists (framework terms)"),
        "vehicles": ["утилизационном сборе"],
        "tyres": na("tyres are in the goods-utilization (EPR) lists (framework terms)"),
        "textiles": na("textiles are in the goods-utilization (EPR) lists (framework terms)"),
        "organics": ["пищевых отходов", "органических удобрений"],
        "construction": na("no construction-waste law"),
        "furniture": na("furniture is in the goods-utilization (EPR) lists (framework terms)"),
        "hazardous_products": ["отходов I и II классов опасности"],
        "solar_pv": na("no photovoltaic end-of-life law"),
        "sharing": ["каршеринг", "совместного использования транспортных средств"],
        "repair_design": na("no repair or ecodesign law"),
        "deposit_return": na("no deposit-return law"),
        "waste_shipment": ["трансграничного перемещения отходов"],
    },
    # Indonesia: BPK keyword search.
    "ID": {
        "framework": ["sampah", "daur ulang", "pengurangan sampah oleh produsen", "ekonomi sirkular"],
        "packaging": ["kemasan"],
        "single_use_plastics": ["plastik", "sampah plastik produsen"],
        "electronics": ["limbah elektronik"],
        "batteries": ["baterai"],
        "vehicles": na("no end-of-life vehicle regulation"),
        "tyres": na("no tyre regulation"),
        "textiles": na("no textile waste regulation"),
        "organics": ["susut dan sisa pangan", "kompos"],
        "construction": na("no construction-waste regulation"),
        "furniture": na("no furniture or mattress regulation"),
        "hazardous_products": ["limbah bahan berbahaya dan beracun"],
        "solar_pv": na("no photovoltaic end-of-life regulation"),
        "sharing": ["ekonomi berbagi", "sepeda sewa"],
        "repair_design": na("no repair or ecodesign regulation"),
        "deposit_return": na("no deposit-return regulation"),
        "waste_shipment": ["impor limbah"],
    },
    # Australia federal: legislation.gov.au contains(name, ...).
    "AU": {
        "framework": ["Recycling and Waste Reduction", "Product Stewardship"],
        "packaging": ["Packaging"],
        "single_use_plastics": na("single-use plastics bans are state law"),
        "electronics": na("television and computer recycling is under the Product Stewardship Act "
                          "(framework terms)"),
        "batteries": na("battery stewardship is voluntary under the Product Stewardship Act (framework)"),
        "vehicles": na("no federal end-of-life vehicle law"),
        "tyres": na("tyre export rules are in the Recycling and Waste Reduction Act (framework terms)"),
        "textiles": na("clothing stewardship is voluntary; no federal law"),
        "organics": na("food and organics waste is state law"),
        "construction": na("construction waste is state law"),
        "furniture": na("no federal furniture or mattress law"),
        "hazardous_products": ["Hazardous Waste", "Oil Stewardship"],  # "Industrial Chemicals" pulled 30 chemical-register acts, all out of scope
        "solar_pv": na("solar panel stewardship is not yet legislated federally"),
        "sharing": na("car-sharing and bike-share rules are state, territory and local law"),
        "repair_design": na("no federal repair or ecodesign law"),
        "deposit_return": na("container deposit schemes are state law"),
        "waste_shipment": na("waste exports are in the Hazardous Waste and Recycling and Waste Reduction "
                             "acts (hazardous and framework terms)"),
    },
    # British Columbia: bclaws full-text search; titles then filtered by keep_regex("CA_BC").
    "CA_BC": {
        "framework": ["recycling regulation", "extended producer responsibility", "product stewardship",
                      "circular economy"],
        "packaging": ["packaging and paper"],
        "single_use_plastics": ["single-use and plastic waste"],
        "electronics": na("electronics are a Recycling Regulation schedule (framework terms)"),
        "batteries": na("batteries are a Recycling Regulation schedule (framework terms)"),
        "vehicles": na("no end-of-life vehicle regulation"),
        "tyres": na("tires are a Recycling Regulation schedule (framework terms)"),
        "textiles": na("no textile regulation"),
        "organics": ["organic matter recycling"],
        "construction": na("no construction-waste regulation"),
        "furniture": na("mattresses are proposed for a Recycling Regulation schedule (framework terms)"),
        "hazardous_products": ["hazardous waste regulation", "used oil"],
        "solar_pv": na("solar panels are proposed for a Recycling Regulation schedule (framework terms)"),
        "sharing": ["car sharing", "car-sharing", "bike share", "kick scooter"],
        "repair_design": na("no repair or ecodesign law"),
        "deposit_return": ["beverage container"],
        "waste_shipment": na("waste shipments are federal law"),
    },
    # Canada federal: catalogue titles filtered by keep_regex("CA").
    "CA": {
        "framework": ["recycl", "stewardship", "environmental protection", "end-of-life",
                      "circular economy"],  # bare "waste" is in the base \bwaste\b pattern
        "packaging": ["packaging"],
        "single_use_plastics": ["plastic", "single-use", "microbead"],
        "electronics": na("e-waste producer responsibility is provincial"),
        "batteries": na("battery producer responsibility is provincial"),
        "vehicles": na("end-of-life vehicle rules are provincial"),
        "tyres": na("tire stewardship is provincial"),
        "textiles": na("no federal textile law"),
        "organics": na("organics diversion is provincial and municipal"),
        "construction": na("construction waste is provincial"),
        "furniture": na("no federal furniture or mattress law"),
        "hazardous_products": ["hazardous", "pcb"],
        "solar_pv": na("no federal photovoltaic end-of-life law"),
        "sharing": na("car-sharing and bike-share rules are provincial and municipal law"),
        "repair_design": na("no federal repair or ecodesign law"),
        "deposit_return": ["deposit"],
        "waste_shipment": ["cross-border movement"],
    },
    # AfricanLII sites (Zambia, Malawi, Rwanda, Sierra Leone): search queries, then keep_regex filter.
    "AFRICANLII": {
        "framework": ["waste management", "environment", "pollution", "recycling", "sanitation",
                      "extended producer responsibility"],
        "packaging": ["packaging"],
        "single_use_plastics": ["plastic"],
        "electronics": ["electronic waste"],
        "batteries": ["batteries"],
        "vehicles": na("no end-of-life vehicle law found on AfricanLII sites"),
        "tyres": ["tyres"],
        "textiles": ["second-hand clothing"],
        "organics": ["compost", "organic waste"],
        "construction": na("no construction-waste law found on AfricanLII sites"),
        "furniture": na("no furniture or mattress law"),
        "hazardous_products": ["hazardous", "chemicals", "pesticides"],
        "solar_pv": na("no photovoltaic end-of-life law"),
        "sharing": ["sharing economy", "car sharing", "bicycle sharing"],
        "repair_design": na("no repair or ecodesign law"),
        "deposit_return": na("no deposit-return law"),
        "waste_shipment": ["transboundary"],
    },
}

# Adapters that share another adapter's topic map.
SHARED = {"JP_ORD": "JP", "CN_GOV": "CN", "BR_CAMARA": "BR", "BR_SENADO": "BR",
          "ZM_LII": "AFRICANLII", "MW_LII": "AFRICANLII", "RW": "AFRICANLII", "SL": "AFRICANLII"}

# Adapters that browse a complete subject category, or follow a fixed structural rule.
CATEGORY: dict[str, str] = {
    "TW": "browses the Ministry of Justice environmental-protection category (O0050001) in full",
    "EU_TRIS": "takes every notification in the TRIS waste/packaging/chemical sectors",
    "FR_CODE": "reads the Code de l'environnement EPR articles (L541-10 ff.) structurally",
}


def mode(key: str) -> str:
    """'topic_search', 'category' or 'seed' for a FOREIGN_CLIENTS key."""
    if key in DISCOVERY or key in SHARED:
        return "topic_search"
    if key in CATEGORY:
        return "category"
    return "seed"


def topic_map(key: str) -> dict[str, list[str] | NA]:
    return DISCOVERY[SHARED.get(key, key)]


def discovery_terms(key: str) -> list[str]:
    """Every native-language term for an adapter, topic order, de-duplicated."""
    out: list[str] = []
    for topic in TOPICS:
        v = topic_map(key).get(topic)
        if isinstance(v, list):
            out.extend(t for t in v if t not in out)
    return out


def keep_regex(key: str) -> re.Pattern:
    """Case-insensitive regex of an adapter's terms, for title keep-filters after a broad search."""
    return re.compile("|".join(re.escape(t) for t in discovery_terms(key)), re.I)


def gaps(key: str) -> list[str]:
    """Topics a topic_search adapter leaves with neither terms nor a reason."""
    m = topic_map(key)
    return [t for t in TOPICS if not (isinstance(m.get(t), NA) or (isinstance(m.get(t), list) and m[t]))]

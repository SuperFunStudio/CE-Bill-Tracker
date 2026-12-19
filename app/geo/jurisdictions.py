"""The Atlas Circular jurisdiction tree — the seed data + the (region, state) -> code mapping.

Atlas reframes the corpus around *place*: a hierarchy world -> bloc/country -> state -> municipality.
Today's bills carry only flat `region` (2-char country/family) + `state` (2-char sub) columns; this
module is the single source of truth for turning those into a real tree and, crucially, for the
`aliases` that let a natural-language query ("examples from France") resolve to a jurisdiction node
even when the word never appears in a bill's title or (foreign-language) body text.

Levels: world -> bloc (EU) | country (US, FR, …) -> state (US-CA, CA-BC, UK-SCT) -> municipality
(US-OR-PORTLAND, CA-BC-VANCOUVER). Outside the US, states use ISO 3166-2 codes (SUBNATIONAL) and cities
"<state code>-<CITY>" (MUNICIPALITIES).
Codes are hierarchical + globally unique so the flat-column `CA` collision is resolved:
  US California = "US-CA"  vs  Canada = "CA".
US municipalities are seeded only where curated ordinances exist (US_MUNICIPALITIES), e.g. "US-CA-SF".

Backfill + resolver both import from here so the tree and the mapping never drift.
"""
from __future__ import annotations

ROOT_CODE = "WORLD"

# code -> (name, level, aliases). Blocs + countries hang directly under WORLD. `region` column value
# equals the code for every non-US row (incl. the EU bloc); US rows are handled by US_STATES below.
COUNTRIES: dict[str, tuple[str, str, list[str]]] = {
    "US": ("United States", "country", ["US", "USA", "U.S.", "U.S.A.", "United States", "America", "American", "United States of America"]),
    "EU": ("European Union", "bloc", ["EU", "E.U.", "European Union", "Europe", "European", "EU-wide", "European Commission"]),
    "FR": ("France", "country", ["FR", "France", "French", "République française", "Republique francaise"]),
    "DE": ("Germany", "country", ["DE", "Germany", "German", "Deutschland"]),
    "UK": ("United Kingdom", "country", ["UK", "U.K.", "GB", "United Kingdom", "Britain", "Great Britain", "British", "England", "Scotland", "Wales", "Northern Ireland"]),
    "JP": ("Japan", "country", ["JP", "Japan", "Japanese", "Nippon", "Nihon"]),
    "CN": ("China", "country", ["CN", "China", "Chinese", "PRC", "People's Republic of China"]),
    "CA": ("Canada", "country", ["CA", "Canada", "Canadian"]),
    "AU": ("Australia", "country", ["AU", "Australia", "Australian"]),
    "ES": ("Spain", "country", ["ES", "Spain", "Spanish", "España", "Espana"]),
    "NL": ("Netherlands", "country", ["NL", "Netherlands", "Dutch", "Holland", "The Netherlands"]),
    "PL": ("Poland", "country", ["PL", "Poland", "Polish", "Polska"]),
    "SE": ("Sweden", "country", ["SE", "Sweden", "Swedish", "Sverige"]),
    "AT": ("Austria", "country", ["AT", "Austria", "Austrian", "Österreich", "Osterreich"]),
    "BR": ("Brazil", "country", ["BR", "Brazil", "Brazilian", "Brasil"]),
    "CH": ("Switzerland", "country", ["CH", "Switzerland", "Swiss", "Schweiz", "Suisse"]),
    "CL": ("Chile", "country", ["CL", "Chile", "Chilean"]),
    "CZ": ("Czechia", "country", ["CZ", "Czechia", "Czech", "Czech Republic"]),
    "DK": ("Denmark", "country", ["DK", "Denmark", "Danish", "Danmark"]),
    "EE": ("Estonia", "country", ["EE", "Estonia", "Estonian", "Eesti"]),
    "FI": ("Finland", "country", ["FI", "Finland", "Finnish", "Suomi"]),
    "IE": ("Ireland", "country", ["IE", "Ireland", "Irish", "Éire", "Eire"]),
    "LT": ("Lithuania", "country", ["LT", "Lithuania", "Lithuanian", "Lietuva"]),
    "LU": ("Luxembourg", "country", ["LU", "Luxembourg", "Luxembourgish"]),
    "LV": ("Latvia", "country", ["LV", "Latvia", "Latvian", "Latvija"]),
    "SI": ("Slovenia", "country", ["SI", "Slovenia", "Slovenian", "Slovenija"]),
    "SK": ("Slovakia", "country", ["SK", "Slovakia", "Slovak", "Slovensko"]),
    # The rest of the EU-27, so _BLOC_MEMBERS expansion ("European Union") reaches every member instead
    # of silently skipping the ones with no node. Name-only aliases: the bare codes collide with US state
    # aliases (MT = Montana), bill prefixes (HR = House Resolution), or words ("be").
    "BE": ("Belgium", "country", ["Belgium", "Belgian", "België", "Belgique"]),
    "BG": ("Bulgaria", "country", ["Bulgaria", "Bulgarian", "България"]),
    "HR": ("Croatia", "country", ["Croatia", "Croatian", "Hrvatska"]),
    "CY": ("Cyprus", "country", ["Cyprus", "Cypriot"]),
    "GR": ("Greece", "country", ["Greece", "Greek", "Hellas", "Ελλάδα"]),
    "HU": ("Hungary", "country", ["Hungary", "Hungarian", "Magyarország"]),
    "MT": ("Malta", "country", ["Malta", "Maltese"]),
    "PT": ("Portugal", "country", ["Portugal", "Portuguese"]),
    "RO": ("Romania", "country", ["Romania", "Romanian", "România"]),
    # Non-US/EU regions from the foreign-expansion backlog (were ingested + on the globe but had no
    # jurisdiction node, so place-scoped Ask-the-Bills questions silently dropped them — e.g. "compare
    # Kenya with Chile and Japan" scoped to Chile+Japan only). Resolve by NAME, not the bare 2-letter
    # code: CO/IN collide with US states (Colorado/Indiana) and IT/NO/PE/MW collide with common domain
    # tokens (IT dept, "no", PE=polyethylene, MW=megawatt). Türkiye carries the English exonym "Turkey".
    "CO": ("Colombia", "country", ["Colombia", "Colombian"]),
    "IN": ("India", "country", ["India", "Indian", "Bharat"]),
    "IT": ("Italy", "country", ["Italy", "Italian", "Italia"]),
    "KE": ("Kenya", "country", ["Kenya", "Kenyan"]),
    "KR": ("South Korea", "country", ["South Korea", "Korea", "Korean", "Republic of Korea"]),
    "TW": ("Taiwan", "country", ["Taiwan", "Taiwanese"]),
    "RU": ("Russia", "country", ["Russia", "Russian Federation", "Russian"]),
    "MW": ("Malawi", "country", ["Malawi", "Malawian"]),
    "MX": ("Mexico", "country", ["Mexico", "Mexican", "México"]),
    "NO": ("Norway", "country", ["Norway", "Norwegian", "Norge"]),
    "PE": ("Peru", "country", ["Peru", "Peruvian", "Perú"]),
    "RW": ("Rwanda", "country", ["Rwanda", "Rwandan"]),
    "SL": ("Sierra Leone", "country", ["Sierra Leone", "Sierra Leonean"]),
    "TR": ("Türkiye", "country", ["Türkiye", "Turkiye", "Turkey", "Turkish"]),
    "UY": ("Uruguay", "country", ["Uruguay", "Uruguayan"]),
    "EC": ("Ecuador", "country", ["Ecuador", "Ecuadorian"]),
    "MY": ("Malaysia", "country", ["Malaysia", "Malaysian"]),
    "ID": ("Indonesia", "country", ["Indonesia", "Indonesian"]),
    "PH": ("Philippines", "country", ["Philippines", "Philippine", "Filipino"]),
    "VN": ("Vietnam", "country", ["Vietnam", "Viet Nam", "Vietnamese"]),
    "TH": ("Thailand", "country", ["Thailand", "Thai"]),
    "UA": ("Ukraine", "country", ["Ukraine", "Ukrainian"]),
    "SG": ("Singapore", "country", ["Singapore", "Singaporean"]),
    "RS": ("Serbia", "country", ["Serbia", "Serbian"]),
    "ZM": ("Zambia", "country", ["Zambia", "Zambian"]),
    "NZ": ("New Zealand", "country", ["New Zealand", "Aotearoa"]),
    "WS": ("Samoa", "country", ["Samoa", "Samoan"]),
    "MK": ("North Macedonia", "country", ["North Macedonia", "Macedonia", "Macedonian"]),
    "BA": ("Bosnia and Herzegovina", "country", ["Bosnia and Herzegovina", "Bosnia", "Bosnian"]),
    "AL": ("Albania", "country", ["Albania", "Albanian"]),
    "PK": ("Pakistan", "country", ["Pakistan", "Pakistani"]),
    "ZA": ("South Africa", "country", ["South Africa", "South African"]),
    "MZ": ("Mozambique", "country", ["Mozambique", "Mozambican", "Moçambique"]),
    "GH": ("Ghana", "country", ["Ghana", "Ghanaian"]),
    "ME": ("Montenegro", "country", ["Montenegro", "Montenegrin", "Crna Gora"]),
    "MD": ("Moldova", "country", ["Moldova", "Moldovan", "Republic of Moldova"]),
    "ET": ("Ethiopia", "country", ["Ethiopia", "Ethiopian"]),
    "MA": ("Morocco", "country", ["Morocco", "Moroccan", "Maroc"]),
    "CR": ("Costa Rica", "country", ["Costa Rica", "Costa Rican"]),
    "NG": ("Nigeria", "country", ["Nigeria", "Nigerian"]),
    "ZW": ("Zimbabwe", "country", ["Zimbabwe", "Zimbabwean"]),
    "CM": ("Cameroon", "country", ["Cameroon", "Cameroonian", "Cameroun"]),
    "UG": ("Uganda", "country", ["Uganda", "Ugandan"]),
    "DO": ("Dominican Republic", "country", ["Dominican Republic", "Dominican", "República Dominicana"]),
    "SN": ("Senegal", "country", ["Senegal", "Senegalese", "Sénégal"]),
    "BZ": ("Belize", "country", ["Belize", "Belizean"]),
    "FJ": ("Fiji", "country", ["Fiji", "Fijian"]),
    "MN": ("Mongolia", "country", ["Mongolia", "Mongolian"]),
    "TN": ("Tunisia", "country", ["Tunisia", "Tunisian", "Tunisie"]),
    "PA": ("Panama", "country", ["Panama", "Panamanian", "Panameño"]),
    "DZ": ("Algeria", "country", ["Algeria", "Algerian", "Algérie"]),
    "SC": ("Seychelles", "country", ["Seychelles", "Seychellois"]),
    "TZ": ("Tanzania", "country", ["Tanzania", "Tanzanian"]),
    "CI": ("Côte d'Ivoire", "country", ["Côte d'Ivoire", "Cote d'Ivoire", "Ivory Coast", "Ivorian"]),
    "BB": ("Barbados", "country", ["Barbados", "Barbadian"]),
    "PY": ("Paraguay", "country", ["Paraguay", "Paraguayan"]),
    # Israel's rows are region "IL"; Illinois's are region "US".
    "IL": ("Israel", "country", ["Israel", "Israeli"]),
    "BD": ("Bangladesh", "country", ["Bangladesh", "Bangladeshi"]),
    "JO": ("Jordan", "country", ["Jordan", "Jordanian", "Hashemite Kingdom of Jordan"]),
    "BO": ("Bolivia", "country", ["Bolivia", "Bolivian", "Estado Plurinacional de Bolivia"]),
    "IS": ("Iceland", "country", ["Iceland", "Icelandic", "Ísland"]),
    "KZ": ("Kazakhstan", "country", ["Kazakhstan", "Kazakh", "Kazakhstani"]),
    "BH": ("Bahrain", "country", ["Bahrain", "Bahraini"]),
    "SA": ("Saudi Arabia", "country", ["Saudi Arabia", "Saudi", "KSA"]),
    "LK": ("Sri Lanka", "country", ["Sri Lanka", "Sri Lankan"]),
    "BS": ("Bahamas", "country", ["Bahamas", "The Bahamas", "Bahamian"]),
    "VU": ("Vanuatu", "country", ["Vanuatu", "Vanuatuan"]),
    "JM": ("Jamaica", "country", ["Jamaica", "Jamaican"]),
    # No bare "AR" alias: Arkansas. Argentina's rows are region "AR", Arkansas's are region "US".
    "AR": ("Argentina", "country", ["Argentina", "Argentine", "Argentinian", "República Argentina"]),
    "AE": ("United Arab Emirates", "country", ["United Arab Emirates", "UAE", "U.A.E.", "Emirati"]),
}

# US sub-jurisdictions. Federal (state == "US") maps to the US country node itself, not a child.
US_STATES: dict[str, str] = {
    "AL": "Alabama", "AK": "Alaska", "AZ": "Arizona", "AR": "Arkansas", "CA": "California",
    "CO": "Colorado", "CT": "Connecticut", "DE": "Delaware", "FL": "Florida", "GA": "Georgia",
    "HI": "Hawaii", "ID": "Idaho", "IL": "Illinois", "IN": "Indiana", "IA": "Iowa",
    "KS": "Kansas", "KY": "Kentucky", "LA": "Louisiana", "ME": "Maine", "MD": "Maryland",
    "MA": "Massachusetts", "MI": "Michigan", "MN": "Minnesota", "MS": "Mississippi", "MO": "Missouri",
    "MT": "Montana", "NE": "Nebraska", "NV": "Nevada", "NH": "New Hampshire", "NJ": "New Jersey",
    "NM": "New Mexico", "NY": "New York", "NC": "North Carolina", "ND": "North Dakota", "OH": "Ohio",
    "OK": "Oklahoma", "OR": "Oregon", "PA": "Pennsylvania", "RI": "Rhode Island", "SC": "South Carolina",
    "SD": "South Dakota", "TN": "Tennessee", "TX": "Texas", "UT": "Utah", "VT": "Vermont",
    "VA": "Virginia", "WA": "Washington", "WV": "West Virginia", "WI": "Wisconsin", "WY": "Wyoming",
    "DC": "District of Columbia", "PR": "Puerto Rico",
}


# US municipalities with curated ordinances (data/seed/municipal_ordinances.json). A city ordinance's
# bill row carries state = "<ST>-<CITY>" (e.g. "OR-PORTLAND"), so jurisdiction_code() yields
# "US-OR-PORTLAND" with no special case, and the exact-match state filters behind the leaderboard and
# state profiles keep city ordinances out of state-legislature counts. Aliases are city names only —
# never a bare abbreviation like "LA" (Louisiana) or a name shared with another state's city.
US_MUNICIPALITIES: dict[str, tuple[str, list[str]]] = {
    "OR-PORTLAND": ("Portland", ["Portland, Oregon", "Portland OR", "City of Portland"]),
    "TX-SANANTONIO": ("San Antonio", ["San Antonio"]),
    "TX-AUSTIN": ("Austin", ["Austin, Texas", "Austin TX", "City of Austin"]),
    "CA-PALOALTO": ("Palo Alto", ["Palo Alto"]),
    "CA-SF": ("San Francisco", ["San Francisco", "City of San Francisco"]),
    "CA-BERKELEY": ("Berkeley", ["Berkeley"]),
    "CA-LA": ("Los Angeles", ["Los Angeles", "City of Los Angeles"]),
    "CO-BOULDER": ("Boulder", ["Boulder, Colorado", "Boulder CO", "City of Boulder"]),
    "CO-DENVER": ("Denver", ["Denver"]),
    "PA-PITTSBURGH": ("Pittsburgh", ["Pittsburgh"]),
    "PA-PHILADELPHIA": ("Philadelphia", ["Philadelphia", "Philly"]),
    "WA-SEATTLE": ("Seattle", ["Seattle"]),
    "IL-CHICAGO": ("Chicago", ["Chicago"]),
    "NY-NYC": ("New York City", ["New York City", "NYC"]),
    "MA-BOSTON": ("Boston", ["Boston"]),
    # Not "Santa Fe" alone: Argentina's Santa Fe province is on the sub-national roadmap.
    "NM-SANTAFE": ("Santa Fe", ["Santa Fe, New Mexico", "Santa Fe NM", "City of Santa Fe"]),
    # City rebalancing (2026-12-18): strategies and inner-loop rules. "Baltimore" alone would also
    # name Baltimore County; "Albany" alone is New York's capital.
    "MD-BALTIMORE": ("Baltimore", ["Baltimore City", "City of Baltimore"]),
    "HI-HONOLULU": ("Honolulu", ["Honolulu", "City and County of Honolulu"]),
    "OH-CLEVELAND": ("Cleveland", ["Cleveland, Ohio", "City of Cleveland"]),
    "AZ-PHOENIX": ("Phoenix", ["Phoenix, Arizona", "City of Phoenix"]),
    "MN-MINNEAPOLIS": ("Minneapolis", ["Minneapolis"]),
    "WI-MILWAUKEE": ("Milwaukee", ["Milwaukee"]),
    "CA-ALBANY": ("Albany (CA)", ["Albany, California"]),
}


# States, provinces and other first-level subdivisions outside the US, keyed by ISO 3166-2 code with
# our country code as the prefix (so the UK nations are UK-ENG, not GB-ENG). A bill row carries the
# full code in `state` ("CA-BC"), its `region` stays the country, and jurisdiction_code() returns the
# state value as is. Seed a node here before ingesting a row with a new code: backfill_jurisdictions.py
# lists any code without a node as UNMAPPED.
#
# Aliases are full names only. A short code would collide (BC, ON, SA, WA are words or US states), and
# a name shared with a country or another place is left out, e.g. "Brussels" (the EU's seat; the
# Brussels-Capital Region is named in full) or "São Paulo" (state and city alike). The UK nations keep
# their names on the UK node too, so "Scotland" still scopes to UK-wide law as well as Scotland's own.
# See docs/SUBNATIONAL_CITY_EXPANSION_PLAN.md.
SUBNATIONAL: dict[str, tuple[str, list[str]]] = {
    "AE-AZ": ("Abu Dhabi (emirate)", ["Emirate of Abu Dhabi"]),
    "AE-DU": ("Dubai (emirate)", ["Emirate of Dubai"]),
    "AR-B": ("Buenos Aires Province", ["Buenos Aires Province", "Province of Buenos Aires",
                                       "Provincia de Buenos Aires"]),
    "AR-C": ("Buenos Aires City", ["Autonomous City of Buenos Aires", "Ciudad Autónoma de Buenos Aires",
                                   "CABA"]),
    "AR-H": ("Chaco", ["Chaco Province", "Provincia del Chaco"]),
    "AT-4": ("Upper Austria", ["Upper Austria", "Oberösterreich"]),
    "AT-9": ("Vienna", ["Vienna", "Wien"]),
    "AU-ACT": ("Australian Capital Territory", ["Australian Capital Territory"]),
    "AU-NSW": ("New South Wales", ["New South Wales"]),
    "AU-QLD": ("Queensland", ["Queensland"]),
    "AU-SA": ("South Australia", ["South Australia", "South Australian"]),
    "AU-TAS": ("Tasmania", ["Tasmania", "Tasmanian"]),
    "AU-WA": ("Western Australia", ["Western Australia"]),
    "BE-BRU": ("Brussels-Capital Region", ["Brussels-Capital Region", "Brussels Capital Region",
                                           "Région de Bruxelles-Capitale"]),
    "BE-VLG": ("Flanders", ["Flanders", "Flemish Region", "Vlaanderen", "Vlaams Gewest"]),
    "BE-WAL": ("Wallonia", ["Wallonia", "Walloon Region", "Wallonie", "Région wallonne"]),
    "BR-RJ": ("Rio de Janeiro (state)", ["Rio de Janeiro state", "State of Rio de Janeiro",
                                         "Estado do Rio de Janeiro"]),
    "BR-SP": ("São Paulo (state)", ["São Paulo state", "State of São Paulo", "Estado de São Paulo"]),
    "CA-AB": ("Alberta", ["Alberta"]),
    "CA-BC": ("British Columbia", ["British Columbia"]),
    "CA-MB": ("Manitoba", ["Manitoba"]),
    "CA-NB": ("New Brunswick", ["New Brunswick"]),
    "CA-ON": ("Ontario", ["Ontario"]),
    "CA-QC": ("Quebec", ["Quebec", "Québec"]),
    "CA-SK": ("Saskatchewan", ["Saskatchewan"]),
    "CA-NS": ("Nova Scotia", ["Nova Scotia"]),
    "CA-PE": ("Prince Edward Island", ["Prince Edward Island", "P.E.I."]),
    "CA-NL": ("Newfoundland and Labrador", ["Newfoundland and Labrador", "Newfoundland"]),
    "CA-YT": ("Yukon", ["Yukon"]),
    "CA-NT": ("Northwest Territories", ["Northwest Territories"]),
    "CA-NU": ("Nunavut", ["Nunavut"]),
    "CH-BE": ("Canton of Bern", ["Canton of Bern", "Kanton Bern", "Canton de Berne"]),
    "CH-BS": ("Basel-Stadt", ["Basel-Stadt", "Basel-City", "Canton of Basel-City"]),
    "CH-GE": ("Canton of Geneva", ["Canton of Geneva", "République et canton de Genève",
                                  "Canton de Genève"]),
    "CN-BJ": ("Beijing", ["Beijing", "Peking"]),
    "CN-HI": ("Hainan", ["Hainan"]),
    "CN-SH": ("Shanghai", ["Shanghai"]),
    "CO-ANT": ("Antioquia", ["Antioquia"]),
    "DE-BE": ("Berlin", ["Berlin"]),
    "DE-BB": ("Brandenburg", ["Brandenburg"]),
    "DE-BW": ("Baden-Württemberg", ["Baden-Württemberg", "Baden-Wurttemberg"]),
    "EC-G": ("Guayas", ["Guayas Province", "Provincia del Guayas"]),
    "ES-MD": ("Community of Madrid", ["Community of Madrid", "Comunidad de Madrid"]),
    "FR-IDF": ("Île-de-France", ["Île-de-France", "Ile-de-France"]),
    "ID-JK": ("Jakarta", ["Jakarta", "DKI Jakarta"]),
    "IN-MH": ("Maharashtra", ["Maharashtra"]),
    "JP-13": ("Tokyo", ["Tokyo", "Tokyo Metropolis", "Tōkyō"]),
    "JP-26": ("Kyoto Prefecture", ["Kyoto Prefecture"]),
    "MX-CHP": ("Chiapas", ["Chiapas"]),
    "MX-CMX": ("Mexico City", ["Mexico City", "Ciudad de México", "CDMX"]),
    "MX-COL": ("Colima", ["State of Colima", "Estado de Colima"]),
    "MX-DUR": ("Durango", ["State of Durango", "Estado de Durango"]),
    "MX-MOR": ("Morelos", ["State of Morelos", "Estado de Morelos"]),
    "MX-OAX": ("Oaxaca", ["Oaxaca"]),
    "MX-ROO": ("Quintana Roo", ["Quintana Roo"]),
    "MX-TAB": ("Tabasco", ["Tabasco"]),
    "MX-JAL": ("Jalisco", ["Jalisco"]),
    "MX-MEX": ("State of Mexico", ["State of Mexico", "Estado de México", "Edomex"]),
    "MX-NLE": ("Nuevo León", ["Nuevo León", "Nuevo Leon"]),
    "MX-PUE": ("Puebla", ["State of Puebla", "Estado de Puebla"]),
    "MX-YUC": ("Yucatán", ["Yucatán", "Yucatan"]),
    "MX-ZAC": ("Zacatecas", ["State of Zacatecas", "Estado de Zacatecas"]),
    "NO-03": ("Oslo", ["Oslo"]),
    "PE-LMA": ("Lima (Metropolitan Municipality)", ["Lima", "Metropolitan Lima", "Lima Metropolitana"]),
    "PK-IS": ("Islamabad Capital Territory", ["Islamabad", "Islamabad Capital Territory"]),
    "PK-SD": ("Sindh", ["Sindh"]),
    "SI-061": ("Ljubljana", ["Ljubljana"]),
    "UK-ENG": ("England", ["England", "English"]),
    "UK-NIR": ("Northern Ireland", ["Northern Ireland"]),
    "UK-SCT": ("Scotland", ["Scotland", "Scottish"]),
    "UK-WLS": ("Wales", ["Wales", "Welsh"]),
    "VN-HN": ("Hanoi", ["Hanoi", "Hà Nội", "Ha Noi"]),
    "BR-DF": ("Federal District (Brazil)", ["Federal District of Brazil", "Distrito Federal (Brasil)", "Brasília Federal District"]),
    "CZ-10": ("Prague", ["Prague", "Praha", "Hlavní město Praha"]),
    "DK-84": ("Capital Region of Denmark", ["Capital Region of Denmark", "Region Hovedstaden"]),
    "ID-BA": ("Bali", ["Bali Province", "Provinsi Bali"]),
    "JP-36": ("Tokushima Prefecture", ["Tokushima Prefecture"]),
    "NZ-AUK": ("Auckland", ["Auckland", "Auckland Council", "Tāmaki Makaurau"]),
    "NZ-WGN": ("Wellington Region", ["Wellington Region", "Greater Wellington"]),
    "PH-00": ("Metro Manila (NCR)", ["Metro Manila", "National Capital Region"]),
    "PK-PB": ("Punjab (Pakistan)", ["Punjab, Pakistan", "Punjab Province (Pakistan)"]),
    "SE-AB": ("Stockholm County", ["Stockholm County", "Stockholms län"]),
    "TW-TPE": ("Taipei", ["Taipei", "Taipei City"]),
    "AU-VIC": ("Victoria (Australia)", ["Victoria, Australia", "State of Victoria"]),
    "BR-MG": ("Minas Gerais", ["Minas Gerais"]),
    "CN-GD": ("Guangdong", ["Guangdong"]),
    "ES-CT": ("Catalonia", ["Catalonia", "Catalunya", "Cataluña"]),
    "FI-18": ("Uusimaa", ["Uusimaa", "Nyland"]),
    "ID-JI": ("East Java", ["East Java", "Jawa Timur"]),
    "NL-NH": ("North Holland", ["North Holland", "Noord-Holland"]),
    "NL-UT": ("Utrecht (province)", ["Province of Utrecht", "Provincie Utrecht"]),
    # City rebalancing (2026-12-18). Seoul (KR-11), Bogotá (CO-DC) and Montevideo (UY-MO) are cities
    # that ISO lists as first-level subdivisions, so they take the state code.
    "KR-11": ("Seoul", ["Seoul", "Seoul Metropolitan Government"]),
    "CO-DC": ("Bogotá", ["Bogotá", "Bogota", "Bogotá D.C."]),
    "UY-MO": ("Montevideo", ["Montevideo", "Intendencia de Montevideo"]),
    "ZA-WC": ("Western Cape", ["Western Cape"]),
    "ZA-KZN": ("KwaZulu-Natal", ["KwaZulu-Natal"]),
    "DE-NI": ("Lower Saxony", ["Lower Saxony", "Niedersachsen"]),
}

# Cities outside the US, keyed "<subdivision code>-<CITY>" (letters only, no separator inside the city
# name), so the parent is everything before the last hyphen. Same alias rule as SUBNATIONAL.
MUNICIPALITIES: dict[str, tuple[str, list[str]]] = {
    "BE-BRU-BRUXELLES": ("City of Brussels", ["City of Brussels", "Ville de Bruxelles", "Stad Brussel"]),
    "BR-SP-SAOPAULO": ("São Paulo (city)", ["São Paulo city", "City of São Paulo", "Município de São Paulo"]),
    "CH-BE-BERN": ("Bern (city)", ["City of Bern", "Stadt Bern"]),
    "CH-GE-GENEVE": ("Geneva (city)", ["City of Geneva", "Ville de Genève"]),
    "CA-BC-VICTORIA": ("Victoria (BC)", ["City of Victoria"]),
    "CA-ON-TORONTO": ("Toronto", ["Toronto", "City of Toronto"]),
    "AU-NSW-SYDNEY": ("Sydney (city)", ["City of Sydney"]),
    "CA-BC-VANCOUVER": ("Vancouver", ["Vancouver", "City of Vancouver"]),
    "CO-ANT-MEDELLIN": ("Medellín", ["Medellín", "Medellin"]),
    "DE-BB-POTSDAM": ("Potsdam", ["Potsdam"]),
    "DE-BW-FREIBURG": ("Freiburg im Breisgau", ["Freiburg", "Freiburg im Breisgau"]),
    "DE-BW-KONSTANZ": ("Konstanz", ["Konstanz", "Constance, Germany"]),
    "DE-BW-TUEBINGEN": ("Tübingen", ["Tübingen", "Tuebingen", "Tubingen"]),
    "EC-G-GUAYAQUIL": ("Guayaquil", ["Guayaquil"]),
    "ES-MD-MADRID": ("Madrid (city)", ["City of Madrid", "Ayuntamiento de Madrid"]),
    "FR-IDF-PARIS": ("Paris", ["Paris", "Ville de Paris"]),
    "JP-26-KYOTO": ("Kyoto (city)", ["Kyoto", "Kyoto City"]),
    "MX-JAL-ZAPOPAN": ("Zapopan", ["Zapopan"]),
    "AU-TAS-HOBART": ("Hobart", ["Hobart", "City of Hobart"]),
    "BE-VLG-GENT": ("Ghent", ["Ghent", "Gent", "Stad Gent"]),
    "CA-ON-GUELPH": ("Guelph", ["Guelph", "City of Guelph"]),
    "CA-ON-OTTAWA": ("Ottawa", ["City of Ottawa"]),
    "CA-QC-MONTREAL": ("Montréal", ["Montréal", "Montreal", "Ville de Montréal"]),
    "CA-SK-REGINA": ("Regina", ["City of Regina"]),
    "DK-84-COPENHAGEN": ("Copenhagen", ["Copenhagen", "København", "Københavns Kommune"]),
    "JP-36-KAMIKATSU": ("Kamikatsu", ["Kamikatsu", "Kamikatsu Town"]),
    "PH-00-QUEZONCITY": ("Quezon City", ["Quezon City"]),
    "SE-AB-STOCKHOLM": ("Stockholm (city)", ["City of Stockholm", "Stockholms stad"]),
    "UK-ENG-LONDON": ("London", ["Greater London", "Greater London Authority", "City of London"]),
    "AU-VIC-MELBOURNE": ("Melbourne (city)", ["City of Melbourne"]),
    "BR-MG-BELOHORIZ": ("Belo Horizonte", ["Belo Horizonte"]),
    "CA-AB-EDMONTON": ("Edmonton", ["Edmonton", "City of Edmonton"]),
    "CA-BC-TOFINO": ("Tofino", ["Tofino", "District of Tofino"]),
    "CN-GD-SHENZHEN": ("Shenzhen", ["Shenzhen"]),
    "ES-CT-BARCELONA": ("Barcelona", ["Barcelona", "Ajuntament de Barcelona"]),
    "FI-18-HELSINKI": ("Helsinki", ["Helsinki", "City of Helsinki"]),
    "ID-JI-SURABAYA": ("Surabaya", ["Surabaya", "Kota Surabaya"]),
    "NL-NH-AMSTERDAM": ("Amsterdam", ["Amsterdam", "Gemeente Amsterdam"]),
    "NL-UT-UTRECHT": ("Utrecht (city)", ["City of Utrecht", "Gemeente Utrecht"]),
    "NZ-WGN-WELLINGTN": ("Wellington (city)", ["Wellington City", "Wellington City Council"]),
    "UK-SCT-GLASGOW": ("Glasgow", ["Glasgow", "Glasgow City Council"]),
    # City rebalancing (2026-12-18). Veinticinco de Mayo keeps its numeral: spelled out it would not
    # fit the 16-character state column.
    "ZA-WC-CAPETOWN": ("Cape Town", ["Cape Town", "City of Cape Town"]),
    "ZA-KZN-ETHEKWINI": ("eThekwini (Durban)", ["eThekwini", "Durban"]),
    "DE-NI-OSNABRUECK": ("Osnabrück", ["Osnabrück", "Osnabrueck"]),
    "DE-BW-STUTTGART": ("Stuttgart", ["Stuttgart"]),
    "NL-UT-NIEUWEGEIN": ("Nieuwegein", ["Nieuwegein", "Gemeente Nieuwegein"]),
    "AR-B-25DEMAYO": ("Veinticinco de Mayo", ["Veinticinco de Mayo", "25 de Mayo, Buenos Aires"]),
}

# Codes as first written, before the ISO scheme (2026-12-16). Rows and files still carrying one are
# read through canonical_code(); scripts/rehome_subnational_rows.py rewrites the stored rows.
LEGACY_CODES: dict[str, str] = {
    "UK-ENGLAND": "UK-ENG",
    "UK-SCOTLAND": "UK-SCT",
    "UK-WALES": "UK-WLS",
    "UK-NI": "UK-NIR",
    "BR-SP-SAO_PAULO": "BR-SP-SAOPAULO",
    "DE-TUEBINGEN": "DE-BW-TUEBINGEN",
    "DE-KONSTANZ": "DE-BW-KONSTANZ",
    "DE-FREIBURG": "DE-BW-FREIBURG",
    "DE-POTSDAM": "DE-BB-POTSDAM",
}


def canonical_code(code: str | None) -> str | None:
    """A state/jurisdiction code in the current scheme: legacy spellings mapped, everything else as is."""
    if code is None:
        return None
    c = code.strip().upper()
    return LEGACY_CODES.get(c, c)


def jurisdiction_code(region: str, state: str) -> str:
    """Map a bill's (region, state) to its jurisdiction code. The one place this logic lives.

    US: "US" for federal, "US-<ST>" for a state, "US-<ST>-<CITY>" for a city (state = "<ST>-<CITY>").
    Elsewhere: the state value when it is a code under the region ("CA-BC", "BE-BRU-BRUXELLES"),
    else the region itself (country or bloc). Legacy codes are mapped first (canonical_code)."""
    region = (region or "").strip().upper()
    state = canonical_code(state or "") or ""
    if region == "US":
        return "US" if state in ("US", "") else f"US-{state}"
    if state.startswith(region + "-"):
        return state
    return region


# The jurisdiction tiers the site filters on (the tier control on Explore and /circular-economy, and the
# `tier` API param). Same four meanings in every region; see docs/SUBNATIONAL_CITY_EXPANSION_PLAN.md.
TIERS = ("bloc", "national", "state", "city")
_LEVEL_TIER = {"bloc": "bloc", "country": "national", "state": "state", "municipality": "city"}


def tier_of(region: str | None, state: str | None) -> str:
    """The tier of a bill from its (region, state), by the shape of its jurisdiction code: a bloc
    region, a country, one subdivision segment (US-CA, CA-BC), or a city below that. Mirrored in
    dashboard-next/src/lib/jurisdictionTier.ts and as SQL in tier_clause(); a test keeps all three in
    step with the node levels in seed_nodes()."""
    region = (region or "").strip().upper()
    if COUNTRIES.get(region, ("", ""))[1] == "bloc":
        return "bloc"
    code = jurisdiction_code(region, state or "")
    depth = code.count("-")
    return "national" if depth == 0 else "state" if depth == 1 else "city"


# Cities that ISO 3166 codes as a state or a country, so their law sits in the "state" (or "national")
# tier by code shape. The `city_states` API flag adds them to tier=city; /jurisdictions marks them.
# Every code here must be a node in seed_nodes() (a test checks it).
CITY_STATES: frozenset[str] = frozenset({
    "US-DC", "SG", "AT-9", "DE-BE", "CZ-10", "AR-C", "CN-BJ", "CN-SH", "CO-DC", "ID-JK", "JP-13",
    "KR-11", "NO-03", "NZ-AUK", "PE-LMA", "SI-061", "TW-TPE", "VN-HN", "UY-MO", "MX-CMX",
})


def tier_of_level(level: str) -> str | None:
    return _LEVEL_TIER.get(level)


def tier_clause(tier: str, region_col, state_col):
    """SQLAlchemy WHERE clause for one tier over bills' region/state columns, the SQL twin of tier_of().
    Returns None for "all" or an unknown tier (no filter)."""
    from sqlalchemy import and_, func, not_, or_

    blocs = [c for c, (_n, lvl, _a) in COUNTRIES.items() if lvl == "bloc"]
    is_bloc = region_col.in_(blocs)
    st = func.upper(func.coalesce(state_col, ""))
    hyphens = func.length(st) - func.length(func.replace(st, "-", ""))
    # Legacy bill codes (UK-ENGLAND, BR-SP-SAO_PAULO) have the same depth as their new form. The legacy
    # German city codes don't, but they exist only on producer_charge, never on bills.
    under_region = st.like(func.concat(func.upper(region_col), "-%"))
    is_us = region_col == "US"
    national = or_(
        and_(is_us, st.in_(["", "US"])),
        and_(not_(is_us), not_(under_region)),
    )
    state_ = or_(
        and_(is_us, not_(st.in_(["", "US"])), hyphens == 0),
        and_(not_(is_us), under_region, hyphens == 1),
    )
    city = or_(
        and_(is_us, hyphens >= 1),
        and_(not_(is_us), under_region, hyphens >= 2),
    )
    clauses = {
        "bloc": is_bloc,
        "national": and_(not_(is_bloc), national),
        "state": and_(not_(is_bloc), state_),
        "city": and_(not_(is_bloc), city),
    }
    return clauses.get((tier or "").lower())


def seed_nodes() -> list[dict]:
    """The full tree to insert, parents before children. Each: {code, name, level, parent_code,
    aliases, path}. path is a dotted ltree label built from lowercased, ltree-safe codes."""
    def label(code: str) -> str:
        return code.lower().replace("-", "_")

    nodes: list[dict] = [
        {"code": ROOT_CODE, "name": "World", "level": "world", "parent_code": None,
         "aliases": ["world", "global", "everywhere"], "path": label(ROOT_CODE)},
    ]
    for code, (name, level, aliases) in COUNTRIES.items():
        nodes.append({
            "code": code, "name": name, "level": level, "parent_code": ROOT_CODE,
            "aliases": aliases, "path": f"{label(ROOT_CODE)}.{label(code)}",
        })
    for st, name in US_STATES.items():
        code = f"US-{st}"
        nodes.append({
            "code": code, "name": name, "level": "state", "parent_code": "US",
            "aliases": [st, name], "path": f"{label(ROOT_CODE)}.us.{label(code)}",
        })
    for sub, (name, aliases) in US_MUNICIPALITIES.items():
        st = sub.split("-", 1)[0]
        parent, code = f"US-{st}", f"US-{sub}"
        nodes.append({
            "code": code, "name": name, "level": "municipality", "parent_code": parent,
            "aliases": aliases, "path": f"{label(ROOT_CODE)}.us.{label(parent)}.{label(code)}",
        })
    paths = {n["code"]: n["path"] for n in nodes}
    for code, (name, aliases) in SUBNATIONAL.items():
        parent = code.split("-", 1)[0]
        paths[code] = f"{paths[parent]}.{label(code)}"
        nodes.append({"code": code, "name": name, "level": "state", "parent_code": parent,
                      "aliases": aliases, "path": paths[code]})
    for code, (name, aliases) in MUNICIPALITIES.items():
        parent = code.rsplit("-", 1)[0]
        nodes.append({"code": code, "name": name, "level": "municipality", "parent_code": parent,
                      "aliases": aliases, "path": f"{paths[parent]}.{label(code)}"})
    return nodes


async def ensure_nodes(db) -> list[str]:
    """Insert any node in seed_nodes() the jurisdictions table lacks (parents first), so a code added here
    gets its node on the next nightly run instead of waiting for backfill_jurisdictions.py. Existing
    nodes are left alone (the backfill script owns names/aliases updates). Returns the codes added."""
    from sqlalchemy import select

    from app.models import Jurisdiction

    have = dict((await db.execute(select(Jurisdiction.code, Jurisdiction.id))).all())
    added = []
    for n in seed_nodes():  # parents come before children
        if n["code"] in have:
            continue
        row = Jurisdiction(code=n["code"], name=n["name"], level=n["level"], path=n["path"],
                           aliases=sorted({a.lower() for a in n["aliases"]}),
                           parent_id=have.get(n["parent_code"]) if n["parent_code"] else None)
        db.add(row)
        await db.flush()
        have[n["code"]] = row.id
        added.append(n["code"])
    return added


async def attach_unplaced_bills(db) -> tuple[int, list[str]]:
    """Set jurisdiction_id on every bill that has none, from its (region, state) code. Ingestion paths
    insert rows without it (OpenStates, city imports, most importers), and until backfill_jurisdictions.py
    next ran those rows were invisible to place-scoped research and to the tier filter. Run nightly
    after ingestion. Returns (rows attached, codes that have no node). Caller commits."""
    from sqlalchemy import select, update

    from app.models import Bill, Jurisdiction

    pairs = (await db.execute(
        select(Bill.region, Bill.state).where(Bill.jurisdiction_id.is_(None)).group_by(Bill.region, Bill.state)
    )).all()
    if not pairs:
        return 0, []
    ids = dict((await db.execute(select(Jurisdiction.code, Jurisdiction.id))).all())
    attached, missing = 0, []
    for region, state in pairs:
        code = jurisdiction_code(region, state)
        jid = ids.get(code)
        if jid is None:
            missing.append(code)
            continue
        cond = [Bill.jurisdiction_id.is_(None), Bill.region == region]
        cond.append(Bill.state.is_(None) if state is None else Bill.state == state)
        res = await db.execute(update(Bill).where(*cond).values(jurisdiction_id=jid))
        attached += res.rowcount or 0
    return attached, sorted(set(missing))


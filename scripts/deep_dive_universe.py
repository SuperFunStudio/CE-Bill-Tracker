"""The jurisdiction checklist every product and material deep dive must clear.

A deep dive is done only when every jurisdiction here has a verdict for the product: the rules apply,
they don't, or we couldn't tell (with what we tried). Two layers:

1. BASELINE: every region prod already holds a circular-economy law for, plus every sub-national unit
   (US state, Canadian province, Australian state, UK nation) prod holds one for. This is read from prod
   at run time by deep_dive_inventory.py, so a newly ingested country joins the checklist automatically.
2. ADDITIONS (below): jurisdictions with packaging or single-use rules that prod does not hold yet. They
   are on the list so research checks them instead of only checking where our data already is.

Every entry carries a continent, so the inventory can show how evenly the checking was spread. The
point of the checklist is to stop the research leaning on the US and the EU just because that is where
English sources and our own data are thickest.
"""

CONTINENT = {
    # Europe
    **{c: "Europe" for c in (
        "EU AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE "
        "UK NO CH IS TR RS UA MK AL BA ME MD GE RU BY").split()},
    # North America
    **{c: "North America" for c in ("US", "CA", "MX")},
    # Latin America and the Caribbean (MX is counted with North America)
    **{c: "Latin America" for c in "BR AR CL CO PE EC UY PY BO VE CR PA GT HN SV NI DO JM TT BB BS BZ".split()},
    # Asia and the Middle East
    **{c: "Asia" for c in "CN JP KR TW IN ID MY TH VN PH SG LK BD PK KH LA MM NP MN KZ UZ".split()},
    **{c: "Middle East" for c in "SA AE IL QA OM KW BH JO LB".split()},
    # Africa
    **{c: "Africa" for c in "ZA KE NG GH RW TZ UG ET SN CI CM EG MA TN DZ ZM ZW MW MZ BW NA MU SC".split()},
    # Oceania
    **{c: "Oceania" for c in "AU NZ FJ PG WS VU".split()},
}

# Jurisdictions to check even when prod holds nothing for them. Keys use prod's conventions:
# a country is its ISO code (UK for the United Kingdom); a sub-national unit is "<country>-<unit>".
ADDITIONS = {
    # Europe beyond prod's current set
    "IS": "Iceland", "RS": "Serbia", "UA": "Ukraine", "MK": "North Macedonia", "GE": "Georgia",
    "MD": "Moldova", "BA": "Bosnia and Herzegovina", "AL": "Albania", "ME": "Montenegro",
    # Canada: provinces run packaging EPR, not the federal level
    "CA-ON": "Ontario", "CA-BC": "British Columbia", "CA-QC": "Quebec", "CA-AB": "Alberta",
    "CA-SK": "Saskatchewan", "CA-MB": "Manitoba", "CA-NB": "New Brunswick", "CA-NS": "Nova Scotia",
    "CA-PE": "Prince Edward Island", "CA-NL": "Newfoundland and Labrador",
    # US states with packaging, foam or single-use laws that prod may lack
    "US-CA": "California", "US-OR": "Oregon", "US-CO": "Colorado", "US-MN": "Minnesota",
    "US-MD": "Maryland", "US-ME": "Maine", "US-WA": "Washington", "US-NJ": "New Jersey",
    "US-NY": "New York", "US-VT": "Vermont", "US-RI": "Rhode Island", "US-DE": "Delaware",
    "US-CT": "Connecticut", "US-DC": "District of Columbia", "US-VA": "Virginia", "US-IL": "Illinois",
    "US-HI": "Hawaii", "US-MA": "Massachusetts",
    # Latin America
    "AR": "Argentina", "PY": "Paraguay", "BO": "Bolivia", "CR": "Costa Rica", "PA": "Panama",
    "GT": "Guatemala", "HN": "Honduras", "SV": "El Salvador", "DO": "Dominican Republic",
    "JM": "Jamaica", "TT": "Trinidad and Tobago", "BS": "Bahamas", "BZ": "Belize", "MX": "Mexico",
    # Asia
    "SG": "Singapore", "LK": "Sri Lanka", "BD": "Bangladesh", "PK": "Pakistan", "KH": "Cambodia",
    "NP": "Nepal", "KZ": "Kazakhstan",
    # Australia: states and territories run the single-use bans
    "AU-NSW": "New South Wales", "AU-VIC": "Victoria", "AU-QLD": "Queensland", "AU-SA": "South Australia",
    "AU-WA": "Western Australia", "AU-TAS": "Tasmania", "AU-ACT": "Australian Capital Territory",
    "AU-NT": "Northern Territory",
    # Middle East
    "SA": "Saudi Arabia", "AE": "United Arab Emirates", "IL": "Israel", "QA": "Qatar", "OM": "Oman",
    "JO": "Jordan",
    # Africa
    "ZA": "South Africa", "NG": "Nigeria", "GH": "Ghana", "TZ": "Tanzania", "UG": "Uganda",
    "ET": "Ethiopia", "SN": "Senegal", "CI": "Côte d'Ivoire", "CM": "Cameroon", "EG": "Egypt",
    "MA": "Morocco", "TN": "Tunisia", "ZW": "Zimbabwe", "MW": "Malawi", "MZ": "Mozambique",
    "BW": "Botswana", "NA": "Namibia", "MU": "Mauritius", "SC": "Seychelles",
    # Oceania
    "NZ": "New Zealand", "FJ": "Fiji", "PG": "Papua New Guinea", "WS": "Samoa", "VU": "Vanuatu",
}


def continent(code: str) -> str:
    return CONTINENT.get(code.split("-")[0], "Other")

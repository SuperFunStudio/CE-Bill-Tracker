"""LinkedIn post cards for the Atlas Circular company page (1080x1350, 4:5 portrait).

Every figure is taken from a live deep-dive page (dashboard-next/src/content/deepDives/*.ts and
the BAG_COVERAGE data in components/deepDive/figures.tsx). Change a fact there first, then here.

The butterfly card is the exception: it reads live counts from the prod API (/bills/butterfly) when it
is built, and its headline is computed from them, so the numbers and the drawing can't disagree.

Run:  python docs/brand/linkedin/posts/build_cards.py            (every card, dark and light)
      python docs/brand/linkedin/posts/build_cards.py butterfly  (just the named cards)
Writes card-<name>.html / card-<name>.png (dark, the original look) and card-<name>-light.* next to
this file, rendering the PNGs at 2x with headless Chrome. Colors are the site tokens
(dashboard-next/src/app/tokens.css): dark = the night theme, light = the day theme.
"""
import json
import pathlib
import re
import subprocess
import sys
import urllib.request

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[3]
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
API = "https://api.atlascircular.com"

THEMES = {
    "dark": dict(BG="#0F1622", SURF="#172131", RULE="#2C3A50", NORULE="#3A475C",
                 INK="#EEF2F7", MUTED="#A3AEBF", SUBTLE="#8D99AC",
                 BLUE="#8C9EFF", ROSE="#F3BCC3", GREEN="#5FC596",
                 TECH="#6F86B8", BIO="#A9C46E", ON_CYCLE="#0F1622",
                 WORDMARK_FILE="wordmark-line-regular-reverse.svg"),
    "light": dict(BG="#FFFFFF", SURF="#F6F7F9", RULE="#E1E4E9", NORULE="#C9CED6",
                  INK="#141A23", MUTED="#535B66", SUBTLE="#646C78",
                  BLUE="#3D5AFE", ROSE="#A3304E", GREEN="#2E8A5F",
                  TECH="#2B3F66", BIO="#5B7530", ON_CYCLE="#FFFFFF",
                  WORDMARK_FILE="wordmark-line-regular.svg"),
}


def set_theme(name: str) -> None:
    """Point the module-level palette (read by every card function at call time) at one theme."""
    g = globals()
    t = THEMES[name]
    g.update({k: v for k, v in t.items() if k != "WORDMARK_FILE"})
    g["WORDMARK"] = (ROOT / "dashboard-next/public/brand" / t["WORDMARK_FILE"]).read_text(encoding="utf-8")
    g["CSS"] = make_css()


def make_css() -> str:
    return f"""
@import url('https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wght@8..144,300..700&family=Roboto+Serif:opsz,wght@8..144,200..600&display=block');
*{{box-sizing:border-box}} body{{margin:0;background:{BG}}}
.card{{width:1080px;height:1350px;background:{BG};color:{INK};position:relative;overflow:hidden;
  font-family:'Roboto Flex',sans-serif;padding:76px 80px 0}}
.kick{{font-size:22px;letter-spacing:.14em;text-transform:uppercase;color:{BLUE};font-weight:500}}
.kick span{{color:{SUBTLE}}}
h1{{font-family:'Roboto Serif',serif;font-weight:300;font-size:70px;line-height:1.08;letter-spacing:-.01em;margin:26px 0 0}}
.sub{{font-size:29px;line-height:1.38;color:{MUTED};margin-top:24px;max-width:880px}}
.brand{{display:flex;align-items:center;gap:18px}}
.brand .wm svg{{height:34px;width:auto;display:block}}
.brand .kick{{padding-top:4px}}
.badge{{display:inline-block;font-size:18px;letter-spacing:.1em;text-transform:uppercase;font-weight:600;color:{ROSE};
  border:1.5px solid {ROSE};border-radius:999px;padding:5px 14px;margin-left:14px;vertical-align:3px}}
.serif{{font-family:'Roboto Serif',serif}}
"""


set_theme("dark")


def page(body: str, extra_css: str = "", tag: str = "") -> str:
    """No footer (too small to read in the feed): the wordmark leads the kicker line instead."""
    i, j = body.index("<div class='kick'>"), body.index("</div>") + len("</div>")
    body = f"<div class='brand'><div class='wm'>{WORDMARK}</div>{body[i:j]}</div>" + body[j:]
    return (f"<!doctype html><html><head><meta charset='utf-8'><style>{CSS}{extra_css}</style></head><body>"
            f"<div class='card'>{body}</div></body></html>")


# ---------------------------------------------------------------- 1. cups: the cup calendar
CUP_DATES = [  # (date, place, what, past?)
    ("Jul 3, 2021", "EU", "Foam (EPS) cups banned", True),
    ("Jan 1, 2023", "France, Luxembourg", "Dine-in drinks must come in reusable cups", True),
    ("Jul 1, 2026", "Hungary", "Cups with more than 10% plastic banned", True),
    ("Feb 12, 2027", "EU", "Takeaway outlets must fill the customer's own cup", False),
    ("Feb 12, 2028", "EU", "Takeaway outlets must offer a reusable cup", False),
    ("Feb 12, 2029", "EU", "Foam ban extends to extruded polystyrene (XPS)", False),
    ("Jan 1, 2030", "EU and France", "Single-use plastic packaging banned for dine-in. France requires plastic-free cups.", False),
]


def card_cups() -> str:
    rows, y0, step = [], 0, 104
    for i, (d, place, what, past) in enumerate(CUP_DATES):
        top = y0 + i * step + (46 if not past else 0)  # gap for the "today" marker
        col = SUBTLE if past else INK
        dot = (f"<div class='dot' style='top:{top + 12}px;background:{RULE};border-color:{SUBTLE}'></div>" if past
               else f"<div class='dot' style='top:{top + 12}px;background:{ROSE if i == len(CUP_DATES) - 1 else BLUE};border-color:transparent'></div>")
        rows.append(
            f"{dot}<div class='d' style='top:{top}px;color:{col}'>{d}</div>"
            f"<div class='w' style='top:{top}px'><div class='pl' style='color:{SUBTLE if past else BLUE}'>{place}</div>"
            f"<div class='tx' style='color:{MUTED if past else INK}'>{what}</div></div>")
    today = 3 * step + 2
    rows.append(f"<div class='today' style='top:{today}px'><span>Today</span></div>")
    css = f"""
    .tl{{position:absolute;left:80px;right:80px;top:450px;height:800px}}
    .line{{position:absolute;left:262px;top:10px;bottom:56px;width:2px;background:{RULE}}}
    .dot{{position:absolute;left:254px;width:18px;height:18px;border-radius:50%;border:2px solid}}
    .d{{position:absolute;left:0;width:228px;text-align:right;font-family:'Roboto Serif',serif;font-size:29px;font-weight:400}}
    .w{{position:absolute;left:302px;right:0}}
    .pl{{font-size:19px;letter-spacing:.1em;text-transform:uppercase;font-weight:600}}
    .tx{{font-size:28px;line-height:1.28;margin-top:4px}}
    .today{{position:absolute;left:0;right:0;height:2px;border-top:2px dashed {ROSE};opacity:.9}}
    .today span{{position:absolute;left:0;top:-15px;background:{BG};padding-right:12px;font-size:19px;letter-spacing:.12em;
      text-transform:uppercase;color:{ROSE};font-weight:600}}
    """
    body = (f"<div class='kick'>Deep dive <span>·</span> Cups</div>"
            f"<h1>The EU banned foam cups in 2021. Reuse is next.</h1>"
            f"<div class='sub'>135 of 200 jurisdictions regulate cups. From Feb 12, 2027, every EU takeaway outlet must fill your own cup.</div>"
            f"<div class='tl'><div class='line'></div>{''.join(rows)}</div>")
    return page(body, css, "Rules on cups, by region · atlascircular.com")


# ---------------------------------------------------------------- 2. electronics: three ways to draw scope
SCOPE_MODELS = [
    ("Open scope", "Anything with a plug or a battery, minus named exclusions",
     ["EU", "UK", "Norway", "Türkiye", "South Korea", "Chile", "Uruguay", "Dominican Republic", "South Africa", "Israel", "Western Balkans"],
     "Phones: in"),
    ("Closed list", "Only the products the law names",
     ["Most US states", "Japan", "Taiwan", "Cambodia", "Kazakhstan", "Singapore", "Brazil", "Australia (national scheme)"],
     "Phones: out in most US states and Australia's scheme"),
    ("Categories", "A fixed set of categories with product examples",
     ["India (106 items)", "China (14-product catalog)", "Colombia", "Peru", "Nigeria", "Bangladesh"],
     "Phones: in under India's list"),
]


def card_electronics() -> str:
    bands = []
    for name, rule, markets, phones in SCOPE_MODELS:
        chips = "".join(f"<span class='chip'>{m}</span>" for m in markets)
        bands.append(f"<div class='band'><div class='bh'><div class='bn serif'>{name}</div><div class='ph'>{phones}</div></div>"
                     f"<div class='br'>{rule}</div><div class='chips'>{chips}</div></div>")
    css = f"""
    .bands{{margin-top:44px;display:flex;flex-direction:column;gap:22px}}
    .band{{background:{SURF};border-radius:14px;padding:26px 30px 28px;border-left:5px solid {BLUE}}}
    .bh{{display:flex;justify-content:space-between;align-items:baseline;gap:20px}}
    .bn{{font-size:40px;font-weight:400}}
    .ph{{font-size:19px;color:{ROSE};font-weight:600;text-align:right;max-width:430px;line-height:1.3}}
    .br{{font-size:24px;color:{MUTED};margin-top:6px}}
    .chips{{margin-top:16px;display:flex;flex-wrap:wrap;gap:9px}}
    .chip{{font-size:20px;padding:6px 14px;border-radius:999px;border:1.5px solid {RULE};color:{INK}}}
    """
    body = (f"<div class='kick'>Deep dive <span>·</span> Electronics</div>"
            f"<h1 style='font-size:58px'>Sell a phone in London and it’s regulated e-waste. Sell it in most US states and it isn’t.</h1>"
            f"<div class='sub' style='font-size:27px'>189 jurisdictions. Three ways to decide what a take-back law covers.</div>"
            f"<div class='bands'>{''.join(bands)}</div>")
    return page(body, css, "Covered products, market by market · atlascircular.com")


# ---------------------------------------------------------------- 3. transit: 40% reusable by 2030
TRANSIT_DATES = [("Jan 1, 2027", "France", "Starts billing B2B packaging"),
                 ("Jan 1, 2028", "Germany", "Suppliers need ZSVR authorization"),
                 ("Jan 1, 2030", "EU", "40% reusable. 100% inside one company or country")]


def card_transit() -> str:
    wood, plastic, maxw = 9.00, 281.84, 880
    dates = "".join(
        f"<div class='td'><div class='tdd serif'>{d}</div><div class='tdp'>{p}</div><div class='tdw'>{w}</div></div>"
        for d, p, w in TRANSIT_DATES)
    css = f"""
    .hero{{display:flex;align-items:flex-end;gap:34px;margin-top:14px}}
    .big{{font-family:'Roboto Serif',serif;font-weight:200;font-size:200px;line-height:.82;color:{BLUE};letter-spacing:-.03em}}
    .bigt{{font-size:31px;line-height:1.32;color:{INK};padding-bottom:10px}}
    .bigt b{{font-weight:600}}
    .sec{{margin-top:84px;font-size:19px;letter-spacing:.12em;text-transform:uppercase;color:{SUBTLE};font-weight:600}}
    .bar{{margin-top:20px;display:flex;align-items:center;gap:20px}}
    .bl{{width:110px;font-size:25px;color:{MUTED}}}
    .bv{{height:40px;border-radius:4px}}
    .bn{{font-family:'Roboto Serif',serif;font-size:28px;white-space:nowrap}}
    .note{{font-size:21px;color:{SUBTLE};margin-top:14px}}
    .tds{{margin-top:22px;display:grid;grid-template-columns:repeat(3,1fr);gap:18px}}
    .td{{border-top:3px solid {BLUE};padding-top:16px}}
    .td:last-child{{border-color:{ROSE}}}
    .tdd{{font-size:29px}} .tdp{{font-size:19px;letter-spacing:.1em;text-transform:uppercase;color:{BLUE};font-weight:600;margin-top:8px}}
    .tdw{{font-size:23px;line-height:1.3;color:{MUTED};margin-top:6px}}
    """
    body = (f"<div class='kick'>Deep dive <span>·</span> Transit packaging</div>"
            f"<h1 style='font-size:62px'>In France, plastic transit packaging pays 31 times the fee of wood.</h1>"
            f"<div class='sec' style='margin-top:44px'>Citeo Pro 2027 fee, per tonne</div>"
            f"<div class='bar'><div class='bl'>Wood</div><div class='bv' style='width:{max(6, wood / plastic * maxw):.0f}px;background:{SUBTLE}'></div><div class='bn'>€9.00</div></div>"
            f"<div class='bar'><div class='bl'>Plastic</div><div class='bv' style='width:{maxw - 140:.0f}px;background:{BLUE}'></div><div class='bn'>€281.84</div></div>"
            f"<div class='sec' style='margin-top:60px'>Then, from Jan 1, 2030</div>"
            f"<div class='hero'><div class='big'>40%</div><div class='bigt'>of EU transit packaging must be <b>reusable</b>. 100% inside one company or one country, with exemptions (PPWR Art. 29).</div></div>"
            f"<div class='sec' style='margin-top:60px'>Dates to watch</div><div class='tds'>{dates}</div>")
    return page(body, css, "200 jurisdictions checked · atlascircular.com")


# ---------------------------------------------------------------- 4. bags: coverage by region
BAG_COVERAGE = [  # (region, applies, partial, no rule, couldn't confirm), from figures.tsx BAG_COVERAGE
    ("US: 50 states, DC, federal", 10, 9, 33, 0), ("Canada and Mexico", 6, 6, 0, 0), ("European Union", 26, 2, 0, 0),
    ("UK, Türkiye and wider Europe", 13, 6, 0, 0), ("Middle East", 7, 0, 1, 1), ("Africa", 14, 9, 0, 0),
    ("Asia", 8, 11, 2, 0), ("Latin America and Caribbean", 12, 3, 6, 1), ("Oceania", 12, 1, 1, 0)]


def card_bags() -> str:
    rows = sorted(BAG_COVERAGE, key=lambda r: -(r[1] + r[2]) / sum(r[1:]))
    total = sum(sum(r[1:]) for r in rows)
    ruled = sum(r[1] + r[2] for r in rows)
    assert (total, ruled) == (200, 155), (total, ruled)
    span = 560
    out = []
    for name, a, p, n, u in rows:
        tot = a + p + n + u
        segs = "".join(f"<div style='flex:{v} 1 0;background:{c};opacity:{o}'></div>"
                       for v, c, o in ((a, BLUE, 1), (p, BLUE, .42), (n, NORULE, 1), (u, RULE, 1)) if v)
        hl = name.startswith("US")
        out.append(f"<div class='row'><div class='rn' style='color:{ROSE if hl else INK}'>{name}</div>"
                   f"<div class='rb'>{segs}</div><div class='rc' style='color:{ROSE if hl else MUTED}'>{a + p} of {tot}</div></div>")
    legend = "".join(f"<span><i style='background:{c};opacity:{o}'></i>{t}</span>"
                     for t, c, o in (("Rule applies", BLUE, 1), ("Applies in part", BLUE, .42), ("No rule", NORULE, 1), ("Couldn't confirm", RULE, 1)))
    css = f"""
    .leg{{margin-top:40px;display:flex;gap:28px;font-size:20px;color:{MUTED}}}
    .leg i{{display:inline-block;width:18px;height:18px;border-radius:3px;margin-right:9px;vertical-align:-2px}}
    .rows{{margin-top:34px;display:flex;flex-direction:column;gap:27px}}
    .row{{display:flex;align-items:center}}
    .rn{{flex:none;width:290px;font-size:23px;line-height:1.15;padding-right:16px}}
    .rb{{display:flex;height:46px;flex:none;width:{span - 75}px;border-radius:4px;overflow:hidden;gap:2px}}
    .rc{{flex:none;width:130px;text-align:right;margin-left:10px;font-size:23px;font-family:'Roboto Serif',serif;white-space:nowrap}}
    """
    body = (f"<div class='kick'>Deep dive <span>·</span> Carryout bags</div>"
            f"<h1 style='font-size:60px;line-height:1.12'>155 of 200 markets regulate bags.<br>The US is the outlier.</h1>"
            f"<div class='sub'>Every market we tracked in Europe, Africa, Canada and Mexico has a bag rule on the books, full or partial. Only 18 of 50 US states do.</div>"
            f"<div class='leg'>{legend}</div><div class='rows'>{''.join(out)}</div>")
    return page(body, css, "Jurisdictions with a bag rule, by region · atlascircular.com")


# ---------------------------------------------------------------- 5. intro: grid of products covered
ICONS = {
    "cup": "<path d='M14 18h36l-4 38a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4z'/><path d='M11 12h42v6H11z'/><path d='M17 30h30'/>",
    "bag": "<path d='M12 22h40l-3 36H15z'/><path d='M23 22v-6a9 9 0 0 1 18 0v6'/>",
    "pallet": "<path d='M8 44h48M8 52h48M12 44v8M30 44v8M52 44v8'/><path d='M14 16h36v26H14z'/><path d='M14 26c12 3 24 3 36 0M14 34c12 3 24 3 36 0'/>",
    "laptop": "<path d='M14 16h36v26H14z'/><path d='M6 48h52l-4 6H10z'/>",
}
TILES = [
    ("cup", "Cups", "Single-use and reusable", "135 of 200", "jurisdictions regulate cups", "Oregon: 1 to 1.8¢ a cup. Some German cities: €0.50."),
    ("bag", "Carryout bags", "Film, paper, compostable", "155 of 200", "jurisdictions regulate bags", "The outlier: only 18 of 50 US states"),
    ("pallet", "Transit packaging", "Pallets, drums, stretch wrap", "40%", "of EU transit packaging reusable by 2030", "France: plastic pays 31× the fee of wood"),
    ("laptop", "Electronics", "TVs to vapes and e-bikes", "189", "jurisdictions checked", "A phone is e-waste in London, not in most US states"),
]


def card_intro() -> str:
    tiles = "".join(
        f"<div class='tile'><svg viewBox='0 0 64 64' class='ic'>{ICONS[ic]}</svg>"
        f"<div class='tn serif'>{name}</div><div class='ts'>{sub}</div>"
        f"<div class='tnum serif'>{num}</div><div class='tl'>{lab}</div><div class='th'>{hook}</div></div>"
        for ic, name, sub, num, lab, hook in TILES)
    css = f"""
    .grid{{margin-top:40px;display:grid;grid-template-columns:1fr 1fr;gap:22px}}
    .tile{{background:{SURF};border-radius:16px;padding:26px 30px 24px;height:372px;position:relative}}
    .ic{{width:58px;height:58px;fill:none;stroke:{BLUE};stroke-width:2.6;stroke-linejoin:round;stroke-linecap:round}}
    .tn{{font-size:34px;margin-top:12px}} .ts{{font-size:20px;color:{SUBTLE};margin-top:4px}}
    .tnum{{font-size:54px;font-weight:300;color:{BLUE};margin-top:20px;line-height:1}}
    .tl{{font-size:20px;color:{MUTED};margin-top:6px}}
    .th{{font-size:21px;color:{INK};margin-top:16px;line-height:1.3;border-top:1.5px solid {RULE};padding-top:14px}}
    """
    body = (f"<div class='kick'>Product deep dives</div>"
            f"<h1>One product. Every market. Every rule linked to the law.</h1>"
            f"<div class='sub' style='font-size:27px'>Four deep dives, 189 to 200 jurisdictions each. Every ban, fee and deadline.</div>"
            f"<div class='grid'>{tiles}</div>")
    return page(body, css, "atlascircular.com/deep-dives")


# ---------------------------------------------------------------- 6. EU Circular Economy Act explainer
# UK: PackUK 2026/27 confirmed fees (red = 1.2x amber), schedule 1.2 -> 1.6 -> 2.0 by 2028/29; PackUK's Nov 2026
# draft would bring 2.0x forward to 2027/28. EU: PPWR grade C (70%) floor from 2030; fees follow grades ~18 months
# after they're set in 2028. The Act is a DRAFT (reported for the College on Dec 15, 2026): re-check before posting.
def card_cea() -> str:
    rows = [("UK", "1.2× → 2×", "Red-rated packaging vs the amber fee, 2026/27 to 2028/29"),
            ("EU", "Fees by grade", "Packaging fees must follow recyclability grades, about 18 months after they're set in 2028 (PPWR)"),
            ("EU", "Grade C", "Packaging below 70% recyclable can't be sold from 2030 (PPWR)")]
    adds = [("Beyond packaging", "Design-based fees for textiles, electronics and batteries"),
            ("Fee powers", "New Commission powers over producer fees"),
            ("Scrap exports", "New Commission powers over scrap metal exports")]
    tbl = "".join(f"<div class='r'><div class='rp'>{a}</div><div class='rv serif'>{b}</div><div class='rt'>{c}</div></div>" for a, b, c in rows)
    cols = "".join(f"<div class='c'><div class='ch serif'>{a}</div><div class='ct'>{b}</div></div>" for a, b in adds)
    css = f"""
    .hero{{display:flex;align-items:center;gap:34px;margin-top:48px}}
    .big{{font-family:'Roboto Serif',serif;font-weight:200;font-size:230px;line-height:.9;color:{BLUE}}}
    .bigt{{font-size:28px;line-height:1.34;color:{INK}}} .bigt b{{font-weight:600}}
    .bign{{font-size:20px;color:{SUBTLE};margin-top:10px;line-height:1.35}}
    .sec{{margin-top:64px;font-size:19px;letter-spacing:.12em;text-transform:uppercase;color:{SUBTLE};font-weight:600}}
    .r{{display:grid;grid-template-columns:70px 250px 1fr;gap:18px;align-items:baseline;padding:22px 0;border-bottom:1.5px solid {RULE}}}
    .rp{{font-size:22px;color:{MUTED}}} .rv{{font-size:32px}} .rt{{font-size:21px;color:{MUTED};line-height:1.32}}
    .cs{{margin-top:18px;display:grid;grid-template-columns:repeat(3,1fr);gap:18px}}
    .c{{border-top:3px solid {ROSE};padding-top:14px}}
    .ch{{font-size:27px}} .ct{{font-size:21px;color:{MUTED};margin-top:6px;line-height:1.3}}
    """
    body = (f"<div class='kick'>Explains <span>·</span> EU Circular Economy Act</div>"
            f"<h1 style='font-size:64px'>Bad design already costs more.</h1>"
            f"<div class='hero'><div class='big'>2×</div><div><div class='bigt'>the amber fee for <b>red-rated</b> packaging in the UK by 2028/29. It's 1.2× in 2026/27.</div>"
            f"<div class='bign'>PackUK's draft would bring 2× forward to 2027/28.</div></div></div>"
            f"<div class='sec'>Already law</div>{tbl}"
            f"<div class='sec' style='margin-top:70px'>What the draft Act would add<span class='badge'>Draft · not adopted</span></div>"
            f"<div class='cs'>{cols}</div>")
    return page(body, css)


# ---------------------------------------------------------------- 7. the butterfly: where the law sits
# Geometry is the site's ButterflyDiagram (dashboard-next/src/components/insights/ButterflyDiagram.tsx),
# with three card-only changes so it reads in a feed: bigger labels without the sub-lines, circles sized
# by count (the story is the size gap), and Biogas (out of scope) left off. Regeneration's label moves
# below its circle so the drawing can be cropped tighter.
BF_NODES = [  # id, wing, x, y, label, side, icon
    ("recycle", "tech", 1107.1, 213.6, "Recycle", "right", "recycle"),
    ("content", "tech", 885.5, 75.3, "Recycled content", "right", "package-plus"),
    ("refurb", "tech", 1047.4, 314.7, "Refurbish /\nremanufacture", "right", "hammer"),
    ("reuse", "tech", 971.9, 410.2, "Reuse", "right", "repeat"),
    ("maintain", "tech", 817.7, 511.0, "Repair /\nmaintain", "right", "wrench"),
    ("share", "tech", 860, 352, "Share", "above", "share-2"),
    ("collect", "tech", 714, 630, "Take-back", "right", "truck"),
    ("leak", "tech", 650, 712, "Disposal bans", "right", "trash-2"),
    ("farm", "bio", 343.5, 103.1, "Farming", "above", "wheat"),
    ("regen", "bio", 185.0, 350.8, "Regeneration", "below", "earth"),
    ("compost", "bio", 295.4, 498.1, "Composting", "below", "sprout"),
    ("extract", "bio", 334.9, 369.8, "Biochemical\nfeedstock", "right", "flask-conical"),
    ("cascade", "bio", 478, 486, "Cascades", "above", "layers"),
]
BF_BOXES = [(46, "Parts manufacturer", "parts", "chemical restrictions", "factory"),
            (136, "Product manufacturer", "design", "design rules", "package"),
            (226, "Service provider", "service", "labeling rules", "store")]


def _icons() -> dict[str, str]:
    src = (ROOT / "dashboard-next/src/components/insights/butterflyIcons.ts").read_text(encoding="utf-8")
    return {k: v.replace('\\"', '"') for k, v in re.findall(r'"([\w-]+)":\s*"((?:[^"\\]|\\.)*)"', src)}


def butterfly_counts() -> dict:
    with urllib.request.urlopen(f"{API}/bills/butterfly?status=enacted", timeout=30) as r:
        return json.load(r)


def butterfly_svg(steps: dict[str, int]) -> str:
    icons = _icons()
    wing = {"tech": TECH, "bio": BIO}
    base, con, usr, user = 568, (590, 440), (710, 440), (650, 440, 62)
    biggest = max(steps.get(n[0], 0) for n in BF_NODES)
    rad = lambda n: 20 + 42 * (n / biggest) ** 0.5 if n else 26  # noqa: E731
    out = []
    m = lambda w: f"url(#ar-{w})"  # noqa: E731
    line = lambda d, w, sw=3.5, arrow=True: (  # noqa: E731
        f"<path d='{d}' fill='none' stroke='{wing[w]}' stroke-width='{sw}'{f' marker-end={chr(39)}{m(w)}{chr(39)}' if arrow else ''}/>")

    def icon(name, cx, cy, size, color):
        return (f"<svg x='{cx - size / 2:.1f}' y='{cy - size / 2:.1f}' width='{size:.1f}' height='{size:.1f}' viewBox='0 0 24 24' "
                f"fill='none' stroke='{color}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>{icons[name]}</svg>")

    loop = lambda x0, y_in, x_in, rx, sweep: f"M {x0} {base} A {rx} {(base - y_in) / 2} 0 0 {sweep} {x_in} {y_in}"  # noqa: E731
    defs = "".join(f"<marker id='ar-{w}' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'>"
                   f"<path d='M0,0 L10,5 L0,10 z' fill='{c}'/></marker>" for w, c in wing.items())
    defs += (f"<pattern id='hatch' width='7' height='7' patternUnits='userSpaceOnUse' patternTransform='rotate(45)'>"
             f"<rect width='7' height='7' fill='{BG}'/><line x1='0' y1='0' x2='0' y2='7' stroke='{SUBTLE}' stroke-width='2'/></pattern>")
    out.append(f"<path d='M 440 740 Q 650 640 860 740' fill='none' stroke='{SUBTLE}' stroke-dasharray='2 4'/>")
    out += [line(f"M {con[0]} {base} V 680", "bio", 2.5), line(f"M {usr[0]} {base} V 680", "tech", 2.5)]
    out += [line(loop(usr[0], 60, 784, 390, 0), "tech"), line(loop(usr[0], 150, 784, 305, 0), "tech"),
            line(loop(usr[0], 240, 784, 222, 0), "tech"), line(loop(con[0], 60, 516, 370, 1), "bio"),
            line(loop(con[0], 176, 516, 215, 1), "bio"),
            line(f"M {usr[0] + 20} {base} A 95 70 0 1 0 {user[0] + user[2] + 4} {user[1] - 14}", "tech"),
            line(f"M {usr[0]} {user[1]} V {base}", "tech", 2.5, False), line(f"M {con[0]} {user[1]} V {base}", "bio", 2.5, False)]
    out += [line(f"M {con[0] + 42} {base} A {rr} {rr + 6} 0 0 1 {user[0] - user[2] - 2} {user[1] + 22 - i * 4}", "bio", 2.2)
            for i, rr in enumerate((28, 44, 60))]
    out.append(line(f"M 842 370 Q 780 380 {user[0] + 54} {user[1] - 38}", "tech", 2.2))

    lab = (f"font-family:Roboto Flex,sans-serif;font-size:19px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;"
           f"fill:{INK};paint-order:stroke;stroke:{BG};stroke-width:6px;stroke-linejoin:round")
    bx, bw, bh = 500, 300, 56
    for i, (y, title, sid, caption, ic) in enumerate(BF_BOXES):
        n = steps.get(sid)
        empty = n == 0
        out.append(f"<rect x='{bx}' y='{y}' width='{bw}' height='{bh}' rx='28' fill='{BG}' stroke='{SUBTLE if empty else RULE}' "
                   f"stroke-width='{1.5 if empty else 1.5}'{' stroke-dasharray=' + chr(39) + '4 4' + chr(39) if empty else ''}/>")
        out.append(icon(ic, bx + 26, y + bh / 2, 22, MUTED))
        out.append(f"<text x='{bx + bw / 2 + 12}' y='{y + 24}' text-anchor='middle' style='font-family:Roboto Flex,sans-serif;font-size:16px;"
                   f"font-weight:600;letter-spacing:.06em;text-transform:uppercase;fill:{INK}'>{title}</text>")
        # The product-design step is new (2026-12-15); until the API serves it, the box names it without a count.
        num = f"<tspan style='font-weight:700;fill:{INK}'>{n:,}</tspan> " if n is not None else ""
        out.append(f"<text x='{bx + bw / 2 + 12}' y='{y + 44}' text-anchor='middle' style='font-family:Roboto Flex,sans-serif;"
                   f"font-size:15px;fill:{MUTED}'>{num}{caption}</text>")
        if i < len(BF_BOXES) - 1:
            out += [line(f"M 600 {y + bh} V {BF_BOXES[i + 1][0] - 3}", "bio", 2.5), line(f"M 700 {y + bh} V {BF_BOXES[i + 1][0] - 3}", "tech", 2.5)]
    out += [line("M 600 282 V 399", "bio", 2.5), line("M 700 282 V 399", "tech", 2.5)]

    ux, uy, ur = user
    out.append(f"<path d='M {ux} {uy - ur} A {ur} {ur} 0 0 0 {ux} {uy + ur} Z' fill='{BIO}'/>"
               f"<path d='M {ux} {uy - ur} A {ur} {ur} 0 0 1 {ux} {uy + ur} Z' fill='{TECH}'/>")
    out.append(icon("user", ux, uy - 13, 38, ON_CYCLE))
    out.append(f"<text x='{ux}' y='{uy + 30}' text-anchor='middle' style='font-family:Roboto Flex,sans-serif;font-size:15px;font-weight:600;"
               f"letter-spacing:.08em;fill:{ON_CYCLE}'>USER</text>")

    for sid, w, x, y, label, side, ic in BF_NODES:
        n = steps.get(sid, 0)
        r = rad(n)
        col = wing[w]
        if n:
            out.append(f"<circle cx='{x}' cy='{y}' r='{r:.1f}' fill='{col}'/>")
            fs = max(16, r * 0.5)
            if r >= 36:
                out.append(icon(ic, x, y - r * 0.32, r * 0.46, ON_CYCLE))
            out.append(f"<text x='{x}' y='{y + (r * 0.5 if r >= 36 else fs * 0.36):.1f}' text-anchor='middle' style='font-family:Roboto Serif,serif;"
                       f"font-weight:600;font-size:{fs:.1f}px;fill:{ON_CYCLE}'>{n:,}</text>")
        else:
            out.append(f"<circle cx='{x}' cy='{y}' r='{r}' fill='url(#hatch)' stroke='{col}' stroke-width='2.5'/>")
            out.append(f"<text x='{x}' y='{y + 7}' text-anchor='middle' style='font-family:Roboto Serif,serif;font-weight:600;font-size:20px;"
                       f"fill:{INK};paint-order:stroke;stroke:{BG};stroke-width:5px'>0</text>")
        lines = label.split("\n")
        dx = r + 10 if side == "right" else 0
        anchor = "start" if side == "right" else "middle"
        ly = (y + r + 24 if side == "below" else y - r - 12 - (len(lines) - 1) * 21 if side == "above"
              else y - (len(lines) - 1) * 10.5 + 7)
        out += [f"<text x='{x + dx:.1f}' y='{ly + k * 21:.1f}' text-anchor='{anchor}' style='{lab}'>{ln}</text>" for k, ln in enumerate(lines)]
    return (f"<svg viewBox='105 10 1200 745' width='1000' xmlns='http://www.w3.org/2000/svg'><defs>{defs}</defs>{''.join(out)}</svg>")


def card_butterfly() -> str:
    data = butterfly_counts()
    s, total = data["steps"], data["total"]
    take_back, repair, reuse, share = s.get("collect", 0), s.get("maintain", 0), s.get("reuse", 0), s.get("share", 0)
    # The copy's claims, checked against the live counts: take-back leads, the inner loops trail, sharing is empty.
    assert take_back == max(s.get(n[0], 0) for n in BF_NODES), "take-back is no longer the busiest step"
    assert repair < s.get("recycle", 0) and reuse < s.get("recycle", 0) and share == 0, "the inner-loop contrast no longer holds"
    css = f"""
    .fig{{margin:72px -40px 0}} .fig svg{{display:block;width:1000px;height:auto}}
    .leg{{display:flex;flex-wrap:wrap;gap:12px 30px;font-size:22px;color:{MUTED};margin-top:52px}}
    .leg i{{display:inline-block;width:18px;height:18px;border-radius:50%;margin-right:9px;vertical-align:-2px}}
    """
    legend = (f"<span><i style='background:{TECH}'></i>Technical cycle</span><span><i style='background:{BIO}'></i>Biological cycle</span>"
              f"<span>Bigger circle, more measures</span>")
    body = (f"<div class='kick'>Explains <span>·</span> Circular economy law</div>"
            f"<h1 style='font-size:62px'>{take_back:,} measures cover take-back. {repair:,} cover repair.</h1>"
            f"<div class='sub' style='font-size:27px'>{total:,} measures in force, mapped to the Ellen MacArthur Foundation’s butterfly. "
            f"The inner loops get the least law. Not one covers sharing.</div>"
            f"<div class='fig'>{butterfly_svg(s)}</div><div class='leg'>{legend}</div>")
    return page(body, css)


CARDS = {"intro": card_intro, "cups": card_cups, "bags": card_bags, "transit": card_transit, "electronics": card_electronics,
         "cea": card_cea, "butterfly": card_butterfly}

if __name__ == "__main__":
    names = sys.argv[1:] or list(CARDS)
    for theme in THEMES:
        set_theme(theme)
        suffix = "" if theme == "dark" else f"-{theme}"
        for name in names:
            html = HERE / f"card-{name}{suffix}.html"
            png = HERE / f"card-{name}{suffix}.png"
            html.write_text(CARDS[name](), encoding="utf-8")
            subprocess.run([CHROME, "--headless=new", "--hide-scrollbars", "--force-device-scale-factor=2",
                            "--window-size=1080,1350", "--virtual-time-budget=10000", f"--screenshot={png}",
                            html.as_uri()], check=True, capture_output=True)
            print("wrote", png.name)

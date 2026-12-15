"""LinkedIn post cards for the Atlas Circular company page (1080x1350, 4:5 portrait).

Every figure is taken from a live deep-dive page (dashboard-next/src/content/deepDives/*.ts and
the BAG_COVERAGE data in components/deepDive/figures.tsx). Change a fact there first, then here.

Run:  python docs/brand/linkedin/posts/build_cards.py
Writes card-*.html next to this file and renders card-*.png (2x) with headless Chrome.
"""
import pathlib
import subprocess

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[3]
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
WORDMARK = (ROOT / "dashboard-next/public/brand/wordmark-line-regular-reverse.svg").read_text(encoding="utf-8")

BG, SURF, RULE = "#0F1622", "#172131", "#2C3A50"
INK, MUTED, SUBTLE = "#EEF2F7", "#A3AEBF", "#8D99AC"
BLUE, ROSE, GREEN = "#8C9EFF", "#F3BCC3", "#5FC596"

CSS = f"""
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
                       for v, c, o in ((a, BLUE, 1), (p, BLUE, .42), (n, "#3A475C", 1), (u, RULE, 1)) if v)
        hl = name.startswith("US")
        out.append(f"<div class='row'><div class='rn' style='color:{ROSE if hl else INK}'>{name}</div>"
                   f"<div class='rb'>{segs}</div><div class='rc' style='color:{ROSE if hl else MUTED}'>{a + p} of {tot}</div></div>")
    legend = "".join(f"<span><i style='background:{c};opacity:{o}'></i>{t}</span>"
                     for t, c, o in (("Rule applies", BLUE, 1), ("Applies in part", BLUE, .42), ("No rule", "#3A475C", 1), ("Couldn't confirm", RULE, 1)))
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


CARDS = {"intro": card_intro, "cups": card_cups, "bags": card_bags, "transit": card_transit, "electronics": card_electronics, "cea": card_cea}

if __name__ == "__main__":
    for name, fn in CARDS.items():
        html = HERE / f"card-{name}.html"
        png = HERE / f"card-{name}.png"
        html.write_text(fn(), encoding="utf-8")
        subprocess.run([CHROME, "--headless=new", "--hide-scrollbars", "--force-device-scale-factor=2",
                        "--window-size=1080,1350", "--virtual-time-budget=10000", f"--screenshot={png}",
                        html.as_uri()], check=True, capture_output=True)
        print("wrote", png.name)

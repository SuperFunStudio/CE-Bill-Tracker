"""Build the Atlas Circular logo files from Roboto Serif outlines.

The logo is type, with one custom letter: the A has no crossbar (a Λ), and in the monogram a C
turned 90° clockwise arches across it where the crossbar was. Everything is outlined, so no file
depends on a font being installed.

Outputs
  public/brand/*.svg                          standalone files (ink #141A23, plus white "-reverse" copies)
  src/app/icon.svg                            browser-tab icon (monogram; follows the OS light/dark setting)
  src/components/brand/BrandMarks.tsx         inline React marks (currentColor), generated — don't edit

Run (needs network for the font fetch):
  pip install fonttools uharfbuzz
  python scripts/brand/build_logo.py

Roboto Serif draws the A's crossbar as its own contour, so "removing the crossbar" means dropping
that contour. The script stops if a future version of the font draws the A differently.
"""
from __future__ import annotations

import io
import re
import urllib.parse
import urllib.request
from pathlib import Path

import uharfbuzz as hb
from fontTools.misc.transform import Transform
from fontTools.pens.boundsPen import ControlBoundsPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[2]
INK = "#141A23"
INK_DARK = "#E8ECF2"
TEXT = "Atlas Circular"

# ExtraLight (the nav wordmark) and SemiBold (the tab icon) use a small optical size, which keeps strokes
# sturdier at nav size; Light uses the display optical size for large artwork.
CUTS = {
    "extralight": {"opsz": 28, "wght": 200},
    "light": {"opsz": 144, "wght": 300},
    "semibold": {"opsz": 28, "wght": 600},
}


def fetch_font(opsz: int, wght: int) -> bytes:
    """Static Roboto Serif instance, subset to the logo's letters, from the Google Fonts CSS API."""
    q = urllib.parse.urlencode({"family": f"Roboto Serif:opsz,wght@{opsz},{wght}", "text": TEXT})
    # A bare User-Agent gets TrueType URLs back (browsers get woff2).
    req = urllib.request.Request(f"https://fonts.googleapis.com/css2?{q}", headers={"User-Agent": "logo-build"})
    css = urllib.request.urlopen(req, timeout=30).read().decode()
    url = re.search(r"url\((https://[^)]+)\)", css).group(1)
    return urllib.request.urlopen(url, timeout=30).read()


class Face:
    def __init__(self, data: bytes):
        self.tt = TTFont(io.BytesIO(data))
        self.gs = self.tt.getGlyphSet()
        self.upm = self.tt["head"].unitsPerEm
        self.hb = hb.Font(hb.Face(data))
        self.bar = self._crossbar_contour()

    def _contours(self, glyph: str):
        rp = RecordingPen()
        self.gs[glyph].draw(rp)
        out, cur = [], []
        for op, args in rp.value:
            cur.append((op, args))
            if op in ("closePath", "endPath"):
                out.append(cur)
                cur = []
        return out

    def _crossbar_contour(self) -> int:
        for i, c in enumerate(self._contours("A")):
            ys = [p[1] for _, a in c for p in a if p is not None]
            if ys and max(ys) - min(ys) < 0.08 * self.upm and min(ys) > 0.15 * self.upm:
                return i
        raise SystemExit("Roboto Serif's A no longer has a separate crossbar contour; update build_logo.py")

    def shape(self, text: str):
        buf = hb.Buffer()
        buf.add_str(text)
        buf.guess_segment_properties()
        hb.shape(self.hb, buf, {"kern": True})
        x, out = 0, []
        for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
            out.append((self.tt.getGlyphName(info.codepoint), x + pos.x_offset))
            x += pos.x_advance
        return out, x

    def bounds(self, glyph: str):
        bp = ControlBoundsPen(self.gs)
        self.gs[glyph].draw(bp)
        return bp.bounds

    def cap_height(self) -> float:
        return self.bounds("A")[3]


class Drawing:
    """Collects outlined glyphs (and the odd circle) in one coordinate space, y down."""

    def __init__(self):
        self.d: list[str] = []
        self.box = [float("inf"), float("inf"), float("-inf"), float("-inf")]

    def _grow(self, x0, y0, x1, y1):
        b = self.box
        self.box = [min(b[0], x0), min(b[1], y0), max(b[2], x1), max(b[3], y1)]

    def glyph(self, face: Face, name: str, t: Transform, cut_bar: bool = False):
        pen = SVGPathPen(face.gs, ntos=lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
        tp = TransformPen(pen, t)
        bp = ControlBoundsPen(face.gs)
        tb = TransformPen(bp, t)
        for i, c in enumerate(face._contours(name)):
            if cut_bar and name == "A" and i == face.bar:
                continue
            for op, args in c:
                getattr(tp, op)(*args)
                getattr(tb, op)(*args)
        self.d.append(pen.getCommands())
        if bp.bounds:
            self._grow(*bp.bounds)

    def ring(self, cx, cy, r, w):
        # Two concentric circles wound in opposite directions, so the default nonzero fill leaves the
        # middle empty. (Even-odd would also punch holes where the A and C overlap.)
        ro, ri = r + w / 2, r - w / 2
        circ = lambda rr, sw: (f"M{cx - rr:.1f} {cy:.1f}a{rr:.1f} {rr:.1f} 0 1 {sw} {2 * rr:.1f} 0"
                               f"a{rr:.1f} {rr:.1f} 0 1 {sw} {-2 * rr:.1f} 0Z")
        self.d.append(circ(ro, 0) + circ(ri, 1))
        self._grow(cx - ro, cy - ro, cx + ro, cy + ro)

    def viewbox(self, pad: float = 0.0):
        x0, y0, x1, y1 = self.box
        p = max(x1 - x0, y1 - y0) * pad
        return (round(x0 - p, 1), round(y0 - p, 1), round(x1 - x0 + 2 * p, 1), round(y1 - y0 + 2 * p, 1))

    def path_data(self) -> str:
        return " ".join(self.d)


# ---- Compositions (font units, y down, baseline at 0) ---------------------------------------------

def word(dr: Drawing, face: Face, text: str, x0: float = 0, baseline: float = 0):
    glyphs, adv = face.shape(text)
    for name, x in glyphs:
        dr.glyph(face, name, Transform(1, 0, 0, -1, x0 + x, baseline), cut_bar=True)
    return adv


def wordmark_line(face: Face) -> Drawing:
    dr = Drawing()
    word(dr, face, TEXT)
    return dr


def wordmark_stacked(face: Face) -> Drawing:
    dr = Drawing()
    word(dr, face, "Atlas")
    word(dr, face, "Circular", baseline=face.cap_height() * 1.32)
    return dr


def monogram(face: Face, dr: Drawing | None = None, c_scale: float = 0.8, c_lift: float = 0.14) -> Drawing:
    """Λ with a C turned 90° clockwise across it. Raised cut: the C at 80% of the A's size, lifted so
    its ends stop clear of the A's feet and the apex shows above the arch."""
    dr = dr or Drawing()
    ax0, ay0, ax1, ay1 = face.bounds("A")
    cx = (ax0 + ax1) / 2
    dr.glyph(face, "A", Transform(1, 0, 0, -1, 0, 0), cut_bar=True)
    c0x, c0y, c1x, c1y = face.bounds("C")
    k = c_scale
    # (x, y) -> (k*y + tx, k*x + ty): a 90° clockwise turn in y-down space; the C opens downward.
    tx = cx - (c0y + c1y) / 2 * k
    ty = -c1x * k - c_lift * (ay1 - ay0)
    dr.glyph(face, "C", Transform(0, k, k, 0, tx, ty))
    return dr


def monogram_ring(face: Face) -> Drawing:
    dr = monogram(face)
    x0, y0, x1, y1 = dr.box
    # Big enough that the Λ's feet (the box's bottom corners) sit just inside the ring.
    r = ((x1 - x0) ** 2 + (y1 - y0) ** 2) ** 0.5 / 2 * 1.06
    dr.ring((x0 + x1) / 2, (y0 + y1) / 2, r, r * 0.03)
    return dr


def pair(face: Face) -> Drawing:
    """ΛC, set tight: the C tucks under the Λ's right leg."""
    dr = Drawing()
    dr.glyph(face, "A", Transform(1, 0, 0, -1, 0, 0), cut_bar=True)
    ax0, _, ax1, _ = face.bounds("A")
    c_left = face.bounds("C")[0]
    # The C's back sits about three-quarters of the way across the Λ, crossing its right leg.
    dr.glyph(face, "C", Transform(1, 0, 0, -1, ax0 + 0.72 * (ax1 - ax0) - c_left, 0))
    return dr


# ---- Writers ---------------------------------------------------------------------------------------

def svg_file(dr: Drawing, title: str, fill: str, pad: float = 0.02) -> str:
    vb = dr.viewbox(pad)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb[0]} {vb[1]} {vb[2]} {vb[3]}" '
            f'role="img" aria-label="{title}"><title>{title}</title>'
            f'<path fill="{fill}" d="{dr.path_data()}"/></svg>\n')


def icon_file(dr: Drawing) -> str:
    vb = dr.viewbox(0.04)
    side = max(vb[2], vb[3])
    x = vb[0] - (side - vb[2]) / 2
    y = vb[1] - (side - vb[3]) / 2
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x:.1f} {y:.1f} {side:.1f} {side:.1f}">'
            f'<style>path{{fill:{INK}}}@media (prefers-color-scheme:dark){{path{{fill:{INK_DARK}}}}}</style>'
            f'<path d="{dr.path_data()}"/></svg>\n')


def tsx_component(name: str, dr: Drawing, doc: str) -> str:
    vb = dr.viewbox(0.0)
    return f'''/** {doc} */
export function {name}({{ className, title = 'Atlas Circular' }}: {{ className?: string; title?: string }}) {{
  return (
    <svg viewBox="{vb[0]} {vb[1]} {vb[2]} {vb[3]}" className={{className}} role="img" aria-label={{title}} fill="currentColor">
      <path d="{dr.path_data()}" />
    </svg>
  );
}}
'''


def main():
    faces = {k: Face(fetch_font(**v)) for k, v in CUTS.items()}
    out = ROOT / "public" / "brand"
    out.mkdir(parents=True, exist_ok=True)

    files = {
        "wordmark-stacked-light": (wordmark_stacked, "light"),
        "wordmark-stacked-semibold": (wordmark_stacked, "semibold"),
        "wordmark-line-extralight": (wordmark_line, "extralight"),
        "wordmark-stacked-extralight": (wordmark_stacked, "extralight"),
        "wordmark-line-light": (wordmark_line, "light"),
        "wordmark-line-semibold": (wordmark_line, "semibold"),
        "monogram-light": (monogram, "light"),
        "monogram-semibold": (monogram, "semibold"),
        "monogram-ring-light": (monogram_ring, "light"),
        "monogram-pair-light": (pair, "light"),
    }
    for stem, (build, cut) in files.items():
        dr = build(faces[cut])
        (out / f"{stem}.svg").write_text(svg_file(dr, "Atlas Circular", INK), encoding="utf-8")
        (out / f"{stem}-reverse.svg").write_text(svg_file(dr, "Atlas Circular", "#FFFFFF"), encoding="utf-8")

    (ROOT / "src" / "app" / "icon.svg").write_text(icon_file(monogram(faces["semibold"])), encoding="utf-8")

    comp = ROOT / "src" / "components" / "brand"
    comp.mkdir(parents=True, exist_ok=True)
    header = ("// GENERATED by scripts/brand/build_logo.py — do not edit by hand; rerun the script.\n"
              "// Roboto Serif outlines with the custom crossbar-less A. Size with a height class (h-5 w-auto).\n\n")
    body = (tsx_component("BrandWordmark", wordmark_line(faces["extralight"]),
                          "One-line wordmark, ExtraLight at a small optical size: the top nav.")
            + "\n" + tsx_component("BrandWordmarkStacked", wordmark_stacked(faces["light"]),
                                   "Two-line wordmark, Light at the display optical size: large brand moments.")
            + "\n" + tsx_component("BrandMonogram", monogram(faces["semibold"]),
                                   "The Λ + rotated C monogram, SemiBold: small square spots (avatars, icons)."))
    (comp / "BrandMarks.tsx").write_text(header + body, encoding="utf-8")
    print("wrote", len(files) * 2, "SVGs to public/brand, src/app/icon.svg, src/components/brand/BrandMarks.tsx")


if __name__ == "__main__":
    main()

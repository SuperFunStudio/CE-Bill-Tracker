"""Convert a deep-dive research doc (markdown export of the Claude Doc) into the site's DeepDive block file.

The site stores each deep dive as plain blocks (dashboard-next/src/content/deepDives/types.ts) so the article
renders without a markdown parser in the bundle. This turns the doc's export into that shape:
  ## / ###        -> heading blocks
  paragraphs      -> runs (bold, links)
  - / 1. lists    -> list blocks
  pipe tables     -> table blocks
  embed placeholders ("[embedded content: <caption>]") -> figure blocks, matched by caption keyword

What the page leaves out, as the earlier dives did: anything about our own database (its errors, what it
lacked, counts of what it held). Those belong to the research doc and the gap ledger, not to readers.

  python scripts/deep_dive_doc_to_page.py tmp/deep_dive/bags2/bags_v2.md --const BAGS --meta BAGS_META \
      --figures "200 jurisdictions=bag-coverage" "thresholds=bag-thickness" "Bag rules by year=bag-timeline" \
      --drop-section "What our data had wrong" --out dashboard-next/src/content/deepDives/bags.ts
"""
import argparse
import html
import json
import re
from pathlib import Path

LINK = re.compile(r"\[([^\]]+)\]\(([^)\s]+)\)")
BOLD = re.compile(r"\*\*(.+?)\*\*")
EMBED = re.compile(r"^&#91;embedded content: (.*?)\\?\]$")
# Sentences that describe our database rather than the rules; dropped wherever they appear.
INTERNAL = re.compile(r"our (own )?(database|data)\b|research records|in prod\b", re.I)


def unescape(s: str) -> str:
    s = html.unescape(s)
    return re.sub(r"\\([\\`*_{}\[\]()#+\-.!|>~<])", r"\1", s)


def runs(text: str) -> list[dict]:
    """Inline markdown to runs: **bold** and [text](url), possibly nested as **[text](url)**."""
    out: list[dict] = []
    pos = 0
    tokens = []
    for m in BOLD.finditer(text):
        tokens.append((m.start(), m.end(), "b", m.group(1)))
    for m in LINK.finditer(text):
        if not any(s <= m.start() < e for s, e, k, _ in tokens if k == "b"):
            tokens.append((m.start(), m.end(), "a", m))
    tokens.sort(key=lambda t: t[0])
    for s, e, kind, val in tokens:
        if s < pos:
            continue
        if s > pos:
            out.append({"t": unescape(text[pos:s])})
        if kind == "b":
            for r in runs(val):
                r["b"] = 1
                out.append(r)
        else:
            out.append({"t": unescape(val.group(1)), "href": val.group(2)})
        pos = e
    if pos < len(text):
        out.append({"t": unescape(text[pos:])})
    return [r for r in out if r["t"]]


def drop_internal_sentences(text: str) -> str:
    parts = re.split(r"(?<=[.!?])\s+(?=[A-Z*])", text)
    kept = [p for p in parts if not INTERNAL.search(p)]
    return " ".join(kept)


def cells(line: str) -> list[str]:
    line = line.strip()
    if line.startswith("|"):
        line = line[1:]
    if line.endswith("|"):
        line = line[:-1]
    return [c.strip() for c in re.split(r"(?<!\\)\|", line)]


def convert(md: str, figures: dict[str, str], drop_sections: list[str], rename: dict[str, str]) -> list[dict]:
    lines = md.splitlines()
    blocks: list[dict] = []
    i = 0
    skipping_level = None
    # Skip the title and byline: the page renders its own from the meta.
    while i < len(lines) and not lines[i].startswith("## "):
        i += 1
    while i < len(lines):
        line = lines[i].rstrip()
        if not line.strip():
            i += 1
            continue
        h = re.match(r"^(#{2,4}) (.*)$", line)
        if h:
            level, text = len(h.group(1)), unescape(h.group(2))
            if skipping_level and level <= skipping_level:
                skipping_level = None
            if any(d.lower() in text.lower() for d in drop_sections):
                skipping_level = level
                i += 1
                continue
            if not skipping_level:
                blocks.append({"k": "h", "level": level, "text": rename.get(text, text)})
            i += 1
            continue
        if skipping_level:
            i += 1
            continue
        m = EMBED.match(line.strip())
        if m:
            cap = unescape(m.group(1))
            fig = next((v for k, v in figures.items() if k.lower() in cap.lower()), None)
            if not fig:
                raise SystemExit(f"no figure mapping for embed: {cap}")
            blocks.append({"k": "figure", "figure": fig, "caption": cap})
            i += 1
            continue
        if line.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                cs = cells(lines[i])
                if all(re.fullmatch(r":?-{3,}:?", c) for c in cs if c):
                    i += 1
                    continue
                rows.append({"header": not rows, "cells": [[runs(c)] for c in cs]})
                i += 1
            blocks.append({"k": "table", "rows": rows})
            continue
        lm = re.match(r"^(\s*)(- |\d+\. )(.*)$", line)
        if lm:
            ordered = lm.group(2) != "- "
            items = []
            while i < len(lines):
                lm2 = re.match(r"^(\s*)(- |\d+\. )(.*)$", lines[i])
                if not lm2:
                    break
                text = drop_internal_sentences(lm2.group(3))
                if text.strip():
                    items.append([runs(text)])
                i += 1
            if items:
                blocks.append({"k": "list", "ordered": ordered, "items": items})
            continue
        text = drop_internal_sentences(line.strip())
        if text.strip():
            blocks.append({"k": "p", "runs": runs(text)})
        i += 1
    return blocks


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("md")
    ap.add_argument("--const", required=True)
    ap.add_argument("--meta", required=True)
    ap.add_argument("--figures", nargs="*", default=[], help="caption keyword=figure id")
    ap.add_argument("--drop-section", nargs="*", default=[])
    ap.add_argument("--rename", nargs="*", default=[], help="old heading=new heading")
    ap.add_argument("--header", default="", help="comment lines for the top of the file")
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    figures = dict(f.split("=", 1) for f in a.figures)
    rename = dict(r.split("=", 1) for r in a.rename)
    blocks = convert(Path(a.md).read_text(encoding="utf-8"), figures, a.drop_section, rename)
    head = "".join(f"// {l}\n" for l in a.header.split("\\n") if l)
    body = json.dumps({"blocks": blocks}, indent=1, ensure_ascii=False)[1:-1].strip()
    Path(a.out).write_text(
        f"{head}import type {{ DeepDive }} from './types';\nimport {{ {a.meta} }} from './meta';\n\n"
        f"export const {a.const}: DeepDive = {{\n ...{a.meta},\n {body}\n}};\n", encoding="utf-8")
    kinds = {}
    for b in blocks:
        kinds[b["k"]] = kinds.get(b["k"], 0) + 1
    print(f"{len(blocks)} blocks {kinds} -> {a.out}")


if __name__ == "__main__":
    main()

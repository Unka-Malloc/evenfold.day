#!/usr/bin/env python3
"""Cut the two headline faces down to what the pages use.

python3 scripts/subset-fonts.py SourceSerif4.ttf NotoSerifSC.ttf

Both are the variable fonts from https://github.com/google/fonts (ofl/sourceserif4, ofl/notoserifsc), under the SIL Open
Font License. Needs fonttools and brotli. Run it again when a Chinese headline gains a character.
"""
import pathlib
import re
import sys

from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = pathlib.Path(__file__).resolve().parent.parent
latin, song = sys.argv[1:3]
pages = [root / "index.html", root / "404.html", *root.glob("*/index.html"), *root.glob("zh/*/index.html")]
pages = [page for page in pages if "dist" not in page.parts]
written = {char for page in pages for char in re.sub(r"<(script|style).*?</\1>|<[^>]+>", "", page.read_text("utf-8"), flags=re.S)}


def cut(source, limits, text, name):
    font = instantiateVariableFont(TTFont(source), limits)
    options = Options()
    options.flavor = "woff2"
    options.layout_features = ["kern", "liga", "lnum", "pnum", "tnum", "locl", "mark", "mkmk", "ccmp", "calt"]
    subsetter = Subsetter(options)
    subsetter.populate(text=text)
    subsetter.subset(font)
    font.flavor = "woff2"
    target = root / "assets/fonts" / name
    font.save(target)
    print(target.relative_to(root), f"{target.stat().st_size / 1024:.0f} KB, {len(text)} characters")


basic = "".join(map(chr, range(0x20, 0x7F))) + "¥°·×–‘’“”…"
han = "".join(sorted(char for char in written if ord(char) >= 0x2E80))
cut(latin, {"opsz": 60, "wght": (300, 900)}, basic, "evenfold-serif.woff2")
cut(song, {"wght": 900}, han, "evenfold-song-black.woff2")
cut(song, {"wght": 400}, "杭州东苏北", "evenfold-song.woff2")

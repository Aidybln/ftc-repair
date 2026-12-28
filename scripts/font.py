"""Makes src/fonts/Commissioner.woff2 (SIL OFL 1.1): only the letters of English, Russian and Kazakh, weights 400 to 700.

    uv run --no-project --with fonttools --with brotli python scripts/font.py src/fonts
"""
import sys, urllib.request
from io import BytesIO
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
src = "https://raw.githubusercontent.com/google/fonts/main/ofl/commissioner/"
font = TTFont(BytesIO(urllib.request.urlopen(src + "Commissioner%5BFLAR,VOLM,slnt,wght%5D.ttf", timeout=60).read()))
letters = "".join(map(chr, range(0x20, 0x7F))) + "".join(map(chr, range(0xA0, 0x180))) + "".join(map(chr, range(0x410, 0x450))) + "ЁёӘәІіҒғҚқҢңӨөҰұҮүҺһ«»–—‘’‚“”„…−Ω≤≥×"
missing = [c for c in letters if ord(c) not in font.getBestCmap()]
print("missing:", ascii("".join(missing)))
print("features:", sorted({r.FeatureTag for r in font["GSUB"].table.FeatureList.FeatureRecord}))
opt = subset.Options(layout_features=["*"], flavor="woff2")
w = subset.Subsetter(opt); w.populate(text=letters); w.subset(font)
font = instancer.instantiateVariableFont(font, {"wght": (400, 700), "FLAR": 0, "VOLM": 0, "slnt": 0})  # After the letters are cut: the other way round fontTools stops with KeyError.
font.flavor = "woff2"
font.save(sys.argv[1] + "/Commissioner.woff2")
open(sys.argv[1] + "/Commissioner-OFL.txt", "wb").write(urllib.request.urlopen(src + "OFL.txt", timeout=60).read())

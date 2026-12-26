#!/usr/bin/env python3
"""The shapes of six letters in sixteen scripts, for "एक ब्राह्मी, अनेक लिपियाँ" on /kala/.
   python3 tools/lipi.py <the ofl folder of a clone of github.com/google/fonts>      needs fontTools; Noto and Tiro, SIL Open Font Licence"""
import glob, json, pathlib, sys, unicodedata
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
G = pathlib.Path(sys.argv[1]); OUT = pathlib.Path(__file__).resolve().parent.parent / 'src/lib/yatra/lipi.json'
F = {'brahmi': 'notosansbrahmi', 'siddham': 'notosanssiddham', 'sharada': 'notosanssharada', 'grantha': 'notosansgrantha', 'devanagari': 'tirodevanagarisanskrit', 'bengali': 'tirobangla', 'gurmukhi': 'tirogurmukhi', 'gujarati': 'notosansgujarati', 'oriya': 'notoseriforiya', 'tamil': 'tirotamil', 'telugu': 'tirotelugu', 'kannada': 'tirokannada', 'malayalam': 'notoserifmalayalam', 'thai': 'notosansthai', 'khmer': 'notosanskhmer', 'javanese': 'notosansjavanese'}
OWN = {'thai': dict(KA=0x0E01, TA=0x0E15, NA=0x0E19, PA=0x0E1B, MA=0x0E21, RA=0x0E23), 'khmer': dict(KA=0x1780, TA=0x178F, NA=0x1793, PA=0x1794, MA=0x1798, RA=0x179A)}
short = lambda v: f'{v:.1f}'.rstrip('0').rstrip('.')
out = {}
for script, folder in F.items():
    font = TTFont(next(f for f in sorted(glob.glob(str(G / folder / '*.ttf'))) if 'Italic' not in f))
    if 'fvar' in font: font = instantiateVariableFont(font, {a.axisTag: 500 if a.axisTag == 'wght' else a.defaultValue for a in font['fvar'].axes})
    letters, glyphs = font.getBestCmap(), font.getGlyphSet(); out[script] = {}
    for name in ('KA', 'TA', 'NA', 'PA', 'MA', 'RA'):
        glyph = glyphs[letters[OWN[script][name] if script in OWN else ord(unicodedata.lookup(f'{script.upper()} LETTER {name}'))]]
        box = BoundsPen(glyphs); glyph.draw(box); a, b, c, d = box.bounds; k = 100 / max(c - a, d - b); pen = SVGPathPen(glyphs, ntos=short)
        glyph.draw(TransformPen(pen, (k, 0, 0, -k, -(a + c) / 2 * k, (b + d) / 2 * k))); out[script][name] = pen.getCommands()
OUT.write_text(json.dumps(out, separators=(',', ':')) + '\n'); print(OUT.stat().st_size // 1024, 'KB')

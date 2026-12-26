#!/usr/bin/env python3
"""Makes the preview pictures that WhatsApp and search show, one per page and language, plus the phone icon.

Usage, after npm run build:
  npm run pictures              every language
  npm run pictures -- kn ta     only these languages
Needs Playwright and Pillow for Python, and Google Chrome. Run it again when a title, a tagline or a topic's main line changes.
"""
import functools, http.server, io, json, pathlib, re, sys, threading
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'og'
LANGS = sorted(f.stem for f in (ROOT / 'src/languages').glob('*.json'))
PAGES = [t['id'] for t in sorted((json.loads(f.read_text(encoding='utf-8')) for f in (ROOT / 'src/data/topics').glob('*.json')), key=lambda t: t['order'])]


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


CSS = '''
body{margin:0!important;padding:0!important;overflow:hidden}
.shot{position:fixed;inset:0;z-index:99;background:var(--bg);color:var(--ink);font-family:var(--text);display:flex;flex-direction:column;padding:64px 72px 0;box-sizing:border-box}
.shot .n{font-size:112px;line-height:1.05}
.shot .n.s{font-size:44px;line-height:1.2}
.shot h1{font-family:var(--display);font-size:120px;line-height:1.15;margin:14px 0 0;font-weight:700;color:var(--dye);white-space:nowrap;align-self:flex-start}
.shot h1:not(:lang(en)){line-height:calc(var(--lh) + .02);margin:0}
.shot p{font-size:38px;line-height:1.35;margin:12px 0 0;max-width:27em}
.shot .g{position:absolute;left:0;right:0;bottom:0;height:180px}
.shot .g svg{width:100%;height:100%;display:block}
.shot .g path{display:none}
.shot .g path.fill{display:block;fill:var(--dye);opacity:.85;stroke:none}
.shot .g rect{fill:var(--dye);opacity:.85}
'''
# Rebuilds the picture out of what is already on the page of all stories, so the lines are always the real ones.
JS = '''([page, title, line, years]) => {
  const lanes = [...document.querySelectorAll('a.lane')], faces = ['people', 'economy', 'farming', 'power', 'railways', 'democracy'], box = document.createElement('div'); box.className = 'shot';
  const mark = document.querySelector('h1 .mark').cloneNode(true), n = document.createElement('div'); n.className = 'n' + (title ? ' s' : ''); n.append(mark); box.append(n);
  if (title) { const h = document.createElement('h1'); h.textContent = title; box.append(h); }
  const p = document.createElement('p'); p.textContent = line; box.append(p);
  const g = document.createElement('div'); g.className = 'g';
  const pick = page ? lanes.filter(a => a.href.includes('/' + page + '/')) : faces.map(f => lanes.find(a => a.href.includes('/' + f + '/')));
  pick.forEach((a, i) => { const s = a.querySelector(':scope > svg').cloneNode(true); s.style.cssText = page ? '' : `position:absolute;left:${i * 16.667}%;width:16%;height:100%;bottom:0`; s.style.setProperty('--dye', getComputedStyle(a).getPropertyValue('--dye')); g.append(s); });
  // "पूर्वकथा" shows a staircase: one step up for each kind of figure, in the year its record begins.
  if (years.length) { const x = y => (y - 1590) / 360 * 100, t = years.length; g.innerHTML = `<svg viewBox="0 0 100 ${t}" preserveAspectRatio="none"><path class="fill" d="M0 ${t}${years.map((y, i) => `H${x(y)}V${t - i - 1}`).join('')}H100V${t}Z"/></svg>`; }
  box.style.setProperty('--dye', page ? getComputedStyle(pick[0]).getPropertyValue('--dye') : 'var(--ink)');
  box.append(g); document.body.append(box);
  // One line for the title and room between the words and the lines, whatever the text.
  const h = box.querySelector('h1'); if (h) while (h.offsetWidth > innerWidth - 144) h.style.fontSize = parseFloat(getComputedStyle(h).fontSize) - 4 + 'px';
  while (p.getBoundingClientRect().bottom > innerHeight - 200) p.style.fontSize = parseFloat(getComputedStyle(p).fontSize) - 1 + 'px';
}'''


def small(picture):
    """Few flat colours need no more than a palette: a tenth of the weight, the same picture."""
    return Image.open(io.BytesIO(picture)).convert('RGB').quantize(96, dither=Image.Dither.NONE)

DHARA = '''body > header, .yy-head, .about, .view, .said, .opening .row, .dock { display: none !important }
.opening { position: fixed !important; z-index: 99; inset: 0; grid-template-columns: 1.02fr 1fr; grid-template-rows: 1fr auto auto 1fr; justify-items: start !important; text-align: start !important; column-gap: 2.5rem; padding: 0 4.5rem !important }
.opening h1 { grid-area: 2 / 1; font-size: 104px !important; line-height: 1.15 !important } .opening .lead { grid-area: 3 / 1; font-size: 32px !important; margin-top: 18px !important; color: #ffc861 } .opening .bird { grid-area: 1 / 2 / 5 / 3; align-self: center; width: 100% !important }'''


def main():
    langs = sys.argv[1:] or LANGS
    if unknown := set(langs) - set(LANGS):
        sys.exit(f'no src/languages/{unknown.pop()}.json')
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT / 'dist'))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}'
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', args=['--no-sandbox'])
        page = browser.new_page(viewport={'width': 1200, 'height': 630}, color_scheme='light', reduced_motion='reduce')
        for lang in langs:
            root = '/' if lang == 'hi' else f'/{lang}/'
            jobs = [('home', '', '', f'{root}')] + [(t, t, None, f'{root}topics/{t}/') for t in PAGES] + [(p, '', None, f'{root}{p}/') for p in ('before', 'today', 'since', 'states', 'guess', 'sources')] + [('yug', '', '', f'{root}yug/')]
            for name, topic, title, path in jobs:
                page.goto(base + path)
                if title is None:
                    title = page.title().rsplit(' | ', 1)[0]
                line = page.locator('.lead').first.inner_text() if page.locator('.lead').count() else page.locator('meta[name=description]').get_attribute('content')
                years = sorted(int(re.search(r'\d{4}', x)[0]) for x in page.locator('.well li small').all_inner_texts())
                page.goto(f'{base}{root}yug/')
                page.add_style_tag(content=CSS)
                page.evaluate(JS, [topic, title, line, years])
                page.evaluate('document.fonts.ready')
                page.wait_for_timeout(250)
                small(page.screenshot()).save(OUT / f'{lang}-{name}.png', optimize=True)
            if (ROOT / 'dist' / root.strip('/') / 'dhara').exists():  # the page of the Vedas has a picture of its own, all bricks alight
                page.goto(f'{base}{root}dhara/')
                page.add_style_tag(content=DHARA)
                page.evaluate("document.querySelectorAll('.altar [data-brick]').forEach((b) => b.classList.add('lit'))")
                page.evaluate('document.fonts.ready')
                page.wait_for_timeout(700)
                small(page.screenshot()).save(OUT / f'{lang}-dhara.png', optimize=True)
        icon = browser.new_page(viewport={'width': 180, 'height': 180})
        svg = (ROOT / 'public' / 'favicon.svg').read_text().replace('rx="12"', 'rx="0"')
        icon.set_content(f'<body style="margin:0">{svg}</body>')
        icon.screenshot(path=str(ROOT / 'public' / 'apple-touch-icon.png'))
        browser.close()
    server.shutdown()


if __name__ == '__main__':
    main()

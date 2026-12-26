#!/usr/bin/env python3
"""Makes the preview pictures that WhatsApp and search show, one per page and language, plus the phone icon.

Usage, after npm run build:
  npm run pictures              every language
  npm run pictures -- kn ta     only these languages
Needs Playwright and Pillow for Python, and Google Chrome. Run it again when a title, a tagline or a topic's main line changes.
"""
import functools, http.server, io, json, pathlib, sys, threading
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
.shot .n{width:400px;padding-bottom:22px;--prachin:var(--ink);--madhya:var(--ink);--british:var(--ink);--adhunik:var(--ink);--aaj:var(--ink)}
.shot .n svg.c{display:block!important;width:100%;height:auto}
.shot .n svg:not(.c){display:none!important}
.shot .n :is(rect,.hung){animation:none!important}
.shot h1{font-family:var(--display);font-size:120px;line-height:1.15;margin:14px 0 0;font-weight:700;color:var(--dye);white-space:nowrap;align-self:flex-start}
.shot h1:not(:lang(en)){line-height:calc(var(--lh) + .02);margin:0}
.shot p{font-size:38px;line-height:1.35;margin:12px 0 0;max-width:27em}
.shot .g{position:absolute;left:0;right:0;bottom:0;height:180px}
.shot .g svg{width:100%;height:100%;display:block}
.shot .g path{display:none}
.shot .g path.fill{display:block;fill:var(--dye);opacity:.85;stroke:none}
.shot .g rect{fill:var(--dye);opacity:.85}
'''
# Rebuilds the picture out of the page of all stories and the drawn name, so the lines are always the real ones.
JS = '''([page, title, line, name]) => {
  const lanes = [...document.querySelectorAll('a.lane')], faces = ['people', 'economy', 'farming', 'power', 'railways', 'democracy'], box = document.createElement('div'); box.className = 'shot';
  const n = document.createElement('div'); n.className = 'n'; n.innerHTML = name; box.append(n);
  const h = document.createElement('h1'); h.textContent = title; box.append(h);
  const p = document.createElement('p'); p.textContent = line; box.append(p);
  const g = document.createElement('div'); g.className = 'g';
  const pick = page ? lanes.filter(a => a.href.includes('/' + page + '/')) : faces.map(f => lanes.find(a => a.href.includes('/' + f + '/')));
  pick.forEach((a, i) => { const s = a.querySelector(':scope > svg').cloneNode(true); s.style.cssText = page ? '' : `position:absolute;left:${i * 16.667}%;width:16%;height:100%;bottom:0`; s.style.setProperty('--dye', getComputedStyle(a).getPropertyValue('--dye')); g.append(s); });
  box.style.setProperty('--dye', page ? getComputedStyle(pick[0]).getPropertyValue('--dye') : 'var(--ink)');
  box.append(g); document.body.append(box);
  // One line for the title and room between the words and the lines, whatever the text.
  while (h.offsetWidth > innerWidth - 144) h.style.fontSize = parseFloat(getComputedStyle(h).fontSize) - 4 + 'px';
  while (p.getBoundingClientRect().bottom > innerHeight - 200) p.style.fontSize = parseFloat(getComputedStyle(p).fontSize) - 1 + 'px';
}'''
# The first page: the name above the five eras.
HOME = '''body > header, .door .say { display: none !important }
.first { position: fixed !important; inset: 0; z-index: 99; background: var(--bg); display: grid !important; grid-template-rows: 1fr 300px !important; min-height: 0 !important }
.first h1 { align-self: center; box-sizing: border-box; width: 100% !important; max-width: none !important; margin: 0 !important; padding: 0 90px !important }
.wordmark .c { display: block !important } .wordmark :is(.a, .b) { display: none !important }
.doors { grid-template-columns: repeat(5, 1fr) !important; min-height: 0 !important }
.doors .door { display: grid !important; grid-template: 1fr / 1fr !important; min-height: 0 !important; height: auto !important } .door svg { align-self: end; padding: 0 14px }'''
# An era or a section: its own door, opened wide.
DOOR = '''body > header { display: none !important }
.door[data-shot] { position: fixed !important; inset: 0; z-index: 99; display: grid !important; grid-template: 1fr / 1.12fr 1fr !important; padding: 0 !important }
.door[data-shot] .say { align-content: center !important; padding: 0 0 40px 72px !important; gap: 14px !important }
.door[data-shot] em { font-size: 34px } .door[data-shot] small { font-size: 34px; line-height: 1.4; max-width: none; padding-top: 10px } .door[data-shot] small bdi { display: none }
.door[data-shot] svg { padding: 0 48px 0 24px; box-sizing: border-box }'''
FIT = '''(look) => {
  const door = document.querySelector('.door.' + look), b = door.querySelector('b'); door.dataset.shot = ''; document.body.append(door);
  let size = 128; const wide = () => Math.max(...[...b.children].map((x) => { const r = document.createRange(); r.selectNodeContents(x); return r.getBoundingClientRect().width; }));
  do b.style.setProperty('font-size', `${size -= 2}px`, 'important'); while ((wide() > 520 || door.querySelector('.say').scrollHeight > 630 || b.offsetHeight > 330) && size > 40);
}'''


def small(picture):
    """Few flat colours need no more than a palette: a tenth of the weight, the same picture."""
    return Image.open(io.BytesIO(picture)).convert('RGB').quantize(96, dither=Image.Dither.NONE)


def shot(page, css, look, name):
    page.add_style_tag(content=css)
    if look:
        page.evaluate(FIT, look)
    page.evaluate('document.fonts.ready')
    page.wait_for_timeout(250)
    small(page.screenshot()).save(OUT / f'{name}.png', optimize=True)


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
            page.goto(base + root)
            name = page.locator('.wordmark').first.evaluate('(m) => m.outerHTML')
            shot(page, HOME, None, f'{lang}-home')
            here = (ROOT / 'dist' / root.strip('/') / 'prachin').exists()
            for look, door, picture in [(x, root, x) for x in ('madhya', 'british', 'adhunik')] + ([('prachin', root, 'prachin')] + [(x, f'{root}prachin/', x) for x in ('sindhu', 'rajdharma', 'uttar')] if here else []):
                page.goto(base + door)
                shot(page, DOOR, look, f'{lang}-{picture}')
            for picture, topic, path in [(t, t, f'{root}topics/{t}/') for t in PAGES] + [(x, '', f'{root}{x}/') for x in ('today', 'since', 'states', 'guess', 'sources')]:
                page.goto(base + path)
                title = page.title().rsplit(' | ', 1)[0]
                line = page.locator('.lead').first.inner_text() if page.locator('.lead').count() else page.locator('meta[name=description]').get_attribute('content')
                page.goto(f'{base}{root}adhunik/')
                page.add_style_tag(content=CSS)
                page.evaluate(JS, [topic, title, line, name])
                page.evaluate('document.fonts.ready')
                page.wait_for_timeout(250)
                small(page.screenshot()).save(OUT / f'{lang}-{picture}.png', optimize=True)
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

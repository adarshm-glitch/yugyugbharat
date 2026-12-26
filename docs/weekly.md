# The Sunday refresh

`public/data/today.json` is the only home of the page "आज का भारत / Aaj Ka Bharat". Read it with `python3 tools/today.py show <table>`, change it with `python3 tools/today.py apply edits.json` (keep edits.json outside the repository), then add the new phrases in every language, build, and push once.

## Language

Hindi on this site is Sanskrit-based, natural and spoken in short sentences. **Never a Persian or Arabic word**: वर्ष not साल, भूमि not ज़मीन, स्वीकृति not मंज़ूरी, शेष not बाक़ी, सेतु not पुल, संयंत्र not कारख़ाना, व्यय not ख़र्च, केवल not सिर्फ़, पश्चात not बाद. `python3 tools/shuddh.py` lists any that slip in, with the replacement, and must end at 0. Do not write like a translation or a machine: say it the way a well-read person would say it aloud. Places, people, newspapers and common English words (मेट्रो, डिज़ाइन, फ़ोन) stay.

## What each table holds

| Table | One row is |
|---|---|
| projects | a project, scheme or service with a source link |
| pending | the same, but older information whose link has not been found yet (paler on the page) |
| lines | one metro line or extension; `city` is the id of the city's row |
| changes | a card under "नवीनतम परिवर्तन"; it appears in the tab of the row named in `pid` |
| stats | a figure drawn as a circle, with its whole timeline in `s` |
| trade | exports and imports of one kind of goods |
| swadeshi | dependence on imports, then and now |
| board | `checked_on`, `next_on` |

## One thing, one place

Everything sits in exactly one tab and one group. Before adding a row, search the names for the same thing under another id. A city is not a subject: a Prayagraj project goes under its own subject and is found through `place`.

`cat` of a row (nothing else shows on the page):

- **पूँजी, all India**: `natl` investment in industry; `park` industrial cities and parks; `dcor` defence corridors and factories. A row of `park`, `dcor` or `umit` whose only state in `place` is उत्तर प्रदेश shows under राज्यवार, all others under पूरा देश. `umit` UP's investor summits.
- **राजकाज**: `digi` digital services; `welf` homes, water, treatment, rations, money paid out; `taxx` GST and income tax; `court` courts; `griev` public complaints; `cyber` cyber security; `land` land records and farmers; `gsys` census, police, assemblies; `bldg` Parliament and government buildings.
- **निर्माण**: roads `up` UP expressways, `exp` national, `sxp` other states, `ring` ring roads, `city` elevated and riverside, `bro` border; `gan` Ganga bridges, `brh` Brahmaputra, `tun` tunnels; `rail`, `hsr` bullet trains, `rrts` Namo Bharat, `vb` new trains and Kavach, `stn` stations; `metro`, `rope`; `ind` Indus waters, `dam`; `pow`; `port`, `air`.
- **आविष्कार**: `schm` the big schemes and their results (PLI, Semicon, ECMS, DLI, IndiaAI, hydrogen, batteries); electronics `mob` phones and parts, `plant` chip factories, `chip` chips designed in India, `pel` power electronics; `aiq` AI, `quan` quantum and supercomputers, `tel` telecom; `pharma`, `chem`; `mach` heavy machines; `nrg` batteries, solar, nuclear; `space`; `jet`, `mis`; `matl` rare metals.

`g` of a stat: स्पंदन `econ trade prod power health soc`; पूँजी `inv` (India), `up`; राजकाज `digi welf cour`; आविष्कार `tele` electronics, `tnrg` energy, `tdef` defence; निर्माण `net`.

## Rows that other pages read

`/sutra/`, `/kal/` and `/nagar/prayagraj/` take their figures of today from this file at every build. Keep the ids `upi-month`, `tap`, `solar`, `nuclear`, `nonfossil` and `mahsr`; a work shows on Prayagraj's page when its `place` has प्रयागराज. The search reads every row.

## Fields of a row

`id` (small letters, digits, hyphens), `o` (order), `name` (Hindi, short), `en` (English search words), `phase` (`pre` not begun, `on`, `done`), `place` (cities and states, comma between, state names as in other rows, or देश भर), `as_of` (date of the information), `seen` (day checked), `src`/`url` up to `src4`/`url4`. Shown on tap, one or two short sentences each: `stage latest work dpr target next size cost agency`.

`kind` gives the shape:

- `infra`: `pct` 0–100, only if published or worked out from published lengths or counts; `pct_label` says of what and when; `pct_of: "open"` when it counts length already open. If `pre`: `at` (dpr, ok, land, tender, award) and the cells `dprs state centre env land tender award`, each beginning with ✓ done, ◐ in progress, ✗ not yet, ? no news, – not needed, then up to 25 letters ("◐ 86.04%"). If `on`: `open: "◐"` when a part is open, `built: 1` only when built but not opened.
- `tech`: `steps`, five signs for design, prototype, testing, production, use. Chip factories (`plant`, `pel`) also `psteps`, four signs for approval, construction, pilot, production.
- `meter`: `have`, `need`, `unit`, or `pct`.
- `num`: `val`, `vu`.
- `bars`: `parts` "name|value|largest value|text shown|y, h or n" joined by `;`, and `tag`.
- `phase`: `segs` "name|when|y, h, n or q" joined by `;`, and `tag`.
- `fund`: `segs` "name|amount|y, h or n" and `unit`.

`parts` may also be added to an `infra` row. `tag` is a short word on the right when there is no percent.

Metro lines: `city o name en route col op uc pl km pct pct_label tag`; op, uc and pl are km open, being built and planned, and add up to km. `pct` is for that line alone. When a part opens, move its km from uc to op; when a whole line opens, drop pct and tag and set `o` above 110. The city row: `phase`, `pct` of the main work with `pct_label`, `open_km` only where the official open length differs from the sum.

Stats: `s` is "year|value;…" from old to new; a year is 2025, 2025-26, 2026M11 or 2020~2019–21. `v` equals the last value. Replace a monthly last value with the newer month; when the full year arrives add it and drop that year's month. `good` up, down or empty; `d` decimals; `pc: 1` percent scale; `agg: "avg"` for rates; `y0` the year to compare with; `in` and `tabn` place a second measure inside another circle; `yoy` is written by hand only for solar and cpi. Months named in `note` change with the figure.

## Rules for figures

- Every figure comes from the page whose link is given. No guesses: leave "?" and no pct.
- Change a percent only for a newer source. Where sources differ, keep the official one and say so in `latest`. An unconfirmed report is called a report.
- Promised money and money really invested are never mixed.
- Show setbacks as plainly as gains. No confidence ratings.

## Finish

1. `python3 tools/shuddh.py` ends at 0.
2. `npm run languages -- missing all <file>` writes the new phrases of every language into one file outside the repository. Fill in each language (`docs/languages.md` says how phrases and words are written), then `npm run languages -- add all <file>`, until `npm run languages` shows 100% for all. A phrase left out shows in English, never as an error. Sanskrit needs none: its project details stay in Hindi.
3. `npm ci && npm run build` finishes without errors.
4. `git diff --stat` shows only `public/data/today.json` and `src/languages/*.json` (and a topic file, if a new yearly figure was added to its `points`). One commit, one push to `main`, never forced: each push uses Netlify credits.
5. The owner's Claude dashboard shows a copy of the same rows: `python3 tools/today.py split <folder>` writes its eight files.

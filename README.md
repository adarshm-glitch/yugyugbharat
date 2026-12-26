# युग युग भारत / Yug Yug Bharat

How India changed from 1950 to today, in eleven languages (Hindi, English, Bangla, Marathi, Telugu, Tamil, Kannada, Malayalam, Odia, Assamese, Sanskrit): https://yugyugbharat.netlify.app

A personal, unofficial project. It is not connected with the Government of India or any ministry.

## Pages

| Address | What it shows |
|---|---|
| `/` | Two doors: युग युग भारत (since 1950) and आज का भारत (now) |
| `/yug/` | Nineteen stories in six chapters on one timeline |
| `/before/` | पूर्वकथा: twenty figures from 1595 to 1950, in three layers going down (British Raj, Company Rule, Mughals and Marathas) |
| `/topics/<topic>/` | Every line of one story, with its source, notes and all figures. Fourteen of them have an "इससे पहले" button that draws the older years |
| `/today/` | What the country is building now: figures, capital, governance, construction, invention |
| `/since/` | Enter a date and see how far the country has come since. The date never leaves the phone |
| `/states/` | The states at every census as a race: population from 1901, literacy from 1951 |
| `/guess/` | Seven questions made from the site's own figures |
| `/sources/` | Where each figure comes from, the years it covers, and downloads |

Hindi is at these addresses; every other language has the same pages under its code: `/en/`, `/ta/`, `/bn/`.

## Where things are

| Path | What it is |
|---|---|
| `src/data/topics/*.json` | The figures from 1950, one file per story, one line per year |
| `src/data/before/*.json` | The figures before 1950, one file per figure |
| `src/data/play/eras.json` | The three layers, their big days, and the archives |
| `src/lib/chapters.ts` | The six chapters and their colours |
| `src/data/play/` | The big days, and the states at every census |
| `public/data/today.json` | The dashboard's data, one row per line |
| `src/dashboard/` | The dashboard's layout, styles and script |
| `src/languages/<code>.json` | One language each: every phrase of the site, listed under its Hindi |
| `src/data/words.json` | The site's own words, in Hindi and English |
| `src/lib/phrases.js` | How a phrase is found in a language file |
| `src/fonts/scripts.json` | The fonts of each script |
| `src/content.config.ts` | The rules a topic file must pass; a wrong row stops the build |
| `tools/` | Scripts for the dashboard's data, the languages, the fonts and the preview pictures |

## Working on it

```
npm install
npm run dev      # look at it on your own computer
npm run build    # check everything and make the site in dist/
```

Netlify builds and publishes every push to `main` and each one uses credits, so collect work and publish it once: put `[skip netlify]` in the message of every commit that should wait.

## Adding a language

One file in `src/languages/` is one language. `npm run languages -- new <code> "<its own name>" <English name> <script>` starts it, and `docs/languages.md` has the four steps.

## Language

Hindi here is Sanskrit-based and free of Persian and Arabic words. `python3 tools/shuddh.py` lists any that slip in. Every language should read as if a person wrote it.

## Refreshing आज का भारत

This happens every Sunday morning, Japan time. `docs/weekly.md` has the whole procedure and every field.

## Adding a figure

Open the topic's file and add a line to `points`: `[1951, "1950-51", 5.08]`. The first number places it on the timeline (a financial year sits at the year it ended), the text is the year as the source writes it, and the last number is the value. Update `sources` if the figure comes from somewhere new.

## Figures before 1950

One file in `src/data/before/` is one figure on `/before/`. `topic` and `line` join it to a line of our own time, which then gets the "इससे पहले" button. Three rules keep it honest:

- `area` says which land the figure covers: today's borders, undivided India, British India without the princely states, or Akbar's empire. Where the land or the way of counting changes inside a line, a year in `cuts` breaks it and `breaks` says why.
- `kind` is `counted` (full line) or `estimated` (dotted line). Where scholars disagree, `ranges` shows the lowest and the highest.
- Old money is never turned into today's rupees.

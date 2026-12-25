# युग युग भारत / Yug Yug Bharat

How India changed from 1950 to today, in Hindi and English: https://yugyugbharat.netlify.app

A personal, unofficial project. It is not connected with the Government of India or any ministry.

## Pages

| Address | What it shows |
|---|---|
| `/` | Two doors: युग युग भारत (since 1950) and आज का भारत (now) |
| `/yug/` | Nineteen stories in six chapters on one timeline |
| `/topics/<topic>/` | Every line of one story, with its source, notes and all figures |
| `/today/` | What the country is building now: figures, capital, governance, construction, invention |
| `/since/` | Enter a date and see how far the country has come since. The date never leaves the phone |
| `/states/` | Literacy and population of the states, 1951 to 2011, as a race |
| `/guess/` | Seven questions made from the site's own figures |
| `/sources/` | Where each figure comes from, the years it covers, and downloads |

Every page is also in English under `/en/`.

## Where things are

| Path | What it is |
|---|---|
| `src/data/topics/*.json` | The figures from 1950, one file per story, one line per year |
| `src/lib/chapters.ts` | The six chapters and their colours |
| `src/data/play/` | The big days, and the states at every census |
| `public/data/today.json` | The dashboard's data, one row per line |
| `src/dashboard/` | The dashboard's layout, styles and script |
| `src/dashboard/english.json` | Hindi to English for the dashboard, one line per phrase |
| `src/lib/i18n.ts` | All other words on the site, in both languages |
| `src/content.config.ts` | The rules a topic file must pass; a wrong row stops the build |
| `tools/` | Scripts for the dashboard's data and English, the title fonts and the preview pictures |

## Working on it

```
npm install
npm run dev      # look at it on your own computer
npm run build    # check everything and make the site in dist/
```

Netlify builds and publishes every commit on `main`, so send related changes in one commit.

## Language

Hindi here is Sanskrit-based and free of Persian and Arabic words. `python3 tools/shuddh.py` lists any that slip in. Both languages should read as if a person wrote them.

## Refreshing आज का भारत

This happens every Sunday morning, Japan time. `docs/weekly.md` has the whole procedure and every field.

## Adding a figure

Open the topic's file and add a line to `points`: `[1951, "1950-51", 5.08]`. The first number places it on the timeline (a financial year sits at the year it ended), the text is the year as the source writes it, and the last number is the value. Update `sources` if the figure comes from somewhere new.

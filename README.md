# युग युग भारत / Yug Yug Bharat

How India changed from 1950 to today, in Hindi and English: https://yugyugbharat.netlify.app

A personal, unofficial project. It is not connected with the Government of India or any ministry.

## Pages

| Address | What it shows |
|---|---|
| `/` | Six topics on one timeline from 1950 |
| `/topics/<topic>/` | Every line of one topic, with its source, notes and all figures |
| `/today/` | The dashboard: projects, investment, governance, infrastructure and technology now |
| `/sources/` | Where each figure comes from, the years it covers, and downloads |

Every page is also in English under `/en/`.

## Where things are

| Path | What it is |
|---|---|
| `src/data/topics/*.json` | The figures from 1950, one file per topic, one line per year |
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

## Refreshing the dashboard

This happens every Sunday morning, Japan time.

1. `python3 tools/build_data.py projects=<file> pending=<file> …` writes `public/data/today.json` from the saved tables.
2. `python3 tools/english.py` lists the phrases that have no English yet. Write them as `{"हिंदी": "English"}` in a file and run `python3 tools/english.py add <file>`.
3. `npm run build` must finish without errors.
4. Commit everything together and push to `main`.

## Adding a figure

Open the topic's file and add a line to `points`: `[1951, "1950-51", 5.08]`. The first number places it on the timeline (a financial year sits at the year it ended), the text is the year as the source writes it, and the last number is the value. Update `sources` if the figure comes from somewhere new.

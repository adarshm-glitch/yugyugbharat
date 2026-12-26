# युग युग भारत / Yug Yug Bharat

The journey of Bharat in five eras, from the Sindhu-Saraswati to today, in eleven languages (Hindi, English, Bangla, Marathi, Telugu, Tamil, Kannada, Malayalam, Odia, Assamese, Sanskrit): https://yugyugbharat.netlify.app

A personal, unofficial project. It is not connected with the Government of India or any ministry.

## Pages

| Address | What it shows |
|---|---|
| `/` | The name, and a door to each of the five eras. Hindi and English also have a sixth door, कल का भारत, and four ways across all the eras. No figures and no charts |
| `/prachin/` | प्राचीन भारत: सिंधु-सरस्वती सभ्यता, वैदिक सभ्यता (धर्म, राजधर्म and इतिहास), उत्तर-वैदिक काल, and विद्या और विज्ञान. Hindi and English only; other languages link to the nearer of the two |
| `/prachin/sindhu/`, `/prachin/rajdharma/`, `/prachin/uttar/` | Seventeen chapters, each with a scene to touch, what the texts hold, the evidence and the sources |
| `/dhara/` | सनातन धारा, the Dharma of the Vedic part: from the Vedas to today, as one day in twelve chapters, with sound. Hindi and English only |
| `/madhya/` | मध्यकालीन भारत, 650 to 1850: which kingdoms stood in which year, and the accounts of Akbar's time |
| `/british/` | ब्रिटिश भारत, 1757 to 1947: the Raj and the Company in figures, and the archives |
| `/adhunik/` | आधुनिक भारत, from 1950: nineteen stories in six chapters on one timeline |
| `/today/` | आज का भारत: what the country is building now |
| `/prachin/itihas/`, `/prachin/vidya/`, `/madhya/shaurya/`, `/british/sangram/`, `/adhunik/nirman/`, `/adhunik/veer/` | The stories of the eras: Ramayana and Mahabharata; learning and science; valour and rebuilding; the fight for freedom; the birth of the nation; the five wars and the twenty-one Param Vir Chakras |
| `/samay/` | One map and one slider from 3300 BCE to today, with the world of the same year below it |
| `/sutra/`, `/kala/`, `/nagar/prayagraj/` | One thing through five eras and one day in each; art and language; a city through the ages |
| `/kal/` | कल का भारत: the targets that the Government of India itself has announced up to 2047, and how far each has come |
| `/khoj/` | Search over the whole site. The index is fetched when someone searches, and what is typed never leaves the phone |
| `/topics/<topic>/` | Every line of one story, with its source, notes and all figures. Fourteen of them have an "इससे पहले" button that draws the older years |
| `/since/` | Enter a date and see how far the country has come since. The date never leaves the phone |
| `/states/` | The states at every census as a race: population from 1901, literacy from 1951 |
| `/guess/` | Seven questions made from the site's own figures |
| `/sources/` | Where each figure comes from, the years it covers, and downloads |

Hindi is at these addresses; every other language has the same pages under its code: `/en/`, `/ta/`, `/bn/`. The stories, `/kal/`, `/samay/`, `/sutra/`, `/kala/`, `/nagar/` and `/khoj/` are in Hindi and English only, and the other languages do not link to them. The old addresses `/yug/` and `/before/` lead to `/adhunik/` and `/british/` (`netlify.toml`).

## Where things are

| Path | What it is |
|---|---|
| `src/data/topics/*.json` | The figures from 1950, one file per story, one line per year |
| `src/data/before/*.json` | The figures before 1950, one file per figure |
| `src/data/play/eras.json` | The layers before 1950, their big days, and the archives |
| `src/data/play/rajya.json` | The kingdoms of मध्यकालीन भारत: years, seat, one line in Hindi and English |
| `src/lib/eras.ts`, `src/lib/stamps.ts` | The five eras with their addresses, and the drawing that stands for each |
| `src/data/prachin/`, `src/lib/prachin/`, `src/styles/prachin.css` | प्राचीन भारत: its texts, its scenes and its look |
| `src/data/yatra/`, `src/lib/yatra/`, `src/styles/yatra.css` | The story pages: their texts and sources, their scenes (one file per chapter in `scenes/`), their look. `Walk.astro` draws every one of them |
| `src/audio/vani/`, `src/lib/vani.ts`, `src/lib/voice.ts` | सुनिए: the presenter's own recording of a chapter. `tools/vani/hi.txt` is what he reads |
| `src/pages/data/khoj.json.ts`, `src/lib/khoj.ts` | The index of the search, made at every build, and the search itself |
| `src/data/dhara/`, `src/lib/dhara/`, `src/styles/dhara.css`, `src/audio/` | सनातन धारा: its texts and maps, its twelve scenes with the sound and the panchang, its look, and its recorded notes |
| `public/dhara/rigveda.json` | All 1,028 hymns with seer, deity, metre and first line, fetched only by the second chapter |
| `src/lib/chapters.ts` | The six chapters and their colours |
| `src/data/play/` | The big days, and the states at every census |
| `public/data/today.json` | The dashboard's data, one row per line |
| `src/dashboard/` | The dashboard's layout, styles and script |
| `src/languages/<code>.json` | One language each: every phrase of the site, listed under its Hindi |
| `src/data/words.json` | The site's own words, in Hindi and English |
| `src/lib/phrases.js` | How a phrase is found in a language file |
| `src/fonts/scripts.json`, `src/fonts/names.json` | The fonts of each script, and the site's name as drawings |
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

## सनातन धारा

The page keeps the traditional Vedic view, and says so at its opening.

- The Vedas are without beginning and without author. Dates for the Vedas and Upanishads from outside the tradition are not used, and nothing is taken from the reform movements of the nineteenth century: the sixteen rites run from Garbhadhana to Antyeshti as custom keeps them, and the Brahmanas and Upanishads are Veda.
- "भक्ति और परंपरा" holds acharyas, sannyasis and devotees of the Sanatana sampradayas only (Vedic, Sannyasa, Vaishnava, Shaiva, Shakta, Saura, Ganapatya, Kaumara). One line in `VOICES` in `places.ts` is one person; `way` is the sampradaya, and what stands after its colon is a detail. The map joins people of the same sampradaya by itself.
- The wheel of time follows the stone wheels of Konark (`src/lib/dhara/chakra.ts`), and the night of the page is a warm dark, never blue, so that the wheel is not taken for another emblem.
- Every chapter in `src/data/dhara/chapters.ts` has `held`, what the tradition says, and `proof`, what a text, the sky or a count shows. A claim names its text and verse. A date in `places.ts` is the one that person's own tradition gives, and says whose it is where traditions differ.
- `LEAVES` in `chapters.ts` holds the count of manuscripts; when a newer official figure comes, change it together with the dates in `proof` of the last chapter.
- Nothing that sounds is made by a computer. The recitations of "श्रुति" are pandits' own, played by YouTube's player from the channels of Sri Sathya Sai Veda Pratishtan, The Ghanapati and Vedadhara (`MANTRAS` and `WOVEN` in `lists.ts`; the player is fetched only when someone asks to hear). The tanpura is "Tanpura 10" by sankalp (Freesound, CC0), fetched at the end of each build and cut to the 48 seconds that are played (`tools/tanpura.mjs`); if that fails, `netlify.toml` sends `/dhvani/tanpura.mp3` on to Freesound, which is slow. The notes, the bell and the beats in `src/audio/` are from VSCO 2 Community Edition (CC0).
- Only one thing sounds at a time, and the bell at the top ends whatever sounds. Every sound goes through `src/lib/dhara/sound.ts`, which keeps this rule; a recitation calls `sound.alone`.
- An iPhone on silent mutes the sound of a page unless it asks for music playback inside the touch itself, which `claim()` does; keep it the first thing that `wake()` does.
- After changing any word of the page run `FONT_FOLDER=<the folder of npm run fonts> node tools/dhara-fonts.mjs <folder with a copy of google/fonts>`: the verse font holds only the letters that the page uses.
- Text of the Rigveda from VedaWeb (University of Cologne), seers and metres from the Anukramani dataset of Mahesh and Bhattacharya, coasts and rivers from Natural Earth, letters Tiro Devanagari Sanskrit and Noto (SIL Open Font Licence).

## प्राचीन भारत

- The page tells India's story from India's side. The Sindhu-Saraswati Civilisation is shown as Vedic culture, and the Vedas as older than it; `proof` of the chapter says in one line where scholars do not agree, and that the script has not been read.
- Varna is shown as the ideal of the texts: limbs of one Purusha, each with its work, its duties and its share in the king's council, with the verse for every statement. The page praises no wrong done in its name and does not argue about it.
- Only Hindu traditions appear in धर्म. A name such as the Anguttara Nikaya may stand as the source of a list, never as a subject.
- Every statement about polity or economy names its text and verse, or the inscription. `src/data/prachin/*.ts` holds all of it.
- After changing a verse run `tools/dhara-fonts.mjs`; after changing a title in `names.json` run `tools/name.mjs`.

## मध्यकालीन भारत

A point on the map is the seat of a kingdom, never its borders. One line in `rajya.json` is one kingdom; every kingdom, whoever ruled it, gets the same plain treatment: what it built, defended or was.

## The story pages

- A page is one file in `src/data/yatra/` with its chapters, and one scene per chapter in `src/lib/yatra/scenes/` named after the chapter's id. `src/lib/yatra/kit.ts` has the shared pieces: a walk on the map, a map with years, a ring, a board.
- Every chapter has a verse or a line with its source, a sentence on what is held and one on how it is known, and links. Verses of the Ramayana, the Mahabharata, the Gita and the Upanishads were checked word for word against the Digital Corpus of Sanskrit.
- `/prachin/itihas/` gives no outside date for the two epics. `/madhya/shaurya/` shows those who defended and those who rebuilt; it names what was broken and by whom in one plain line and says nothing about any community.
- `/kal/` holds only targets that the Government of India has announced (`src/data/yatra/kal.ts`), and `/nagar/<city>/` a city's works. Their figures of today come from `public/data/today.json` at every build (`src/lib/yatra/live.ts`), so the Sunday refresh renews them. A new city is one entry in `src/pages/[...lang]/nagar/[city].astro` and one data file.
- Letters, patterns, maps and pictures there are our own drawings, never photographs of the things themselves.
- No computer speaks on this site. सुनिए plays Adarsh's own recordings, and a chapter that he has not recorded yet has no button. `python3 tools/vani.py <page> <recording>` cuts one recording of a page into its chapters at the pauses, evens the level and puts them in `src/audio/vani/hi/<page>/`; `tools/vani/hi.txt` gives the order. English pages play the Hindi recording until there is one in `src/audio/vani/en/`. It goes through `sound.alone`, so it ends every other sound and they end it.
- New icons are named in the data and collected by `node tools/signs.mjs <folder of lucide's icons>`; our own are in `src/lib/yatra/own.json`. The old scripts of "एक ब्राह्मी" are drawn from fonts by `tools/lipi.py`.
- After changing a text run `tools/dhara-fonts.mjs`; after changing a title run `tools/name.mjs`.

## Figures before 1950

One file in `src/data/before/` is one figure on `/british/` or `/madhya/`. `topic` and `line` join it to a line of our own time, which then gets the "इससे पहले" button. Three rules keep it honest:

- `area` says which land the figure covers: today's borders, undivided India, British India without the princely states, or Akbar's empire. Where the land or the way of counting changes inside a line, a year in `cuts` breaks it and `breaks` says why.
- `kind` is `counted` (full line) or `estimated` (dotted line). Where scholars disagree, `ranges` shows the lowest and the highest.
- Old money is never turned into today's rupees.

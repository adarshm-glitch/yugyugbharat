# Languages

One language is one file: `src/languages/<code>.json`. The build finds the file by itself and makes every page, the menu entry, the links search engines read and the data of "आज का भारत" from it. No other file has to change.

## Adding a language

1. **Start it.** The last word is the script, one of the names in `src/fonts/scripts.json`.

   ```
   npm run languages -- new gu "ગુજરાતી" Gujarati gujarati
   npm run fonts
   ```

   The site now builds with the new language. What is not translated yet shows in English.

2. **Translate it.** This writes a file of every phrase that is still missing, each with its English:

   ```
   npm run languages -- missing gu gu.json
   ```

   Put the translation in place of the English, in as many sittings as you like, and add it:

   ```
   npm run languages -- add gu gu.json
   ```

   Nothing is added if a number, a sign or a letter of another script is wrong; the message says where.

3. **Finish it.** `npm run languages` shows how complete every language is. At 100% run `npm run fonts` once more (it draws the site's name in the new letters), `npm run build`, and `npm run pictures -- gu` for the pictures that WhatsApp shows.

4. **Have it read.** `"review": true` puts a line at the foot of every page that a fluent reader has not checked it yet. Take it out when one has.

A script that is not in `src/fonts/scripts.json` needs one line there: its two fonts from Fontsource (one for reading, one for titles) and its Unicode range. One more in `FACE` in `tools/name.mjs` gives it a heavy face for the site's name; without it the names show in the title font.

"प्राचीन भारत" and "सनातन धारा" are in Hindi and English only. Other languages link to the nearer of the two by themselves.

## How a phrase is written

The site speaks Hindi first, and each phrase is listed under its Hindi:

```
"# स्टेशन": "# ಸ್ಟೇಷನ್‌ಗಳು"
"@ # तक": "@ # ವರೆಗೆ"
"# में से # पूरे": "{2} of {1} done"
```

- `#` is any number and `@` any month, so one line covers "12 स्टेशन" and "31 स्टेशन". Every `#` and `@` of the Hindi must be in the translation.
- `{1}`, `{2}` name the numbers when the language puts them in another order.
- `{n}` and other names in braces, and the signs `|`, `;`, `✓ ◐ ✗ ? –`, `%`, `₹`, stay as they are.
- A long text is found by its parts: sentences, then items between commas. A phrase used in two places needs one line.

## What the head of the file can say

| Field | Meaning |
|---|---|
| `name`, `english` | its own name, and its name in English |
| `order` | its place in the menu |
| `script` | a name from `src/fonts/scripts.json` |
| `months`, `weekdays` | twelve and seven, from January and from Sunday |
| `fallback` | what shows where a phrase is missing: `en` (usual) or `hi` |
| `details` | `"hi"` leaves the details of projects in Hindi, as Sanskrit does |
| `review` | `true` until a fluent reader has checked it |
| `tabs` | shorter names for any of the five tabs of "आज का भारत", for a language with long words |

## How each language is worded

Plain, educated words, as a person would say them aloud, not a translation. Words from Sanskrit where they are the normal ones in that language; Tamil keeps to Tamil words. Hindi and Sanskrit never take Persian or Arabic words. Names of places are written as people of that language write them. Keep labels short: a word too long for its column is set smaller, and past a limit it is broken with a hyphen.

## Every Sunday

New lines in `public/data/today.json` need their phrases in every language. One file holds them all:

```
npm run languages -- missing all new.json
npm run languages -- add all new.json
```

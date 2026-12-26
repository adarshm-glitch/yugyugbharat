# Fonts

All are open fonts under the SIL Open Font License 1.1 (https://openfontlicense.org), served from this site.

| File | Font | Used for |
|---|---|---|
| `text-<script>.woff2` | Noto Sans | Reading text in one Indian script |
| `title-<script>.woff2` | Anek, by Ek Type | Page titles in that script |
| `name-<script>.woff2` | Rozha One (Devanagari, Latin) and Noto Serif Black (the others), only the letters in use | The names of the five eras and the parts of प्राचीन भारत |
| `inter-latin.woff2` | Inter | English text, and numbers in every language |
| `display-latin.woff2` | Anek Devanagari's Latin letters | English titles |

`scripts.json` names the fonts of each script, and where a script needs it, more room between title lines (`lines`) or smaller titles (`size`). `npm run fonts` makes the files for every script a language uses, and at its end `tools/name.mjs` draws the name of the site in every language into `names.json`, as outlines that need no font, together with the width of the longest era name.

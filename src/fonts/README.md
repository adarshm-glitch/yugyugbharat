# Fonts

All are open fonts under the SIL Open Font License 1.1 (https://openfontlicense.org), served from this site.

| File | Font | Used for |
|---|---|---|
| `text-<script>.woff2` | Noto Sans | Reading text in one Indian script |
| `title-<script>.woff2` | Anek, by Ek Type | Page titles in that script |
| `mark-<script>.woff2` | Anek, by Ek Type | The name of the site |
| `inter-latin.woff2` | Inter | English text, and numbers in every language |
| `display-latin.woff2` | Anek Devanagari's Latin letters | English titles |

`scripts.json` names the fonts of each script, and where a script needs it, more room between title lines (`lines`) or smaller titles (`size`). `npm run fonts` makes the files for every script a language uses and `names.json`, the width of the site's name in each language.

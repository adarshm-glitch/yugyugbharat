// Finds the Hindi words inside the dashboard's own page and code. Shared by the build and by tools/languages.mjs.
const PAGE_TEXT = />([^<]*[\u0900-\u097f][^<]*)</g;
const PAGE_LABEL = /([\w-]+)="([^"]*[\u0900-\u097f][^"]*)"/g;
const CODE_WORD = /'([^'\n]*[\u0900-\u097f][^'\n]*)'|"([^"\n]*[\u0900-\u097f][^"\n]*)"/g;

export const inPage = (html, say) =>
  html.replace(PAGE_TEXT, (_, t) => `>${say(t)}<`).replace(PAGE_LABEL, (_, name, t) => `${name}="${say(t)}"`);

export const inCode = (code, say, place, plate) => {
  // The state map has room for two letters: the codes on vehicle number plates. It is set aside, so that a
  // language written in the same script as Hindi is not translated twice.
  let map = '';
  return code
    .replace(/^\/\/.*$/gm, '')
    .replace(/title:'[^']*',description:'[^']*',/g, '')
    .replace(/const TILE=.*?;\n/, (line) => {
      map = line.replace(/\['([^']+)','[^']+'/g, (_, name) => `['${place(name)}','${plate(name)}'`);
      return '/*TILE*/\n';
    })
    .replace(CODE_WORD, (_, a, b) => JSON.stringify(say(a ?? b)))
    .replace('/*TILE*/\n', () => map);
};

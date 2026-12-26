// The search of /khoj/. A word may be typed in Hindi or in English letters; small differences of spelling do not matter.
interface Index { places: [string, string][]; rows: [string, string, string, string, string, number, string?][] }
const hindi = document.documentElement.lang === 'hi', box = document.querySelector<HTMLInputElement>('#khoj')!, out = document.querySelector<HTMLElement>('#mile')!, said = document.querySelector<HTMLElement>('#kitne')!, first = document.querySelector<HTMLElement>('#pehle')!;
/** Nukta, chandrabindu and the class nasals are written in more than one way; so are long vowels in English letters. */
const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u093c]/g, '').replace(/ँ|[ङञणनम]्(?=[क-ह])/g, 'ं').replace(/\u200c|\u200d/g, '').replace(/[’'"“”.,:;()–-]/g, ' ')
  .replace(/aa/g, 'a').replace(/ee/g, 'i').replace(/oo/g, 'u').replace(/w/g, 'v').replace(/([bcdgjkpt])h/g, '$1').replace(/sh/g, 's').replace(/([a-z])\1/g, '$1').replace(/a\b/g, '').replace(/\s+/g, ' ').trim();
let index: Promise<{ i: Index; keys: { name: string[]; more: string }[] }> | undefined;
const load = () => (index ??= fetch('/data/khoj.json').then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<Index>; }).then((i) => ({ i, keys: i.rows.map((r) => ({ name: [plain(r[0]), plain(r[1])], more: plain(`${r[2]} ${r[3]} ${r[6] ?? ''}`) })) })).catch((e: unknown) => { index = undefined; throw e; }));
/** A page itself comes before a part of it, a whole word before a piece of one, a name before what is told of it. */
const worth = (k: { name: string[]; more: string }, words: string[], page: boolean) => { let sum = 0; for (const w of words) { let best = 0; for (const n of k.name) { if (n === w) best = Math.max(best, 12); else if (` ${n} `.includes(` ${w} `)) best = Math.max(best, n.startsWith(w) ? 10.5 : 10); else if (n.startsWith(w)) best = Math.max(best, 9); else if (` ${n}`.includes(` ${w}`)) best = Math.max(best, 7); else if (w.length > 2 && n.includes(w)) best = Math.max(best, 3); } if (!best && ` ${k.more}`.includes(` ${w}`)) best = 2; if (!best) return 0; sum += best; } return sum + (page ? 1.5 : 0) - Math.min(k.name[0]!.length, 60) / 100; };
let turn = 0;
const find = async () => {
  const mine = ++turn, words = plain(box.value).split(' ').filter(Boolean); first.hidden = !!words.length; if (!words.length) { out.replaceChildren(); said.textContent = ''; return; }
  try {
    const { i, keys } = await load(); if (mine !== turn) return;
    const seen = new Set<string>(), hit = keys.map((k, n) => [worth(k, words, !i.rows[n]![2] && !i.rows[n]![4].includes('#')), n] as const).filter(([w]) => w > 0).sort((a, b) => b[0] - a[0]).filter(([, n]) => { const r = i.rows[n]!, id = `${r[0]}${r[4]}`; if (seen.has(id)) return false; seen.add(id); return true; });
    said.textContent = hit.length ? (hindi ? `${hit.length} ${hit.length > 1 ? 'स्थानों' : 'स्थान'} पर मिला` : `Found in ${hit.length} ${hit.length > 1 ? 'places' : 'place'}`) : hindi ? 'यह शब्द नहीं मिला। छोटा अथवा दूसरा शब्द लिखकर देखिए।' : 'Nothing found. Try a shorter word, or another one.';
    out.replaceChildren(...hit.slice(0, 40).map(([, n]) => { const r = i.rows[n]!, li = document.createElement('li'), a = document.createElement('a'), b = document.createElement('b'), s = document.createElement('small'), p = document.createElement('span'); a.href = hindi ? r[4] : `/en${r[4]}`; b.textContent = (hindi ? r[0] : r[1]) || r[0]; s.textContent = hindi ? i.places[r[5]]![0] : i.places[r[5]]![1]; p.textContent = (hindi ? r[2] : r[3]).replaceAll(' | ', ', '); a.append(b, s, ...(p.textContent ? [p] : [])); li.append(a); return li; }));
    history.replaceState(null, '', `#${encodeURIComponent(box.value.trim())}`);
  } catch { said.textContent = hindi ? 'खोज की सूची नहीं आ सकी। नेटवर्क देखकर फिर प्रयास कीजिए।' : 'The index could not be fetched. Check the network and try again.'; }
};
let wait = 0; box.addEventListener('input', () => { clearTimeout(wait); wait = window.setTimeout(find, 120); }); box.addEventListener('focus', () => void load().catch(() => {}), { once: true }); box.form!.addEventListener('submit', (e) => { e.preventDefault(); void find(); box.blur(); });
first.addEventListener('click', (e) => { const q = (e.target as Element).closest<HTMLElement>('[data-q]'); if (q) { box.value = q.dataset.q!; void find(); } });
if (location.hash.length > 1) { try { box.value = decodeURIComponent(location.hash.slice(1)); void find(); } catch { /* not a word */ } } else if (matchMedia('(pointer: fine)').matches) box.focus();

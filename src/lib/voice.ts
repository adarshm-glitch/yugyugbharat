// "सुनिए": the presenter's own recording of a chapter. A second tap holds it, a third goes on from there; leaving the page or starting any other sound ends it.
import { sound } from './dhara/sound';
const hindi = document.documentElement.lang === 'hi';
const player = new Audio(); player.preload = 'none';
let now: HTMLButtonElement | undefined, last: HTMLButtonElement | undefined;
/** Where each chapter was left, in seconds. */
const left = new WeakMap<HTMLButtonElement, number>(), words = new WeakMap<HTMLButtonElement, string>();
const say = (b: HTMLButtonElement, text: string) => { b.querySelector('span')!.textContent = text; };
const stop = () => { const b = now; now = undefined; player.pause(); if (!b) return; left.set(b, player.ended ? 0 : player.currentTime); b.setAttribute('aria-pressed', 'false'); b.classList.remove('coming'); if (player.ended) b.style.removeProperty('--heard'); say(b, words.get(b)!); };
const end = () => { stop(); sound.done(stop); };
document.querySelectorAll<HTMLButtonElement>('[data-voice]').forEach((b) => {
  words.set(b, b.innerText.trim());
  b.addEventListener('click', () => {
    if (now === b) { end(); return; }
    stop(); sound.alone(stop); now = b; b.setAttribute('aria-pressed', 'true'); b.classList.add('coming'); say(b, hindi ? 'रोकिए' : 'Stop');
    if (last !== b) { player.src = b.dataset.voice!; last = b; }
    player.play().catch((e: unknown) => { if (now !== b || (e as Error).name === 'AbortError') return; end(); say(b, hindi ? 'ध्वनि नहीं आ सकी' : 'The sound did not come'); });
  });
});
/** Another chapter was heard in between: go on from where this one was left. */
player.addEventListener('loadedmetadata', () => { const from = now && left.get(now); if (from) player.currentTime = from; });
player.addEventListener('playing', () => now?.classList.remove('coming'));
player.addEventListener('timeupdate', () => { if (now && player.duration) now.style.setProperty('--heard', `${(100 * player.currentTime) / player.duration}%`); });
player.addEventListener('ended', end);
document.addEventListener('visibilitychange', () => { if (document.hidden && now) end(); }); addEventListener('pagehide', stop);

// "सुनिए": the phone's own voice reads a chapter aloud. Tapping again, leaving the page or starting any other sound ends it.
import { sound } from './dhara/sound';
const hindi = document.documentElement.lang === 'hi', tongue = hindi ? 'hi-IN' : 'en-IN', speech = window.speechSynthesis as SpeechSynthesis | undefined;
let now: HTMLButtonElement | undefined, turn = 0;
/** The most natural voice the phone has for the language of the page. */
const best = () => {
  const own = (speech?.getVoices() ?? []).filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith(tongue.slice(0, 2))), worth = (v: SpeechSynthesisVoice) => (/premium|natural|neural/i.test(v.name) ? 8 : /enhanced|online/i.test(v.name) ? 6 : /google|lekha|swara|kalpana|veena|rishi/i.test(v.name) ? 3 : 0) + (/in$/i.test(v.lang) ? 4 : 0) - (/compact|eloquence/i.test(v.voiceURI) ? 2 : 0);
  return own.sort((a, b) => worth(b) - worth(a))[0];
};
const mark = (b: HTMLButtonElement, on: boolean) => { b.setAttribute('aria-pressed', String(on)); b.querySelector('span')!.textContent = on ? (hindi ? 'रोकिए' : 'Stop') : hindi ? 'सुनिए' : 'Listen'; };
const stop = () => { turn++; speech?.cancel(); if (now) mark(now, false); now = undefined; };
/** What a chapter says: its name, its line, what its picture is showing now, the tradition and the evidence. */
const story = (c: Element) => ['h2', 'header p', '.stage .card h3', '.stage .card p:not(.where):not(.soft):not(.mantra)', '.clocks dd'].flatMap((q) => [...c.querySelectorAll<HTMLElement>(q)]).filter((e) => e.getClientRects().length).map((e) => e.innerText.trim()).filter(Boolean);
/** Long texts are cut off by some phones, so each sentence is said by itself. */
const cut = (text: string) => text.replace(/\s+/g, ' ').replace(/ई\.पू\./g, 'ईसा पूर्व').match(/[^।.!?;]+(?:[.](?=\d)[^।.!?;]*)*[।.!?;]*/g) ?? [];
document.querySelectorAll<HTMLButtonElement>('[data-voice]').forEach((b) => {
  if (!speech || typeof SpeechSynthesisUtterance === 'undefined') return;
  speech.getVoices(); b.hidden = false;
  b.addEventListener('click', () => {
    if (now === b) { stop(); sound.done(stop); return; }
    stop(); sound.alone(stop); now = b; mark(b, true); const mine = ++turn, voice = best(), parts = story(b.closest('.chapter')!).flatMap(cut).filter((s) => /[\p{L}\d]/u.test(s));
    const mute = () => { if (mine !== turn) return; stop(); sound.done(stop); b.querySelector('span')!.textContent = hindi ? 'इस फ़ोन में हिंदी वाणी नहीं है' : 'This phone has no English voice'; };
    if (speech.getVoices().length && !voice) { mute(); return; }
    const next = (i: number) => {
      if (mine !== turn) return; if (i >= parts.length) { stop(); sound.done(stop); return; }
      const u = new SpeechSynthesisUtterance(parts[i]!.trim()); u.lang = tongue; if (voice) u.voice = voice; u.rate = hindi ? 0.92 : 0.95; u.pitch = 1;
      u.onend = () => next(i + 1); u.onerror = (e) => { if (/unavailable|synthesis-failed/.test(e.error)) mute(); else if (mine === turn) { stop(); sound.done(stop); } }; speech.speak(u);
    };
    next(0);
  });
});
document.addEventListener('visibilitychange', () => { if (document.hidden && now) stop(); }); addEventListener('pagehide', stop);

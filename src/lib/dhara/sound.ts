// Every sound of "सनातन धारा" is a recording of a real instrument; nothing is made by the computer. The voices of the Veda are pandits' own (scenes/shruti.ts).
// Only one thing sounds at a time: the tanpura of the page, or a recitation. Starting one ends the other, and a stop ends everything,
// also what was still on its way.
import a4 from '../../audio/harp-a4.mp3?url';
import c5 from '../../audio/harp-c5.mp3?url';
import d4 from '../../audio/harp-d4.mp3?url';
import e5 from '../../audio/harp-e5.mp3?url';
import f4 from '../../audio/harp-f4.mp3?url';
import ghanti from '../../audio/ghanti.mp3?url';
import guru from '../../audio/guru.mp3?url';
import laghu from '../../audio/laghu.mp3?url';

/** The twelve notes of the octave in just intonation, as they stand over the सा of a tanpura. */
const RATIOS = [1, 16 / 15, 9 / 8, 6 / 5, 5 / 4, 4 / 3, 45 / 32, 3 / 2, 8 / 5, 5 / 3, 9 / 5, 15 / 8];
/** Plucked strings with the pitch each was recorded at. */
const STRINGS: [url: string, pitch: number][] = [[d4, 291.5], [f4, 349.1], [a4, 437.2], [c5, 519.8], [e5, 654.6]];
/** Put among the pages by tools/tanpura.mjs at the end of the build. */
const TANPURA = '/dhvani/tanpura.mp3';
/** The even part of that recording, in seconds, and how long its end and its beginning flow into each other. */
const FROM = 2, TO = 46, FLOW = 4;

// ---- the phone's leave to be heard
// An iPhone on silent mutes sound that a page makes, though not music or video. The page has to say that it is playing music:
// through the audio session where there is one, and on older phones by keeping an empty recording running beside the sound.
let empty: HTMLAudioElement | undefined;
const session = () => (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
const apple = () => /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const silence = () => {
  const n = 4000, d = new DataView(new ArrayBuffer(44 + n)), put = (at: number, t: string) => [...t].forEach((c, i) => d.setUint8(at + i, c.charCodeAt(0)));
  put(0, 'RIFF'); d.setUint32(4, 36 + n, true); put(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); put(36, 'data'); d.setUint32(40, n, true);
  for (let i = 0; i < n; i++) d.setUint8(44 + i, 128);
  return URL.createObjectURL(new Blob([d], { type: 'audio/wav' }));
};
/** Has to run inside the touch itself, before anything is waited for. */
const claim = () => {
  const s = session();
  try { if (s) s.type = 'playback'; } catch { /* the phone keeps its own way */ }
  if (s || !apple()) return;
  if (!empty) { empty = new Audio(silence()); empty.loop = true; empty.setAttribute('playsinline', ''); }
  void empty.play().catch(() => { /* heard only when the phone is not on silent */ });
};
const release = () => { empty?.pause(); const s = session(); try { if (s) s.type = 'auto'; } catch { /* as above */ } };

// ---- the instruments
let ctx: AudioContext | undefined, all: GainNode, sa = 138.59;
let drone: { source: AudioBufferSourceNode; level: GainNode } | undefined;
let loop: Promise<AudioBuffer> | undefined, small: Promise<{ strings: { b: AudioBuffer; pitch: number }[]; bell: AudioBuffer; heavy: AudioBuffer; light: AudioBuffer }> | undefined;
const load = async (c: AudioContext, url: string) => { const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`); return c.decodeAudioData(await r.arrayBuffer()); };

/** Cuts the even part out and lets its end flow into its beginning, so that the round has no seam. Also sets the level. */
const round = (c: AudioContext, b: AudioBuffer) => {
  const rate = b.sampleRate, from = Math.floor(Math.min(FROM, b.duration * 0.05) * rate), to = Math.floor(Math.min(TO, b.duration * 0.98) * rate), flow = Math.floor(Math.min(FLOW, (to - from) / rate / 4) * rate), n = to - from - flow;
  const out = c.createBuffer(b.numberOfChannels, n, rate); let sum = 0;
  for (let k = 0; k < b.numberOfChannels; k++) {
    const x = b.getChannelData(k), y = out.getChannelData(k);
    for (let i = 0; i < n; i++) y[i] = i < flow ? x[from + i]! * Math.sin((i / flow) * Math.PI / 2) + x[from + n + i]! * Math.cos((i / flow) * Math.PI / 2) : x[from + i]!;
    for (let i = 0; i < n; i += 16) sum += y[i]! * y[i]!;
  }
  const level = 0.1 / (Math.sqrt(sum / ((n / 16) * b.numberOfChannels)) || 1);
  for (let k = 0; k < b.numberOfChannels; k++) { const y = out.getChannelData(k); for (let i = 0; i < n; i++) y[i]! *= level; }
  return out;
};
/** Listens for the सा of the tanpura, so that the notes of the page are in tune with it: the pitch whose first five overtones ring the most. */
const pitchOf = (b: AudioBuffer) => {
  const step = 4, rate = b.sampleRate / step, x = b.getChannelData(0), d = new Float32Array(Math.min(Math.floor(rate * 8), Math.floor(x.length / step)));
  for (let i = 0; i < d.length; i++) d[i] = x[i * step]! + x[i * step + 1]! + x[i * step + 2]! + x[i * step + 3]!;
  const rings = (f: number, n: number) => {
    let sum = 0;
    for (let h = 1; h < 6; h++) { const c = 2 * Math.cos((2 * Math.PI * f * h) / rate); let u = 0, v = 0; for (let i = 0; i < n; i++) { const w = d[i]! + c * u - v; v = u; u = w; } sum += Math.sqrt(Math.sqrt(Math.max(0, u * u + v * v - c * u * v))); }
    return sum;
  };
  const best = (from: number, to: number, by: number, n: number) => { let at = from, top = 0, sum = 0, k = 0; for (let f = from; f <= to; f += by) { const r = rings(f, n); sum += r; k++; if (r > top) { top = r; at = f; } } return { at, clear: top / (sum / k) }; };
  const near = best(120, 158, 0.4, Math.min(d.length, Math.floor(rate * 2.5)));
  return near.clear < 1.4 ? sa : best(near.at - 0.5, near.at + 0.5, 0.05, d.length).at;
};
const tanpura = () => (loop ??= load(ctx!, TANPURA).then((b) => { const r = round(ctx!, b); sa = pitchOf(r); return r; }).catch((e: unknown) => { loop = undefined; throw e; }));
const pieces = () => (small ??= Promise.all([...STRINGS.map(([url]) => url), ghanti, guru, laghu].map((u) => load(ctx!, u)))
  .then((b) => ({ strings: STRINGS.map(([, pitch], i) => ({ b: b[i]!, pitch })), bell: b[5]!, heavy: b[6]!, light: b[7]! })).catch((e: unknown) => { small = undefined; throw e; }));
/** Notes that sound now or are still to come. */
const loose = new Map<AudioBufferSourceNode, GainNode>();
/** Lets go of them all, within a quarter of a second. */
const still = () => { const t = ctx?.currentTime ?? 0; loose.forEach((g, s) => { g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + 0.2); s.stop(t + 0.25); }); loose.clear(); };
const play = (b: AudioBuffer, gain: number, when: number, rate = 1) => { const s = ctx!.createBufferSource(), g = ctx!.createGain(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = gain; s.connect(g).connect(all); loose.set(s, g); s.onended = () => loose.delete(s); s.start(ctx!.currentTime + when); };

// ---- who may sound
/** Goes up with every start and stop; whatever was begun under an older number is given up. */
let turn = 0, sleep = 0, other: (() => void) | undefined, stuck: (why: 'held' | 'lost') => void = () => {};
const heard = new Set<(on: boolean, coming: boolean) => void>();
const tell = (on: boolean, coming = false) => { sound.on = on; sound.coming = coming; heard.forEach((f) => f(on, coming)); };
/** Ends the recitation, if there is one. */
const hush = () => { const f = other; other = undefined; f?.(); };
/** Opens the way for sound, inside a touch. */
const wake = () => {
  if (typeof AudioContext === 'undefined') return false;
  claim(); clearTimeout(sleep);
  if (!ctx) {
    ctx = new AudioContext({ latencyHint: 'playback' }); all = ctx.createGain();
    const even = ctx.createDynamicsCompressor(); even.threshold.value = -9; even.knee.value = 9; even.ratio.value = 8; even.attack.value = 0.003; even.release.value = 0.25;
    all.connect(even).connect(ctx.destination);
  }
  all.gain.cancelScheduledValues(ctx.currentTime); all.gain.setValueAtTime(1, ctx.currentTime);
  return true;
};
const rest = (seconds: number) => { clearTimeout(sleep); sleep = window.setTimeout(() => { if (sound.on || sound.coming) return; void ctx?.suspend(); release(); }, seconds * 1000); };
/** A note, a bell or a beat that a touch asked for. It ends a recitation, and falls silent with everything else at a stop. */
const touch = (f: (p: Awaited<ReturnType<typeof pieces>>) => void, seconds: number) => {
  hush(); if (!wake()) return;
  const mine = turn; void Promise.all([ctx!.resume(), pieces()]).then(([, p]) => { if (mine === turn) f(p); }).catch(() => { /* the picture goes on without it */ });
  if (!sound.on && !sound.coming) rest(seconds);
};
const pluck = (p: Awaited<ReturnType<typeof pieces>>, n: number, gain: number, when: number) => {
  const f = sa * 2 * RATIOS[((n % 12) + 12) % 12]! * 2 ** Math.floor(n / 12), s = p.strings.reduce((a, b) => (Math.abs(Math.log(b.pitch / f)) < Math.abs(Math.log(a.pitch / f)) ? b : a));
  play(s.b, gain, when, f / s.pitch);
};

export const sound = {
  /** The tanpura is sounding; it has been asked for and is on its way. */
  on: false, coming: false,
  listen: (f: (on: boolean, coming: boolean) => void) => { heard.add(f); },
  /** What to say when the phone holds the sound back, or when the recording cannot be had. */
  ifStuck: (f: (why: 'held' | 'lost') => void) => { stuck = f; },
  start: async () => {
    if (sound.on || sound.coming) return;
    hush(); if (!wake()) return;
    const mine = ++turn; tell(false, true);
    const open = ctx!.resume(), wait = window.setTimeout(() => { if (mine === turn && ctx!.state !== 'running') stuck('held'); }, 2500);
    try {
      const b = await tanpura(); await open; if (mine !== turn) return;
      const source = ctx!.createBufferSource(), level = ctx!.createGain(), t = ctx!.currentTime;
      source.buffer = b; source.loop = true; level.gain.setValueAtTime(0, t); level.gain.linearRampToValueAtTime(1, t + 2.5);
      source.connect(level).connect(all); source.start(); drone = { source, level }; tell(true);
      void pieces().catch(() => { /* only the notes are missing */ });
    } catch { if (mine === turn) { turn++; tell(false); rest(0); stuck('lost'); } } finally { clearTimeout(wait); }
  },
  /** Ends everything, at once. */
  stop: () => {
    turn++; hush(); tell(false); if (!ctx) return; still();
    const t = ctx.currentTime, d = drone; drone = undefined;
    all.gain.cancelScheduledValues(t); all.gain.setValueAtTime(all.gain.value, t); all.gain.linearRampToValueAtTime(0, t + 0.25);
    if (d) window.setTimeout(() => { d.source.stop(); d.source.disconnect(); d.level.disconnect(); }, 280);
    rest(0.35);
  },
  /** Silence for a recitation. `end` closes it when something else is to be heard. */
  alone: (end: () => void) => { sound.stop(); other = end; tell(false); },
  /** The recitation has closed by itself. */
  done: (end: () => void) => { if (other === end) { other = undefined; tell(sound.on, sound.coming); } },
  /** Is anything to be heard? */
  any: () => sound.on || sound.coming || !!other,
  /** Notes on a string, 0 being सा: [note, seconds from now]. */
  notes: (list: [note: number, when: number][], gain = 0.75) => touch((p) => list.forEach(([n, when]) => pluck(p, n, gain, when)), 4 + Math.max(...list.map((x) => x[1]))),
  /** Ends the notes and leaves the tanpura. */
  still,
  /** The bell of a temple, only for someone who walks with sound. */
  bell: () => { if (sound.on) touch((p) => play(p.bell, 0.35, 0), 5); },
  /** Beats of a metre: true for the long syllable. */
  beats: (list: [long: boolean, when: number][]) => touch((p) => list.forEach(([long, when]) => play(long ? p.heavy : p.light, long ? 0.9 : 0.6, when)), 2 + Math.max(...list.map((x) => x[1]))),
};
// Sound never goes on behind the visitor's back.
if (typeof document !== 'undefined') { document.addEventListener('visibilitychange', () => { if (document.hidden && (sound.on || sound.coming)) sound.stop(); }); addEventListener('pagehide', () => sound.stop()); }

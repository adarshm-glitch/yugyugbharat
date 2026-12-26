// Every sound of "सनातन धारा", made in the browser: there is no recording to download.
// A tanpura keeps सा and प; the twelve chapters are the twelve notes of the octave, in just intonation.
export const RATIOS = [1, 16 / 15, 9 / 8, 6 / 5, 5 / 4, 4 / 3, 45 / 32, 3 / 2, 8 / 5, 5 / 3, 9 / 5, 15 / 8];
const SA = 138.59;
const LOUD = 2.2;
const RATE = 22050;
type Air = 'night' | 'birds' | 'fire' | 'wind' | 'rain' | 'river' | 'sea' | 'temple' | 'evening' | 'still';
/** One syllable of a chant: its vowel, whether it is long, and its tone: -1 अनुदात्त, 0 उदात्त, 1 स्वरित. */
export type Syllable = [vowel: string, long: 0 | 1, tone: -1 | 0 | 1];

export const maker = (ctx: BaseAudioContext, out: AudioNode) => {
  const dry = ctx.createGain(), wet = ctx.createGain(), hall = ctx.createConvolver();
  const echo = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), e = echo.getChannelData(0);
  for (let i = 0; i < e.length; i++) e[i] = (Math.random() * 2 - 1) * (1 - i / e.length) ** 3.2;
  hall.buffer = echo;
  dry.connect(out); dry.connect(hall); hall.connect(wet); wet.connect(out);
  wet.gain.value = 0.16;

  const kept = new Map<string, AudioBuffer>();
  const keep = (key: string, seconds: number, fill: (d: Float32Array) => void) => {
    let b = kept.get(key);
    if (!b) { b = ctx.createBuffer(1, Math.floor(RATE * seconds), RATE); fill(b.getChannelData(0)); kept.set(key, b); }
    return b;
  };
  const noise = () => keep('noise', 4, (d) => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; });

  /** A plucked string (Karplus and Strong): noise going round a loop that softens it. */
  const string = (f: number) => keep(`s${f.toFixed(1)}`, 2.2, (d) => {
    const n = RATE / f, whole = Math.floor(n - 0.5), part = n - 0.5 - whole;
    const loop = new Float32Array(whole + 1);
    let soft = 0;
    for (let i = 0; i <= whole; i++) loop[i] = soft = soft * 0.35 + (Math.random() * 2 - 1) * 0.65;
    const lean = loop.reduce((x, y) => x + y, 0) / loop.length;
    loop.forEach((v, i) => (loop[i] = v - lean));
    let last = 0, k = 0;
    for (let i = 0; i < d.length; i++) {
      const a = loop[k]!, b = loop[(k + 1) % loop.length]!;
      const now = a * part + b * (1 - part);
      loop[k] = (now + last) * 0.4975; last = now; k = (k + 1) % loop.length;
      d[i] = now * Math.min(1, i / 60) * Math.min(1, (d.length - i) / 4000);
    }
  });
  /** One string of a tanpura: its overtones bloom one after another, as the thread on the bridge makes them. */
  const tanpura = (f: number) => keep(`t${f.toFixed(1)}`, 5.2, (d) => {
    const top = Math.min(28, Math.floor(7500 / f)), step = 64;
    for (let h = 1; h <= top; h++) {
      const w = (2 * Math.PI * f * h * (1 + 0.00004 * h * h)) / RATE, c = 2 * Math.cos(w);
      const bloom = 0.05 + h * 0.055, fade = 2.6 - h * 0.045, size = 0.9 / h ** 0.62;
      const loud = (t: number) => size * Math.min(1, t / 0.012) * (0.35 + Math.exp(-(((t - bloom) / 0.5) ** 2))) * Math.exp(-t / fade);
      let a = 0, b = -Math.sin(w), from = 0;
      for (let i = 0; i < d.length; i += step) {
        const to = loud((i + step) / RATE), up = (to - from) / step;
        for (let j = i; j < Math.min(d.length, i + step); j++) { const x = c * a - b; b = a; a = x; from += up; d[j]! += x * from; }
      }
    }
    for (let i = 1; i < 5000; i++) d[d.length - i]! *= i / 5000;
    let peak = 0; for (const v of d) peak = Math.max(peak, Math.abs(v));
    for (let i = 0; i < d.length; i++) d[i]! /= peak;
  });
  const bronze = (f: number, seconds: number) => keep(`b${f}`, seconds, (d) => {
    const parts = [[0.5, 1, 1], [1, 0.9, 0.8], [1.19, 0.55, 0.6], [1.5, 0.4, 0.5], [2, 0.6, 0.45], [2.74, 0.35, 0.3], [3, 0.25, 0.25], [3.76, 0.2, 0.18], [4.07, 0.15, 0.14], [5.2, 0.1, 0.09]] as const;
    for (const [r, size, stay] of parts) {
      const w = (2 * Math.PI * f * r) / RATE;
      for (let i = 0; i < d.length; i++) d[i]! += (Math.sin(w * i) * 0.6 + Math.sin(w * 1.0016 * i) * 0.4) * size * 0.22 * Math.exp(-i / (RATE * seconds * 0.32 * stay)) * Math.min(1, i / 40) * Math.min(1, (d.length - i) / 3000);
    }
  });
  const play = (b: AudioBuffer, gain: number, when = 0, to: AudioNode = dry, rate = 1) => {
    const s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = b; s.playbackRate.value = rate; g.gain.value = gain;
    s.connect(g).connect(to); s.start(ctx.currentTime + when);
    return { s, g };
  };
  /** Note 0 is सा; 12 is the सा above. */
  const pitch = (n: number) => SA * 2 * RATIOS[((n % 12) + 12) % 12]! * 2 ** Math.floor(n / 12);
  const note = (n: number, gain = 0.5, when = 0) => { play(string(pitch(n)), gain, when); };
  const bell = (gain = 0.4, when = 0, f = 415) => { play(bronze(f, 4.5), gain, when); };
  const ting = (gain = 0.2, when = 0) => { play(bronze(2210, 1.4), gain, when); };
  const drum = (heavy: boolean, gain = 0.6, when = 0) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + when;
    o.frequency.setValueAtTime(heavy ? 150 : 330, t); o.frequency.exponentialRampToValueAtTime(heavy ? 68 : 270, t + 0.09);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + (heavy ? 0.55 : 0.16));
    o.connect(g).connect(dry); o.start(t); o.stop(t + 0.6);
  };
  const conch = (gain = 0.3, when = 0) => {
    const t = ctx.currentTime + when, o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(), v = ctx.createOscillator(), vg = ctx.createGain();
    o.type = 'sawtooth'; f.type = 'lowpass'; f.Q.value = 3;
    o.frequency.setValueAtTime(262, t); o.frequency.exponentialRampToValueAtTime(SA * 2, t + 0.5); o.frequency.setValueAtTime(SA * 2, t + 2.6); o.frequency.exponentialRampToValueAtTime(268, t + 3.4);
    f.frequency.setValueAtTime(380, t); f.frequency.linearRampToValueAtTime(1150, t + 1.1); f.frequency.linearRampToValueAtTime(420, t + 3.4);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.45); g.gain.setValueAtTime(gain, t + 2.4); g.gain.exponentialRampToValueAtTime(0.0001, t + 3.4);
    v.frequency.value = 5.2; vg.gain.value = 2.4; v.connect(vg).connect(o.frequency);
    o.connect(f).connect(g).connect(dry); o.start(t); v.start(t); o.stop(t + 3.5); v.stop(t + 3.5);
  };

  // A humming voice: a buzz shaped by the three hollows of the mouth. It gives the vowels and the three tones of a mantra.
  const MOUTH: Record<string, [number, number, number]> = { a: [680, 1150, 2500], i: [300, 2200, 2900], u: [320, 820, 2350], e: [430, 1950, 2600], o: [440, 880, 2450], r: [420, 1350, 1750], m: [260, 950, 2200] };
  const chant = (syllables: Syllable[], beat = 0.2, gain = 0.5, when = 0) => {
    const t0 = ctx.currentTime + when + 0.02, o = ctx.createOscillator(), g = ctx.createGain(), sum = ctx.createGain();
    o.type = 'sawtooth'; g.gain.value = 0;
    const filters = [0, 1, 2].map((k) => { const f = ctx.createBiquadFilter(), a = ctx.createGain(); f.type = 'bandpass'; f.Q.value = [6, 10, 12][k]!; a.gain.value = [1, 0.55, 0.22][k]!; o.connect(f).connect(a).connect(sum); return f; });
    sum.connect(g).connect(dry);
    let t = t0;
    syllables.forEach(([v, long, tone]) => {
      const last = beat * (long ? 1.9 : 1), f = SA * (tone < 0 ? 8 / 9 : tone > 0 ? 9 / 8 : 1);
      o.frequency.setTargetAtTime(f, t, 0.025);
      filters.forEach((q, k) => q.frequency.setTargetAtTime(MOUTH[v]![k]!, t, 0.03));
      g.gain.setTargetAtTime(gain, t, 0.018);
      g.gain.setTargetAtTime(gain * 0.12, t + last - 0.045, 0.014);
      t += last;
    });
    g.gain.setTargetAtTime(0, t - 0.03, 0.05);
    o.start(t0); o.stop(t + 0.4);
    return t - t0;
  };

  /** The air of a place: loops and small chances, all quiet. Returns a way to end it. */
  const air = (kind: Air, seconds?: number) => {
    const g = ctx.createGain(), t = ctx.currentTime, off: (() => void)[] = [];
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.8, t + 1.6); g.connect(dry);
    const hiss = (type: BiquadFilterType, f: number, q: number, gain: number, sway = 0, depth = 0) => {
      const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), v = ctx.createGain();
      s.buffer = noise(); s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; v.gain.value = gain;
      s.connect(b).connect(v).connect(g); s.start(t, Math.random() * 3); off.push(() => s.stop(ctx.currentTime + 1.5));
      if (sway) { const l = ctx.createOscillator(), d = ctx.createGain(); l.frequency.value = sway; d.gain.value = gain * depth; l.connect(d).connect(v.gain); l.start(t); off.push(() => l.stop(ctx.currentTime + 1.5)); }
    };
    const chance = (every: number, act: (when: number) => void) => {
      if (seconds) { for (let x = every * 0.4; x < seconds; x += every * (0.5 + Math.random())) act(x); return; }
      let id = 0; const again = () => { id = window.setTimeout(() => { act(0); again(); }, every * (500 + Math.random() * 1000)); };
      again(); off.push(() => clearTimeout(id));
    };
    const chirp = (when: number, f: number, n: number, gain: number) => {
      const o = ctx.createOscillator(), v = ctx.createGain(), at = ctx.currentTime + when; v.gain.value = 0; o.connect(v).connect(g);
      for (let i = 0; i < n; i++) { const a = at + i * 0.13; o.frequency.setValueAtTime(f, a); o.frequency.exponentialRampToValueAtTime(f * (1.25 + Math.random() * 0.3), a + 0.05); o.frequency.exponentialRampToValueAtTime(f * 0.9, a + 0.1); v.gain.setValueAtTime(0, a); v.gain.linearRampToValueAtTime(gain, a + 0.02); v.gain.linearRampToValueAtTime(0, a + 0.1); }
      o.start(at); o.stop(at + n * 0.13 + 0.1);
    };
    const cricket = (when: number) => { const o = ctx.createOscillator(), v = ctx.createGain(), at = ctx.currentTime + when; o.frequency.value = 4300 + Math.random() * 300; v.gain.value = 0; o.connect(v).connect(g); for (let i = 0; i < 14; i++) { v.gain.setValueAtTime(0, at + i * 0.045); v.gain.linearRampToValueAtTime(0.018, at + i * 0.045 + 0.012); v.gain.linearRampToValueAtTime(0, at + i * 0.045 + 0.03); } o.start(at); o.stop(at + 0.8); };
    if (kind === 'night') { chance(1.7, cricket); hiss('lowpass', 260, 0.4, 0.05, 0.07, 0.6); }
    if (kind === 'birds') { chance(1.5, (w) => chirp(w, 1900 + Math.random() * 1500, 2 + Math.floor(Math.random() * 4), 0.035)); hiss('bandpass', 500, 0.5, 0.025, 0.09, 0.7); }
    if (kind === 'fire') { hiss('bandpass', 240, 0.6, 0.11, 0.7, 0.4); chance(0.16, (w) => play(keep('crack', 0.03, (d) => { for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / 70); }), 0.05 + Math.random() * 0.16, w, g, 0.6 + Math.random())); }
    if (kind === 'wind') { hiss('bandpass', 420, 0.7, 0.1, 0.11, 0.75); hiss('bandpass', 1700, 0.8, 0.02, 0.17, 0.8); chance(5, (w) => chirp(w, 1500, 2, 0.02)); }
    if (kind === 'rain') { hiss('highpass', 1400, 0.3, 0.075, 0.13, 0.25); hiss('lowpass', 420, 0.5, 0.09, 0.05, 0.5); }
    if (kind === 'river') { hiss('bandpass', 620, 0.8, 0.09, 0.23, 0.45); hiss('bandpass', 1500, 1.4, 0.03, 0.61, 0.6); chance(6, (w) => play(bronze(415, 4.5), 0.05, w, g)); }
    if (kind === 'sea') { hiss('lowpass', 520, 0.4, 0.17, 0.09, 0.85); hiss('bandpass', 1900, 0.5, 0.022, 0.09, 0.95); }
    if (kind === 'temple') { hiss('lowpass', 300, 0.4, 0.05); chance(4.5, (w) => play(bronze(415, 4.5), 0.1, w, g)); }
    if (kind === 'evening') { chance(2.6, cricket); chance(2.2, (w) => play(bronze(2210, 1.4), 0.05, w, g)); }
    return () => { const n = ctx.currentTime; g.gain.cancelScheduledValues(n); g.gain.setTargetAtTime(0.0001, n, 0.4); off.forEach((f) => f()); setTimeout(() => g.disconnect(), 2500); };
  };
  /** One round of the tanpura: प सा सा सा, the last an octave lower. */
  const round = (when = 0, gain = 0.13) => { [[SA * 1.5, 0], [SA * 2, 1.05], [SA * 2, 2.0], [SA, 2.95]].forEach(([f, at]) => play(tanpura(f!), gain * (f === SA ? 1.15 : 0.8), when + at!)); };
  return { note, bell, ting, drum, conch, chant, air, round };
};

type Maker = ReturnType<typeof maker>;
let ctx: AudioContext | undefined, make: Maker | undefined, all: GainNode, timer = 0, end: (() => void) | undefined, kind: Air = 'night', next = 0;

// An iPhone on silent mutes sound that a page makes itself, though not music or video. The page has to say that it is playing music:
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
const drone = () => {
  if (!ctx || !make) return;
  while (next < ctx.currentTime + 2.5) { make.round(Math.max(0, next - ctx.currentTime)); next += 4.1; }
};
const heard = new Set<(on: boolean) => void>();
let stuck: () => void = () => {};
const change = (on: boolean) => { sound.on = on; heard.forEach((f) => f(on)); };
/** Quiet until someone asks for sound; every call is safe before that. */
export const sound = {
  on: false,
  listen: (f: (on: boolean) => void) => { heard.add(f); },
  /** What to do when the phone does not let the sound begin. */
  ifStuck: (f: () => void) => { stuck = f; },
  start: async () => {
    if (typeof AudioContext === 'undefined') return;
    claim();
    if (!ctx) {
      const c = new AudioContext({ latencyHint: 'playback' });
      // Loud enough for the small speaker of a phone, and held below the point where it would crackle.
      all = c.createGain(); const even = c.createDynamicsCompressor(); even.threshold.value = -16; even.knee.value = 8; even.ratio.value = 12; even.attack.value = 0.002; even.release.value = 0.2;
      all.connect(even).connect(c.destination); make = maker(c, all); ctx = c;
    }
    const wait = window.setTimeout(() => stuck(), 1500);
    try { await ctx.resume(); } finally { clearTimeout(wait); }
    all.gain.cancelScheduledValues(ctx.currentTime); all.gain.setTargetAtTime(LOUD, ctx.currentTime, 0.2);
    if (!sound.on) { next = ctx.currentTime + 0.1; drone(); clearInterval(timer); timer = window.setInterval(drone, 900); end?.(); end = make!.air(kind); }
    change(true);
  },
  stop: () => {
    change(false); clearInterval(timer); end?.(); end = undefined;
    if (ctx) { all.gain.setTargetAtTime(0, ctx.currentTime, 0.15); const c = ctx; setTimeout(() => { if (!sound.on) { void c.suspend(); release(); } }, 900); }
  },
  /** Another place, another air. */
  place: (k: Air) => { if (k === kind) return; kind = k; if (sound.on && make) { end?.(); end = make.air(k); } },
  note: (n: number, gain?: number, when?: number) => { if (sound.on) make!.note(n, gain, when); },
  bell: (gain?: number, when?: number, f?: number) => { if (sound.on) make!.bell(gain, when, f); },
  ting: (gain?: number, when?: number) => { if (sound.on) make!.ting(gain, when); },
  drum: (heavy: boolean, gain?: number, when?: number) => { if (sound.on) make!.drum(heavy, gain, when); },
  conch: () => { if (sound.on) make!.conch(); },
  /** Returns how long the words last, also when nothing is heard, so that pictures can keep time with it. */
  chant: (s: Syllable[], beat = 0.2, gain?: number) => { if (sound.on) make!.chant(s, beat, gain); return s.reduce((t, x) => t + beat * (x[1] ? 1.9 : 1), 0); },
};
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => { if (!ctx || !sound.on) return; if (document.hidden) void ctx.suspend(); else void ctx.resume(); });
  // After a call or another app the phone may wait for a touch before it lets the sound go on.
  document.addEventListener('click', () => { if (ctx && sound.on && ctx.state !== 'running') { claim(); void ctx.resume(); } }, true);
}
export type { Air };

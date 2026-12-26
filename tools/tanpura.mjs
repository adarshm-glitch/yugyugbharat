// Runs at the end of every build. Fetches the tanpura of /dhara/ once, keeps only the part the page plays and puts it among the pages,
// so that a visitor gets it from the site itself in a moment. "Tanpura 10" by sankalp, Creative Commons 0, https://freesound.org/s/153262/
// When it cannot be fetched the build goes on: netlify.toml then sends the same address on to Freesound, which is only slower.
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const FROM = 'https://cdn.freesound.org/previews/153/153262_1859932-hq.mp3';
const TO = new URL('../dist/dhvani/tanpura.mp3', import.meta.url);
/** Seconds to keep: sound.ts plays up to the 46th, and wants a little more behind it. */
const KEEP = 48;

const RATES = { 3: [44100, 48000, 32000], 2: [22050, 24000, 16000], 0: [11025, 12000, 8000] };
const BITS = { 3: [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], 2: [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160] };

/** The frame that begins at `at`: its length in bytes and in seconds, or nothing when none begins there. */
const frame = (b, at) => {
  if (at + 4 > b.length || b[at] !== 0xff || (b[at + 1] & 0xe0) !== 0xe0) return;
  const version = (b[at + 1] >> 3) & 3, layer = (b[at + 1] >> 1) & 3, rate = RATES[version]?.[(b[at + 2] >> 2) & 3], bits = (version === 3 ? BITS[3] : BITS[2])[b[at + 2] >> 4];
  if (layer !== 1 || !rate || !bits) return;
  const samples = version === 3 ? 1152 : 576;
  return { bytes: Math.floor((samples / 8) * bits * 1000 / rate) + ((b[at + 2] >> 1) & 1), seconds: samples / rate };
};

/** The first `seconds` of an MP3, whole frames only. The leading frame that states the old length is left out. */
export const cut = (b, seconds) => {
  let at = b.toString('latin1', 0, 3) === 'ID3' ? 10 + ((b[6] << 21) | (b[7] << 14) | (b[8] << 7) | b[9]) : 0;
  while (at < b.length && !(frame(b, at) && frame(b, at + frame(b, at).bytes))) at++;
  const first = frame(b, at); if (!first) throw new Error('not an MP3');
  if (/Xing|Info|VBRI/.test(b.toString('latin1', at, at + 64))) at += first.bytes;
  const from = at; let long = 0;
  for (let f = frame(b, at); f && long < seconds && at + f.bytes <= b.length; f = frame(b, at)) { at += f.bytes; long += f.seconds; }
  if (long < seconds - 1) throw new Error(`only ${long.toFixed(1)} seconds could be read`);
  return b.subarray(from, at);
};

try {
  const given = process.argv[2];
  const whole = given ? await readFile(given) : await fetch(FROM, { signal: AbortSignal.timeout(60_000) }).then(async (r) => { if (!r.ok) throw new Error(`answer ${r.status}`); return Buffer.from(await r.arrayBuffer()); });
  const part = cut(whole, KEEP);
  await mkdir(new URL('.', TO), { recursive: true }); await writeFile(TO, part);
  console.log(`tanpura: ${Math.round(part.length / 1024)} KB of ${Math.round(whole.length / 1024)} KB, ${KEEP} seconds, now among the pages`);
} catch (e) { console.log(`tanpura: not fetched (${e.message}); /dhvani/tanpura.mp3 goes on to Freesound instead`); }

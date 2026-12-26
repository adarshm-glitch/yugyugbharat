// The five limbs of the day (पंचांग) by the old rules, with the sun and moon placed by present-day formulas
// (Jean Meeus, Astronomical Algorithms, shortened). As tradition has it, the day is read at sunrise in Ujjain.
const rad = Math.PI / 180;
const sin = (d: number) => Math.sin(d * rad);
const cos = (d: number) => Math.cos(d * rad);
const turn = (d: number) => ((d % 360) + 360) % 360;
const UJJAIN = { lat: 23.1765, lon: 75.7885 };

/** Julian day at 0h UT of a calendar date. */
export const julian = (y: number, m: number, d: number) => Date.UTC(2000, m - 1, d) && new Date(Date.UTC(2000, 0, 1)).setUTCFullYear(y, m - 1, d) / 864e5 + 2440587.5;
/** Dynamical time runs a little ahead of the clock; close enough from 1900 to 2100. */
const ahead = (jd: number) => { const t = (jd - 2451545) / 36525; return (63.8 + 64.5 * t + (t < 0 ? 40 * t : 30 * t * t)) / 86400; };

export const sunAt = (jd: number) => {
  const t = (jd + ahead(jd) - 2451545) / 36525;
  const m = 357.52911 + 35999.05029 * t;
  const c = (1.914602 - 0.004817 * t) * sin(m) + 0.019993 * sin(2 * m) + 0.000289 * sin(3 * m);
  return turn(280.46646 + 36000.76983 * t + c - 0.00569 - 0.00478 * sin(125.04 - 1934.136 * t));
};
// D, M (sun), M' (moon), F, then the size in millionths of a degree.
const MOON = [[0, 0, 1, 0, 6288774], [2, 0, -1, 0, 1274027], [2, 0, 0, 0, 658314], [0, 0, 2, 0, 213618], [0, 1, 0, 0, -185116], [0, 0, 0, 2, -114332], [2, 0, -2, 0, 58793], [2, -1, -1, 0, 57066], [2, 0, 1, 0, 53322], [2, -1, 0, 0, 45758], [0, 1, -1, 0, -40923], [1, 0, 0, 0, -34720], [0, 1, 1, 0, -30383], [2, 0, 0, -2, 15327], [0, 0, 1, 2, -12528], [0, 0, 1, -2, 10980], [4, 0, -1, 0, 10675], [0, 0, 3, 0, 10034], [4, 0, -2, 0, 8548], [2, 1, -1, 0, -7888], [2, 1, 0, 0, -6766], [1, 0, -1, 0, -5163], [1, 1, 0, 0, 4987], [2, -1, 1, 0, 4036], [2, 0, 2, 0, 3994], [4, 0, 0, 0, 3861], [2, 0, -3, 0, 3665], [0, 1, -2, 0, -2689], [2, 0, -1, 2, -2602], [2, -1, -2, 0, 2390], [1, 0, 1, 0, -2348], [2, -2, 0, 0, 2236]] as const;
export const moonAt = (jd: number) => {
  const t = (jd + ahead(jd) - 2451545) / 36525;
  const d = 297.8501921 + 445267.1114034 * t, m = 357.5291092 + 35999.0502909 * t, n = 134.9633964 + 477198.8675055 * t, f = 93.272095 + 483202.0175233 * t;
  const e = 1 - 0.002516 * t;
  let l = 218.3164477 + 481267.88123421 * t;
  for (const [a, b, c, g, k] of MOON) l += (k / 1e6) * (b ? e ** Math.abs(b) : 1) * sin(a * d + b * m + c * n + g * f);
  return turn(l + 0.003958 * sin(119.75 + 131.849 * t) + 0.001962 * sin(218.316 + 481267.881 * t - f) - 0.00478 * sin(125.04 - 1934.136 * t));
};
/** How far the star zodiac has drifted from the seasons (Lahiri). */
const drift = (jd: number) => 23.85675 + (0.0139697 * (jd - 2451545)) / 365.25;
/** The angle from sun to moon; 12° of it is one tithi. */
export const phaseAt = (jd: number) => turn(moonAt(jd) - sunAt(jd));

export const sunrise = (jd0: number) => {
  let jd = jd0 + 0.25 - UJJAIN.lon / 360;
  for (let i = 0; i < 3; i++) {
    const l = sunAt(jd), t = (jd - 2451545) / 36525, tilt = 23.4393 - 0.013 * t;
    const dec = Math.asin(sin(tilt) * sin(l)) / rad, ra = Math.atan2(cos(tilt) * sin(l), cos(l)) / rad;
    const noon = jd0 + 0.5 - UJJAIN.lon / 360 - (((turn(280.46646 + 36000.76983 * t - ra + 180) - 180) * 4) / 1440);
    jd = noon - Math.acos((sin(-0.833) - sin(UJJAIN.lat) * sin(dec)) / (cos(UJJAIN.lat) * cos(dec))) / rad / 360;
  }
  return jd;
};
/** The new moon nearest to a day, forward (1) or back (-1). */
const newMoon = (jd: number, way: 1 | -1) => {
  const p = phaseAt(jd);
  let x = jd + (way > 0 ? (360 - p) : -p) / 12.190749;
  for (let i = 0; i < 6; i++) { const q = ((phaseAt(x) + 180) % 360) - 180; x -= q / 12.190749; }
  return x;
};
const sign = (jd: number) => Math.floor(turn(sunAt(jd) - drift(jd)) / 30);

export interface Day { weekday: number; tithi: number; nakshatra: number; yoga: number; karana: number; month: number; monthNorth: number; extra: boolean; season: number; vikram: number; shaka: number; samvatsara: number; phase: number }
export const panchang = (y: number, m: number, d: number): Day => {
  const jd0 = julian(y, m, d), jd = sunrise(jd0);
  const phase = phaseAt(jd), a = drift(jd);
  const moon = turn(moonAt(jd) - a), sun = turn(sunAt(jd) - a);
  const tithi = Math.floor(phase / 12), k = Math.floor(phase / 6);
  const before = newMoon(jd, -1), after = newMoon(jd, 1);
  const month = (sign(before) + 1) % 12, extra = sign(before) === sign(after);
  // The year turns with the bright half of Chaitra (month 0).
  const turned = m > 5 || (m > 2 && month < 3 && !(month === 0 && extra));
  return {
    weekday: (Math.floor(jd0 + 1.5) % 7 + 7) % 7, tithi, nakshatra: Math.floor(moon / (360 / 27)), yoga: Math.floor(turn(moon + sun) / (360 / 27)),
    karana: k === 0 ? 10 : k > 56 ? k - 50 : (k - 1) % 7, month, monthNorth: tithi > 14 && !extra ? (month + 1) % 12 : month, extra,
    season: Math.floor(month / 2), vikram: y + (turned ? 57 : 56), shaka: y - (turned ? 78 : 79), samvatsara: (y - (turned ? 78 : 79) + 11) % 60, phase,
  };
};

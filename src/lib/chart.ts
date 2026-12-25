/** One ruler for the whole site: every chart runs from 1950 to the end of 2026, so years line up down a page. */
export const FROM = 1950;
export const TO = 2027;
export const DECADES = [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020];

export type Point = [number, string, number];

/** Year → percent across the ruler. */
export const at = (year: number) => +(((year - FROM) / (TO - FROM)) * 100).toFixed(3);

const NICE = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 10];
/** A round number just above the largest value. */
export const ceil = (v: number) => {
  const p = 10 ** Math.floor(Math.log10(v));
  return NICE.find((n) => n * p >= v * 1.04)! * p || 10 * p;
};

export const scale = (points: Point[], max?: number) => {
  const top = max ?? ceil(Math.max(...points.map((p) => p[2])));
  const low = Math.min(0, ...points.map((p) => p[2]));
  // Room below the bars for the names of the hard years.
  const bottom = low < 0 ? -ceil(-low * 1.6) : 0;
  return { top, bottom, y: (v: number) => +(100 - ((v - bottom) / (top - bottom)) * 100).toFixed(3) };
};

/** Years further apart than this are joined with a broken line, because nothing is known between them. */
const GAP = 2.5;

export const shapes = (points: Point[], y: (v: number) => number) => {
  const pos = points.map((p) => [at(p[0]), y(p[2])] as const);
  let solid = '';
  let broken = '';
  let fill = '';
  let fillBroken = '';
  const base = y(0);
  const known = new Set<number>();
  for (let i = 1; i < pos.length; i++) {
    const [x0, y0] = pos[i - 1]!;
    const [x1, y1] = pos[i]!;
    const gap = points[i]![0] - points[i - 1]![0] > GAP;
    const joined = i > 1 && points[i - 1]![0] - points[i - 2]![0] > GAP === gap;
    const seg = `${joined ? '' : `M${x0} ${y0}`}L${x1} ${y1}`;
    const area = `M${x0} ${base}L${x0} ${y0}L${x1} ${y1}L${x1} ${base}Z`;
    if (gap) {
      broken += seg;
      fillBroken += area;
      known.add(i - 1).add(i);
    } else {
      solid += seg;
      fill += area;
    }
  }
  return { solid, broken, fill, fillBroken, known: [...known].map((i) => pos[i]!) };
};

export const number = (v: number, decimals: number) =>
  v.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: decimals });

/** Value with its unit, the way it is said: ₹1,14,710 / 77.7% / 142.1 crore. */
export const say = (v: number, decimals: number, unit: string) => {
  const n = number(v, decimals);
  if (unit.startsWith('%')) return `${n}%`;
  if (unit.startsWith('₹')) return `₹${n}`;
  return `${n} ${unit}`;
};

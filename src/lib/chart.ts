/** One ruler for the whole site: every chart runs from 1950 to the end of 2026, so years line up down a page. */
export const FROM = 1950;
export const TO = 2027;
/** The years a chart runs over. Only the charts of "पूर्वकथा", the time before 1950, use another span than this one. */
export interface Span { from: number; to: number }
export const NOW: Span = { from: FROM, to: TO };
const step = ({ from, to }: Span) => (to - from <= 24 ? 5 : to - from <= 110 ? 10 : to - from <= 180 ? 20 : 50);
/** The years written under a chart. */
export const tens = (span: Span = NOW) => {
  const by = step(span);
  const first = Math.ceil(span.from / by) * by;
  return Array.from({ length: Math.floor((span.to - first) / by) + 1 }, (_, i) => first + i * by);
};
export const DECADES = tens();

export type Point = [number, string, number];

/** Year → percent across the ruler. */
export const at = (year: number, { from, to }: Span = NOW) => +(((year - from) / (to - from)) * 100).toFixed(3);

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

export interface Drawing {
  span?: Span;
  /** The widest gap a full line may cross. */
  gap?: number;
  /** No line crosses these years, because the figures on either side do not cover the same land. */
  cuts?: number[];
  /** Up to this year the figures are estimates: broken line, open rings. */
  guess?: number;
}

export const shapes = (points: Point[], y: (v: number) => number, { span = NOW, gap = GAP, cuts = [], guess = -Infinity }: Drawing = {}) => {
  const pos = points.map((p) => [at(p[0], span), y(p[2])] as const);
  const base = y(0);
  let solid = '';
  let broken = '';
  let fill = '';
  let fillBroken = '';
  let before = '';
  const known = new Set<number>();
  const joined = new Set<number>();
  for (let i = 1; i < pos.length; i++) {
    const [a, b] = [points[i - 1]![0], points[i]![0]];
    const [x0, y0] = pos[i - 1]!;
    const [x1, y1] = pos[i]!;
    const kind = cuts.some((c) => a < c && c <= b) ? '' : b - a > gap || b <= guess ? 'broken' : 'solid';
    const seg = `${kind === before ? '' : `M${x0} ${y0}`}L${x1} ${y1}`;
    const area = `M${x0} ${base}L${x0} ${y0}L${x1} ${y1}L${x1} ${base}Z`;
    before = kind;
    if (!kind) continue;
    joined.add(i - 1).add(i);
    if (kind === 'broken') {
      broken += seg;
      fillBroken += area;
      if (b - a > gap) known.add(i - 1).add(i);
    } else {
      solid += seg;
      fill += area;
    }
  }
  // A year that stands alone, and every year of a line with few of them, is marked with a dot.
  pos.forEach((_, i) => (joined.has(i) && points.length > 16) || (gap === GAP && joined.has(i)) || known.add(i));
  const marked = [...known].sort((a, b) => a - b);
  return {
    solid, broken, fill, fillBroken,
    known: marked.filter((i) => points[i]![0] > guess).map((i) => pos[i]!),
    guessed: marked.filter((i) => points[i]![0] <= guess).map((i) => pos[i]!),
  };
};

export const number = (v: number, decimals: number) =>
  v.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: decimals });

/** Value with its unit, the way it is said: ₹1,14,710 / 77.7% / 142.1 crore. */
export const say = (v: number, decimals: number, unit: string) => {
  const n = number(v, decimals);
  if (unit.startsWith('%')) return `${n}%`;
  if (unit.startsWith('₹')) return `₹${n}`;
  return `${n} ${unit}`.trim();
};

import { GOALS } from '../../data/yatra/kal';
import { say } from '../dhara/kit';
import { live } from './kit';
const plain = (n: number) => n.toLocaleString('en-IN', { maximumFractionDigits: 1 });
/** Every target with its share done, worked out once for both pictures. */
export const goals = () => GOALS.map((g) => { const now = g.live ? parseFloat(live()[g.live] ?? '') : g.now, pct = now !== undefined && g.of && !Number.isNaN(now) ? (now / g.of) * 100 : undefined; return { ...g, pct, shown: pct === undefined ? undefined : pct < 1 ? pct.toFixed(1) : String(Math.round(pct)), line: pct === undefined ? '' : g.unit!.en.startsWith('%') ? `${plain(now!)}${say(g.unit!)}${g.of === 100 ? '' : ` / ${g.of}%`}` : `${plain(now!)} / ${plain(g.of!)} ${say(g.unit!)}` }; });

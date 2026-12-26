// A stone wheel in the manner of the Sun temple at Konark: eight broad spokes with a medallion on each, eight thin
// beaded spokes between them, and a rim carved in three rows. The golden studs on the rim are the units it counts.
const TURN = Math.PI * 2, SIZE = 760, made = new Map<number, HTMLCanvasElement>();
/** Where the next smaller wheel sits, as a part of the radius. */
export const HUB = 1 / 3.4;

/** One wheel, drawn once and kept: turning it is then only a picture turning. */
export const chakra = (n: number) => {
  const old = made.get(n); if (old) return old;
  const c = document.createElement('canvas'); c.width = c.height = SIZE; made.set(n, c);
  const g = c.getContext('2d')!, R = SIZE / 2 - 3; g.translate(SIZE / 2, SIZE / 2); g.lineJoin = 'round'; g.lineCap = 'round';
  const ring = (r: number, w: number, fill: string | CanvasGradient) => { g.strokeStyle = fill; g.lineWidth = w * R; g.beginPath(); g.arc(0, 0, r * R, 0, TURN); g.stroke(); };
  const each = (k: number, draw: (i: number) => void, turn = 0) => { for (let i = 0; i < k; i++) { g.save(); g.rotate((i / k) * TURN + turn); draw(i); g.restore(); } };
  /** A round boss of stone, lit from its middle. */
  const boss = (x: number, y: number, r: number, light = '#f6d59a', dark = '#7c4018') => { const s = g.createRadialGradient(x * R - r * R * 0.25, y * R - r * R * 0.3, 0, x * R, y * R, r * R); s.addColorStop(0, light); s.addColorStop(0.6, '#c98645'); s.addColorStop(1, dark); g.fillStyle = s; g.beginPath(); g.arc(x * R, y * R, r * R, 0, TURN); g.fill(); };
  /** A petal that points outward from r with the length l. */
  const petal = (r: number, l: number, w: number, fill: string, edge = '#5f2d10') => { g.beginPath(); g.moveTo(0, -r * R); g.bezierCurveTo(-w * R, -(r + l * 0.35) * R, -w * R * 0.8, -(r + l * 0.8) * R, 0, -(r + l) * R); g.bezierCurveTo(w * R * 0.8, -(r + l * 0.8) * R, w * R, -(r + l * 0.35) * R, 0, -r * R); g.fillStyle = fill; g.fill(); g.strokeStyle = edge; g.lineWidth = R * 0.004; g.stroke(); };
  const stone = (r0: number, r1: number, mid = '#dca25c', side = '#94521f') => { const s = g.createRadialGradient(0, 0, r0 * R, 0, 0, r1 * R); s.addColorStop(0, side); s.addColorStop(0.18, mid); s.addColorStop(0.8, mid); s.addColorStop(1, side); return s; };

  // the shade behind the spokes
  g.fillStyle = 'rgba(33, 11, 8, .82)'; g.beginPath(); g.arc(0, 0, R * 0.82, 0, TURN); g.fill();

  // eight thin spokes, each a string of beads
  each(8, () => {
    g.fillStyle = '#9a5a26'; g.fillRect(-0.011 * R, -0.8 * R, 0.022 * R, 0.5 * R);
    g.fillStyle = '#e9b973'; g.fillRect(-0.003 * R, -0.8 * R, 0.006 * R, 0.5 * R);
    for (let k = 0; k < 9; k++) boss(0, -(0.36 + k * 0.047), k === 4 ? 0.03 : 0.016);
    petal(0.745, 0.06, 0.035, '#d1924c'); 
  }, TURN / 16);

  // eight broad spokes: narrow at the hub and the rim, wide in the middle
  each(8, () => {
    const side = (w0: number, w1: number, close = false) => { g.beginPath(); g.moveTo(-w0 * R, -0.3 * R); g.bezierCurveTo(-w0 * R, -0.4 * R, -w1 * R, -0.42 * R, -w1 * R, -0.55 * R); g.bezierCurveTo(-w1 * R, -0.68 * R, -w0 * R, -0.7 * R, -w0 * 1.5 * R, -0.81 * R); g.lineTo(w0 * 1.5 * R, -0.81 * R); g.bezierCurveTo(w0 * R, -0.7 * R, w1 * R, -0.68 * R, w1 * R, -0.55 * R); g.bezierCurveTo(w1 * R, -0.42 * R, w0 * R, -0.4 * R, w0 * R, -0.3 * R); if (close) g.closePath(); };
    side(0.036, 0.094, true); const s = g.createLinearGradient(-0.094 * R, 0, 0.094 * R, 0); s.addColorStop(0, '#8a4a1c'); s.addColorStop(0.22, '#d99d58'); s.addColorStop(0.5, '#f0c384'); s.addColorStop(0.78, '#d99d58'); s.addColorStop(1, '#8a4a1c'); g.fillStyle = s; g.fill(); g.strokeStyle = '#4b200b'; g.lineWidth = R * 0.006; g.stroke();
    side(0.022, 0.076); g.strokeStyle = '#8f4f1e'; g.lineWidth = R * 0.005; g.stroke();
    // creepers above and below the medallion
    for (const [a, b] of [[0.33, 0.44], [0.665, 0.785]] as const) for (let k = 0; k < 4; k++) { const y = a + ((b - a) * k) / 3; g.strokeStyle = '#7a3f17'; g.lineWidth = R * 0.0055; for (const m of [-1, 1]) { g.beginPath(); g.moveTo(0, -y * R); g.quadraticCurveTo(m * 0.024 * R, -(y + 0.004) * R, m * 0.02 * R, -(y + 0.022) * R); g.stroke(); } boss(0, -(y + 0.012), 0.0075); }
    // the medallion with its lotus
    boss(0, -0.55, 0.071, '#fbe0ab', '#6b3312'); g.strokeStyle = '#5a290d'; g.lineWidth = R * 0.006; g.beginPath(); g.arc(0, -0.55 * R, 0.071 * R, 0, TURN); g.stroke();
    g.save(); g.translate(0, -0.55 * R); for (let k = 0; k < 8; k++) { g.save(); g.rotate((k / 8) * TURN); petal(0.016, 0.042, 0.017, '#f7d493', '#80441a'); g.restore(); } boss(0, 0, 0.018, '#fff0c9', '#a85f26'); g.restore();
  });

  // the rim: an inner row of beads, a band of lotus petals, an outer row of small leaves
  ring(0.895, 0.2, stone(0.795, 0.995)); ring(0.8, 0.012, '#5c2a0e'); ring(0.862, 0.007, '#6d3412'); ring(0.957, 0.007, '#6d3412'); ring(0.992, 0.012, '#5c2a0e');
  each(48, () => petal(0.87, 0.08, 0.043, '#eebd7a'));
  each(48, () => { g.fillStyle = '#8c4a1b'; g.beginPath(); g.arc(0, -0.945 * R, 0.0085 * R, 0, TURN); g.fill(); }, TURN / 96);
  each(96, () => { g.fillStyle = '#f0c281'; g.beginPath(); g.arc(0, -0.975 * R, 0.0095 * R, 0, TURN); g.fill(); });
  // the count, in gold
  const many = Math.min(n, 120), r = Math.min(0.027, (0.832 * TURN) / many / 2.35);
  if (n > 1) each(many, () => { const s = g.createRadialGradient(-r * R * 0.3, -(0.832 + r * 0.3) * R, 0, 0, -0.832 * R, r * R); s.addColorStop(0, '#fffbe6'); s.addColorStop(0.45, '#ffcf4d'); s.addColorStop(1, '#a85a00'); g.fillStyle = s; g.beginPath(); g.arc(0, -0.832 * R, r * R, 0, TURN); g.fill(); g.strokeStyle = '#4b200b'; g.lineWidth = R * 0.003; g.stroke(); });

  // the nave, open in the middle for the wheel within
  ring(0.32, 0.055, stone(0.292, 0.348, '#e8b26c')); ring(0.349, 0.007, '#4b200b'); ring(0.293, 0.007, '#4b200b');
  each(32, () => boss(0, -0.32, 0.0165));
  return c;
};

/** The axle of the smallest wheel: a lotus of sixteen petals. */
export const nave = (g: CanvasRenderingContext2D, r: number) => {
  for (const [k, l, w, fill, turn] of [[16, 1, 0.2, '#c98645', 0], [8, 0.66, 0.24, '#f0c281', 0.2]] as const) for (let i = 0; i < k; i++) { g.save(); g.rotate((i / k) * TURN + turn); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-w * r, -l * r * 0.4, -w * r, -l * r * 0.8, 0, -l * r); g.bezierCurveTo(w * r, -l * r * 0.8, w * r, -l * r * 0.4, 0, 0); g.fillStyle = fill; g.fill(); g.strokeStyle = '#5f2d10'; g.lineWidth = Math.max(0.5, r * 0.02); g.stroke(); g.restore(); }
};

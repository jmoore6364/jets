/**
 * Generated artwork for the family archive: sepia "photographs" and the
 * family emblem, drawn procedurally on a 2D canvas. Nothing is loaded —
 * every card is built from the dynasty's own data and a seed, so the same
 * family always gets the same pictures.
 */
import type { PhotoScene } from '../career/archive';

function rng(seed: number): () => number {
  let s = Math.floor(seed * 2147483646) + 1;
  return () => {
    s = (s * 48271) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const INK = '#2b2118';
const MID = '#6b5740';
const PALE = '#cdb992';
const PAPER = '#e7d7b4';

/** Side-on scout, nose to the right. `wings` = 2 (biplane) or 3 (triplane). */
function drawScout(c: CanvasRenderingContext2D, x: number, y: number, s: number, wings: 2 | 3, color = INK): void {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.fillStyle = color;
  c.strokeStyle = color;
  c.lineWidth = 1.2;
  // fuselage: fat at the cowl, tapering to the tail
  c.beginPath();
  c.moveTo(26, -5); c.lineTo(30, 0); c.lineTo(26, 6); c.lineTo(-30, 2); c.lineTo(-34, -2); c.lineTo(-8, -6);
  c.closePath();
  c.fill();
  // tail fin + tailplane
  c.beginPath(); c.moveTo(-34, -2); c.lineTo(-38, -13); c.lineTo(-28, -4); c.closePath(); c.fill();
  c.fillRect(-40, -2, 12, 2);
  // wings as edge-on slabs, with struts
  const tops = wings === 3 ? [-20, -9, 3] : [-18, 3];
  for (const wy of tops) c.fillRect(-2, wy, 24, 2.6);
  c.beginPath();
  c.moveTo(2, tops[0]); c.lineTo(4, 4);
  c.moveTo(18, tops[0]); c.lineTo(16, 4);
  c.stroke();
  // undercarriage
  c.beginPath(); c.moveTo(8, 5); c.lineTo(12, 15); c.moveTo(18, 5); c.lineTo(13, 15); c.stroke();
  c.beginPath(); c.arc(12.5, 16, 4.2, 0, Math.PI * 2); c.fill();
  // tail skid, propeller
  c.beginPath(); c.moveTo(-30, 2); c.lineTo(-33, 10); c.stroke();
  c.fillRect(30, -15, 1.8, 30);
  c.restore();
}

function drawFigure(c: CanvasRenderingContext2D, x: number, groundY: number, h: number, color = INK): void {
  c.fillStyle = color;
  const w = h * 0.24;
  c.fillRect(x - w / 2, groundY - h * 0.82, w, h * 0.5);            // coat
  c.fillRect(x - w / 2, groundY - h * 0.34, w * 0.42, h * 0.34);     // legs
  c.fillRect(x + w * 0.08, groundY - h * 0.34, w * 0.42, h * 0.34);
  c.beginPath(); c.arc(x, groundY - h * 0.9, h * 0.085, 0, Math.PI * 2); c.fill(); // head
  c.fillRect(x - h * 0.1, groundY - h * 1.0, h * 0.2, h * 0.035);    // cap peak
}

function sky(c: CanvasRenderingContext2D, w: number, horizon: number): void {
  const g = c.createLinearGradient(0, 0, 0, horizon);
  g.addColorStop(0, '#bfa97f');
  g.addColorStop(1, PAPER);
  c.fillStyle = g;
  c.fillRect(0, 0, w, horizon);
}

function ground(c: CanvasRenderingContext2D, w: number, h: number, horizon: number, r: () => number): void {
  const g = c.createLinearGradient(0, horizon, 0, h);
  g.addColorStop(0, '#9c8862');
  g.addColorStop(1, '#6f5d42');
  c.fillStyle = g;
  c.fillRect(0, horizon, w, h - horizon);
  c.fillStyle = 'rgba(43,33,24,0.25)';
  for (let i = 0; i < 160; i++) c.fillRect(r() * w, horizon + r() * (h - horizon), 1 + r() * 5, 1);
}

/** Age the print: grain, scratches, a vignette. */
function age(c: CanvasRenderingContext2D, w: number, h: number, r: () => number): void {
  for (let i = 0; i < 900; i++) {
    c.fillStyle = r() < 0.5 ? 'rgba(255,244,214,0.10)' : 'rgba(30,22,12,0.10)';
    c.fillRect(r() * w, r() * h, 1.4, 1.4);
  }
  c.strokeStyle = 'rgba(255,244,214,0.22)';
  c.lineWidth = 0.6;
  for (let i = 0; i < 4; i++) {
    const x = r() * w;
    c.beginPath(); c.moveTo(x, r() * h); c.lineTo(x + (r() - 0.5) * 14, r() * h); c.stroke();
  }
  const v = c.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, h * 0.85);
  v.addColorStop(0, 'rgba(30,20,10,0)');
  v.addColorStop(1, 'rgba(30,20,10,0.55)');
  c.fillStyle = v;
  c.fillRect(0, 0, w, h);
}

/**
 * Draw one archive photograph. `wings` is the founder's type (3 = Dr.I);
 * `seed` (0..1) fixes every random choice.
 */
export function drawPhoto(canvas: HTMLCanvasElement, scene: PhotoScene, wings: 2 | 3, seed: number): void {
  const c = canvas.getContext('2d');
  if (!c) return;
  // Drawn in a 360-wide frame whatever the backing resolution, so a print
  // stays sharp when it is shown large.
  const k = canvas.width / 360;
  c.setTransform(k, 0, 0, k, 0, 0);
  const w = 360, h = canvas.height / k;
  const r = rng(seed * 0.9 + 0.05);
  c.clearRect(0, 0, w, h);

  if (scene === 'portrait') {
    c.fillStyle = '#8d7a58';
    c.fillRect(0, 0, w, h);
    // studio backdrop oval
    c.fillStyle = PALE;
    c.beginPath(); c.ellipse(w / 2, h * 0.52, w * 0.3, h * 0.46, 0, 0, Math.PI * 2); c.fill();
    c.save();
    c.beginPath(); c.ellipse(w / 2, h * 0.52, w * 0.3, h * 0.46, 0, 0, Math.PI * 2); c.clip();
    // shoulders and tunic
    c.fillStyle = INK;
    c.beginPath();
    c.moveTo(w * 0.22, h); c.quadraticCurveTo(w * 0.26, h * 0.66, w * 0.43, h * 0.62);
    c.lineTo(w * 0.57, h * 0.62); c.quadraticCurveTo(w * 0.74, h * 0.66, w * 0.78, h);
    c.closePath(); c.fill();
    // collar, buttons, a ribbon
    c.fillStyle = MID;
    c.fillRect(w * 0.455, h * 0.6, w * 0.09, h * 0.05);
    for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(w / 2, h * (0.72 + i * 0.08), 2.4, 0, Math.PI * 2); c.fill(); }
    c.fillRect(w * 0.38, h * 0.74, w * 0.06, h * 0.022);
    // head, cap
    c.fillStyle = '#b9a47c';
    c.beginPath(); c.ellipse(w / 2, h * 0.44, w * 0.075, h * 0.14, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = INK;
    c.beginPath(); c.ellipse(w / 2, h * 0.325, w * 0.1, h * 0.05, 0, 0, Math.PI * 2); c.fill();
    c.fillRect(w * 0.41, h * 0.33, w * 0.18, h * 0.028);
    // the suggestion of a face
    c.fillStyle = 'rgba(43,33,24,0.55)';
    c.fillRect(w * 0.468, h * 0.43, w * 0.018, h * 0.012);
    c.fillRect(w * 0.514, h * 0.43, w * 0.018, h * 0.012);
    c.fillRect(w * 0.485, h * 0.5, w * 0.03, h * 0.008);
    c.restore();
  } else {
    const horizon = scene === 'the-field' ? h * 0.56 : h * 0.62;
    sky(c, w, horizon);
    // a low line of trees on the horizon
    c.fillStyle = 'rgba(107,87,64,0.55)';
    for (let x = 0; x < w; x += 9) {
      const th = 4 + r() * 9;
      c.fillRect(x, horizon - th, 9, th);
    }
    ground(c, w, h, horizon, r);

    if (scene === 'flight-line') {
      for (let i = 0; i < 4; i++) drawScout(c, w * (0.17 + i * 0.22), horizon + h * 0.03 + i * 2, 1.05 + i * 0.05, wings);
      for (let i = 0; i < 5; i++) drawFigure(c, w * (0.24 + i * 0.13) + (r() - 0.5) * 8, h * 0.93, h * (0.25 + r() * 0.03));
    } else if (scene === 'the-mount') {
      drawScout(c, w * 0.52, h * 0.6, 3.2, wings);
      drawFigure(c, w * 0.14, h * 0.9, h * 0.36);
      c.fillStyle = 'rgba(43,33,24,0.3)'; // shadow under the machine
      c.beginPath(); c.ellipse(w * 0.52, h * 0.82, w * 0.3, h * 0.025, 0, 0, Math.PI * 2); c.fill();
    } else {
      // the-field: canvas hangars, a windsock, one machine on finals, the road
      for (let i = 0; i < 4; i++) {
        const x = w * (0.1 + i * 0.16);
        c.fillStyle = i % 2 ? '#8a7654' : '#7b6848';
        c.beginPath();
        c.moveTo(x, horizon + 2); c.lineTo(x + w * 0.07, horizon - h * 0.11); c.lineTo(x + w * 0.14, horizon + 2);
        c.closePath(); c.fill();
        c.fillStyle = INK;
        c.fillRect(x + w * 0.055, horizon - h * 0.035, w * 0.03, h * 0.04);
      }
      c.strokeStyle = INK; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(w * 0.82, horizon + 2); c.lineTo(w * 0.82, horizon - h * 0.2); c.stroke();
      c.fillStyle = MID;
      c.beginPath(); c.moveTo(w * 0.82, horizon - h * 0.2); c.lineTo(w * 0.9, horizon - h * 0.17); c.lineTo(w * 0.82, horizon - h * 0.15); c.closePath(); c.fill();
      c.save(); c.translate(w * 0.62, h * 0.24); c.rotate(0.12); drawScout(c, 0, 0, 0.7, wings); c.restore();
      c.fillStyle = 'rgba(205,185,146,0.5)';
      c.beginPath(); c.moveTo(w * 0.3, h); c.lineTo(w * 0.52, horizon + 4); c.lineTo(w * 0.56, horizon + 4); c.lineTo(w * 0.52, h); c.closePath(); c.fill();
    }
  }
  age(c, w, h, r);
}

/**
 * The family emblem: a shield in the founder's colours with the family
 * initial and one tally mark per five of the founder's victories.
 */
export function drawEmblem(
  canvas: HTMLCanvasElement,
  surname: string,
  tallies: number,
  colors: { field: string; trim: string } = { field: '#8e1f1f', trim: '#e8c66a' }
): void {
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = canvas.width, h = canvas.height;
  c.clearRect(0, 0, w, h);
  c.beginPath();
  c.moveTo(w * 0.14, h * 0.08); c.lineTo(w * 0.86, h * 0.08);
  c.lineTo(w * 0.86, h * 0.5);
  c.quadraticCurveTo(w * 0.84, h * 0.82, w * 0.5, h * 0.95);
  c.quadraticCurveTo(w * 0.16, h * 0.82, w * 0.14, h * 0.5);
  c.closePath();
  c.fillStyle = colors.field;
  c.fill();
  c.lineWidth = Math.max(2, w * 0.05);
  c.strokeStyle = colors.trim;
  c.stroke();
  // a chevron for the wings
  c.beginPath();
  c.moveTo(w * 0.26, h * 0.34); c.lineTo(w * 0.5, h * 0.22); c.lineTo(w * 0.74, h * 0.34);
  c.lineWidth = Math.max(2, w * 0.045);
  c.stroke();
  // initial
  c.fillStyle = colors.trim;
  c.font = `bold ${Math.round(h * 0.36)}px Georgia, serif`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText((surname.trim()[0] ?? 'J').toUpperCase(), w / 2, h * 0.53);
  // tally marks
  const n = Math.max(0, Math.min(8, tallies));
  const gap = w * 0.055;
  c.lineWidth = Math.max(1.5, w * 0.022);
  for (let i = 0; i < n; i++) {
    const x = w / 2 + (i - (n - 1) / 2) * gap;
    c.beginPath(); c.moveTo(x, h * 0.72); c.lineTo(x, h * 0.81); c.stroke();
  }
}

/** Shield colours by which side of the lines the founder flew on. */
export function emblemColors(side: string): { field: string; trim: string } {
  return side === 'central' ? { field: '#8e1f1f', trim: '#ecebe4' } : { field: '#1f3f73', trim: '#e8c66a' };
}

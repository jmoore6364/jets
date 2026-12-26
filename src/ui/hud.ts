/**
 * First-person cockpit HUDs, drawn per-frame on a full-screen canvas.
 *
 * Modern: F-16-style glass HUD — pitch ladder, flight-path marker, heading
 * tape, airspeed/altitude boxes, Mach, G/max-G, AoA, VVI, bank scale.
 * WWI: painted cockpit — walnut panel with brass gauges (ASI, altimeter,
 * compass card, tachometer, slip ball), twin gun breeches, ring-and-bead sight.
 *
 * In chase view the cockpit furniture is hidden: modern keeps the full HUD
 * (floating glass), WWI drops to a slim gauge strip.
 */
import type { FlightBody } from '../engine/flight/flightBody';
import type { InputManager } from '../engine/input';
import { viewportSize } from '../engine/viewport';
import { uiScale } from '../engine/uiScale';
import { rwrCallout, type RwrContact } from '../engine/sensors/rwr';

const MS_TO_KTS = 1.94384;
const MS_TO_MPH = 2.23694;
const M_TO_FT = 3.28084;
const R2D = 180 / Math.PI;

export interface CombatInfo {
  ammo: number;
  kills: number;
  /** Best skirmish streak (persisted). */
  best?: number;
  /** Player airframe health, 0..1. */
  hpFrac: number;
  target?: {
    onScreen: boolean;
    sx: number;
    sy: number;
    dirX: number;
    dirY: number;
    behind: boolean;
    rangeM: number;
    locked?: boolean;
  };
  weapon?: {
    kind: 'gun' | 'msl' | 'bvr' | 'bomb';
    name: string;
    missiles: number;
    flares: number;
    chaff?: number;
    locked: boolean;
    /** Status of the player's radar missile in flight, e.g. "AIM-120 PITBULL". */
    inFlight?: string;
  };
  /** RWR picture: every radar painting us, most dangerous first. */
  rwr?: RwrContact[];
  /** Radar B-scope contacts: bearing relative to the nose, range out to 30 km. */
  contacts?: Array<{
    bearingRad: number;
    rangeM: number;
    hostile: boolean;
    bugged: boolean;
    /** Closing speed toward the bugged target, m/s (positive = closing). */
    closureMs?: number;
  }>;
  /** Inbound missile warning (screen-projected direction). */
  threat?: { dirX: number; dirY: number; behind: boolean };
  wingman?: { alive: boolean; mode: 'engage' | 'cover'; name?: string };
  /** Final-approach guidance: glide-slope deviation (+ = high) and speed cue. */
  approach?: { dev: number; speed: 'FAST' | 'SLOW' | 'ON SPD'; distanceM: number };
  /** CCIP: predicted bomb impact point, screen-projected. */
  ccip?: { onScreen: boolean; sx: number; sy: number };
  mission?: {
    text: string;
    bearingRad: number;
    distanceM: number;
    state: 'none' | 'running' | 'complete' | 'failed';
  };
}

export interface CockpitHud {
  update(aglM: number, cockpitMode: boolean, combat: CombatInfo): void;
  showCrash(text?: string): void;
  clearCrash(): void;
  resize(): void;
  dispose(): void;
}

abstract class CanvasHud implements CockpitHud {
  protected canvas: HTMLCanvasElement;
  protected ctx: CanvasRenderingContext2D;
  /** Drawing units: window size divided by the UI scale. */
  protected w = 0;
  protected h = 0;
  protected scale = 1;
  /** Device pixels per drawing unit: canvas shadows ignore the transform. */
  protected shadowScale = 1;
  private crashEl: HTMLElement | null = null;

  constructor(protected container: HTMLElement, protected model: FlightBody, protected input: InputManager) {
    this.canvas = document.createElement('canvas');
    this.canvas.style.cssText = 'position:absolute;inset:0;pointer-events:none;';
    container.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d')!;
    this.resize();
  }

  resize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { w, h } = viewportSize();
    this.scale = uiScale();
    this.shadowScale = this.scale * dpr;
    this.w = w / this.scale;
    this.h = h / this.scale;
    this.canvas.style.width = `${w}px`;
    this.canvas.style.height = `${h}px`;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr * this.scale, 0, 0, dpr * this.scale, 0, 0);
  }

  update(aglM: number, cockpitMode: boolean, combat: CombatInfo): void {
    // Projected points arrive in window pixels; the HUD draws in its own units.
    const k = this.scale;
    const local = <T extends { sx: number; sy: number }>(p: T | undefined): T | undefined =>
      p && { ...p, sx: p.sx / k, sy: p.sy / k };
    this.draw(aglM, cockpitMode, { ...combat, target: local(combat.target), ccip: local(combat.ccip) });
  }

  protected abstract draw(aglM: number, cockpitMode: boolean, combat: CombatInfo): void;

  showCrash(text = '✝ CRASHED — press R to fly again'): void {
    if (this.crashEl) return;
    this.crashEl = document.createElement('div');
    this.crashEl.className = 'crash-banner';
    const touch = navigator.maxTouchPoints > 0;
    this.crashEl.textContent = touch ? text.replace(/press R.*$/, 'tap to fly again') : text;
    this.crashEl.addEventListener('pointerdown', () => {
      this.input.respawnRequested = true;
    });
    this.container.appendChild(this.crashEl);
  }

  clearCrash(): void {
    this.crashEl?.remove();
    this.crashEl = null;
  }

  dispose(): void {
    this.clearCrash();
    this.canvas.remove();
  }
}

/* ================================ MODERN ================================ */

const RWR_AMBER = 'rgba(255,210,80,0.95)';
const RWR_RED = 'rgba(255,70,55,0.98)';
const GREEN = 'rgba(80,255,130,0.95)';
const GREEN_DIM = 'rgba(80,255,130,0.75)';

export class ModernHud extends CanvasHud {
  private maxG = 1;

  protected draw(aglM: number, cockpitMode: boolean, combat: CombatInfo): void {
    const c = this.ctx;
    const s = this.model.sample;
    const { w, h } = this;
    const cx = w / 2, cy = h / 2;
    const ppd = h / 32; // pixels per degree of pitch

    this.maxG = Math.max(this.maxG, s.gLoad);
    c.clearRect(0, 0, w, h);

    c.strokeStyle = GREEN;
    c.fillStyle = GREEN;
    c.lineWidth = 1.6;
    c.font = '15px Consolas, Menlo, monospace';
    c.textBaseline = 'middle';
    c.shadowColor = 'rgba(0,40,14,0.85)'; // dark edge: a green glow vanishes against a bright sky
    c.shadowBlur = 4 * this.shadowScale;

    const pitchDeg = s.pitchRad * R2D;
    const bankRad = s.bankRad;

    // ---- Pitch ladder (rotates with bank) ----
    c.save();
    c.translate(cx, cy);
    c.rotate(bankRad);
    c.beginPath();
    c.rect(-w * 0.24, -h * 0.34, w * 0.48, h * 0.68);
    c.clip();
    for (let L = -90; L <= 90; L += 5) {
      const y = (pitchDeg - L) * ppd;
      if (Math.abs(y) > h * 0.36) continue;
      const wide = L === 0 ? w * 0.22 : w * 0.085;
      const gap = L === 0 ? w * 0.05 : w * 0.03;
      c.beginPath();
      if (L < 0) c.setLineDash([8, 6]);
      // left + right bars with center gap; non-zero lines get end ticks toward horizon
      for (const side of [-1, 1]) {
        c.moveTo(side * gap, y);
        c.lineTo(side * (gap + wide), y);
        if (L !== 0) c.lineTo(side * (gap + wide), y + Math.sign(L) * 7);
      }
      c.stroke();
      c.setLineDash([]);
      if (L !== 0 && L % 10 === 0) {
        c.textAlign = 'left';
        c.fillText(String(Math.abs(L)), gap + wide + 6, y);
        c.textAlign = 'right';
        c.fillText(String(Math.abs(L)), -(gap + wide + 6), y);
      }
    }
    c.restore();

    // ---- Flight-path marker (velocity vector, body frame) ----
    const fpmX = cx + s.betaRad * R2D * ppd;
    const fpmY = cy + s.alphaRad * R2D * ppd;
    c.beginPath();
    c.arc(fpmX, fpmY, 7, 0, Math.PI * 2);
    c.moveTo(fpmX - 7, fpmY); c.lineTo(fpmX - 17, fpmY);
    c.moveTo(fpmX + 7, fpmY); c.lineTo(fpmX + 17, fpmY);
    c.moveTo(fpmX, fpmY - 7); c.lineTo(fpmX, fpmY - 13);
    c.stroke();

    // ---- Waterline (boresight) ----
    c.beginPath();
    c.moveTo(cx - 14, cy); c.lineTo(cx - 5, cy); c.lineTo(cx, cy + 6); c.lineTo(cx + 5, cy); c.lineTo(cx + 14, cy);
    c.stroke();

    // ---- Heading tape ----
    const hdg = ((s.headingRad * R2D) + 360) % 360;
    const tapeY = Math.max(h * 0.075, 42); // keep labels clear of notches on short screens
    const pxPerHdgDeg = w * 0.016;
    // Stop short of the kills/wingman block in the top right corner.
    const tapeHalf = Math.min(w * 0.4, Math.max(w * 0.24, w / 2 - 270));
    c.textAlign = 'center';
    for (let d = -25; d <= 25; d++) {
      const hh = (Math.round(hdg) + d + 360) % 360;
      if (hh % 5 !== 0) continue;
      const diff = ((hh - hdg + 540) % 360) - 180;
      if (Math.abs(diff) * pxPerHdgDeg > tapeHalf) continue;
      const xx = cx + diff * pxPerHdgDeg;
      c.beginPath();
      c.moveTo(xx, tapeY);
      c.lineTo(xx, tapeY - (hh % 10 === 0 ? 10 : 6));
      c.stroke();
      if (hh % 10 === 0) c.fillText(String(hh / 10).padStart(2, '0'), xx, tapeY - 20);
    }
    c.beginPath(); // caret + boxed digital heading
    c.moveTo(cx - 6, tapeY + 10); c.lineTo(cx, tapeY + 2); c.lineTo(cx + 6, tapeY + 10);
    c.stroke();
    c.strokeRect(cx - 26, tapeY + 12, 52, 22);
    c.fillText(String(Math.round(hdg)).padStart(3, '0'), cx, tapeY + 23);

    // ---- Airspeed (left box) ----
    // Clamp side columns inward on narrow screens so touch buttons stay clear.
    const spdX = Math.max(w * 0.2, 290);
    const altX = Math.min(w * 0.8, w - 160);
    const boxY = cy - 12;
    c.textAlign = 'right';
    c.strokeRect(spdX - 78, boxY, 78, 26);
    c.font = '19px Consolas, Menlo, monospace';
    c.fillText(String(Math.round(s.speedMs * MS_TO_KTS)), spdX - 8, boxY + 13);
    c.font = '14px Consolas, Menlo, monospace';
    // The touch buttons reach 260 units in; on tablets and touch monitors the
    // weapon column hangs clear of them. Phones have no room to spare.
    const besideButtons = !!this.input.touch && w >= 1100;
    const colX = besideButtons ? Math.max(spdX - 78, 272) : spdX - 8;
    if (besideButtons) c.textAlign = 'left';
    c.fillText(`M ${s.mach.toFixed(2)}`, colX, boxY + 42);
    const thr = Math.round(this.model.controls.throttle * 100);
    c.fillText(`THR ${thr}${this.model.controls.afterburner ? ' AB' : ''}${this.model.controls.brake ? ' BRK' : ''}`, colX, boxY + 62);
    if (combat.weapon) {
      const wp = combat.weapon;
      const sel = wp.kind === 'gun' ? `GUN ${combat.ammo}` : `${wp.name} ×${wp.missiles}`;
      if (wp.kind === 'gun' && combat.ammo < 120) c.fillStyle = 'rgba(255,120,60,0.95)';
      c.fillText(sel, colX, boxY + 82);
      c.fillStyle = GREEN;
      c.fillStyle = GREEN_DIM;
      c.fillText(`FLR ${wp.flares}${wp.chaff !== undefined ? `  CHF ${wp.chaff}` : ''}`, colX, boxY + 102);
      c.fillStyle = GREEN;
      if ((wp.kind === 'msl' || wp.kind === 'bvr') && !wp.locked) {
        c.fillText('NO LOCK', colX, boxY + 122);
      }
      if (wp.inFlight) {
        const bad = /TRASHED|NO LINK/.test(wp.inFlight);
        c.fillStyle = bad ? 'rgba(255,210,80,0.95)' : GREEN;
        c.fillText(wp.inFlight, colX, boxY + 142);
        c.fillStyle = GREEN;
      }
    } else {
      c.fillText(`GUN ${combat.ammo}`, colX, boxY + 82);
    }

    // ---- Altitude (right box) ----
    c.textAlign = 'left';
    c.strokeRect(altX, boxY, 92, 26);
    c.font = '19px Consolas, Menlo, monospace';
    c.fillText(String(Math.round(s.altitudeM * M_TO_FT)), altX + 8, boxY + 13);
    c.font = '14px Consolas, Menlo, monospace';
    c.fillStyle = GREEN_DIM;
    c.fillText(`R ${Math.max(0, Math.round(aglM * M_TO_FT))}`, altX + 8, boxY + 42);
    c.fillStyle = GREEN;
    const fpm = s.climbRateMs * M_TO_FT * 60;
    c.fillText(`${fpm >= 0 ? '+' : ''}${Math.round(fpm / 10) * 10}`, altX + 8, boxY + 62);

    // ---- G / AoA (upper left block) ----
    c.textAlign = 'left';
    c.fillText(`G  ${s.gLoad.toFixed(1)}`, spdX - 78, boxY - 64);
    c.fillStyle = GREEN_DIM;
    c.fillText(`MX ${this.maxG.toFixed(1)}`, spdX - 78, boxY - 44);
    c.fillStyle = GREEN;
    c.fillText(`α  ${(s.alphaRad * R2D).toFixed(1)}`, spdX - 78, boxY - 24);

    // ---- Bank scale (bottom arc) ----
    const arcR = h * 0.17;
    const arcCY = cy + h * 0.27;
    for (const a of [-60, -45, -30, -20, -10, 0, 10, 20, 30, 45, 60]) {
      const rad = (a - 90) * Math.PI / 180;
      const len = a % 30 === 0 ? 12 : 7;
      const x1 = cx + Math.cos(rad) * arcR, y1 = arcCY + Math.sin(rad) * arcR;
      const x2 = cx + Math.cos(rad) * (arcR + len), y2 = arcCY + Math.sin(rad) * (arcR + len);
      c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    }
    const bp = (-bankRad * R2D - 90) * Math.PI / 180; // pointer
    c.beginPath();
    c.moveTo(cx + Math.cos(bp) * (arcR - 3), arcCY + Math.sin(bp) * (arcR - 3));
    c.lineTo(cx + Math.cos(bp) * (arcR - 14), arcCY + Math.sin(bp) * (arcR - 14));
    c.stroke();

    // ---- Combat: target designator / off-screen cue ----
    const t = combat.target;
    if (t) {
      if (t.onScreen) {
        c.strokeStyle = GREEN;
        c.strokeRect(t.sx - 16, t.sy - 16, 32, 32);
        if (t.locked) {
          // Solid seeker circle + LOCK: the Sidewinder sees them.
          c.beginPath();
          c.arc(t.sx, t.sy, 26, 0, Math.PI * 2);
          c.stroke();
          c.font = '12px Consolas, Menlo, monospace';
          c.textAlign = 'center';
          c.fillText('LOCK', t.sx, t.sy - 34);
        }
        c.font = '13px Consolas, Menlo, monospace';
        c.textAlign = 'center';
        c.fillStyle = GREEN;
        c.fillText(`${Math.round(t.rangeM)}m`, t.sx, t.sy + 30);
      } else {
        // clamp a locator caret to the screen edge, pointing at the bandit
        let dx = t.dirX, dy = -t.dirY;
        if (t.behind) { dx = -dx; dy = -dy; }
        const len = Math.max(Math.abs(dx), Math.abs(dy), 1e-4);
        const ex = cx + (dx / len) * w * 0.42;
        const ey = cy + (dy / len) * h * 0.40;
        const ang = Math.atan2(dy, dx);
        c.save();
        c.translate(ex, ey);
        c.rotate(ang);
        c.fillStyle = GREEN_DIM;
        c.beginPath();
        c.moveTo(12, 0); c.lineTo(-6, -7); c.lineTo(-6, 7);
        c.closePath();
        c.fill();
        c.restore();
      }
    }

    // ---- Mission orders (under the heading tape) ----
    if (combat.mission) {
      const m = combat.mission;
      c.textAlign = 'center';
      c.font = '14px Consolas, Menlo, monospace';
      c.fillStyle = m.state === 'failed' ? 'rgba(255,90,60,0.95)' : m.state === 'complete' ? GREEN : GREEN_DIM;
      const km = (m.distanceM / 1000).toFixed(1);
      const relBrg = String(Math.round((((m.bearingRad * R2D) % 360) + 360) % 360)).padStart(3, '0');
      const line = `${m.state === 'running' ? m.text : m.text.toUpperCase()} · BRG ${relBrg} · ${km} KM`;
      c.fillText(line, cx, tapeY + 52);
    }

    // ---- Kills / airframe state (top right) ----
    c.font = '14px Consolas, Menlo, monospace';
    c.textAlign = 'right';
    c.fillStyle = GREEN;
    c.fillText(`KILLS ${combat.kills}${combat.best ? ` · BEST ${combat.best}` : ''}`, w - 24, 28);
    if (combat.hpFrac < 1) {
      c.fillStyle = combat.hpFrac > 0.5 ? GREEN_DIM : 'rgba(255,90,60,0.9)';
      c.fillText(`AIRFRAME ${Math.round(combat.hpFrac * 100)}%`, w - 24, 48);
    }
    if (combat.wingman) {
      const wmLabel = combat.wingman.name ? combat.wingman.name.toUpperCase() : 'WM';
      c.fillStyle = combat.wingman.alive ? GREEN_DIM : 'rgba(255,90,60,0.75)';
      c.fillText(combat.wingman.alive ? `${wmLabel} ${combat.wingman.mode.toUpperCase()} [G]` : `${wmLabel} DOWN`, w - 24, combat.hpFrac < 1 ? 68 : 48);
    }

    // ---- CCIP bomb pipper ----
    if (combat.ccip?.onScreen) {
      c.strokeStyle = GREEN;
      c.lineWidth = 1.8;
      c.beginPath();
      c.arc(combat.ccip.sx, combat.ccip.sy, 9, 0, Math.PI * 2);
      c.stroke();
      c.beginPath();
      c.arc(combat.ccip.sx, combat.ccip.sy, 1.6, 0, Math.PI * 2);
      c.fill();
      // fall line from the flight-path marker down to the pipper
      c.save();
      c.globalAlpha = 0.45;
      c.beginPath();
      c.moveTo(fpmX, fpmY + 10);
      c.lineTo(combat.ccip.sx, combat.ccip.sy - 9);
      c.stroke();
      c.restore();
    }

    // ---- Radar B-scope ----
    if (combat.contacts) this.drawRadarScope(combat);
    if (combat.rwr) this.drawRwr(combat.rwr);

    // ---- Approach guidance (the meatball) ----
    if (combat.approach) {
      const a = combat.approach;
      const gx = w - 84;         // right of the altitude column
      const gy = cy;
      const span = 52;           // half-height of the scale
      c.strokeStyle = GREEN;
      c.fillStyle = GREEN;
      c.lineWidth = 1.4;
      // datum arms
      c.beginPath();
      c.moveTo(gx - 16, gy); c.lineTo(gx - 5, gy);
      c.moveTo(gx + 5, gy); c.lineTo(gx + 16, gy);
      c.stroke();
      // scale ticks
      for (const t of [-1, -0.5, 0.5, 1]) {
        c.beginPath();
        c.moveTo(gx - 4, gy - t * span); c.lineTo(gx + 4, gy - t * span);
        c.stroke();
      }
      // the ball: above datum = you're high
      const devY = gy - Math.max(-1.4, Math.min(1.4, a.dev)) * span;
      const onSlope = Math.abs(a.dev) < 0.25;
      c.fillStyle = onSlope ? 'rgba(120,255,150,1)' : Math.abs(a.dev) > 0.9 ? 'rgba(255,90,60,0.95)' : 'rgba(255,210,80,0.95)';
      c.beginPath();
      c.arc(gx, devY, 5, 0, Math.PI * 2);
      c.fill();
      // labels
      c.font = '12px Consolas, Menlo, monospace';
      c.textAlign = 'center';
      c.fillStyle = GREEN_DIM;
      c.fillText('GS', gx, gy - span - 16);
      c.fillStyle = a.speed === 'ON SPD' ? GREEN : 'rgba(255,210,80,0.95)';
      c.fillText(a.speed, gx, gy + span + 18);
      c.fillStyle = GREEN_DIM;
      c.fillText(`${(a.distanceM / 1000).toFixed(1)}`, gx, gy + span + 34);
    }

    // ---- Warnings ----
    c.textAlign = 'center';
    if (s.stalled) {
      c.fillStyle = 'rgba(255,70,60,0.95)';
      c.font = 'bold 22px Consolas, Menlo, monospace';
      if (Math.floor(performance.now() / 250) % 2 === 0) c.fillText('STALL', cx, cy - h * 0.2);
    }
    if (combat.rwr) {
      const call = rwrCallout(combat.rwr);
      if (call) {
        const launch = combat.rwr[0].state === 'launch';
        const flash = Math.floor(performance.now() / (launch ? 160 : 420)) % 2 === 0;
        if (flash || !launch) {
          c.fillStyle = launch ? RWR_RED : RWR_AMBER;
          c.font = 'bold 16px Consolas, Menlo, monospace';
          c.fillText(call, cx, cy + h * 0.215);
        }
      }
    }
    if (combat.threat) {
      const flash = Math.floor(performance.now() / 180) % 2 === 0;
      if (flash) {
        c.fillStyle = 'rgba(255,60,50,0.95)';
        c.font = 'bold 24px Consolas, Menlo, monospace';
        c.fillText('MISSILE', cx, cy + h * 0.258);
      }
      // red caret toward the inbound missile
      let dx = combat.threat.dirX, dy = -combat.threat.dirY;
      if (combat.threat.behind) { dx = -dx; dy = -dy; }
      const len = Math.max(Math.abs(dx), Math.abs(dy), 1e-4);
      const ex = cx + (dx / len) * w * 0.34;
      const ey = cy + (dy / len) * h * 0.32;
      c.save();
      c.translate(ex, ey);
      c.rotate(Math.atan2(dy, dx));
      c.fillStyle = 'rgba(255,70,50,0.9)';
      c.beginPath();
      c.moveTo(14, 0); c.lineTo(-7, -8); c.lineTo(-7, 8);
      c.closePath();
      c.fill();
      c.restore();
    }
    if (this.input.mouseFly) {
      c.fillStyle = GREEN_DIM;
      c.font = '12px Consolas, Menlo, monospace';
      c.fillText('MOUSE FLY', cx, h - 18);
      const mr = 0.33 * Math.min(w, h);
      c.beginPath();
      c.arc(cx + this.input.mouseStick.x * mr, cy + this.input.mouseStick.y * mr, 4, 0, Math.PI * 2);
      c.stroke();
    }
    void cockpitMode; // full glass HUD in both views
  }

  /**
   * RWR scope: nose up, emitters by bearing. The scope does not know range,
   * so rings mean danger: a searching radar sits on the outer ring, one that
   * has locked moves inside it, and anything guiding a missile (or the
   * missile itself, "M") flashes near the centre. The symbol is the emitter
   * type. Shapes are redundant with colour: bare = search, diamond = lock,
   * circle = launch.
   */
  private drawRwr(contacts: RwrContact[]): void {
    const c = this.ctx;
    const { h } = this;
    const scope = Math.min(132, h * 0.24); // matches the B-scope beside it
    const r = scope / 2;
    const ox = 20 + scope + 26 + r;
    const oy = h - 26 - r;

    c.save();
    c.shadowBlur = 0;
    c.lineWidth = 1;
    c.fillStyle = 'rgba(0,12,4,0.35)';
    c.beginPath(); c.arc(ox, oy, r, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(60,255,110,0.55)';
    c.beginPath(); c.arc(ox, oy, r, 0, Math.PI * 2); c.stroke();
    c.setLineDash([2, 4]);
    c.beginPath(); c.arc(ox, oy, r * 0.55, 0, Math.PI * 2); c.stroke();
    c.setLineDash([]);
    // nose tick + own-ship cross
    c.beginPath();
    c.moveTo(ox, oy - r); c.lineTo(ox, oy - r + 7);
    c.moveTo(ox - 4, oy); c.lineTo(ox + 4, oy);
    c.moveTo(ox, oy - 4); c.lineTo(ox, oy + 4);
    c.stroke();
    c.font = '12px Consolas, Menlo, monospace';
    c.textAlign = 'left';
    c.fillStyle = GREEN_DIM;
    c.fillText('RWR', ox - r, oy - r - 7);

    const now = performance.now();
    c.textAlign = 'center';
    c.font = 'bold 12px Consolas, Menlo, monospace';
    // Draw least dangerous first so the worst threat ends up on top.
    for (let i = contacts.length - 1; i >= 0; i--) {
      const t = contacts[i];
      const ring = t.kind === 'missile' ? 0.26 : t.state === 'launch' ? 0.4 : t.state === 'lock' ? 0.55 : 0.82;
      const px = ox + Math.sin(t.bearingRad) * r * ring;
      const py = oy - Math.cos(t.bearingRad) * r * ring;
      if (t.state === 'launch' && Math.floor(now / 160) % 2 === 1) continue; // flash
      const color = t.state === 'launch' ? RWR_RED : t.state === 'lock' ? RWR_AMBER : 'rgba(80,255,130,0.9)';
      c.fillStyle = color;
      c.strokeStyle = color;
      c.fillText(t.symbol, px, py + 0.5);
      if (t.state === 'lock') {
        c.beginPath();
        c.moveTo(px, py - 11); c.lineTo(px + 12, py); c.lineTo(px, py + 11); c.lineTo(px - 12, py);
        c.closePath();
        c.stroke();
      } else if (t.state === 'launch') {
        c.beginPath(); c.arc(px, py, 10.5, 0, Math.PI * 2); c.stroke();
      }
    }
    c.restore();
  }

  /**
   * B-scope: bearing across (±60°), range up (0–30 km). Hostiles are ticks,
   * friendlies dots, the bugged target a box with range/closure readout.
   */
  private drawRadarScope(combat: CombatInfo): void {
    const c = this.ctx;
    const { h } = this;
    const size = Math.min(132, h * 0.24);
    const x0 = 20;
    const y1 = h - 26;            // bottom edge (0 km)
    const y0 = y1 - size;         // top edge (30 km)
    const halfCone = Math.PI / 3; // ±60°

    c.save();
    c.strokeStyle = 'rgba(60,255,110,0.55)';
    c.fillStyle = GREEN_DIM;
    c.lineWidth = 1;
    c.font = '12px Consolas, Menlo, monospace';
    c.strokeRect(x0, y0, size, size);
    // range rings at 10/20 km + center bearing line
    c.setLineDash([2, 4]);
    for (const frac of [1 / 3, 2 / 3]) {
      const y = y1 - size * frac;
      c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + size, y); c.stroke();
    }
    c.beginPath(); c.moveTo(x0 + size / 2, y0); c.lineTo(x0 + size / 2, y1); c.stroke();
    c.setLineDash([]);
    c.textAlign = 'left';
    c.fillText('RDR 30', x0 + 2, y0 - 7);

    let bug: { x: number; y: number; rangeM: number; closureMs?: number } | null = null;
    for (const t of combat.contacts!) {
      const px = x0 + size / 2 + (t.bearingRad / halfCone) * (size / 2);
      const py = y1 - Math.min(t.rangeM / 30000, 1) * size;
      if (t.hostile) {
        c.fillStyle = t.bugged ? 'rgba(120,255,150,1)' : 'rgba(60,255,110,0.85)';
        c.fillRect(px - 2.5, py - 1.5, 5, 3);
      } else {
        c.fillStyle = 'rgba(120,180,255,0.8)';
        c.beginPath(); c.arc(px, py, 2, 0, Math.PI * 2); c.fill();
      }
      if (t.bugged) bug = { x: px, y: py, rangeM: t.rangeM, closureMs: t.closureMs };
    }
    if (bug) {
      c.strokeStyle = 'rgba(120,255,150,0.95)';
      c.strokeRect(bug.x - 5.5, bug.y - 4.5, 11, 9);
      c.fillStyle = 'rgba(120,255,150,0.95)';
      c.textAlign = 'left';
      c.fillText(`${(bug.rangeM / 1000).toFixed(1)} km`, x0 + 2, y1 + 10);
      if (bug.closureMs !== undefined) {
        const kts = Math.round(bug.closureMs * MS_TO_KTS);
        c.fillText(`${kts >= 0 ? 'CLOSING' : 'OPENING'} ${Math.abs(kts)} kt`, x0 + 58, y1 + 10);
      }
    }
    c.restore();
  }
}

/* ================================= WWI ================================= */

export class WwiCockpit extends CanvasHud {
  protected draw(aglM: number, cockpitMode: boolean, combat: CombatInfo): void {
    const c = this.ctx;
    const s = this.model.sample;
    const { w, h } = this;
    c.clearRect(0, 0, w, h);
    void aglM;

    const mph = s.speedMs * MS_TO_MPH;
    const altFt = s.altitudeM * M_TO_FT;
    const hdg = ((s.headingRad * R2D) + 360) % 360;
    const blipped = this.model.controls.brake;
    const rpm = (blipped ? 0.15 : this.model.controls.throttle) * 1250 * (0.85 + 0.15 * Math.random());

    if (!cockpitMode) {
      // Slim chase-view strip
      c.fillStyle = 'rgba(30,22,12,0.65)';
      c.fillRect(0, h - 40, w, 40);
      c.fillStyle = '#f0dfae';
      c.font = '16px Georgia, serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(
        `ASI ${Math.round(mph)} mph    ALT ${Math.round(altFt)} ft    CMP ${String(Math.round(hdg)).padStart(3, '0')}°    RPM ${Math.round(rpm)}    ROUNDS ${combat.ammo}${s.stalled ? '    ⚠ STALL' : ''}${blipped ? '    BLIP' : ''}`,
        w / 2, h - 20
      );
      if (combat.mission) {
        const m = combat.mission;
        c.font = '15px Georgia, serif';
        c.fillStyle = m.state === 'failed' ? '#ff7a5a' : m.state === 'complete' ? '#b8e6a0' : '#f0e2c4';
        this.skyText(`${m.text} — ${(m.distanceM / 1000).toFixed(1)} km`, w / 2, 24);
      }
      if (combat.approach) {
        const a = combat.approach;
        c.font = '14px Georgia, serif';
        c.fillStyle = Math.abs(a.dev) < 0.25 ? '#b8e6a0' : '#ffd98a';
        this.skyText(`Glide: ${a.dev > 0.25 ? 'high' : a.dev < -0.25 ? 'LOW' : 'good'} · ${a.speed === 'ON SPD' ? 'speed good' : a.speed.toLowerCase()}`, w / 2, 44);
      }
      this.drawBombsight(combat);
      if (combat.weapon?.kind === 'bomb') {
        c.textAlign = 'center';
        c.font = '15px Georgia, serif';
        c.fillStyle = combat.weapon.missiles > 0 ? '#f0e2c4' : '#a08a6a';
        this.skyText(`Cooper bombs: ${combat.weapon.missiles} [F]`, w / 2, h - 56);
      }
      this.victories(combat.kills);
      return;
    }

    // ---- Gunsight: ring and bead ----
    const gx = w / 2, gy = h * 0.42;
    c.strokeStyle = 'rgba(25,25,25,0.9)';
    c.lineWidth = 3;
    c.beginPath(); c.arc(gx, gy, 34, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 2;
    for (const [dx1, dy1, dx2, dy2] of [[-34, 0, -14, 0], [34, 0, 14, 0], [0, -34, 0, -14], [0, 34, 0, 14]]) {
      c.beginPath(); c.moveTo(gx + dx1, gy + dy1); c.lineTo(gx + dx2, gy + dy2); c.stroke();
    }
    c.fillStyle = 'rgba(200,170,60,0.95)';
    c.beginPath(); c.arc(gx, gy, 3, 0, Math.PI * 2); c.fill();

    // ---- Windscreen frame ----
    c.strokeStyle = 'rgba(48,34,18,0.95)';
    c.lineWidth = 10;
    c.beginPath();
    c.moveTo(w * 0.16, h * 0.72); c.lineTo(w * 0.3, h * 0.18);
    c.moveTo(w * 0.84, h * 0.72); c.lineTo(w * 0.7, h * 0.18);
    c.moveTo(w * 0.3, h * 0.185); c.quadraticCurveTo(w * 0.5, h * 0.13, w * 0.7, h * 0.185);
    c.stroke();

    // ---- Panel ----
    const py = h * 0.74;
    const grad = c.createLinearGradient(0, py, 0, h);
    grad.addColorStop(0, '#3a2a16');
    grad.addColorStop(0.15, '#57391c');
    grad.addColorStop(1, '#2a1c0e');
    c.fillStyle = grad;
    c.beginPath();
    c.moveTo(w * 0.08, h);
    c.quadraticCurveTo(w * 0.1, py, w * 0.28, py - 8);
    c.lineTo(w * 0.72, py - 8);
    c.quadraticCurveTo(w * 0.9, py, w * 0.92, h);
    c.closePath();
    c.fill();

    // ---- Twin gun breeches ----
    for (const sx of [-0.075, 0.075]) {
      const x = w / 2 + w * sx;
      c.fillStyle = '#1c1c1e';
      c.beginPath();
      c.roundRect(x - 13, h * 0.60, 26, h * 0.16, 6);
      c.fill();
      c.fillStyle = '#333338';
      c.fillRect(x - 4, h * 0.575, 8, h * 0.04);
    }

    // ---- Gauges ----
    const gaugeY = py + (h - py) * 0.44;
    const R = Math.min(h * 0.085, w * 0.055);
    const wpBearingDeg = combat.mission ? combat.mission.bearingRad * R2D : undefined;
    this.gauge(w * 0.20, gaugeY, R, 'M.P.H.', 0, 160, mph, 20);
    this.gauge(w * 0.36, gaugeY, R, 'ALT ×1000', 0, 20, altFt / 1000, 5);
    this.compass(w * 0.5, gaugeY + R * 0.15, R * 0.92, hdg, wpBearingDeg);
    this.gauge(w * 0.64, gaugeY, R, 'R.P.M. ×100', 0, 16, rpm / 100, 4);
    this.slipBall(w * 0.80, gaugeY, R, s.betaRad);

    // ---- Mission orders (top center) ----
    if (combat.mission) {
      const m = combat.mission;
      c.textAlign = 'center';
      c.font = `${Math.max(13, h * 0.022)}px Georgia, serif`;
      c.fillStyle = m.state === 'failed' ? '#ff7a5a' : m.state === 'complete' ? '#b8e6a0' : '#f0e2c4';
      const km = (m.distanceM / 1000).toFixed(1);
      this.skyText(`${m.text} — ${km} km`, w / 2, h * 0.05);
    }
    if (combat.approach) {
      const a = combat.approach;
      c.textAlign = 'center';
      c.font = `${Math.max(12, h * 0.019)}px Georgia, serif`;
      c.fillStyle = Math.abs(a.dev) < 0.25 ? '#b8e6a0' : '#ffd98a';
      this.skyText(`Glide: ${a.dev > 0.25 ? 'high' : a.dev < -0.25 ? 'LOW' : 'good'} · ${a.speed === 'ON SPD' ? 'speed good' : a.speed.toLowerCase()}`, w / 2, h * 0.05 + 22);
    }
    this.drawBombsight(combat);

    // ---- Warnings ----
    if (s.stalled && Math.floor(performance.now() / 300) % 2 === 0) {
      c.fillStyle = 'rgba(255,80,60,0.9)';
      c.font = 'bold 20px Georgia, serif';
      c.textAlign = 'center';
      this.skyText('— STALL —', w / 2, h * 0.3);
    }
    if (blipped) {
      c.fillStyle = '#ffd98a';
      c.font = '15px Georgia, serif';
      c.textAlign = 'center';
      c.fillText('BLIP', w * 0.64, gaugeY + R + 18);
    }
    if (this.input.mouseFly) {
      c.fillStyle = 'rgba(240,223,174,0.6)';
      c.font = '12px Georgia, serif';
      c.textAlign = 'center';
      c.fillText('MOUSE FLY', w * 0.8, h * 0.98);
    }

    // ---- Ammo plate + damage state on the panel ----
    c.fillStyle = '#c9b98a';
    c.font = `${Math.max(12, h * 0.019)}px Georgia, serif`;
    c.textAlign = 'center';
    const bombs = combat.weapon?.kind === 'bomb' ? `  ·  COOPER BOMBS ${combat.weapon.missiles} [F]` : '';
    c.fillText(`ROUNDS ${combat.ammo}${bombs}`, w * 0.5, h * 0.98);
    if (combat.hpFrac < 1) {
      c.fillStyle = combat.hpFrac > 0.5 ? '#c9b98a' : '#ff7a5a';
      c.fillText(combat.hpFrac > 0.5 ? 'AIRFRAME HOLED' : 'BADLY SHOT UP', w * 0.5, h * 0.755);
    }
    this.victories(combat.kills);
  }

  /** A painted sight cross where the bomb will land. */
  private drawBombsight(combat: CombatInfo): void {
    if (combat.weapon?.kind !== 'bomb') return;
    const c = this.ctx;
    if (combat.ccip?.onScreen && combat.weapon.missiles > 0) {
      const { sx, sy } = combat.ccip;
      c.strokeStyle = 'rgba(240,223,174,0.9)';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(sx - 10, sy); c.lineTo(sx - 3, sy);
      c.moveTo(sx + 3, sy); c.lineTo(sx + 10, sy);
      c.moveTo(sx, sy - 10); c.lineTo(sx, sy - 3);
      c.moveTo(sx, sy + 3); c.lineTo(sx, sy + 10);
      c.stroke();
    }
  }

  /** Dark edge for text painted straight onto the sky. */
  private skyText(text: string, x: number, y: number): void {
    const c = this.ctx;
    c.save();
    c.shadowColor = 'rgba(0,0,0,0.95)';
    c.shadowBlur = 4 * this.shadowScale;
    c.shadowOffsetY = this.shadowScale;
    c.fillText(text, x, y);
    c.restore();
  }

  /** Victory tally, top right, Great War style. */
  private victories(kills: number): void {
    if (kills <= 0) return;
    const c = this.ctx;
    c.fillStyle = 'rgba(240,223,174,0.85)';
    c.font = '16px Georgia, serif';
    c.textAlign = 'right';
    this.skyText(`VICTORIES  ${kills}`, this.w - 24, 30);
  }

  /** Brass-bezel gauge with a 270° sweep. */
  private gauge(x: number, y: number, r: number, label: string, min: number, max: number, val: number, step: number): void {
    const c = this.ctx;
    // bezel + face
    const bz = c.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.2, x, y, r * 1.15);
    bz.addColorStop(0, '#d8b46a'); bz.addColorStop(1, '#6d5423');
    c.fillStyle = bz;
    c.beginPath(); c.arc(x, y, r * 1.12, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#efe6cd';
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();

    const a0 = Math.PI * 0.75, sweep = Math.PI * 1.5;
    c.strokeStyle = '#221a10';
    c.fillStyle = '#221a10';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = `${Math.max(9, r * 0.22)}px Georgia, serif`;
    for (let v = min; v <= max; v += step) {
      const a = a0 + sweep * ((v - min) / (max - min));
      const c1 = Math.cos(a), s1 = Math.sin(a);
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x + c1 * r * 0.82, y + s1 * r * 0.82);
      c.lineTo(x + c1 * r * 0.95, y + s1 * r * 0.95);
      c.stroke();
      c.fillText(String(v), x + c1 * r * 0.62, y + s1 * r * 0.62);
    }
    c.font = `${Math.max(9, r * 0.18)}px Georgia, serif`;
    c.fillText(label, x, y + r * 0.72); // below the numerals, clear of the scale
    // needle
    const av = a0 + sweep * Math.max(0, Math.min(1, (val - min) / (max - min)));
    c.strokeStyle = '#101010';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(x - Math.cos(av) * r * 0.15, y - Math.sin(av) * r * 0.15);
    c.lineTo(x + Math.cos(av) * r * 0.78, y + Math.sin(av) * r * 0.78);
    c.stroke();
    c.fillStyle = '#8a6d35';
    c.beginPath(); c.arc(x, y, r * 0.09, 0, Math.PI * 2); c.fill();
  }

  /** Rotating compass card, lubber line fixed at top. */
  private compass(x: number, y: number, r: number, hdgDeg: number, wpBearingDeg?: number): void {
    const c = this.ctx;
    const bz = c.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.2, x, y, r * 1.15);
    bz.addColorStop(0, '#d8b46a'); bz.addColorStop(1, '#6d5423');
    c.fillStyle = bz;
    c.beginPath(); c.arc(x, y, r * 1.12, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#181614';
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();

    c.save();
    c.translate(x, y);
    c.rotate(-hdgDeg * Math.PI / 180);
    c.fillStyle = '#efe6cd';
    c.strokeStyle = '#efe6cd';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = `${Math.max(10, r * 0.3)}px Georgia, serif`;
    const pts: Array<[string, number]> = [['N', 0], ['E', 90], ['S', 180], ['W', 270]];
    for (const [t, a] of pts) {
      const rad = (a - 90) * Math.PI / 180;
      c.fillText(t, Math.cos(rad) * r * 0.62, Math.sin(rad) * r * 0.62);
    }
    for (let a = 0; a < 360; a += 30) {
      const rad = (a - 90) * Math.PI / 180;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(Math.cos(rad) * r * 0.82, Math.sin(rad) * r * 0.82);
      c.lineTo(Math.cos(rad) * r * 0.94, Math.sin(rad) * r * 0.94);
      c.stroke();
    }
    c.restore();
    // lubber line
    c.strokeStyle = '#ffd98a';
    c.lineWidth = 3;
    c.beginPath(); c.moveTo(x, y - r * 0.98); c.lineTo(x, y - r * 0.72); c.stroke();
    // waypoint needle (mission objective bearing)
    if (wpBearingDeg !== undefined) {
      const a = ((wpBearingDeg - hdgDeg) - 90) * Math.PI / 180;
      c.strokeStyle = '#e8b64a';
      c.lineWidth = 2.5;
      c.beginPath();
      c.moveTo(x + Math.cos(a) * r * 0.2, y + Math.sin(a) * r * 0.2);
      c.lineTo(x + Math.cos(a) * r * 0.85, y + Math.sin(a) * r * 0.85);
      c.stroke();
      c.fillStyle = '#e8b64a';
      c.beginPath();
      c.arc(x + Math.cos(a) * r * 0.85, y + Math.sin(a) * r * 0.85, 2.5, 0, Math.PI * 2);
      c.fill();
    }
  }

  /** Curved-tube slip indicator. */
  private slipBall(x: number, y: number, r: number, betaRad: number): void {
    const c = this.ctx;
    c.strokeStyle = '#6d5423';
    c.lineWidth = r * 0.42;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(x, y - r * 0.9, r * 1.5, Math.PI * 0.37, Math.PI * 0.63);
    c.stroke();
    c.strokeStyle = '#efe6cd';
    c.lineWidth = r * 0.32;
    c.beginPath();
    c.arc(x, y - r * 0.9, r * 1.5, Math.PI * 0.37, Math.PI * 0.63);
    c.stroke();
    c.lineCap = 'butt';
    // ball: slips toward the low wing (deflects with sideslip)
    const t = Math.max(-1, Math.min(1, betaRad * 6));
    const a = Math.PI * 0.5 + t * Math.PI * 0.1;
    c.fillStyle = '#181614';
    c.beginPath();
    c.arc(x + Math.cos(a) * r * 1.5, y - r * 0.9 + Math.sin(a) * r * 1.5, r * 0.15, 0, Math.PI * 2);
    c.fill();
    c.font = `${Math.max(9, r * 0.2)}px Georgia, serif`;
    c.fillStyle = '#efe6cd';
    c.textAlign = 'center';
    c.fillText('SLIP', x, y + r * 1.05);
  }
}

export function createHud(container: HTMLElement, model: FlightBody, input: InputManager): CockpitHud {
  return model.spec.era === 'modern'
    ? new ModernHud(container, model, input)
    : new WwiCockpit(container, model, input);
}

/**
 * Radar warning receiver — pure classification, no drawing.
 *
 * The RWR listens. It knows the bearing of every radar that is painting
 * the aircraft, what kind of radar it is (from the emitter's signature),
 * and what that radar is doing:
 *
 *   search  it is sweeping and the sweep crosses us. It may not even care.
 *   lock    its fire-control track is on us. A shot can follow at any time —
 *           and an active-radar missile launched on that track gives no
 *           further warning until its own seeker wakes up.
 *   launch  it is illuminating us for a semi-active or command-guided
 *           missile already in flight. (Or the emitter IS a missile: an
 *           active seeker that has gone pitbull.)
 *
 * It does not hear heat seekers, and it does not know range — the display
 * ranks by how dangerous the signal is, not how far away.
 */
import * as THREE from 'three';
import { radarSees } from './radar';

export type RwrState = 'search' | 'lock' | 'launch';
export type RwrAlert = 'none' | RwrState;

export interface RwrEmitter {
  id: number;
  /** Threat type as printed on the scope ("29", "27", "8", "M"...). */
  symbol: string;
  kind: 'air' | 'ground' | 'missile';
  position: THREE.Vector3;
  /** Radar boresight; null for an all-round set. */
  forward: THREE.Vector3 | null;
  gimbalRad: number;
  searchRangeM: number;
  /** The emitter's fire-control track is on this aircraft. */
  lockedOnMe: boolean;
  /** It is illuminating this aircraft for a missile in flight. */
  guidingAtMe: boolean;
}

export interface RwrContact {
  id: number;
  symbol: string;
  kind: RwrEmitter['kind'];
  state: RwrState;
  /** Bearing relative to the nose, radians, positive = right. */
  bearingRad: number;
  /** 1..12, for the callout. */
  clock: number;
}

const ALL_ROUND = Math.PI;

/** What one emitter is doing to us, or null if its energy is not reaching us. */
export function classifyEmitter(own: THREE.Vector3, e: RwrEmitter): RwrState | null {
  if (e.kind === 'missile') {
    // An active seeker is tracking by definition; we hear it out to its search range.
    return own.distanceTo(e.position) <= e.searchRangeM ? 'launch' : null;
  }
  const fwd = e.forward ?? new THREE.Vector3(0, 0, -1);
  const gimbal = e.forward ? e.gimbalRad : ALL_ROUND;
  if (!radarSees(e.position, fwd, own, gimbal, e.searchRangeM)) return null;
  if (e.guidingAtMe) return 'launch';
  if (e.lockedOnMe) return 'lock';
  return 'search';
}

/** Bearing of a point relative to the nose: 0 = dead ahead, +pi/2 = right wing. */
export function relativeBearing(own: THREE.Vector3, headingRad: number, point: THREE.Vector3): number {
  let rel = Math.atan2(point.x - own.x, -(point.z - own.z)) - headingRad;
  while (rel > Math.PI) rel -= 2 * Math.PI;
  while (rel < -Math.PI) rel += 2 * Math.PI;
  return rel;
}

/** Clock position (1..12) of a relative bearing. */
export function clockOfBearing(rel: number): number {
  const hour = Math.round(rel / (Math.PI / 6));
  return ((hour % 12) + 12 - 1) % 12 + 1;
}

const RANK: Record<RwrState, number> = { launch: 0, lock: 1, search: 2 };

/**
 * The whole scope: every emitter currently heard, most dangerous first
 * (launch before lock before search; missiles before their launchers;
 * nearer before farther within a rank).
 */
export function rwrPicture(
  own: { position: THREE.Vector3; headingRad: number },
  emitters: RwrEmitter[]
): RwrContact[] {
  const heard: Array<RwrContact & { d: number }> = [];
  for (const e of emitters) {
    const state = classifyEmitter(own.position, e);
    if (!state) continue;
    const bearingRad = relativeBearing(own.position, own.headingRad, e.position);
    heard.push({
      id: e.id, symbol: e.symbol, kind: e.kind, state, bearingRad,
      clock: clockOfBearing(bearingRad),
      d: own.position.distanceTo(e.position)
    });
  }
  heard.sort((a, b) =>
    RANK[a.state] - RANK[b.state]
    || Number(b.kind === 'missile') - Number(a.kind === 'missile')
    || a.d - b.d);
  return heard.map(({ d: _d, ...c }) => c);
}

/** The single worst thing on the scope — drives the warning tone and text. */
export function rwrAlert(contacts: RwrContact[]): RwrAlert {
  return contacts.length ? contacts[0].state : 'none';
}

/** The cockpit callout for the top threat, e.g. "LAUNCH 8 — 10 O'CLOCK". */
export function rwrCallout(contacts: RwrContact[]): string | null {
  const top = contacts[0];
  if (!top || top.state === 'search') return null;
  const word = top.kind === 'missile' ? 'ACTIVE' : top.state === 'launch' ? 'LAUNCH' : 'SPIKE';
  return `${word} ${top.symbol} — ${top.clock} O'CLOCK`;
}

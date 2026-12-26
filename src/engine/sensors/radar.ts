/**
 * Fire-control radar geometry — pure functions, shared by the player's
 * lock logic, the AI's, the SAM sites and the RWR.
 *
 * A radar is a cone off the nose (the antenna gimbal) with a range. A
 * target is "illuminated" while it sits inside both. Semi-active missiles
 * need that illumination all the way in; active missiles need it only
 * until their own seeker wakes up.
 */
import * as THREE from 'three';

export interface RadarSpec {
  name: string;
  /** What an enemy's RWR prints for this emitter. */
  rwrSymbol: string;
  /** Detection (search) range, m. */
  searchRangeM: number;
  /** Antenna gimbal half-angle off the nose, rad. Math.PI = all-round (ground radar). */
  gimbalRad: number;
  /** False = search set only: it can see you, it cannot guide a missile. */
  canLock: boolean;
}

const _to = new THREE.Vector3();

/** Angle between the radar boresight and the line of sight to a point. */
export function offBoresightRad(pos: THREE.Vector3, forward: THREE.Vector3, target: THREE.Vector3): number {
  _to.copy(target).sub(pos);
  const d = _to.length();
  if (d < 1e-6) return 0;
  return Math.acos(THREE.MathUtils.clamp(_to.dot(forward) / (d * forward.length()), -1, 1));
}

/** True while `target` is inside the radar's gimbal and range. */
export function radarSees(
  pos: THREE.Vector3,
  forward: THREE.Vector3,
  target: THREE.Vector3,
  gimbalRad: number,
  rangeM: number
): boolean {
  if (pos.distanceTo(target) > rangeM) return false;
  if (gimbalRad >= Math.PI) return true;
  return offBoresightRad(pos, forward, target) <= gimbalRad;
}

/**
 * Beam aspect of a target as seen along a line of sight: 0 = flying
 * straight at or away from the observer, 1 = crossing at ninety degrees.
 * A doppler radar loses a beaming target in the ground clutter — "the
 * notch" — which is where chaff does its best work.
 */
export function beamAspect(observer: THREE.Vector3, targetPos: THREE.Vector3, targetVel: THREE.Vector3): number {
  const speed = targetVel.length();
  if (speed < 1) return 1; // hovering in the clutter: all notch
  _to.copy(targetPos).sub(observer);
  const d = _to.length();
  if (d < 1e-6) return 0;
  const radial = Math.abs(_to.dot(targetVel)) / (d * speed);
  return 1 - THREE.MathUtils.clamp(radial, 0, 1);
}

/**
 * Missile + decoy simulation: heat seekers, radar missiles, flares, chaff.
 *
 * Every missile is a flying entity: boost-then-coast motor, G-limited
 * pursuit guidance with lead, a seeker cone that can lose the target,
 * decoys with per-missile resistance, and a proximity fuse.
 *
 * Three guidance schemes, chosen per missile in data:
 *   ir    heat seeker. Fire and forget; flares seduce it.
 *   sarh  semi-active radar. Homes on the launcher's radar reflecting off
 *         the target, so the launcher must keep illuminating all the way
 *         in. Break the shooter's lock (or kill him) and it goes ballistic.
 *   arh   active radar. Datalinked from the launcher until its own seeker
 *         wakes up at "pitbull" range; without the datalink it flies to
 *         where the target was going and looks for itself when it arrives.
 * Chaff seduces a live radar seeker, and works best from the beam.
 */
import * as THREE from 'three';
import { beamAspect } from '../sensors/radar';

export type SeekerKind = 'ir' | 'radar';
export type DecoyKind = 'flare' | 'chaff';

export interface MissileSpec {
  name: string;
  /** IR seekers are seduced by flares; radar seekers by chaff. */
  seeker: SeekerKind;
  accelMs2: number;
  burnS: number;
  maxSpeedMs: number;
  turnG: number;
  /** Seeker half-angle off the missile's nose. */
  seekerConeRad: number;
  lockRangeM: number;
  proxFuseM: number;
  damage: number;
  /** Chance (0..1) to IGNORE any given matching decoy (flare for IR, chaff for radar). */
  decoyResistance: number;
  guidance: GuidanceKind;
  /** arh: range at which the missile's own radar takes over, m. */
  pitbullRangeM?: number;
  /** sarh: seconds of lost illumination the seeker rides out before it gives up. */
  supportGraceS?: number;
  /**
   * Radar seekers: how much the doppler notch matters, 0..1. Chaff seduces
   * (1 - notchGain)x as often nose/tail-on and (1 + notchGain)x on the beam.
   */
  notchGain?: number;
}

export type GuidanceKind = 'ir' | 'sarh' | 'arh';

/** Where a missile in flight is getting its steering from. */
export type MissilePhase = 'heat' | 'illuminated' | 'datalink' | 'inertial' | 'active' | 'decoyed' | 'lost';

/** Read-only snapshot of a missile in flight, for RWR, HUD and AI. */
export interface MissileView {
  ownerId: number;
  targetId: number;
  spec: MissileSpec;
  position: THREE.Vector3;
  phase: MissilePhase;
}

/**
 * Chance (0..1) that one matching decoy seduces this missile.
 * `beam` is the target's beam aspect seen from the missile (0 = hot or
 * cold, 1 = ninety degrees across). Heat seekers do not care about aspect.
 */
export function decoySeduceChance(spec: MissileSpec, beam: number): number {
  const base = 1 - spec.decoyResistance;
  if (spec.seeker !== 'radar') return base;
  const g = spec.notchGain ?? 0;
  const b = THREE.MathUtils.clamp(beam, 0, 1);
  return THREE.MathUtils.clamp(base * (1 - g + 2 * g * b), 0, 1);
}

export const AIM9: MissileSpec = {
  name: 'AIM-9', seeker: 'ir', guidance: 'ir', accelMs2: 230, burnS: 5.0, maxSpeedMs: 900, turnG: 35,
  seekerConeRad: 0.70, lockRangeM: 6000, proxFuseM: 9, damage: 5, decoyResistance: 0.74
};

export const R73: MissileSpec = {
  name: 'R-73', seeker: 'ir', guidance: 'ir', accelMs2: 240, burnS: 4.6, maxSpeedMs: 880, turnG: 40,
  seekerConeRad: 0.85, lockRangeM: 5500, proxFuseM: 9, damage: 5, decoyResistance: 0.50
};

export const AIM120: MissileSpec = {
  name: 'AIM-120', seeker: 'radar', guidance: 'arh', accelMs2: 300, burnS: 6.5, maxSpeedMs: 1250, turnG: 30,
  seekerConeRad: 1.0, lockRangeM: 15000, proxFuseM: 12, damage: 6, decoyResistance: 0.66,
  pitbullRangeM: 5000, notchGain: 0.5
};

export const R77: MissileSpec = {
  name: 'R-77', seeker: 'radar', guidance: 'arh', accelMs2: 280, burnS: 6.0, maxSpeedMs: 1150, turnG: 28,
  seekerConeRad: 1.0, lockRangeM: 13000, proxFuseM: 12, damage: 6, decoyResistance: 0.55,
  pitbullRangeM: 4200, notchGain: 0.6
};

/** The Flanker's long arm: semi-active. Fast and far-reaching, but the
 * shooter has to keep his nose on you until it arrives — and an older
 * seeker that chaff from the beam makes a fool of. */
export const R27R: MissileSpec = {
  name: 'R-27R', seeker: 'radar', guidance: 'sarh', accelMs2: 290, burnS: 6.5, maxSpeedMs: 1200, turnG: 24,
  seekerConeRad: 0.9, lockRangeM: 14000, proxFuseM: 13, damage: 7, decoyResistance: 0.6,
  supportGraceS: 1.2, notchGain: 0.8
};

/** The Tomcat's arm: nothing else reaches this far, nothing else turns worse.
 * Semi-active midcourse in life; here that is the datalink leg, with the
 * biggest onboard radar of the lot for the terminal. */
export const AIM54: MissileSpec = {
  name: 'AIM-54', seeker: 'radar', guidance: 'arh', accelMs2: 320, burnS: 8.0, maxSpeedMs: 1400, turnG: 18,
  seekerConeRad: 1.0, lockRangeM: 24000, proxFuseM: 14, damage: 8, decoyResistance: 0.7,
  pitbullRangeM: 7000, notchGain: 0.4
};

/** Command-guided from the launch vehicle's radar: the site steers it all
 * the way, so killing the site (or dropping under its horizon) kills the shot. */
export const SAM: MissileSpec = {
  name: 'SA-8', seeker: 'radar', guidance: 'sarh', accelMs2: 260, burnS: 7.0, maxSpeedMs: 950, turnG: 22,
  seekerConeRad: 1.2, lockRangeM: 8000, proxFuseM: 15, damage: 6, decoyResistance: 0.5,
  supportGraceS: 0.8, notchGain: 0.7
};

/**
 * Radar support: is `ownerId` still illuminating / datalinking `targetId`?
 * Supplied by the session, which knows who is locked onto whom.
 */
export type RadarSupport = (ownerId: number, targetId: number) => boolean;

/** Minimal effects interface so the system runs headless in tests. */
export interface FxSink {
  spawn(pos: THREE.Vector3, opts: { size: number; growth?: number; life?: number; color?: number; opacity?: number }): void;
  explosion(pos: THREE.Vector3): void;
}

export interface MissileTargetView {
  id: number;
  alive: boolean;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
}

interface Flare {
  id: number;
  ownerId: number;
  kind: DecoyKind;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  sprite: THREE.Sprite | null;
}

interface Missile {
  active: boolean;
  spec: MissileSpec;
  ownerId: number;
  targetId: number;
  /** When decoyed, missile chases this falling point instead of the target. */
  decoy: Flare | null;
  guided: boolean;
  phase: MissilePhase;
  /** arh: own radar is awake and tracking. */
  seekerLive: boolean;
  /** Last target state the launcher told the missile about (radar missiles). */
  track: { pos: THREE.Vector3; vel: THREE.Vector3 } | null;
  /** sarh: how long the illumination has been gone. */
  unsupportedS: number;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  age: number;
  smokeTimer: number;
  consideredFlares: Set<number>;
  mesh: THREE.Object3D;
}

const G0 = 9.80665;
const MISSILE_LIFE_S = 18;
const FLARE_LIFE_S = 3.2;

export class MissileSystem {
  private missiles: Missile[] = [];
  private flares: Flare[] = [];
  private flareId = 0;

  constructor(
    private scene: THREE.Scene,
    private fx: FxSink,
    private rng: () => number = Math.random
  ) {}

  get activeMissiles(): number {
    return this.missiles.filter(m => m.active).length;
  }

  launch(spec: MissileSpec, ownerId: number, position: THREE.Vector3, direction: THREE.Vector3, platformVel: THREE.Vector3, targetId: number): void {
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 2.4, 6),
      new THREE.MeshBasicMaterial({ color: 0xf2f2f2 })
    );
    mesh.geometry.rotateX(Math.PI / 2); // align length with +Z, we orient by velocity
    this.scene.add(mesh);
    this.missiles.push({
      active: true, spec, ownerId, targetId, decoy: null, guided: true,
      phase: spec.guidance === 'ir' ? 'heat' : spec.guidance === 'sarh' ? 'illuminated' : 'datalink',
      seekerLive: spec.guidance !== 'arh', track: null, unsupportedS: 0,
      pos: position.clone(),
      vel: platformVel.clone().addScaledVector(direction.clone().normalize(), 30),
      age: 0, smokeTimer: 0,
      consideredFlares: new Set(),
      mesh
    });
  }

  dropFlare(ownerId: number, position: THREE.Vector3, velocity: THREE.Vector3, kind: DecoyKind = 'flare'): void {
    let sprite: THREE.Sprite | null = null;
    sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      color: kind === 'flare' ? 0xffd27a : 0xd8d8e8, transparent: true, opacity: kind === 'flare' ? 0.95 : 0.6
    }));
    sprite.scale.setScalar(kind === 'flare' ? 3.2 : 4.5);
    this.scene.add(sprite);
    this.flares.push({
      id: this.flareId++,
      ownerId,
      kind,
      pos: position.clone(),
      vel: velocity.clone().multiplyScalar(0.55).add(new THREE.Vector3((this.rng() - 0.5) * 20, -22, (this.rng() - 0.5) * 20)),
      life: FLARE_LIFE_S,
      sprite
    });
  }

  /** True when any live missile is homing on the given combatant. */
  inboundFor(id: number): Missile | null {
    for (const m of this.missiles) {
      if (m.active && m.guided && !m.decoy && m.targetId === id) return m;
    }
    return null;
  }

  /** Every missile in flight, as read-only snapshots. */
  views(): MissileView[] {
    const out: MissileView[] = [];
    for (const m of this.missiles) {
      if (m.active) out.push({ ownerId: m.ownerId, targetId: m.targetId, spec: m.spec, position: m.pos, phase: m.phase });
    }
    return out;
  }

  /**
   * @param support radar support for sarh/arh missiles. Omitted = every
   *   launcher holds its lock forever (headless tests, simple callers).
   */
  update(
    dt: number,
    targets: MissileTargetView[],
    terrainHeight: (x: number, z: number) => number,
    onHit: (targetId: number, damage: number, ownerId: number) => void,
    support?: RadarSupport
  ): void {
    // Flares fall and fade
    for (const f of this.flares) {
      f.life -= dt;
      f.vel.y -= G0 * 0.6 * dt; // drogue-slowed fall
      f.vel.multiplyScalar(1 - 0.8 * dt);
      f.pos.addScaledVector(f.vel, dt);
      if (f.sprite) {
        f.sprite.position.copy(f.pos);
        (f.sprite.material as THREE.SpriteMaterial).opacity = Math.max(0, f.life / FLARE_LIFE_S);
        if (f.life <= 0) { f.sprite.removeFromParent(); (f.sprite.material as THREE.Material).dispose(); }
      }
    }
    this.flares = this.flares.filter(f => f.life > 0);

    for (const m of this.missiles) {
      if (!m.active) continue;
      m.age += dt;
      const speed = m.vel.length();

      // Motor
      if (m.age < m.spec.burnS && speed < m.spec.maxSpeedMs) {
        m.vel.addScaledVector(m.vel.clone().normalize(), m.spec.accelMs2 * dt);
      } else {
        m.vel.multiplyScalar(1 - 0.05 * dt); // coast drag
      }

      // --- Guidance ---
      const target = targets.find(t => t.id === m.targetId);
      let aim: THREE.Vector3 | null = null;

      const g = m.spec.guidance;
      const supported = g === 'ir' || !support || support(m.ownerId, m.targetId);

      if (m.decoy) {
        aim = m.decoy.life > 0 ? m.decoy.pos : null;
        if (!aim) m.guided = false;
      } else if (m.guided && target?.alive) {
        const vhat = m.vel.clone().normalize();
        let homing = true; // is a seeker actually looking at the target this step?

        if (g === 'sarh') {
          if (supported) {
            m.unsupportedS = 0;
          } else {
            // No reflected energy to home on: coast, and give up if it stays dark.
            m.unsupportedS += dt;
            homing = false;
            if (m.unsupportedS > (m.spec.supportGraceS ?? 1)) m.guided = false;
          }
        } else if (g === 'arh' && !m.seekerLive) {
          homing = false;
          // Midcourse: steer on what the launcher last said about the target.
          if (!m.track) m.track = { pos: target.position.clone(), vel: target.velocity.clone() };
          if (supported) {
            m.track.pos.copy(target.position);
            m.track.vel.copy(target.velocity);
          } else {
            m.track.pos.addScaledVector(m.track.vel, dt);
          }
          const pitbull = m.spec.pitbullRangeM ?? 4000;
          if (m.pos.distanceTo(m.track.pos) < pitbull) {
            // Seeker on. The target is either in the basket or it is not.
            const toTruth = target.position.clone().sub(m.pos);
            const off = Math.acos(THREE.MathUtils.clamp(toTruth.clone().normalize().dot(vhat), -1, 1));
            if (toTruth.length() < pitbull * 1.25 && off <= m.spec.seekerConeRad) {
              m.seekerLive = true;
              homing = true;
            } else {
              m.guided = false;
            }
          } else {
            const tof = m.pos.distanceTo(m.track.pos) / Math.max(speed, 150);
            aim = m.track.pos.clone().addScaledVector(m.track.vel, tof * 0.85);
          }
        }

        if (homing && m.guided) {
          const toTgt = target.position.clone().sub(m.pos);
          const dist = toTgt.length();
          const angleOff = Math.acos(THREE.MathUtils.clamp(toTgt.clone().normalize().dot(vhat), -1, 1));
          if (angleOff > m.spec.seekerConeRad) {
            m.guided = false; // target escaped the seeker
          } else {
            // Decoy consideration: only the matching kind seduces this seeker
            // (flares vs IR, chaff vs radar), fresh and inside the cone.
            const wantKind: DecoyKind = m.spec.seeker === 'ir' ? 'flare' : 'chaff';
            const resist = 1 - decoySeduceChance(m.spec, beamAspect(m.pos, target.position, target.velocity));
            for (const f of this.flares) {
              if (f.ownerId !== m.targetId || f.kind !== wantKind || m.consideredFlares.has(f.id)) continue;
              if (f.life < FLARE_LIFE_S - 1.2) continue; // only hot, fresh decoys seduce
              const toFlare = f.pos.clone().sub(m.pos);
              if (toFlare.length() > 2500) continue;
              const flareAngle = Math.acos(THREE.MathUtils.clamp(toFlare.normalize().dot(vhat), -1, 1));
              if (flareAngle > m.spec.seekerConeRad) continue;
              m.consideredFlares.add(f.id);
              if (this.rng() > resist) {
                m.decoy = f;
                break;
              }
            }
            if (!m.decoy) {
              // Lead pursuit: aim ahead of the target
              const tof = dist / Math.max(speed, 150);
              aim = target.position.clone().addScaledVector(target.velocity, tof * 0.85);
            } else {
              aim = m.decoy.pos;
            }
          }
        }
      } else {
        m.guided = false;
      }

      m.phase = m.decoy ? 'decoyed'
        : !m.guided ? 'lost'
        : g === 'ir' ? 'heat'
        : g === 'sarh' ? 'illuminated'
        : m.seekerLive ? 'active'
        : supported ? 'datalink' : 'inertial';

      if (aim) {
        const vhat = m.vel.clone().normalize();
        const want = aim.clone().sub(m.pos).normalize();
        const angle = Math.acos(THREE.MathUtils.clamp(vhat.dot(want), -1, 1));
        const maxTurn = (m.spec.turnG * G0 / Math.max(speed, 100)) * dt;
        if (angle > 1e-4) {
          const axis = new THREE.Vector3().crossVectors(vhat, want).normalize();
          if (axis.lengthSq() > 0.5) {
            const q = new THREE.Quaternion().setFromAxisAngle(axis, Math.min(angle, maxTurn));
            m.vel.applyQuaternion(q);
          }
        }
      }

      m.pos.addScaledVector(m.vel, dt);
      m.mesh.position.copy(m.pos);
      const dir = m.vel.clone().normalize();
      m.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);

      // Smoke while burning
      m.smokeTimer -= dt;
      if (m.age < m.spec.burnS + 1 && m.smokeTimer <= 0) {
        m.smokeTimer = 0.035;
        this.fx.spawn(m.pos.clone(), { size: 1.3, growth: 2.6, life: 1.5, color: 0xd8d8d8, opacity: 0.45 });
      }

      // --- Fusing ---
      const fusePoint = m.decoy ? m.decoy.pos : target?.alive ? target.position : null;
      if (fusePoint && m.pos.distanceTo(fusePoint) < m.spec.proxFuseM) {
        this.detonate(m);
        if (!m.decoy && target?.alive && m.pos.distanceTo(target.position) < m.spec.proxFuseM * 1.6) {
          onHit(target.id, m.spec.damage, m.ownerId);
        }
        continue;
      }

      if (m.age > MISSILE_LIFE_S || m.pos.y < terrainHeight(m.pos.x, m.pos.z)) {
        this.detonate(m);
      }
    }
  }

  private detonate(m: Missile): void {
    m.active = false;
    this.fx.explosion(m.pos.clone());
    m.mesh.removeFromParent();
    const mm = m.mesh as THREE.Mesh;
    mm.geometry?.dispose();
    (mm.material as THREE.Material)?.dispose();
  }

  dispose(): void {
    for (const m of this.missiles) if (m.active) this.detonate(m);
    for (const f of this.flares) {
      if (f.sprite) { f.sprite.removeFromParent(); (f.sprite.material as THREE.Material).dispose(); }
    }
    this.missiles = [];
    this.flares = [];
  }
}

/**
 * IR missile sanity: guidance intercepts, seeker cone limits, flare decoys,
 * and proximity-fuse damage. Runs headless with a stub effects sink.
 */
import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import {
  MissileSystem, AIM9, AIM120, R27R, R77, AIM54, SAM, decoySeduceChance,
  type MissileTargetView, type FxSink
} from '../src/engine/combat/missiles';
import { LOADOUTS } from '../src/game/combatant';

const fx: FxSink = { spawn: () => undefined, explosion: () => undefined };
const flat = () => -10000;

function makeTarget(id: number, pos: [number, number, number], vel: [number, number, number]): MissileTargetView {
  return { id, alive: true, position: new THREE.Vector3(...pos), velocity: new THREE.Vector3(...vel) };
}

function fly(sys: MissileSystem, targets: MissileTargetView[], seconds: number, onHit: (id: number, dmg: number, by: number) => void): void {
  const dt = 1 / 120;
  for (let t = 0; t < seconds; t += dt) {
    for (const tg of targets) tg.position.addScaledVector(tg.velocity, dt);
    sys.update(dt, targets, flat, onHit);
  }
}

describe('IR missiles', () => {
  it('intercepts a crossing target ahead', () => {
    const sys = new MissileSystem(new THREE.Scene(), fx, () => 0); // rng 0 < resistance: never decoyed
    const target = makeTarget(1, [400, 0, -2500], [-120, 0, 0]); // crossing left at 2.5 km
    let hits = 0;
    sys.launch(AIM9, 0, new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 0, -250), 1);
    fly(sys, [target], 12, (id, dmg) => { if (id === 1) hits += dmg; });
    expect(hits).toBeGreaterThan(0);
  });

  it('goes stupid when the target is outside the seeker cone', () => {
    const sys = new MissileSystem(new THREE.Scene(), fx, () => 0);
    const target = makeTarget(1, [0, 0, 3000], [0, 0, 120]); // dead astern, fleeing
    let hits = 0;
    sys.launch(AIM9, 0, new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 0, -250), 1);
    fly(sys, [target], 10, (id, dmg) => { if (id === 1) hits += dmg; });
    expect(hits).toBe(0);
  });

  it('is decoyed by flares when resistance rolls fail', () => {
    // rng = 1 means every flare roll (rng > resistance) succeeds in seducing.
    const sys = new MissileSystem(new THREE.Scene(), fx, () => 1);
    const target = makeTarget(1, [0, 0, -3000], [0, 0, -10]); // nearly head-on aspect
    let hits = 0;
    sys.launch(AIM9, 0, new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 0, -250), 1);
    // pop flares continuously while the missile flies
    const dt = 1 / 120;
    let flareTimer = 0;
    for (let t = 0; t < 10; t += dt) {
      target.position.addScaledVector(target.velocity, dt);
      flareTimer -= dt;
      if (flareTimer <= 0) {
        flareTimer = 0.5;
        sys.dropFlare(1, target.position, target.velocity);
      }
      sys.update(dt, [target], flat, id => { if (id === 1) hits++; });
    }
    expect(hits).toBe(0); // every missile chased a flare instead
  });

  it('resists flares when the resistance roll wins', () => {
    const sys = new MissileSystem(new THREE.Scene(), fx, () => 0); // rng 0: never seduced
    const target = makeTarget(1, [0, 0, -3000], [0, 0, -10]);
    let hits = 0;
    const dt = 1 / 120;
    sys.launch(AIM9, 0, new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 0, -250), 1);
    let flareTimer = 0;
    for (let t = 0; t < 12; t += dt) {
      target.position.addScaledVector(target.velocity, dt);
      flareTimer -= dt;
      if (flareTimer <= 0) { flareTimer = 0.5; sys.dropFlare(1, target.position, target.velocity); }
      sys.update(dt, [target], flat, (id, dmg) => { if (id === 1) hits += dmg; });
    }
    expect(hits).toBeGreaterThan(0);
  });
});

describe('radar missiles', () => {
  it('ignores flares entirely — only chaff seduces a radar seeker', () => {
    // rng = 1: every matching decoy roll seduces. Flares still must not.
    const sys = new MissileSystem(new THREE.Scene(), fx, () => 1);
    const target = makeTarget(1, [0, 0, -6000], [0, 0, -10]);
    let hits = 0;
    const dt = 1 / 120;
    sys.launch(AIM120, 0, new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 0, -250), 1);
    let flareTimer = 0;
    for (let t = 0; t < 14; t += dt) {
      target.position.addScaledVector(target.velocity, dt);
      flareTimer -= dt;
      if (flareTimer <= 0) { flareTimer = 0.5; sys.dropFlare(1, target.position, target.velocity, 'flare'); }
      sys.update(dt, [target], flat, (id, dmg) => { if (id === 1) hits += dmg; });
    }
    expect(hits).toBeGreaterThan(0); // flew straight through the flare wall
  });

  it('is seduced by chaff when the resistance roll fails', () => {
    const sys = new MissileSystem(new THREE.Scene(), fx, () => 1); // rng 1: chaff always seduces
    const target = makeTarget(1, [0, 0, -6000], [0, 0, -10]);
    let hits = 0;
    const dt = 1 / 120;
    sys.launch(AIM120, 0, new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 0, -250), 1);
    let chaffTimer = 0;
    for (let t = 0; t < 14; t += dt) {
      target.position.addScaledVector(target.velocity, dt);
      chaffTimer -= dt;
      if (chaffTimer <= 0) { chaffTimer = 0.5; sys.dropFlare(1, target.position, target.velocity, 'chaff'); }
      sys.update(dt, [target], flat, id => { if (id === 1) hits++; });
    }
    expect(hits).toBe(0);
  });
});

const ORIGIN = () => new THREE.Vector3(0, 0, 0);
const NORTH = () => new THREE.Vector3(0, 0, -1);
const LAUNCH_VEL = () => new THREE.Vector3(0, 0, -250);

describe('semi-active radar guidance', () => {
  it('hits while the launcher keeps illuminating', () => {
    const sys = new MissileSystem(new THREE.Scene(), fx, () => 0);
    const target = makeTarget(1, [300, 0, -7000], [-80, 0, 60]);
    let hits = 0;
    sys.launch(R27R, 0, ORIGIN(), NORTH(), LAUNCH_VEL(), 1);
    const dt = 1 / 120;
    for (let t = 0; t < 16; t += dt) {
      target.position.addScaledVector(target.velocity, dt);
      sys.update(dt, [target], flat, (id, dmg) => { if (id === 1) hits += dmg; }, () => true);
    }
    expect(hits).toBeGreaterThan(0);
  });

  it('goes ballistic when the launcher loses its lock mid-flight', () => {
    const sys = new MissileSystem(new THREE.Scene(), fx, () => 0);
    const target = makeTarget(1, [0, 0, -8000], [150, 0, 0]);
    let hits = 0;
    let time = 0;
    sys.launch(R27R, 0, ORIGIN(), NORTH(), LAUNCH_VEL(), 1);
    const dt = 1 / 120;
    for (; time < 16; time += dt) {
      // The target breaks the lock, then reverses: a missile still on its old
      // collision course flies to where the target is no longer going.
      if (time > 4) target.velocity.set(-220, 0, 0);
      target.position.addScaledVector(target.velocity, dt);
      sys.update(dt, [target], flat, (id, dmg) => { if (id === 1) hits += dmg; }, () => time < 2.5);
    }
    expect(hits).toBe(0);
    expect(sys.inboundFor(1)).toBeNull();
  });

  it('rides out a lock interruption shorter than its grace period', () => {
    const sys = new MissileSystem(new THREE.Scene(), fx, () => 0);
    const target = makeTarget(1, [0, 0, -7000], [60, 0, 0]);
    let hits = 0;
    let time = 0;
    sys.launch(R27R, 0, ORIGIN(), NORTH(), LAUNCH_VEL(), 1);
    const dt = 1 / 120;
    const grace = R27R.supportGraceS!;
    for (; time < 16; time += dt) {
      target.position.addScaledVector(target.velocity, dt);
      const dark = time > 2 && time < 2 + grace * 0.6;
      sys.update(dt, [target], flat, (id, dmg) => { if (id === 1) hits += dmg; }, () => !dark);
    }
    expect(hits).toBeGreaterThan(0);
  });

  it('reports itself as illuminated, then lost', () => {
    const sys = new MissileSystem(new THREE.Scene(), fx, () => 0);
    const target = makeTarget(1, [0, 0, -9000], [0, 0, -100]);
    sys.launch(R27R, 0, ORIGIN(), NORTH(), LAUNCH_VEL(), 1);
    sys.update(1 / 60, [target], flat, () => undefined, () => true);
    expect(sys.views()[0].phase).toBe('illuminated');
    for (let i = 0; i < 240; i++) sys.update(1 / 60, [target], flat, () => undefined, () => false);
    expect(sys.views()[0].phase).toBe('lost');
  });
});

describe('active radar guidance', () => {
  it('flies the datalink, then goes pitbull inside its own radar range', () => {
    const sys = new MissileSystem(new THREE.Scene(), fx, () => 0);
    const target = makeTarget(1, [0, 0, -9000], [0, 0, 0]);
    sys.launch(AIM120, 0, ORIGIN(), NORTH(), LAUNCH_VEL(), 1);
    sys.update(1 / 60, [target], flat, () => undefined, () => true);
    expect(sys.views()[0].phase).toBe('datalink');
    let sawActive = false;
    let hits = 0;
    for (let i = 0; i < 60 * 14 && !hits; i++) {
      sys.update(1 / 60, [target], flat, () => { hits++; }, () => true);
      const v = sys.views()[0];
      if (v?.phase === 'active') {
        sawActive = true;
        expect(v.position.distanceTo(target.position)).toBeLessThan(AIM120.pitbullRangeM! + 50);
      }
    }
    expect(sawActive).toBe(true);
    expect(hits).toBeGreaterThan(0);
  });

  it('is fire-and-forget once active: losing the launcher changes nothing', () => {
    const sys = new MissileSystem(new THREE.Scene(), fx, () => 0);
    const target = makeTarget(1, [0, 0, -8000], [120, 0, 0]);
    let hits = 0;
    sys.launch(AIM120, 0, ORIGIN(), NORTH(), LAUNCH_VEL(), 1);
    const dt = 1 / 120;
    let supported = true;
    for (let t = 0; t < 16; t += dt) {
      target.position.addScaledVector(target.velocity, dt);
      if (sys.views()[0]?.phase === 'active') supported = false; // launcher turns away at pitbull
      sys.update(dt, [target], flat, (id, dmg) => { if (id === 1) hits += dmg; }, () => supported);
    }
    expect(hits).toBeGreaterThan(0);
  });

  it('launched without support, still finds a target that held its course', () => {
    const sys = new MissileSystem(new THREE.Scene(), fx, () => 0);
    const target = makeTarget(1, [0, 0, -9000], [100, 0, 0]); // steady crossing
    let hits = 0;
    sys.launch(AIM120, 0, ORIGIN(), NORTH(), LAUNCH_VEL(), 1);
    const dt = 1 / 120;
    for (let t = 0; t < 16; t += dt) {
      target.position.addScaledVector(target.velocity, dt);
      sys.update(dt, [target], flat, (id, dmg) => { if (id === 1) hits += dmg; }, () => false);
    }
    expect(hits).toBeGreaterThan(0);
  });

  it('launched without support, misses a target that turned away after launch', () => {
    const sys = new MissileSystem(new THREE.Scene(), fx, () => 0);
    // Known to the missile: heading west at 250 m/s. Reality: it reverses at once.
    const target = makeTarget(1, [0, 0, -14000], [-250, 0, 0]);
    let hits = 0;
    sys.launch(AIM120, 0, ORIGIN(), NORTH(), LAUNCH_VEL(), 1);
    const dt = 1 / 120;
    sys.update(dt, [target], flat, () => undefined, () => false); // snapshot taken
    target.velocity.set(300, 0, 0);
    for (let t = 0; t < 17; t += dt) {
      target.position.addScaledVector(target.velocity, dt);
      sys.update(dt, [target], flat, (id, dmg) => { if (id === 1) hits += dmg; }, () => false);
    }
    expect(hits).toBe(0);
  });

  it('cannot be seduced by chaff before its seeker is awake', () => {
    const sys = new MissileSystem(new THREE.Scene(), fx, () => 1); // every live roll seduces
    const target = makeTarget(1, [0, 0, -14000], [0, 0, 0]);
    sys.launch(AIM120, 0, ORIGIN(), NORTH(), LAUNCH_VEL(), 1);
    const dt = 1 / 120;
    for (let t = 0; t < 3; t += dt) {
      if (Math.floor(t * 4) !== Math.floor((t - dt) * 4)) sys.dropFlare(1, target.position, target.velocity, 'chaff');
      sys.update(dt, [target], flat, () => undefined, () => true);
    }
    expect(sys.views()[0].phase).toBe('datalink'); // still far out, still on the link
  });
});

describe('chaff resistance', () => {
  it('is per-missile: the older seeker is easier to fool', () => {
    expect(decoySeduceChance(R27R, 0.5)).toBeGreaterThan(decoySeduceChance(AIM120, 0.5));
    expect(decoySeduceChance(R77, 0.5)).toBeGreaterThan(decoySeduceChance(AIM54, 0.5));
  });

  it('works best from the beam and worst nose-on', () => {
    for (const spec of [AIM120, R77, R27R, AIM54, SAM]) {
      const hot = decoySeduceChance(spec, 0);
      const beam = decoySeduceChance(spec, 1);
      expect(beam).toBeGreaterThan(hot);
      expect(hot).toBeGreaterThan(0);
      expect(beam).toBeLessThanOrEqual(1);
      // Mid-aspect is exactly the missile's book value.
      expect(decoySeduceChance(spec, 0.5)).toBeCloseTo(1 - spec.decoyResistance, 6);
    }
  });

  it('leaves heat seekers indifferent to aspect', () => {
    expect(decoySeduceChance(AIM9, 0)).toBeCloseTo(decoySeduceChance(AIM9, 1), 9);
  });

  it('seduces a beaming target\'s missile far more often than a hot one\'s', () => {
    // Same seeded dice, same chaff cadence; only the target's aspect differs.
    const run = (vel: [number, number, number]): number => {
      let decoyed = 0;
      for (let trial = 0; trial < 40; trial++) {
        let seed = trial * 7919 + 13;
        const rng = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
        const sys = new MissileSystem(new THREE.Scene(), fx, rng);
        const target = makeTarget(1, [0, 0, -4500], vel);
        sys.launch(R27R, 0, ORIGIN(), NORTH(), LAUNCH_VEL(), 1);
        const dt = 1 / 60;
        let chaff = 0;
        for (let t = 0; t < 8; t += dt) {
          target.position.addScaledVector(target.velocity, dt);
          chaff -= dt;
          if (chaff <= 0) { chaff = 1.5; sys.dropFlare(1, target.position, target.velocity, 'chaff'); }
          sys.update(dt, [target], flat, () => undefined, () => true);
          if (sys.views()[0]?.phase === 'decoyed') { decoyed++; break; }
          if (!sys.views().length) break;
        }
      }
      return decoyed;
    };
    const hot = run([0, 0, 200]);    // straight at the shooter
    const beam = run([200, 0, 0]);   // across the missile's nose
    expect(beam).toBeGreaterThan(hot);
  });
});

describe('radar missile data', () => {
  it('defines every radar missile with a guidance scheme and what it needs', () => {
    for (const spec of [AIM120, R77, AIM54]) {
      expect(spec.guidance).toBe('arh');
      expect(spec.pitbullRangeM).toBeGreaterThan(0);
      expect(spec.pitbullRangeM!).toBeLessThan(spec.lockRangeM);
    }
    for (const spec of [R27R, SAM]) {
      expect(spec.guidance).toBe('sarh');
      expect(spec.supportGraceS).toBeGreaterThan(0);
    }
    expect(AIM9.guidance).toBe('ir');
  });

  it('arms the Flanker with the semi-active R-27 and the Fulcrum with the active R-77', () => {
    expect(LOADOUTS.su27.bvr).toBe(R27R);
    expect(LOADOUTS.mig29.bvr).toBe(R77);
  });
});

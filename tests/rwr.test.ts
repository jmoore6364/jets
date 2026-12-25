/**
 * RWR classification: search / lock / launch by emitter behaviour, bearing
 * and clock relative to the nose, threat typing, and threat ranking.
 */
import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import {
  classifyEmitter, rwrPicture, rwrAlert, rwrCallout, relativeBearing, clockOfBearing,
  type RwrEmitter
} from '../src/engine/sensors/rwr';
import { RADARS } from '../src/era/modern/radars';

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const OWN = v(0, 3000, 0);

/** A Fulcrum 10 km north of us, nose pointing at us unless told otherwise. */
function fulcrum(over: Partial<RwrEmitter> = {}): RwrEmitter {
  return {
    id: 1, symbol: RADARS.mig29.rwrSymbol, kind: 'air',
    position: v(0, 3000, -10000), forward: v(0, 0, 1),
    gimbalRad: RADARS.mig29.gimbalRad, searchRangeM: RADARS.mig29.searchRangeM,
    lockedOnMe: false, guidingAtMe: false, ...over
  };
}

function sam(over: Partial<RwrEmitter> = {}): RwrEmitter {
  return {
    id: 2, symbol: RADARS.sa8.rwrSymbol, kind: 'ground',
    position: v(6000, 0, 0), forward: null, gimbalRad: Math.PI,
    searchRangeM: RADARS.sa8.searchRangeM, lockedOnMe: false, guidingAtMe: false, ...over
  };
}

describe('RWR classification', () => {
  it('hears a radar that is sweeping across us as search', () => {
    expect(classifyEmitter(OWN, fulcrum())).toBe('search');
  });

  it('hears nothing from a radar pointed away', () => {
    expect(classifyEmitter(OWN, fulcrum({ forward: v(0, 0, -1) }))).toBeNull();
    expect(classifyEmitter(OWN, fulcrum({ forward: v(1, 0, 0) }))).toBeNull(); // we are 90 deg off his nose
  });

  it('hears nothing from a radar out of range', () => {
    expect(classifyEmitter(OWN, fulcrum({ position: v(0, 3000, -40000) }))).toBeNull();
  });

  it('reports lock when the fire-control track is on us', () => {
    expect(classifyEmitter(OWN, fulcrum({ lockedOnMe: true }))).toBe('lock');
  });

  it('reports launch when the radar is guiding a missile at us', () => {
    expect(classifyEmitter(OWN, fulcrum({ lockedOnMe: true, guidingAtMe: true }))).toBe('launch');
  });

  it('cannot report a lock it cannot hear: a locked radar outside its gimbal is silent', () => {
    expect(classifyEmitter(OWN, fulcrum({ forward: v(0, 0, -1), lockedOnMe: true, guidingAtMe: true }))).toBeNull();
  });

  it('hears an all-round ground radar from any direction', () => {
    expect(classifyEmitter(OWN, sam())).toBe('search');
    expect(classifyEmitter(OWN, sam({ position: v(-6000, 0, 3000), lockedOnMe: true }))).toBe('lock');
    expect(classifyEmitter(OWN, sam({ position: v(20000, 0, 0) }))).toBeNull();
  });

  it('treats an active missile seeker as a launch-level threat', () => {
    const m: RwrEmitter = {
      id: 9, symbol: 'M', kind: 'missile', position: v(0, 3000, 3000), forward: null,
      gimbalRad: Math.PI, searchRangeM: 6000, lockedOnMe: true, guidingAtMe: true
    };
    expect(classifyEmitter(OWN, m)).toBe('launch');
    expect(classifyEmitter(OWN, { ...m, position: v(0, 3000, 9000) })).toBeNull();
  });
});

describe('RWR bearing', () => {
  it('is relative to the nose, positive to the right', () => {
    expect(relativeBearing(OWN, 0, v(0, 0, -5000))).toBeCloseTo(0, 6);
    expect(relativeBearing(OWN, 0, v(5000, 0, 0))).toBeCloseTo(Math.PI / 2, 6);
    expect(relativeBearing(OWN, 0, v(-5000, 0, 0))).toBeCloseTo(-Math.PI / 2, 6);
    // Heading east: something to the north is now on the left wing.
    expect(relativeBearing(OWN, Math.PI / 2, v(0, 0, -5000))).toBeCloseTo(-Math.PI / 2, 6);
  });

  it('wraps into -pi..pi', () => {
    const rel = relativeBearing(OWN, -3, v(100, 0, 5000));
    expect(rel).toBeGreaterThanOrEqual(-Math.PI);
    expect(rel).toBeLessThanOrEqual(Math.PI);
  });

  it('converts to clock positions', () => {
    expect(clockOfBearing(0)).toBe(12);
    expect(clockOfBearing(Math.PI / 2)).toBe(3);
    expect(clockOfBearing(Math.PI)).toBe(6);
    expect(clockOfBearing(-Math.PI)).toBe(6);
    expect(clockOfBearing(-Math.PI / 2)).toBe(9);
    expect(clockOfBearing(-Math.PI / 6)).toBe(11);
  });
});

describe('RWR picture', () => {
  const own = { position: OWN, headingRad: 0 };

  it('carries threat type and bearing for each emitter heard', () => {
    const pic = rwrPicture(own, [fulcrum(), sam()]);
    expect(pic).toHaveLength(2);
    const mig = pic.find(c => c.symbol === '29')!;
    const sa8 = pic.find(c => c.symbol === '8')!;
    expect(mig.clock).toBe(12);
    expect(sa8.clock).toBe(3);
    expect(sa8.kind).toBe('ground');
  });

  it('drops emitters that are not painting us', () => {
    const pic = rwrPicture(own, [fulcrum({ forward: v(0, 0, -1) }), sam()]);
    expect(pic.map(c => c.symbol)).toEqual(['8']);
  });

  it('ranks launch over lock over search, and a missile over its launcher', () => {
    const missile: RwrEmitter = {
      id: 9, symbol: 'M', kind: 'missile', position: v(0, 3000, -4000), forward: null,
      gimbalRad: Math.PI, searchRangeM: 6000, lockedOnMe: true, guidingAtMe: true
    };
    const pic = rwrPicture(own, [
      fulcrum({ id: 1 }),                                             // search
      fulcrum({ id: 3, symbol: '27', lockedOnMe: true }),             // lock
      sam({ guidingAtMe: true, lockedOnMe: true }),                   // launch
      missile                                                        // active
    ]);
    expect(pic.map(c => c.state)).toEqual(['launch', 'launch', 'lock', 'search']);
    expect(pic[0].symbol).toBe('M');
    expect(pic[1].symbol).toBe('8');
    expect(rwrAlert(pic)).toBe('launch');
  });

  it('puts the nearer of two equal threats first', () => {
    const pic = rwrPicture(own, [
      fulcrum({ id: 1, position: v(0, 3000, -15000), lockedOnMe: true }),
      fulcrum({ id: 2, symbol: '27', position: v(0, 3000, -6000), lockedOnMe: true })
    ]);
    expect(pic[0].symbol).toBe('27');
  });

  it('gives distinct alerts and callouts per state', () => {
    expect(rwrAlert([])).toBe('none');
    const search = rwrPicture(own, [fulcrum()]);
    expect(rwrAlert(search)).toBe('search');
    expect(rwrCallout(search)).toBeNull(); // search is shown, not shouted

    const lock = rwrPicture(own, [fulcrum({ lockedOnMe: true })]);
    expect(rwrAlert(lock)).toBe('lock');
    expect(rwrCallout(lock)).toBe("SPIKE 29 — 12 O'CLOCK");

    const launch = rwrPicture(own, [sam({ lockedOnMe: true, guidingAtMe: true })]);
    expect(rwrAlert(launch)).toBe('launch');
    expect(rwrCallout(launch)).toBe("LAUNCH 8 — 3 O'CLOCK");
  });
});

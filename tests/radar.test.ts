/**
 * Radar geometry: gimbal and range limits, beam aspect (the notch), the
 * AI's beam-defence steering point, and the radar data table.
 */
import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import { radarSees, offBoresightRad, beamAspect } from '../src/engine/sensors/radar';
import { RADARS, radarFor } from '../src/era/modern/radars';
import { beamPoint } from '../src/engine/ai/pilot';
import { MODERN_AIRCRAFT, MIG29, SU27 } from '../src/era/modern/aircraft';
import type { FlightBody } from '../src/engine/flight/flightBody';

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const NOSE = v(0, 0, -1);

describe('radar coverage', () => {
  it('sees a target inside gimbal and range', () => {
    expect(radarSees(v(0, 0, 0), NOSE, v(1000, 0, -8000), 1.0, 10000)).toBe(true);
  });

  it('loses a target past the gimbal limit', () => {
    const gimbal = 60 * Math.PI / 180;
    expect(radarSees(v(0, 0, 0), NOSE, v(8000, 0, -1000), gimbal, 20000)).toBe(false);
    expect(radarSees(v(0, 0, 0), NOSE, v(0, 0, 5000), gimbal, 20000)).toBe(false); // dead astern
  });

  it('loses a target past its range', () => {
    expect(radarSees(v(0, 0, 0), NOSE, v(0, 0, -12000), 1.0, 10000)).toBe(false);
  });

  it('treats a ground radar as all-round', () => {
    expect(radarSees(v(0, 0, 0), NOSE, v(0, 2000, 6000), Math.PI, 8000)).toBe(true);
  });

  it('measures the off-boresight angle', () => {
    expect(offBoresightRad(v(0, 0, 0), NOSE, v(0, 0, -100))).toBeCloseTo(0, 6);
    expect(offBoresightRad(v(0, 0, 0), NOSE, v(100, 0, 0))).toBeCloseTo(Math.PI / 2, 6);
  });
});

describe('beam aspect', () => {
  it('is 0 hot or cold and 1 on the beam', () => {
    expect(beamAspect(v(0, 0, 0), v(0, 0, -5000), v(0, 0, 200))).toBeCloseTo(0, 6);   // hot
    expect(beamAspect(v(0, 0, 0), v(0, 0, -5000), v(0, 0, -200))).toBeCloseTo(0, 6);  // cold
    expect(beamAspect(v(0, 0, 0), v(0, 0, -5000), v(200, 0, 0))).toBeCloseTo(1, 6);   // beam
  });

  it('is in between for a quartering target', () => {
    const a = beamAspect(v(0, 0, 0), v(0, 0, -5000), v(140, 0, 140));
    expect(a).toBeGreaterThan(0.2);
    expect(a).toBeLessThan(0.4);
  });
});

describe('beam defence', () => {
  const body = (vel: THREE.Vector3) => ({ position: v(0, 3000, 0), velocity: vel }) as unknown as FlightBody;

  it('picks a point ninety degrees off the threat, level, on the near side', () => {
    const threat = v(0, 3000, -6000); // missile dead ahead
    const right = beamPoint(body(v(40, 0, -200)), threat);
    expect(right.x).toBeGreaterThan(2000);
    expect(Math.abs(right.z)).toBeLessThan(1);
    expect(right.y).toBeCloseTo(3000, 6);
    const left = beamPoint(body(v(-40, 0, -200)), threat);
    expect(left.x).toBeLessThan(-2000);
  });
});

describe('radar data', () => {
  it('gives every flyable jet and every armed bandit a set that can lock', () => {
    for (const spec of [...MODERN_AIRCRAFT, MIG29, SU27]) {
      const r = radarFor(spec.id);
      expect(r, spec.id).not.toBeNull();
      expect(r!.canLock).toBe(true);
      expect(r!.rwrSymbol.length).toBeGreaterThan(0);
    }
  });

  it('gives each emitter a distinct RWR symbol', () => {
    const symbols = Object.values(RADARS).map(r => r.rwrSymbol);
    expect(new Set(symbols).size).toBe(symbols.length);
  });

  it('makes the bomber a search-only emitter', () => {
    expect(RADARS.backfire.canLock).toBe(false);
  });
});

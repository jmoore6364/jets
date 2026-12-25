/** Every aircraft in the game by id — lets mission data name its cast. */
import type { AircraftSpec } from '../engine/flight/aircraft';
import { WWI_AIRCRAFT, GOTHA } from './wwi/aircraft';
import { MODERN_AIRCRAFT, MIG29, SU27, BACKFIRE } from './modern/aircraft';

const ALL: AircraftSpec[] = [...WWI_AIRCRAFT, GOTHA, ...MODERN_AIRCRAFT, MIG29, SU27, BACKFIRE];

export const AIRCRAFT_BY_ID: Record<string, AircraftSpec> = Object.fromEntries(ALL.map(s => [s.id, s]));

export function aircraftById(id: string): AircraftSpec | null {
  return AIRCRAFT_BY_ID[id] ?? null;
}

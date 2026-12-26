/**
 * Modern-era radar sets, keyed by aircraft id (and 'sa8' for the SAM
 * vehicle). Pure data: the RWR symbol is what an enemy's warning receiver
 * prints when this set paints it.
 */
import type { RadarSpec } from '../../engine/sensors/radar';

const DEG = Math.PI / 180;

export const RADARS: Record<string, RadarSpec> = {
  f16: { name: 'AN/APG-68', rwrSymbol: '16', searchRangeM: 30000, gimbalRad: 60 * DEG, canLock: true },
  fa18: { name: 'AN/APG-73', rwrSymbol: '18', searchRangeM: 30000, gimbalRad: 60 * DEG, canLock: true },
  f14: { name: 'AN/AWG-9', rwrSymbol: '14', searchRangeM: 36000, gimbalRad: 65 * DEG, canLock: true },
  f22: { name: 'AN/APG-77', rwrSymbol: '22', searchRangeM: 36000, gimbalRad: 60 * DEG, canLock: true },
  mig29: { name: 'N019', rwrSymbol: '29', searchRangeM: 20000, gimbalRad: 55 * DEG, canLock: true },
  su27: { name: 'N001', rwrSymbol: '27', searchRangeM: 26000, gimbalRad: 60 * DEG, canLock: true },
  // Navigation/attack set: it will find a ship or a base, it will not guide a missile at you.
  backfire: { name: 'PN-AD', rwrSymbol: 'B', searchRangeM: 24000, gimbalRad: 45 * DEG, canLock: false },
  // The SA-8 vehicle: its own surveillance dish and tracker, all-round.
  sa8: { name: 'Land Roll', rwrSymbol: '8', searchRangeM: 12000, gimbalRad: Math.PI, canLock: true }
};

export function radarFor(id: string): RadarSpec | null {
  return RADARS[id] ?? null;
}

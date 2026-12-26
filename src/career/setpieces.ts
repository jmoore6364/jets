/**
 * Set-piece bookkeeping for the dynasty: which hand-authored missions the
 * family has flown to completion, and what a flown one pays.
 */
import { saveDynasty, type Dynasty, type PilotRecord } from './dynasty';
import type { ObjectiveReport } from '../game/objectives';

/** One-time legacy for the first time anyone in the line completes a set piece. */
export const FIRST_COMPLETION_LEGACY = 15;
/** Legacy per bonus objective achieved on a completed set piece. */
export const BONUS_OBJECTIVE_LEGACY = 5;

export function setPieceDone(d: Dynasty | null, id: string): boolean {
  return !!d?.setPiecesDone?.includes(id);
}

export interface SetPieceScore {
  /** Legacy paid by this call (on top of the normal sortie pay). */
  legacy: number;
  firstCompletion: boolean;
  bonusesEarned: number;
}

/**
 * Pay out a flown set piece. Nothing is paid for a failed one. Bonus
 * objectives pay each time; the first-completion award pays once per
 * dynasty. A bonus landing is left to the ordinary landing award so it is
 * never paid twice.
 */
export function scoreSetPiece(
  d: Dynasty,
  p: PilotRecord,
  setPieceId: string,
  complete: boolean,
  objectives: ObjectiveReport[]
): SetPieceScore {
  const score: SetPieceScore = { legacy: 0, firstCompletion: false, bonusesEarned: 0 };
  if (!complete) return score;
  score.bonusesEarned = objectives.filter(o => o.optional && o.status === 'done' && o.kind !== 'land').length;
  score.legacy += score.bonusesEarned * BONUS_OBJECTIVE_LEGACY;
  if (!setPieceDone(d, setPieceId)) {
    d.setPiecesDone = [...(d.setPiecesDone ?? []), setPieceId];
    score.firstCompletion = true;
    score.legacy += FIRST_COMPLETION_LEGACY;
  }
  p.legacy += score.legacy;
  saveDynasty(d);
  return score;
}

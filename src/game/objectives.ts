/**
 * Scripted-mission objectives — pure logic, no rendering, no session.
 *
 * A set-piece mission is data: a list of objectives, the aircraft and
 * ground units to place, and a few rules. The session feeds this tracker a
 * plain snapshot of the world each frame; the tracker says what is done,
 * what has failed, what to show on the HUD, and what goes in the debrief.
 *
 * Two flavours of objective:
 *   goals        things to achieve (fly the gates, destroy the bunker).
 *                The mission completes when every required goal is done.
 *   constraints  things that must never happen (bust the hard deck, let a
 *                bomber reach the boat). They pass by surviving to the end.
 * Either flavour may be optional: a bonus in the debrief, never a failure.
 */

export type GroundKind = 'bunker' | 'sam' | 'truck' | 'mg';

interface ObjectiveBase {
  id: string;
  label: string;
  /** Bonus objective: failing or skipping it does not fail the mission. */
  optional?: boolean;
}

export type ObjectiveSpec = ObjectiveBase & (
  /** Goal: wheels off the deck before the clock runs out. */
  | { kind: 'airborne-within'; seconds: number }
  /** Goal: pass each gate in order, inside `radiusM` and (if set) below `maxAglM`. */
  | { kind: 'gates'; gates: Array<{ x: number; z: number }>; radiusM: number; maxAglM?: number }
  /** Goal: destroy `count` ground units of a kind (default: all of them). */
  | { kind: 'destroy-ground'; target: GroundKind; count?: number }
  /** Goal: every aircraft in a named group is down (or, in training, called out). */
  | { kind: 'destroy-air'; group: string }
  /** Goal: put it back on the home strip or the boat. */
  | { kind: 'land' }
  /** Constraint: no live aircraft of `group` may come within `radiusM` of the zone. */
  | { kind: 'defend-zone'; group: string; zone: { x: number; z: number }; radiusM: number }
  /** Constraint: no more than `graceS` seconds (total) above `aglM` over the terrain. */
  | { kind: 'stay-below'; aglM: number; graceS: number }
  /** Constraint: no more than `graceS` seconds (total) below `altM` on the altimeter. */
  | { kind: 'hard-deck'; altM: number; graceS: number }
);

export type ObjectiveKind = ObjectiveSpec['kind'];
export type ObjectiveStatus = 'pending' | 'done' | 'failed';

const CONSTRAINTS: ReadonlySet<ObjectiveKind> = new Set<ObjectiveKind>(['defend-zone', 'stay-below', 'hard-deck']);

export function isConstraint(o: ObjectiveSpec): boolean {
  return CONSTRAINTS.has(o.kind);
}

/** What the tracker needs to know about the world this frame. */
export interface ObjectiveWorld {
  /** Seconds since the mission started. */
  timeS: number;
  player: { x: number; z: number; altM: number; aglM: number };
  /** Off the ground and flying (false during the takeoff roll and after landing). */
  airborne: boolean;
  landed: boolean;
  groundAlive(kind: GroundKind): number;
  groundTotal(kind: GroundKind): number;
  /** Aircraft of a group still in the fight. */
  airAlive(group: string): number;
  /** Aircraft of a group spawned so far (0 = the group has not arrived yet). */
  airTotal(group: string): number;
  airPositions(group: string): Array<{ x: number; z: number }>;
}

export interface ObjectiveReport {
  id: string;
  kind: ObjectiveKind;
  label: string;
  status: ObjectiveStatus;
  optional: boolean;
  constraint: boolean;
}

export interface ObjectiveEvent {
  id: string;
  label: string;
  status: 'done' | 'failed';
  optional: boolean;
}

interface Slot {
  spec: ObjectiveSpec;
  status: ObjectiveStatus;
  /** gates: index of the next gate. Timed constraints: seconds accumulated. */
  n: number;
}

export type MissionVerdict = 'running' | 'complete' | 'failed';

export class ObjectiveTracker {
  private slots: Slot[];
  private verdict: MissionVerdict = 'running';
  private lastTime = 0;

  constructor(specs: ObjectiveSpec[]) {
    this.slots = specs.map(spec => ({ spec, status: 'pending' as ObjectiveStatus, n: 0 }));
  }

  get state(): MissionVerdict {
    return this.verdict;
  }

  /** Has this objective been achieved? (Used to trigger scripted arrivals.) */
  isDone(id: string): boolean {
    return this.slots.some(s => s.spec.id === id && s.status === 'done');
  }

  /**
   * Advance one frame. Returns the objectives that changed status, in order,
   * for toasts and radio calls. Safe to keep calling after the verdict: bonus
   * goals (a landing, say) can still be earned once the mission is complete.
   */
  update(w: ObjectiveWorld): ObjectiveEvent[] {
    const dt = Math.max(0, w.timeS - this.lastTime);
    this.lastTime = w.timeS;
    const events: ObjectiveEvent[] = [];
    const settle = (s: Slot, status: 'done' | 'failed') => {
      s.status = status;
      events.push({ id: s.spec.id, label: s.spec.label, status, optional: !!s.spec.optional });
    };

    for (const s of this.slots) {
      if (s.status !== 'pending') continue;
      const o = s.spec;
      // After a failed mission nothing more can be earned; after a complete
      // one only goals remain open (constraints were settled at completion).
      if (this.verdict === 'failed') break;

      switch (o.kind) {
        case 'airborne-within':
          if (w.airborne) settle(s, 'done');
          else if (w.timeS > o.seconds) settle(s, 'failed');
          break;
        case 'gates': {
          const g = o.gates[s.n];
          if (g && Math.hypot(w.player.x - g.x, w.player.z - g.z) <= o.radiusM
            && (o.maxAglM === undefined || w.player.aglM <= o.maxAglM)) {
            s.n++;
          }
          if (s.n >= o.gates.length) settle(s, 'done');
          break;
        }
        case 'destroy-ground': {
          const total = w.groundTotal(o.target);
          const need = Math.min(o.count ?? total, total);
          s.n = total - w.groundAlive(o.target);
          if (total > 0 && s.n >= need) settle(s, 'done');
          break;
        }
        case 'destroy-air':
          if (w.airTotal(o.group) > 0 && w.airAlive(o.group) === 0) settle(s, 'done');
          break;
        case 'land':
          if (w.landed) settle(s, 'done');
          break;
        case 'defend-zone':
          if (w.airPositions(o.group).some(p => Math.hypot(p.x - o.zone.x, p.z - o.zone.z) < o.radiusM)) {
            settle(s, 'failed');
          }
          break;
        case 'stay-below':
          if (w.airborne && w.player.aglM > o.aglM) s.n += dt;
          if (s.n > o.graceS) settle(s, 'failed');
          break;
        case 'hard-deck':
          if (w.airborne && w.player.altM < o.altM) s.n += dt;
          if (s.n > o.graceS) settle(s, 'failed');
          break;
      }
    }

    if (this.verdict === 'running') {
      const required = this.slots.filter(s => !s.spec.optional);
      if (required.some(s => s.status === 'failed')) {
        this.verdict = 'failed';
      } else if (required.filter(s => !isConstraint(s.spec)).every(s => s.status === 'done')) {
        this.verdict = 'complete';
        // The mission is over: constraints that never broke have held.
        for (const s of this.slots) {
          if (s.status === 'pending' && isConstraint(s.spec)) settle(s, 'done');
        }
      }
    }
    return events;
  }

  /** The goal to chase right now: the first open required goal, else the first open bonus goal. */
  current(): ObjectiveSpec | null {
    const open = this.slots.filter(s => s.status === 'pending' && !isConstraint(s.spec));
    return (open.find(s => !s.spec.optional) ?? open[0])?.spec ?? null;
  }

  /** HUD line for the current goal, with live progress. */
  currentText(w: ObjectiveWorld): string | null {
    const o = this.current();
    if (!o) return null;
    const s = this.slots.find(x => x.spec === o)!;
    switch (o.kind) {
      case 'gates':
        return `${o.label} (gate ${Math.min(s.n + 1, o.gates.length)}/${o.gates.length})`;
      case 'destroy-ground': {
        const total = w.groundTotal(o.target);
        return `${o.label} (${s.n}/${Math.min(o.count ?? total, total)})`;
      }
      case 'destroy-air':
        return `${o.label} (${w.airAlive(o.group)} left)`;
      case 'airborne-within':
        return `${o.label} (${Math.max(0, Math.ceil(o.seconds - w.timeS))} s)`;
      default:
        return o.label;
    }
  }

  /** Where the HUD's objective marker should point, if the current goal has a place. */
  navPoint(w: ObjectiveWorld): { x: number; z: number } | null {
    const o = this.current();
    if (!o) return null;
    if (o.kind === 'gates') {
      const s = this.slots.find(x => x.spec === o)!;
      return o.gates[s.n] ?? null;
    }
    if (o.kind === 'destroy-air') {
      const ps = w.airPositions(o.group);
      if (!ps.length) return null;
      return ps.reduce((a, b) =>
        Math.hypot(b.x - w.player.x, b.z - w.player.z) < Math.hypot(a.x - w.player.x, a.z - w.player.z) ? b : a);
    }
    return null;
  }

  /** Index of the next unflown gate for a gates objective (for drawing the course). */
  gateIndex(id: string): number {
    return this.slots.find(s => s.spec.id === id && s.spec.kind === 'gates')?.n ?? 0;
  }

  /**
   * Live constraint warnings, e.g. "BELOW HARD DECK 1.2 s" — only while a
   * timed constraint is actually being eaten into.
   */
  warnings(w: ObjectiveWorld): string[] {
    const out: string[] = [];
    for (const s of this.slots) {
      if (s.status !== 'pending' || !w.airborne) continue;
      const o = s.spec;
      if (o.kind === 'hard-deck' && w.player.altM < o.altM) {
        out.push(`BELOW HARD DECK — ${Math.max(0, o.graceS - s.n).toFixed(1)} s`);
      } else if (o.kind === 'stay-below' && w.player.aglM > o.aglM) {
        out.push(`ABOVE THE RADAR FLOOR — ${Math.max(0, o.graceS - s.n).toFixed(1)} s`);
      }
    }
    return out;
  }

  /** Final (or current) standing of every objective, for the debrief. */
  report(): ObjectiveReport[] {
    return this.slots.map(s => ({
      id: s.spec.id,
      kind: s.spec.kind,
      label: s.spec.label,
      status: s.status,
      optional: !!s.spec.optional,
      constraint: isConstraint(s.spec)
    }));
  }
}

/* ------------------------------ Scripts ------------------------------ */

export type AirBehavior =
  /** Hunts the nearest enemy. */
  | { kind: 'hunt' }
  /** Presses to a point; fights only when cornered. Reaching it is the enemy's win. */
  | { kind: 'strike'; dest: { x: number; z: number } }
  /** Flies a fixed route and orbits its end. */
  | { kind: 'route'; route: Array<{ x: number; z: number }> };

export interface AirSpawn {
  /** Group name objectives refer to. */
  group: string;
  /** Aircraft id (see era/registry). */
  aircraft: string;
  /** 0 = the player's side, 1 = hostile. */
  side: 0 | 1;
  count: number;
  at: { x: number; z: number };
  /** Height above the terrain at the spawn point. */
  aglM: number;
  /** Compass heading, radians clockwise from north (north is -Z, east is +X). */
  headingRad: number;
  /** Lateral spacing between aircraft of the group. */
  spacingM?: number;
  behavior: AirBehavior;
  /** AI skill 0..1; omitted = the difficulty setting. */
  skill?: number;
  /** Arrives only once this objective is done. */
  afterObjective?: string;
  /** Paint scheme override. */
  paint?: 'aggressor';
}

export interface ScriptRules {
  /** False = you fly this one alone. */
  wingmen?: boolean;
  /** Missiles and bombs stay on the ground — for everyone. */
  gunsOnly?: boolean;
  /**
   * Training rules: a "kill" is a call, not a funeral. Nobody is shot down,
   * no victories are credited, and the war does not move.
   */
  training?: boolean;
  /** SAM radars cannot track anything lower than this above the terrain. */
  samFloorAglM?: number;
  /** Start in the air instead of on the strip. */
  airStart?: { aglM: number; speedMs: number; headingRad: number };
}

export interface MissionScript {
  objectives: ObjectiveSpec[];
  air: AirSpawn[];
  ground: Array<{ kind: GroundKind; x: number; z: number }>;
  rules: ScriptRules;
}

/** Problems that would make a script unflyable; empty = valid. Used by tests. */
export function validateScript(script: MissionScript, knownAircraft: (id: string) => boolean): string[] {
  const errs: string[] = [];
  const ids = new Set<string>();
  for (const o of script.objectives) {
    if (ids.has(o.id)) errs.push(`duplicate objective id "${o.id}"`);
    ids.add(o.id);
    if (o.kind === 'destroy-air' || o.kind === 'defend-zone') {
      if (!script.air.some(a => a.group === o.group)) errs.push(`objective "${o.id}" names unknown group "${o.group}"`);
    }
    if (o.kind === 'destroy-ground' && !script.ground.some(g => g.kind === o.target)) {
      errs.push(`objective "${o.id}" needs a ${o.target} that the script never places`);
    }
    if (o.kind === 'gates' && o.gates.length === 0) errs.push(`objective "${o.id}" has no gates`);
  }
  if (!script.objectives.some(o => !o.optional && !isConstraint(o))) errs.push('no required goal');
  for (const a of script.air) {
    if (!knownAircraft(a.aircraft)) errs.push(`unknown aircraft "${a.aircraft}"`);
    if (a.afterObjective && !ids.has(a.afterObjective)) errs.push(`spawn waits on unknown objective "${a.afterObjective}"`);
    if (a.count < 1) errs.push(`group "${a.group}" spawns nothing`);
  }
  return errs;
}

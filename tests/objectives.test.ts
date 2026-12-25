/**
 * Scripted-mission objectives: goals, constraints, bonuses, the verdict,
 * HUD text, and the three hand-authored set pieces' data.
 */
import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  ObjectiveTracker, validateScript, isConstraint,
  type ObjectiveSpec, type ObjectiveWorld, type GroundKind
} from '../src/game/objectives';
import { SET_PIECES, setPieceById } from '../src/era/modern/setpieces';
import { aircraftById } from '../src/era/registry';
import { buildSetPiece } from '../src/game/mission';
import { createDynasty, createPilot } from '../src/career/dynasty';
import { createCampaign } from '../src/career/campaign';
import { scoreSetPiece, setPieceDone, FIRST_COMPLETION_LEGACY, BONUS_OBJECTIVE_LEGACY } from '../src/career/setpieces';

beforeEach(() => {
  vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => undefined, removeItem: () => undefined });
});

/** A mutable fake world. */
function world() {
  const w = {
    timeS: 0,
    player: { x: 0, z: 0, altM: 3000, aglM: 3000 },
    airborne: true,
    landed: false,
    ground: { bunker: [0, 0], sam: [0, 0], truck: [0, 0], mg: [0, 0] } as Record<GroundKind, [number, number]>, // [alive, total]
    air: {} as Record<string, Array<{ x: number; z: number }>>,
    airSpawned: {} as Record<string, number>
  };
  const view: ObjectiveWorld = {
    get timeS() { return w.timeS; },
    get player() { return w.player; },
    get airborne() { return w.airborne; },
    get landed() { return w.landed; },
    groundAlive: k => w.ground[k][0],
    groundTotal: k => w.ground[k][1],
    airAlive: g => (w.air[g] ?? []).length,
    airTotal: g => w.airSpawned[g] ?? 0,
    airPositions: g => w.air[g] ?? []
  };
  return { w, view };
}

const status = (t: ObjectiveTracker, id: string) => t.report().find(r => r.id === id)!.status;

describe('goals', () => {
  it('gates must be flown in order, inside the radius and under the ceiling', () => {
    const { w, view } = world();
    const spec: ObjectiveSpec = {
      id: 'g', kind: 'gates', label: 'Fly the course', radiusM: 300, maxAglM: 200,
      gates: [{ x: 0, z: -1000 }, { x: 1000, z: -2000 }]
    };
    const t = new ObjectiveTracker([spec]);
    w.player = { x: 1000, z: -2000, altM: 100, aglM: 100 }; // gate 2 first: does not count
    t.update(view);
    expect(t.gateIndex('g')).toBe(0);
    w.player = { x: 100, z: -1000, altM: 900, aglM: 900 }; // gate 1 but far too high
    t.update(view);
    expect(t.gateIndex('g')).toBe(0);
    w.player = { x: 100, z: -1000, altM: 150, aglM: 150 };
    t.update(view);
    expect(t.gateIndex('g')).toBe(1);
    expect(t.navPoint(view)).toEqual({ x: 1000, z: -2000 });
    expect(t.currentText(view)).toBe('Fly the course (gate 2/2)');
    w.player = { x: 1000, z: -2100, altM: 150, aglM: 150 };
    const ev = t.update(view);
    expect(ev).toEqual([{ id: 'g', label: 'Fly the course', status: 'done', optional: false }]);
    expect(t.state).toBe('complete');
  });

  it('destroy-ground counts kills of one kind, all by default', () => {
    const { w, view } = world();
    w.ground.sam = [3, 3];
    w.ground.bunker = [1, 1];
    const t = new ObjectiveTracker([
      { id: 'sams', kind: 'destroy-ground', label: 'Kill the SAMs', target: 'sam' },
      { id: 'two', kind: 'destroy-ground', label: 'Two will do', target: 'sam', count: 2, optional: true }
    ]);
    w.ground.bunker = [0, 1]; // wrong kind
    t.update(view);
    expect(status(t, 'sams')).toBe('pending');
    w.ground.sam = [1, 3];
    t.update(view);
    expect(status(t, 'two')).toBe('done');
    expect(status(t, 'sams')).toBe('pending');
    expect(t.currentText(view)).toBe('Kill the SAMs (2/3)');
    w.ground.sam = [0, 3];
    t.update(view);
    expect(t.state).toBe('complete');
  });

  it('destroy-air waits for the group to exist before it can be done', () => {
    const { w, view } = world();
    const t = new ObjectiveTracker([{ id: 'a', kind: 'destroy-air', label: 'Splash them', group: 'raid' }]);
    t.update(view);
    expect(t.state).toBe('running'); // nobody has arrived: not a victory
    w.airSpawned.raid = 2;
    w.air.raid = [{ x: 5000, z: 0 }, { x: 900, z: 0 }];
    t.update(view);
    expect(t.currentText(view)).toBe('Splash them (2 left)');
    expect(t.navPoint(view)).toEqual({ x: 900, z: 0 }); // nearest
    w.air.raid = [];
    t.update(view);
    expect(t.state).toBe('complete');
  });

  it('airborne-within passes on time and fails late', () => {
    const spec: ObjectiveSpec = { id: 'l', kind: 'airborne-within', label: 'Launch', seconds: 40 };
    {
      const { w, view } = world();
      w.airborne = false;
      const t = new ObjectiveTracker([spec]);
      w.timeS = 20; t.update(view);
      expect(t.currentText(view)).toBe('Launch (20 s)');
      w.timeS = 30; w.airborne = true; t.update(view);
      expect(t.state).toBe('complete');
    }
    {
      const { w, view } = world();
      w.airborne = false;
      const t = new ObjectiveTracker([spec]);
      w.timeS = 41;
      t.update(view);
      expect(t.state).toBe('failed');
    }
  });
});

describe('constraints', () => {
  it('hard deck: total time below the altitude, with a grace allowance', () => {
    const { w, view } = world();
    w.airSpawned.agg = 1; w.air.agg = [{ x: 0, z: 0 }];
    const t = new ObjectiveTracker([
      { id: 'kill', kind: 'destroy-air', label: 'Gun him', group: 'agg' },
      { id: 'deck', kind: 'hard-deck', label: 'Hard deck', altM: 1500, graceS: 2 }
    ]);
    w.player.altM = 1400;
    for (let i = 1; i <= 15; i++) { w.timeS = i * 0.1; t.update(view); } // 1.5 s below
    expect(t.state).toBe('running');
    expect(t.warnings(view)[0]).toMatch(/BELOW HARD DECK/);
    w.player.altM = 2000;
    for (let i = 16; i <= 60; i++) { w.timeS = i * 0.1; t.update(view); } // above: clock stops
    expect(t.state).toBe('running');
    expect(t.warnings(view)).toEqual([]);
    w.player.altM = 1400;
    for (let i = 61; i <= 68; i++) { w.timeS = i * 0.1; t.update(view); } // 0.8 s more: over the limit
    expect(status(t, 'deck')).toBe('failed');
    expect(t.state).toBe('failed');
  });

  it('hard deck does not count while still on the ground', () => {
    const { w, view } = world();
    w.airborne = false;
    w.player.altM = 100;
    const t = new ObjectiveTracker([
      { id: 'up', kind: 'airborne-within', label: 'Launch', seconds: 999 },
      { id: 'deck', kind: 'hard-deck', label: 'Hard deck', altM: 1500, graceS: 1 }
    ]);
    for (let i = 1; i <= 50; i++) { w.timeS = i; t.update(view); }
    expect(status(t, 'deck')).toBe('pending');
  });

  it('stay-below as a bonus: breaking it loses the bonus, not the mission', () => {
    const { w, view } = world();
    w.ground.bunker = [1, 1];
    const t = new ObjectiveTracker([
      { id: 'b', kind: 'destroy-ground', label: 'Bunker', target: 'bunker' },
      { id: 'low', kind: 'stay-below', label: 'Stay low', aglM: 180, graceS: 3, optional: true }
    ]);
    w.player.aglM = 500;
    let events: ReturnType<ObjectiveTracker['update']> = [];
    for (let i = 1; i <= 40 && !events.length; i++) { w.timeS = i * 0.1; events = t.update(view); }
    expect(events[0]).toMatchObject({ id: 'low', status: 'failed', optional: true });
    expect(t.state).toBe('running');
    w.ground.bunker = [0, 1];
    t.update(view);
    expect(t.state).toBe('complete');
    expect(status(t, 'low')).toBe('failed');
  });

  it('defend-zone fails the moment an intruder is inside the radius', () => {
    const { w, view } = world();
    w.airSpawned.raid = 1;
    w.air.raid = [{ x: 0, z: -9000 }];
    const t = new ObjectiveTracker([
      { id: 'k', kind: 'destroy-air', label: 'Splash', group: 'raid' },
      { id: 'd', kind: 'defend-zone', label: 'Protect the ship', group: 'raid', zone: { x: 0, z: -200 }, radiusM: 2500 }
    ]);
    t.update(view);
    expect(t.state).toBe('running');
    w.air.raid = [{ x: 0, z: -2600 }];
    t.update(view);
    expect(t.state).toBe('failed');
    expect(status(t, 'd')).toBe('failed');
  });

  it('constraints that held are marked done when the mission completes', () => {
    const { w, view } = world();
    w.airSpawned.raid = 1;
    w.air.raid = [{ x: 0, z: -9000 }];
    const t = new ObjectiveTracker([
      { id: 'k', kind: 'destroy-air', label: 'Splash', group: 'raid' },
      { id: 'd', kind: 'defend-zone', label: 'Protect the ship', group: 'raid', zone: { x: 0, z: -200 }, radiusM: 2500 }
    ]);
    w.air.raid = [];
    t.update(view);
    expect(t.state).toBe('complete');
    expect(status(t, 'd')).toBe('done');
  });
});

describe('verdict and bonuses', () => {
  it('a bonus goal can still be earned after the mission is complete', () => {
    const { w, view } = world();
    w.ground.bunker = [0, 1];
    const t = new ObjectiveTracker([
      { id: 'b', kind: 'destroy-ground', label: 'Bunker', target: 'bunker' },
      { id: 'home', kind: 'land', label: 'Land', optional: true }
    ]);
    t.update(view);
    expect(t.state).toBe('complete');
    expect(t.current()?.id).toBe('home'); // HUD now points at the bonus
    w.landed = true;
    const ev = t.update(view);
    expect(ev[0]).toMatchObject({ id: 'home', status: 'done' });
    expect(t.state).toBe('complete');
  });

  it('nothing more is earned after a failure', () => {
    const { w, view } = world();
    w.airborne = false;
    const t = new ObjectiveTracker([
      { id: 'l', kind: 'airborne-within', label: 'Launch', seconds: 10 },
      { id: 'home', kind: 'land', label: 'Land', optional: true }
    ]);
    w.timeS = 11; t.update(view);
    expect(t.state).toBe('failed');
    w.landed = true; t.update(view);
    expect(status(t, 'home')).toBe('pending');
  });

  it('required goals are chased before bonus goals', () => {
    const t = new ObjectiveTracker([
      { id: 'bonus', kind: 'land', label: 'Land', optional: true },
      { id: 'main', kind: 'destroy-ground', label: 'Bunker', target: 'bunker' }
    ]);
    expect(t.current()?.id).toBe('main');
  });

  it('isDone reports achieved objectives for scripted arrivals', () => {
    const { w, view } = world();
    w.ground.bunker = [1, 1];
    const t = new ObjectiveTracker([{ id: 'b', kind: 'destroy-ground', label: 'Bunker', target: 'bunker' }]);
    t.update(view);
    expect(t.isDone('b')).toBe(false);
    w.ground.bunker = [0, 1];
    t.update(view);
    expect(t.isDone('b')).toBe(true);
  });
});

describe('set-piece data', () => {
  it('ships at least three hand-authored modern missions with unique ids', () => {
    const core = SET_PIECES.filter(sp => !sp.requiresUnlock);
    expect(core.length).toBeGreaterThanOrEqual(3);
    expect(new Set(SET_PIECES.map(s => s.id)).size).toBe(SET_PIECES.length);
  });

  it('every script is valid: known aircraft, known groups, a required goal', () => {
    for (const sp of SET_PIECES) {
      expect(validateScript(sp.script, id => !!aircraftById(id)), sp.id).toEqual([]);
      expect(sp.briefing).toContain('{date}');
      expect(sp.script.objectives.some(o => !o.optional && !isConstraint(o))).toBe(true);
    }
  });

  it('validateScript catches broken scripts', () => {
    const errs = validateScript({
      rules: {}, ground: [],
      air: [{ group: 'a', aircraft: 'x-wing', side: 1, count: 1, at: { x: 0, z: 0 }, aglM: 1000, headingRad: 0, behavior: { kind: 'hunt' }, afterObjective: 'nope' }],
      objectives: [
        { id: 'o', kind: 'destroy-air', label: 'x', group: 'ghosts' },
        { id: 'o', kind: 'destroy-ground', label: 'y', target: 'bunker' }
      ]
    }, id => !!aircraftById(id));
    expect(errs.length).toBe(5);
  });

  it('the canyon run hides you from SAMs below a floor and has gates to fly', () => {
    const sp = setPieceById('wadi-run')!;
    expect(sp.script.rules.samFloorAglM).toBeGreaterThan(0);
    const gates = sp.script.objectives.find(o => o.kind === 'gates');
    expect(gates && gates.kind === 'gates' && gates.gates.length).toBeGreaterThanOrEqual(5);
    expect(sp.script.air.every(a => a.afterObjective === 'bunker')).toBe(true); // the alert fighters come later
  });

  it('the carrier alert is at sea with a launch clock and a ship to defend', () => {
    const sp = setPieceById('alert-five')!;
    expect(sp.theater).toBe('ocean');
    const kinds = sp.script.objectives.map(o => o.kind);
    expect(kinds).toContain('airborne-within');
    expect(kinds).toContain('defend-zone');
  });

  it('the training duel is guns-only, solo, under training rules with a hard deck', () => {
    const sp = setPieceById('hard-deck')!;
    expect(sp.script.rules).toMatchObject({ gunsOnly: true, training: true, wingmen: false });
    expect(sp.script.rules.airStart).toBeDefined();
    const deck = sp.script.objectives.find(o => o.kind === 'hard-deck');
    expect(deck && !deck.optional).toBe(true);
  });
});

describe('set pieces in the career', () => {
  it('builds a mission through the existing mission system', () => {
    const d = createDynasty('Moore');
    const p = createPilot(d, 'Sam', 'nato', 'modern');
    const camp = createCampaign('modern', 'nato', () => 0.5);
    const m = buildSetPiece(setPieceById('alert-five')!, p, d, camp);
    expect(m.type).toBe('setpiece');
    expect(m.era).toBe('modern');
    expect(m.theater).toBe('ocean');
    expect(m.briefing).not.toContain('{date}');
    expect(m.briefing).toContain('2026');
    expect(m.script).toBe(setPieceById('alert-five')!.script);
    expect(m.wingman).toBeDefined(); // the squadron flies this one with you

    const solo = buildSetPiece(setPieceById('hard-deck')!, p, d, camp);
    expect(solo.wingman).toBeUndefined();
  });

  it('pays the first completion once, and bonus objectives each time', () => {
    const d = createDynasty('Moore');
    const p = createPilot(d, 'Sam', 'nato', 'modern');
    const report = [
      { id: 'a', kind: 'destroy-ground' as const, label: 'Bunker', status: 'done' as const, optional: false, constraint: false },
      { id: 'b', kind: 'stay-below' as const, label: 'Low', status: 'done' as const, optional: true, constraint: true },
      { id: 'c', kind: 'land' as const, label: 'Land', status: 'done' as const, optional: true, constraint: false }
    ];
    const first = scoreSetPiece(d, p, 'wadi-run', true, report);
    expect(first).toEqual({ legacy: FIRST_COMPLETION_LEGACY + BONUS_OBJECTIVE_LEGACY, firstCompletion: true, bonusesEarned: 1 });
    expect(p.legacy).toBe(FIRST_COMPLETION_LEGACY + BONUS_OBJECTIVE_LEGACY);
    expect(setPieceDone(d, 'wadi-run')).toBe(true);

    const again = scoreSetPiece(d, p, 'wadi-run', true, report);
    expect(again.firstCompletion).toBe(false);
    expect(again.legacy).toBe(BONUS_OBJECTIVE_LEGACY);
    expect(d.setPiecesDone).toEqual(['wadi-run']);
  });

  it('pays nothing for a failed set piece', () => {
    const d = createDynasty('Moore');
    const p = createPilot(d, 'Sam', 'nato', 'modern');
    const s = scoreSetPiece(d, p, 'alert-five', false, [
      { id: 'b', kind: 'destroy-air', label: 'Escort', status: 'done', optional: true, constraint: false }
    ]);
    expect(s.legacy).toBe(0);
    expect(p.legacy).toBe(0);
    expect(setPieceDone(d, 'alert-five')).toBe(false);
  });
});

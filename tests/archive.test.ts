/**
 * M4 remainder: heritage unlocks in the legacy shop (shared-pool
 * accounting) and the family archive (modern achievements open the
 * founder's letters, photographs and re-flyable sorties).
 */
import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  createDynasty, createPilot, logChronicle, dynastyLegacy, type Dynasty, type PilotRecord
} from '../src/career/dynasty';
import {
  LEGACY_UNLOCKS, HERITAGE_UNLOCKS, ALL_UNLOCKS, availableLegacy, spentLegacy, buyUnlock, hasUnlock,
  unlockBlocked, founderOf, familyCallsign, noseArtTallies, dynastyPerks
} from '../src/career/legacyShop';
import {
  ARCHIVE, archiveState, archiveProgress, modernRecord, keyTurned, describeKey, renderLetter, renderCaption,
  founderSorties, replayTypeOf, sortieSeed, type LetterItem, type PhotoItem
} from '../src/career/archive';
import { buildReplayMission, buildSetPiece, heritageMountId } from '../src/game/mission';
import { SET_PIECES, setPieceById } from '../src/era/modern/setpieces';
import { aircraftById } from '../src/era/registry';

beforeEach(() => {
  vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => undefined, removeItem: () => undefined });
});

/** A dynasty with a WWI founder and a modern heir. */
function line(side: 'entente' | 'central' = 'entente'): { d: Dynasty; founder: PilotRecord; heir: PilotRecord } {
  const d = createDynasty('Hale');
  const founder = createPilot(d, 'Edmund', side);
  const heir = createPilot(d, 'Robin', 'nato', 'modern');
  return { d, founder, heir };
}

describe('heritage unlocks in the legacy shop', () => {
  it('sells heritage from the same shared pool as the perks', () => {
    const { d, founder, heir } = line();
    founder.legacy = 40;
    heir.legacy = 30;
    expect(dynastyLegacy(d)).toBe(70);
    expect(buyUnlock(d, 'callsign')).toBe(true);    // 15
    expect(buyUnlock(d, 'dispensers')).toBe(true);  // 30
    expect(spentLegacy(d)).toBe(45);
    expect(availableLegacy(d)).toBe(25);
    expect(buyUnlock(d, 'nose-art')).toBe(true);    // 25 — exactly what is left
    expect(availableLegacy(d)).toBe(0);
    expect(buyUnlock(d, 'museum-piece')).toBe(false);
  });

  it('never lets the balance go negative, whatever is bought in whatever order', () => {
    const { d, founder } = line();
    founder.legacy = 130;
    for (const u of [...ALL_UNLOCKS].sort((a, b) => b.cost - a.cost)) buyUnlock(d, u.id);
    expect(availableLegacy(d)).toBeGreaterThanOrEqual(0);
    expect(spentLegacy(d)).toBeLessThanOrEqual(130);
    expect(spentLegacy(d)).toBe(ALL_UNLOCKS.filter(u => hasUnlock(d, u.id)).reduce((s, u) => s + u.cost, 0));
  });

  it('refuses heritage to a line with no Great War founder, however rich', () => {
    const d = createDynasty('Hale');
    const p = createPilot(d, 'Robin', 'nato', 'modern');
    p.legacy = 500;
    expect(founderOf(d)).toBeNull();
    for (const u of HERITAGE_UNLOCKS) {
      expect(unlockBlocked(d, u)).toMatch(/founder/i);
      expect(buyUnlock(d, u.id)).toBe(false);
    }
    expect(availableLegacy(d)).toBe(500);
    expect(buyUnlock(d, 'dispensers')).toBe(true); // ordinary perks still sell
  });

  it('explains every refusal', () => {
    const { d, founder } = line();
    founder.legacy = 20;
    const museum = HERITAGE_UNLOCKS.find(u => u.id === 'museum-piece')!;
    expect(unlockBlocked(d, museum)).toBe('Needs 40 more legacy.');
    const callsign = HERITAGE_UNLOCKS.find(u => u.id === 'callsign')!;
    expect(unlockBlocked(d, callsign)).toBeNull();
    buyUnlock(d, 'callsign');
    expect(unlockBlocked(d, callsign)).toBe('Already owned.');
  });

  it('keeps unlock ids unique across both lists and leaves the perk maths alone', () => {
    expect(new Set(ALL_UNLOCKS.map(u => u.id)).size).toBe(ALL_UNLOCKS.length);
    expect(ALL_UNLOCKS.length).toBe(LEGACY_UNLOCKS.length + HERITAGE_UNLOCKS.length);
    const { d, founder } = line();
    founder.legacy = 1000;
    for (const u of HERITAGE_UNLOCKS) expect(buyUnlock(d, u.id)).toBe(true);
    // Heritage is identity, not firepower.
    expect(dynastyPerks(d)).toEqual(dynastyPerks(null));
  });

  it('finds the founder: the earliest 1917 pilot, even after he falls', () => {
    const { d, founder } = line();
    founder.status = 'kia';
    createPilot(d, 'Arthur', 'entente'); // the heir who took his place
    expect(founderOf(d)).toBe(founder);
  });

  it('derives the callsign and the nose-art tallies from the founder', () => {
    const { d, founder } = line();
    founder.legacy = 100;
    expect(familyCallsign(d)).toBeNull(); // not bought yet
    buyUnlock(d, 'callsign');
    expect(familyCallsign(d)).toBe('EDMUND');
    founder.victories = 0;
    expect(noseArtTallies(d)).toBe(1);
    founder.victories = 17;
    expect(noseArtTallies(d)).toBe(3);
    founder.victories = 80;
    expect(noseArtTallies(d)).toBe(8); // the shield only has so much room
  });

  it('opens the Heritage Flight only with the museum piece, in the founder\'s own type', () => {
    const sp = setPieceById('heritage-flight')!;
    expect(sp.requiresUnlock).toBe('museum-piece');
    expect(HERITAGE_UNLOCKS.some(u => u.id === sp.requiresUnlock)).toBe(true);
    const visible = (d: Dynasty) => SET_PIECES.filter(s => !s.requiresUnlock || hasUnlock(d, s.requiresUnlock));

    const { d, founder, heir } = line('central');
    expect(visible(d).map(s => s.id)).not.toContain('heritage-flight');
    founder.legacy = 60;
    expect(buyUnlock(d, 'museum-piece')).toBe(true);
    expect(visible(d).map(s => s.id)).toContain('heritage-flight');

    const m = buildSetPiece(sp, heir, d, null);
    expect(m.mountId).toBe('fokker-dr1');
    expect(aircraftById(m.mountId!)!.era).toBe('wwi');
    expect(heritageMountId(line('entente').d)).toBe('sopwith-camel');
  });
});

describe('family archive: unlocking', () => {
  it('is empty until the line has a Great War founder', () => {
    const d = createDynasty('Hale');
    createPilot(d, 'Robin', 'nato', 'modern').victories = 50;
    expect(archiveState(d)).toEqual([]);
    expect(archiveProgress(d)).toEqual({ open: 0, total: 0 });
  });

  it('starts fully sealed, with a hint on every item', () => {
    const { d } = line();
    const st = archiveState(d);
    expect(st).toHaveLength(ARCHIVE.length);
    expect(st.every(e => !e.unlocked)).toBe(true);
    expect(st.every(e => e.hint.length > 0)).toBe(true);
  });

  it('is opened by MODERN achievements only', () => {
    const { d, founder, heir } = line();
    founder.sorties = 40; founder.victories = 30; // the founder's own war opens nothing
    founder.medals.push({ id: 'mc', name: 'Military Cross', dateISO: '1917-05-01' });
    expect(archiveProgress(d).open).toBe(0);

    heir.sorties = 1;
    const open = archiveState(d).filter(e => e.unlocked).map(e => e.item.id);
    expect(open).toEqual(['letter-first-week']);

    heir.victories = 1;
    expect(archiveState(d).find(e => e.item.id === 'letter-first-victory')!.unlocked).toBe(true);
  });

  it('pools the modern record across every modern pilot in the line', () => {
    const { d, heir } = line();
    heir.sorties = 2; heir.victories = 1; heir.status = 'kia';
    const next = createPilot(d, 'Alex', 'nato', 'modern');
    next.sorties = 3; next.victories = 2;
    next.medals.push({ id: 'am', name: 'Air Medal', dateISO: '2026-07-04' });
    d.setPiecesDone = ['wadi-run'];
    expect(modernRecord(d)).toEqual({ sorties: 5, victories: 3, medals: 1, setpieces: 1 });
  });

  it('opens everything for a family that has done everything', () => {
    const { d, heir } = line();
    heir.sorties = 30; heir.victories = 20;
    heir.medals.push({ id: 'am', name: 'Air Medal', dateISO: '2026-07-04' }, { id: 'dfc', name: 'DFC', dateISO: '2026-08-04' });
    d.setPiecesDone = ['wadi-run', 'alert-five', 'hard-deck'];
    const p = archiveProgress(d);
    expect(p.open).toBe(p.total);
  });

  it('has letters, photographs and three re-flyable sorties, each reachable', () => {
    const kinds = (k: string) => ARCHIVE.filter(i => i.kind === k);
    expect(kinds('letter').length).toBeGreaterThanOrEqual(4);
    expect(kinds('photo').length).toBeGreaterThanOrEqual(3);
    expect(kinds('sortie').map(i => i.kind === 'sortie' && i.slot).sort()).toEqual([0, 1, 2]);
    expect(new Set(ARCHIVE.map(i => i.id)).size).toBe(ARCHIVE.length);
    // No key asks for more set pieces than exist without buying anything.
    const core = SET_PIECES.filter(s => !s.requiresUnlock).length;
    for (const i of ARCHIVE) if (i.key.stat === 'setpieces') expect(i.key.at).toBeLessThanOrEqual(core);
  });

  it('describes keys in words and compares them inclusively', () => {
    expect(describeKey({ stat: 'victories', at: 1 })).toBe('1 modern-era victory');
    expect(describeKey({ stat: 'sorties', at: 5 })).toBe('5 modern-era sorties flown');
    const rec = { sorties: 5, victories: 0, medals: 0, setpieces: 0 };
    expect(keyTurned(rec, { stat: 'sorties', at: 5 })).toBe(true);
    expect(keyTurned(rec, { stat: 'sorties', at: 6 })).toBe(false);
  });
});

describe('family archive: letters and photographs', () => {
  const letters = ARCHIVE.filter((i): i is LetterItem => i.kind === 'letter');
  const photos = ARCHIVE.filter((i): i is PhotoItem => i.kind === 'photo');

  it('writes the family\'s own names into every letter, leaving no blanks', () => {
    for (const side of ['entente', 'central'] as const) {
      const { d, founder } = line(side);
      founder.victories = 7;
      for (const item of letters) {
        const l = renderLetter(d, item)!;
        expect(l.body, item.id).not.toMatch(/[{}]/);
        expect(l.body).toContain('Edmund');
        expect(l.dateLine).toMatch(/1917/);
      }
      for (const item of photos) expect(renderCaption(d, item), item.id).not.toMatch(/[{}]/);
    }
  });

  it('tells it from the founder\'s side of the lines', () => {
    const first = letters.find(l => l.id === 'letter-first-week')!;
    const rfc = renderLetter(line('entente').d, first)!;
    const jasta = renderLetter(line('central').d, first)!;
    expect(rfc.body).toContain('Sopwith Camel');
    expect(rfc.dateLine).toContain('No. 46 Squadron RFC');
    expect(jasta.body).toContain('Fokker Dr.I');
    expect(jasta.dateLine).toContain('Jagdstaffel 11');
  });

  it('reflects the founder\'s actual score', () => {
    const chair = letters.find(l => l.id === 'letter-empty-chair')!;
    const { d, founder } = line();
    founder.victories = 12;
    expect(renderLetter(d, chair)!.body).toContain('It is 12 now');
    founder.victories = 0;
    expect(renderLetter(d, chair)!.body).toContain('not yet brought anything down');
  });

  it('dates letters in order from the founder\'s first logged sortie', () => {
    const { d, founder } = line();
    logChronicle(d, { dateISO: '1917-06-10', pilotId: founder.id, era: 'wwi', title: 'Dawn Patrol — Arras', kills: 1, outcome: 'complete' });
    const dates = letters.map(l => renderLetter(d, l)!.dateLine);
    expect(dates[0]).toContain('June 1917');
    const offsets = letters.map(l => l.dayOffset);
    expect(offsets).toEqual([...offsets].sort((a, b) => a - b)); // the catalogue runs in the order he wrote them
  });

  it('renders nothing without a founder', () => {
    const d = createDynasty('Hale');
    expect(renderLetter(d, letters[0])).toBeNull();
  });
});

describe('family archive: founder sorties', () => {
  function logged(d: Dynasty, founder: PilotRecord, title: string, kills: number, date: string, extra: object = {}): void {
    logChronicle(d, { dateISO: date, pilotId: founder.id, era: 'wwi', title, kills, outcome: 'complete', ...extra });
  }

  it('picks the three highest-scoring days, headlines breaking ties', () => {
    const { d, founder, heir } = line();
    logged(d, founder, 'Dawn Patrol — Arras', 1, '1917-04-03');
    logged(d, founder, 'Balloon Attack — Douai', 1, '1917-04-05', { note: 'Awarded the Military Cross' });
    logged(d, founder, 'Bomber Raid — Lens', 3, '1917-04-09');
    logged(d, founder, 'Escort Duty — Vimy Ridge', 2, '1917-04-12');
    logged(d, founder, 'Trench Strafe — Cambrai', 0, '1917-04-14');
    // The heir's sorties are not the founder's.
    logChronicle(d, { dateISO: '2026-07-02', pilotId: heir.id, era: 'modern', title: 'Combat Air Patrol', kills: 9, outcome: 'complete' });

    const s = founderSorties(d);
    expect(s.map(x => x.title)).toEqual(['Bomber Raid — Lens', 'Escort Duty — Vimy Ridge', 'Balloon Attack — Douai']);
    expect(s.map(x => x.type)).toEqual(['intercept', 'escort', 'balloon']);
    expect(s.every(x => !x.legend)).toBe(true);
  });

  it('never re-flies the sortie that killed him', () => {
    const { d, founder } = line();
    logChronicle(d, { dateISO: '1917-05-01', pilotId: founder.id, era: 'wwi', title: 'Dawn Patrol — Lens', kills: 4, outcome: 'kia' });
    expect(founderSorties(d).some(x => x.title === 'Dawn Patrol — Lens' && !x.legend)).toBe(false);
  });

  it('fills empty logbook pages with family legend, three slots always', () => {
    const { d, founder } = line('central');
    expect(founderSorties(d).map(x => x.legend)).toEqual([true, true, true]);
    logged(d, founder, 'Dawn Patrol — Ypres', 2, '1917-04-03');
    const s = founderSorties(d);
    expect(s).toHaveLength(3);
    expect(s[0]).toMatchObject({ title: 'Dawn Patrol — Ypres', legend: false, kills: 2 });
    expect(s[1].legend && s[2].legend).toBe(true);
  });

  it('recovers the mission type from new entries and from old titles', () => {
    expect(replayTypeOf({ title: 'Anything', missionType: 'strafe' })).toBe('strafe');
    expect(replayTypeOf({ title: 'Balloon Attack — Douai' })).toBe('balloon');
    expect(replayTypeOf({ title: 'Bomber Raid — Lens' })).toBe('intercept');
    expect(replayTypeOf({ title: 'Trench Strafe — Arras' })).toBe('strafe');
    expect(replayTypeOf({ title: 'Escort Duty — Lens' })).toBe('escort');
    expect(replayTypeOf({ title: 'Dawn Patrol — Arras' })).toBe('patrol');
    expect(replayTypeOf({ title: 'Deep Strike', missionType: 'sead' })).toBe('patrol'); // not a 1917 mission
  });

  it('rebuilds the same flyable mission every time, in the founder\'s mount', () => {
    const { d, founder } = line('central');
    logged(d, founder, 'Escort Duty — the Scarpe', 2, '1917-04-12', { missionType: 'escort', enemyCount: 2 });
    const sortie = founderSorties(d)[0];
    const a = buildReplayMission(d, founder, sortie);
    const b = buildReplayMission(d, founder, sortie);
    expect(a).toEqual(b);
    expect(a.era).toBe('wwi');
    expect(a.type).toBe('escort');
    expect(a.route).toHaveLength(3);
    expect(a.enemyCount).toBe(2);
    expect(a.mountId).toBe('fokker-dr1');
    expect(a.replay).toMatchObject({ pilotName: 'Edmund Hale', kills: 2, legend: false });
    expect(a.briefing).toContain('12 April 1917');
    expect(sortieSeed(sortie)).toBeGreaterThanOrEqual(0);
    expect(sortieSeed(sortie)).toBeLessThan(1);
  });

  it('gives balloon replays a balloon and different pages different skies', () => {
    const { d, founder } = line();
    const s = founderSorties(d); // legends: patrol, balloon, raid
    const balloon = buildReplayMission(d, founder, s[1]);
    expect(balloon.type).toBe('balloon');
    expect(balloon.balloonAltM).toBeGreaterThan(0);
    expect(buildReplayMission(d, founder, s[0]).zone).not.toEqual(balloon.zone);
    expect(buildReplayMission(d, founder, s[0]).conditions!.time).toBe('dawn');
  });

  it('leaves the record untouched by building a replay', () => {
    const { d, founder } = line();
    logged(d, founder, 'Dawn Patrol — Arras', 2, '1917-04-03');
    const before = JSON.stringify(d);
    buildReplayMission(d, founder, founderSorties(d)[0]);
    expect(JSON.stringify(d)).toBe(before);
  });
});

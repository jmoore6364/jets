/**
 * Mission generation for both eras.
 * WWI: Red Baron classics — dawn patrols, balloon busting, escorts.
 * Modern: Top Gun energy — CAPs, strike escorts, low-level intercepts.
 */
import type { Era } from '../engine/flight/aircraft';
import type { Side, PilotRecord, Dynasty } from '../career/dynasty';
import { formatDate, wwiFounderAce, rankOf } from '../career/dynasty';
import { founderOf } from '../career/legacyShop';
import { sortieSeed, type FounderSortie } from '../career/archive';
import { pickWingman, warStatusLine, type Campaign } from '../career/campaign';
import { randomConditions, type Theater, type Conditions } from '../world/terrain';
import type { MissionScript } from './objectives';
import type { SetPiece } from '../era/modern/setpieces';

export type MissionType = 'patrol' | 'balloon' | 'escort' | 'intercept' | 'strike' | 'sead' | 'convoy' | 'strafe' | 'setpiece';

export interface Mission {
  era: Era;
  type: MissionType;
  title: string;
  briefing: string;
  side: Side;
  /** Landscape this mission is flown over; 'ocean' launches from the carrier. */
  theater: Theater;
  /** Time of day + weather over the target. */
  conditions?: Conditions;
  /** Objective area, world coords relative to spawn at origin. */
  zone: { x: number; z: number };
  enemyCount: number;
  /** Balloon missions: tethered target. */
  balloonAltM?: number;
  /** Escort missions: the friendly's route (world XZ). */
  route?: Array<{ x: number; z: number }>;
  /** Modern heritage: the line's WWI ace, if any — cosmetic + flavor. */
  heritage?: { name: string; victories: number };
  /** Campaign: the squadron mate flying your wing today. */
  wingman?: { name: string; skill: number; kills: number };
  /** A second wingman, when the roster can spare one. */
  wingman2?: { name: string; skill: number; kills: number };
  /** Campaign: the enemy ace is airborne in this sector. */
  ace?: { name: string; kills: number };
  /** Set-piece missions: the hand-authored script the session plays out. */
  script?: MissionScript;
  /** Which set piece this is, for first-completion bookkeeping. */
  setPieceId?: string;
  /** Fly this aircraft (by id) instead of the pilot's chosen mount. */
  mountId?: string;
  /**
   * A founder's sortie re-flown from the family archive. It already
   * happened: nothing flown here touches the record.
   */
  replay?: { pilotName: string; dateISO: string; kills: number; legend: boolean };
}

const WWI_SECTORS = {
  entente: ['Arras', 'Vimy Ridge', 'Douai', 'Cambrai', 'Lens'],
  central: ['Ypres', 'Messines', 'Armentières', 'the Scarpe', 'Monchy']
};

const MODERN_SECTORS = ['Red Canyon', 'the Dagger Range', 'Sector Bravo', 'the Rift Valley', 'Point Mugu East'];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateWwi(pilot: PilotRecord): Mission {
  const type: MissionType = pick(['patrol', 'patrol', 'balloon', 'escort', 'intercept', 'strafe']);
  const theater: Theater = pick(['flanders', 'flanders', 'coast']);
  const sector = pick(WWI_SECTORS[pilot.side as 'entente' | 'central'] ?? WWI_SECTORS.entente);
  const date = formatDate(pilot.dateISO);
  const bearing = Math.random() * Math.PI * 2;
  const dist = 2800 + Math.random() * 1800;
  const zone = { x: Math.sin(bearing) * dist, z: -Math.cos(bearing) * dist };
  const enemyCount = Math.min(2, 1 + Math.floor(pilot.victories / 6));

  if (type === 'balloon') {
    return {
      era: 'wwi', type, theater, side: pilot.side, zone, enemyCount: 1,
      balloonAltM: 500 + Math.random() * 200,
      title: `Balloon Attack — ${sector}`,
      briefing:
        `${date}. An enemy observation balloon near ${sector} has been directing ` +
        `artillery onto our trenches all week. Fly to the marked position and burn it down. ` +
        `Expect a defending scout — balloons are never left alone.`
    };
  }

  if (type === 'strafe') {
    return {
      era: 'wwi', type, theater, side: pilot.side, zone, enemyCount: 1,
      title: `Trench Strafe — ${sector}`,
      briefing:
        `${date}. A machine-gun line near ${sector} has our infantry pinned and the ` +
        `push stalls tomorrow unless it goes quiet tonight. Four posts, dug in along the ` +
        `trench. Cooper bombs or guns — come in low along the line, not across it, ` +
        `and mind the archie.`
    };
  }

  if (type === 'intercept') {
    return {
      era: 'wwi', type, theater, side: pilot.side, zone, enemyCount,
      title: `Bomber Raid — ${sector}`,
      briefing:
        `${date}. Observers report Gothas crossing the lines, heading for the ` +
        `aerodrome at ${sector} with a scout escort. They are slow, they are huge, ` +
        `and they carry more guns than you'd like. Get above them, watch the ` +
        `gunners, and bring them down before they reach the field.`
    };
  }

  if (type === 'escort') {
    const route = [
      { x: zone.x * 0.25, z: zone.z * 0.25 },
      { x: zone.x * 0.55 + 600, z: zone.z * 0.55 },
      zone
    ];
    return {
      era: 'wwi', type, theater, side: pilot.side, zone, enemyCount, route,
      title: `Escort Duty — ${sector}`,
      briefing:
        `${date}. A reconnaissance two-seater is photographing the lines near ${sector}. ` +
        `Stay with it until the camera run is complete. If the enemy scouts get through ` +
        `to it, the whole show is wasted — and the crew won't be coming home.`
    };
  }

  return {
    era: 'wwi', type: 'patrol', theater, side: pilot.side, zone, enemyCount,
    title: `Dawn Patrol — ${sector}`,
    briefing:
      `${date}. Offensive patrol over ${sector}. Enemy scouts have been working ` +
      `our side of the lines at first light. Sweep the marked sector and clear it. ` +
      `Watch the sun — that's where they'll come from.`
  };
}

function generateModern(pilot: PilotRecord, dynasty: Dynasty | null): Mission {
  const type: MissionType = pick(['patrol', 'patrol', 'escort', 'intercept', 'strike', 'sead', 'convoy']);
  // Ground-objective missions stay over land; CAPs and sweeps can go blue-water.
  const theater: Theater = type === 'strike' || type === 'intercept' || type === 'sead' || type === 'convoy'
    ? pick(['desert', 'arctic'])
    : pick(['desert', 'arctic', 'ocean']);
  const sector = pick(MODERN_SECTORS);
  const date = formatDate(pilot.dateISO);
  const bearing = Math.random() * Math.PI * 2;
  const dist = 7000 + Math.random() * 5000;
  const zone = { x: Math.sin(bearing) * dist, z: -Math.cos(bearing) * dist };
  const enemyCount = Math.min(2, 1 + Math.floor(pilot.victories / 5));

  const ace = dynasty ? wwiFounderAce(dynasty) : null;
  const heritage = ace
    ? { name: `${ace.firstName} ${dynasty!.surname}`, victories: ace.victories }
    : undefined;
  const heritageLine = heritage
    ? ` The red tail flash is your family's: ${heritage.name} scored ${heritage.victories} over the trenches a century ago. Fly like it.`
    : '';

  if (type === 'escort') {
    const route = [
      { x: zone.x * 0.3, z: zone.z * 0.3 },
      { x: zone.x * 0.65 - 1200, z: zone.z * 0.65 },
      zone
    ];
    return {
      era: 'modern', type, theater, side: 'nato', zone, enemyCount, route, heritage,
      title: `Strike Escort — ${sector}`,
      briefing:
        `${date}. A strike package is going through ${sector} at medium level and ` +
        `hostile CAPs are up. You are the sweep: keep the Fulcrums off the package until ` +
        `it is off target. Lose the strikers, lose the war that day.` + heritageLine
    };
  }

  if (type === 'strike') {
    return {
      era: 'modern', type, theater, side: 'nato', zone, enemyCount: 1, heritage,
      title: `Deep Strike — ${sector}`,
      briefing:
        `${date}. A hardened command bunker in ${sector} is coordinating everything ` +
        `hostile in this sector, and it is defended: an SA-8 ring sits 900 meters east, ` +
        `and a CAP is up. Kill the radar or stay low and fast; either way the bunker ` +
        `dies today. Guns and missiles both work on soft structures.` + heritageLine
    };
  }

  if (type === 'sead') {
    return {
      era: 'modern', type, theater, side: 'nato', zone, enemyCount: 1, heritage,
      title: `SEAD — ${sector}`,
      briefing:
        `${date}. Three SA-8 sites went active in ${sector} overnight and the whole ` +
        `strike schedule is grounded until they're dirt. This is Weasel work: make them ` +
        `launch, make them miss, kill the radars. Chaff is life. All three sites, no ` +
        `survivors.` + heritageLine
    };
  }

  if (type === 'convoy') {
    return {
      era: 'modern', type, theater, side: 'nato', zone, enemyCount: 1, heritage,
      title: `Convoy Hunt — ${sector}`,
      briefing:
        `${date}. A resupply convoy is running the road through ${sector} under AAA ` +
        `escort — four trucks carrying enough materiel to matter. Stop at least three ` +
        `before they clear the sector. Bombs work; the gun works; sitting at altitude ` +
        `does not.` + heritageLine
    };
  }

  if (type === 'intercept') {
    return {
      era: 'modern', type, theater, side: 'nato', zone, enemyCount, heritage,
      title: `Alert Scramble — ${sector}`,
      briefing:
        `${date}. A pair of Backfires with fighter escort is inbound toward the forward ` +
        `base at ${sector}, coming in fast. You are the alert bird. The bombers are the ` +
        `mission — splash them before they reach the field. Burner is authorized, ` +
        `fuel is not your problem today.` + heritageLine
    };
  }

  return {
    era: 'modern', type: 'patrol', theater, side: 'nato', zone, enemyCount, heritage,
    title: `Combat Air Patrol — ${sector}`,
    briefing:
      `${date}. Establish CAP over ${sector}. Intel says Fulcrums have been probing ` +
      `the sector at random intervals. Sanitize the airspace: nothing hostile flies home.` + heritageLine
  };
}

export function generateMission(
  pilot: PilotRecord,
  dynasty: Dynasty | null = null,
  campaign: Campaign | null = null
): Mission {
  const m = pilot.era === 'modern' ? generateModern(pilot, dynasty) : generateWwi(pilot);
  m.conditions = randomConditions();
  const condLine = {
    dawn: 'Time on target: first light.',
    day: '',
    dusk: 'Time on target: last light — the sun will be in somebody\'s eyes.',
    night: 'A night sortie. Navigation lights off, eyes open.'
  }[m.conditions.time];
  const wxLine = {
    clear: '',
    scattered: '',
    overcast: ' A solid deck sits over the sector; the fight happens under it.'
  }[m.conditions.weather];
  if (condLine || wxLine) m.briefing += ` ${condLine}${wxLine}`;
  if (m.theater === 'ocean') {
    m.briefing += ' You launch from the carrier — full burner off the deck, and the wire is waiting when it\'s done.';
  }
  if (campaign) {
    // The war colors every briefing — and a bad front means more trade.
    m.briefing += ` ${warStatusLine(campaign)}`;
    if (campaign.front <= -35) m.enemyCount = Math.min(3, m.enemyCount + 1);
    const wm = pickWingman(campaign);
    if (wm) m.wingman = { name: wm.name, skill: wm.skill, kills: wm.kills };
    // A healthy squadron puts a second man on your wing.
    const others = campaign.roster.filter(p => p.status === 'active' && p.name !== wm?.name);
    if (wm && others.length >= 4) {
      const w2 = others[Math.floor(Math.random() * others.length)];
      m.wingman2 = { name: w2.name, skill: w2.skill, kills: w2.kills };
    }
    // Sometimes, their champion is up. Balloon busts stay ace-free —
    // that duel deserves open sky.
    if (campaign.ace.alive && m.type !== 'balloon' && Math.random() < 0.35) {
      m.ace = { name: campaign.ace.name, kills: campaign.ace.kills };
      m.briefing += m.era === 'wwi'
        ? ` One more thing: ${campaign.ace.name} hunts this sector — ${campaign.ace.kills} of ours went down to him. You'll know the aircraft when you see it.`
        : ` Intel flags ${campaign.ace.name} airborne in the sector — ${campaign.ace.kills} allied losses to his name. Watch for the red-finned aircraft.`;
    }
  }
  return m;
}

/**
 * A hand-authored set piece as a flyable Mission. Fixed place, sky and
 * script; the campaign still supplies the wingmen (when the script allows
 * them) and the heritage, so it is the same war as every other sortie.
 */
export function buildSetPiece(
  sp: SetPiece,
  pilot: PilotRecord,
  dynasty: Dynasty | null = null,
  campaign: Campaign | null = null
): Mission {
  const ace = dynasty ? wwiFounderAce(dynasty) : null;
  const m: Mission = {
    era: pilot.era,
    type: 'setpiece',
    title: sp.title,
    briefing: sp.briefing.replace('{date}', formatDate(pilot.dateISO)),
    side: pilot.side,
    theater: sp.theater,
    conditions: { ...sp.conditions },
    zone: { ...sp.zone },
    enemyCount: 0,
    script: sp.script,
    setPieceId: sp.id,
    mountId: sp.heritageMount ? heritageMountId(dynasty) : undefined,
    heritage: ace && dynasty ? { name: `${ace.firstName} ${dynasty.surname}`, victories: ace.victories } : undefined
  };
  if (campaign && sp.script.rules.wingmen !== false) {
    const wm = pickWingman(campaign);
    if (wm) m.wingman = { name: wm.name, skill: wm.skill, kills: wm.kills };
    const others = campaign.roster.filter(p => p.status === 'active' && p.name !== wm?.name);
    if (wm && others.length >= 4) {
      const w2 = others[Math.floor(Math.random() * others.length)];
      m.wingman2 = { name: w2.name, skill: w2.skill, kills: w2.kills };
    }
  }
  return m;
}

/** The founder's own type: the aircraft the museum piece and the archive replays use. */
export function heritageMountId(d: Dynasty | null): string {
  return founderOf(d)?.side === 'central' ? 'fokker-dr1' : 'sopwith-camel';
}

const REPLAY_TASK: Record<FounderSortie['type'], string> = {
  patrol: 'Sweep the sector and clear it of enemy scouts.',
  balloon: 'Burn the observation balloon at the marked position.',
  escort: 'Stay with the two-seater until its camera run is done.',
  intercept: 'Bring the bombers down before they reach the aerodrome.',
  strafe: 'Silence the machine-gun line along the trench.'
};

/**
 * A founder's sortie, rebuilt from the family archive as a flyable Mission.
 * Everything random about it comes from the sortie's own seed, so the same
 * page of the logbook is the same flight every time it is opened.
 */
export function buildReplayMission(d: Dynasty, founder: PilotRecord, sortie: FounderSortie): Mission {
  const seed = sortieSeed(sortie);
  const bearing = seed * Math.PI * 2;
  const dist = 2800 + ((seed * 7919) % 1) * 1800;
  const zone = { x: Math.sin(bearing) * dist, z: -Math.cos(bearing) * dist };
  const name = `${founder.firstName} ${d.surname}`;
  const record = sortie.legend
    ? `There is no page for this one in the logbook — only the story as the family tells it.`
    : `The logbook says: ${sortie.kills} ${sortie.kills === 1 ? 'victory' : 'victories'}, ` +
      `${sortie.outcome === 'complete' ? 'objective achieved' : 'objective not achieved'}` +
      `${sortie.note ? ` — ${sortie.note}` : ''}.`;
  const m: Mission = {
    era: 'wwi',
    type: sortie.type,
    title: sortie.title,
    side: founder.side,
    theater: seed < 0.7 ? 'flanders' : 'coast',
    conditions: {
      time: /dawn/i.test(sortie.title) ? 'dawn' : seed < 0.5 ? 'day' : 'dusk',
      weather: seed < 0.4 ? 'clear' : 'scattered'
    },
    zone,
    enemyCount: sortie.enemyCount,
    mountId: heritageMountId(d),
    replay: { pilotName: name, dateISO: sortie.dateISO, kills: sortie.kills, legend: sortie.legend },
    briefing:
      `From the family archive. ${formatDate(sortie.dateISO)} — ${rankOf(founder)} ${name}, ${founder.squadron}. ` +
      `${record} ${REPLAY_TASK[sortie.type]} The machine is the one he flew; the sky is the one he flew it in. ` +
      `Nothing you do here changes what happened.`
  };
  if (sortie.type === 'balloon') m.balloonAltM = 500 + seed * 200;
  if (sortie.type === 'escort') {
    m.route = [
      { x: zone.x * 0.25, z: zone.z * 0.25 },
      { x: zone.x * 0.55 + 600, z: zone.z * 0.55 },
      zone
    ];
  }
  return m;
}

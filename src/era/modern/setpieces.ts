/**
 * Hand-authored modern set-piece missions. Pure data: each one is a
 * briefing, a place, and a MissionScript the flight session plays out.
 * Add a mission by adding an entry — no session code required.
 *
 * World frame: home plate is at the origin, north is -Z, east is +X.
 * `{date}` in a briefing becomes the pilot's campaign date.
 */
import type { MissionScript } from '../../game/objectives';
import type { Theater, Conditions } from '../../world/terrain';

export interface SetPiece {
  id: string;
  title: string;
  /** One line for the mission list. */
  tagline: string;
  briefing: string;
  theater: Theater;
  conditions: Conditions;
  /** Where the fight is — the HUD marker's fallback and the flak zone. */
  zone: { x: number; z: number };
  script: MissionScript;
  /** Needs this Legacy Shop unlock to appear. */
  requiresUnlock?: string;
  /** Flown in the family's restored Great War scout instead of the pilot's jet. */
  heritageMount?: boolean;
}

/** The low road: six gates down the wadi system north-west of the field. */
const WADI_GATES = [
  { x: -1500, z: -2500 },
  { x: -3500, z: -4200 },
  { x: -4500, z: -5500 },
  { x: -2500, z: -6200 },
  { x: -200, z: -7000 },
  { x: 1500, z: -7600 }
];
const WADI_TARGET = { x: 2300, z: -8100 };
const RADAR_FLOOR_M = 180;

export const SET_PIECES: SetPiece[] = [
  {
    id: 'wadi-run',
    title: 'The Low Road',
    tagline: 'Canyon run — under the radar, down the wadi, one bunker at the end.',
    theater: 'desert',
    conditions: { time: 'dawn', weather: 'clear' },
    zone: WADI_TARGET,
    briefing:
      `{date}. A relay bunker at the head of the Serpent Wadi is the brain of the air-defence ` +
      `net in this sector, and three SA-8 vehicles sit around it with nothing to do but wait for you. ` +
      `Their radars cannot see below ${Math.round(RADAR_FLOOR_M * 3.28084 / 10) * 10} feet over the ` +
      `ground. So you go in under that: six gates along the wadi floor, single ship, at first light. ` +
      `Watch the RWR — an 8 on the outer ring is a radar that is looking and not finding. Climb, and ` +
      `it finds. You will have to pop up to put bombs on the bunker; make it one pass. ` +
      `When the bunker goes, expect their alert fighters.`,
    script: {
      rules: { wingmen: false, samFloorAglM: RADAR_FLOOR_M },
      ground: [
        { kind: 'bunker', ...WADI_TARGET },
        { kind: 'sam', x: 3400, z: -7300 },
        { kind: 'sam', x: -3300, z: -6900 },
        { kind: 'sam', x: -1200, z: -4200 }
      ],
      air: [
        {
          group: 'alert', aircraft: 'mig29', side: 1, count: 2,
          at: { x: 7500, z: -13500 }, aglM: 1400, headingRad: Math.PI * 1.25, spacingM: 400,
          behavior: { kind: 'hunt' }, afterObjective: 'bunker'
        }
      ],
      objectives: [
        { id: 'gates', kind: 'gates', label: 'Fly the wadi', gates: WADI_GATES, radiusM: 320, maxAglM: 320 },
        { id: 'bunker', kind: 'destroy-ground', label: 'Destroy the relay bunker', target: 'bunker' },
        { id: 'floor', kind: 'stay-below', label: 'Stay under the radar floor until the bunker is hit', aglM: RADAR_FLOOR_M, graceS: 4, optional: true },
        { id: 'home', kind: 'land', label: 'Bring it home', optional: true }
      ]
    }
  },
  {
    id: 'alert-five',
    title: 'Alert Five',
    tagline: 'Carrier alert launch — two bombers inbound, you are on the catapult.',
    theater: 'ocean',
    conditions: { time: 'dusk', weather: 'scattered' },
    zone: { x: 0, z: -200 },
    briefing:
      `{date}. You are strapped in on the catapult with the engine turning when the call comes: ` +
      `two Backfires with a Flanker escort, north-west, descending, coming for the boat. There is ` +
      `no time for a brief. Burner, salute, go — you have forty seconds to be off the deck. Then ` +
      `north-west and up. The bombers are the mission: neither of them gets within two and a half ` +
      `kilometres of the ship. The Flankers carry semi-active missiles — they must keep their noses ` +
      `on you to guide them, so make them choose between you and their own skins. ` +
      `If you have fuel and a deck afterwards, the wire is waiting.`,
    script: {
      rules: {},
      ground: [],
      air: [
        {
          group: 'bombers', aircraft: 'backfire', side: 1, count: 2,
          at: { x: -28000, z: -28200 }, aglM: 1100, headingRad: Math.PI * 0.75, spacingM: 900,
          behavior: { kind: 'strike', dest: { x: 0, z: -200 } }, skill: 0.4
        },
        {
          group: 'escort', aircraft: 'su27', side: 1, count: 2,
          at: { x: -26000, z: -26200 }, aglM: 1700, headingRad: Math.PI * 0.75, spacingM: 600,
          behavior: { kind: 'hunt' }
        }
      ],
      objectives: [
        { id: 'launch', kind: 'airborne-within', label: 'Get off the deck', seconds: 40 },
        { id: 'bombers', kind: 'destroy-air', label: 'Splash both bombers', group: 'bombers' },
        { id: 'boat', kind: 'defend-zone', label: 'No bomber reaches the ship', group: 'bombers', zone: { x: 0, z: -200 }, radiusM: 2500 },
        { id: 'escort', kind: 'destroy-air', label: 'Splash the escort', group: 'escort', optional: true },
        { id: 'trap', kind: 'land', label: 'Trap back aboard', optional: true }
      ]
    }
  },
  {
    id: 'hard-deck',
    title: 'Knock It Off',
    tagline: 'Hard-deck training duel — guns only, one instructor, one rule.',
    theater: 'desert',
    conditions: { time: 'day', weather: 'clear' },
    zone: { x: 0, z: -4000 },
    briefing:
      `{date}. Dagger Range, basic fighter manoeuvres, one versus one. Your opponent is the ` +
      `squadron's aggressor instructor in a brown-and-tan Viper, and he has been doing this since ` +
      `before you could drive. Guns only: nothing comes off the rails today. You meet head-on at ` +
      `eleven thousand feet; the fight is on at the merge. One rule above all the others — the hard ` +
      `deck is 5,000 feet on the altimeter. The ground is assumed to start there. Go below it for ` +
      `more than a moment and the fight is over, and so is your afternoon. Track him and hold the ` +
      `pipper on for a kill call. Nobody dies on the range; reputations do.`,
    script: {
      rules: { wingmen: false, gunsOnly: true, training: true, airStart: { aglM: 3300, speedMs: 230, headingRad: 0 } },
      ground: [],
      air: [
        {
          group: 'aggressor', aircraft: 'f16', side: 1, count: 1,
          at: { x: 0, z: -7500 }, aglM: 3300, headingRad: Math.PI,
          behavior: { kind: 'hunt' }, skill: 0.82, paint: 'aggressor'
        }
      ],
      objectives: [
        { id: 'guns', kind: 'destroy-air', label: 'Gun the aggressor', group: 'aggressor' },
        { id: 'deck', kind: 'hard-deck', label: 'Stay above the 5,000 ft hard deck', altM: 1524, graceS: 2 },
        { id: 'home', kind: 'land', label: 'Full-stop landing', optional: true }
      ]
    }
  },
  {
    id: 'heritage-flight',
    title: 'Heritage Flight',
    tagline: 'The museum piece — the founder\'s own type, flown over the 2026 base.',
    theater: 'desert',
    conditions: { time: 'day', weather: 'clear' },
    zone: { x: 0, z: -200 },
    requiresUnlock: 'museum-piece',
    heritageMount: true,
    briefing:
      `{date}. Open day at the base, and the family's restored scout is on the programme. It weighs less ` +
      `than a Viper's fuel load and has no brakes, no radio, no flaps and no sense of humour. Take off from ` +
      `the grass beside the runway, fly the four gates of the display line low enough for the crowd to see ` +
      `the rigging, and put it back down in one piece — a pair of the squadron's jets will go over the top ` +
      `while you do. Everything you have learned about energy at five hundred knots is true here too. It ` +
      `just happens at ninety, and there is a rotary engine arguing with you about it.`,
    script: {
      rules: { wingmen: false, training: true },
      ground: [],
      air: [
        {
          group: 'flypast', aircraft: 'f16', side: 0, count: 2,
          at: { x: -7000, z: -900 }, aglM: 320, headingRad: Math.PI / 2, spacingM: 60,
          behavior: { kind: 'route', route: [{ x: 7000, z: -900 }, { x: 7000, z: 2500 }, { x: -7000, z: 2500 }, { x: -7000, z: -900 }, { x: 7000, z: -900 }] }
        }
      ],
      objectives: [
        {
          id: 'display', kind: 'gates', label: 'Fly the display line', radiusM: 220, maxAglM: 160,
          gates: [{ x: 0, z: -1500 }, { x: 1300, z: -900 }, { x: 1300, z: 500 }, { x: 300, z: 1300 }]
        },
        { id: 'down', kind: 'land', label: 'Land it in one piece' }
      ]
    }
  }
];

export function setPieceById(id: string): SetPiece | null {
  return SET_PIECES.find(s => s.id === id) ?? null;
}

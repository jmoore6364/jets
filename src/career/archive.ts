/**
 * The Family Archive — the dynasty bridge running backwards.
 *
 * The Great War founder left a trunk: letters, photographs, a logbook. It
 * opens a little at a time, and what opens it is what the family does in
 * the MODERN era. Fly the 2026 career and the trunk gives up 1917.
 *
 * Everything here is data plus pure functions: the catalogue, the unlock
 * rules, the letter text (filled in from the dynasty's own record), and
 * the founder's sorties picked out of the chronicle for re-flying.
 */
import type { Dynasty, PilotRecord, ChronicleEntry } from './dynasty';
import { SQUADRONS, formatDate, rankOf } from './dynasty';
import { founderOf } from './legacyShop';

/* ------------------------------ Unlock rules ------------------------------ */

/** A modern-era achievement the family has to reach. */
export interface ArchiveKey {
  stat: 'sorties' | 'victories' | 'medals' | 'setpieces';
  at: number;
}

export interface ModernRecord {
  sorties: number;
  victories: number;
  medals: number;
  setpieces: number;
}

/** What the family has done in the modern era, all pilots together. */
export function modernRecord(d: Dynasty): ModernRecord {
  const modern = d.pilots.filter(p => p.era === 'modern');
  return {
    sorties: modern.reduce((s, p) => s + p.sorties, 0),
    victories: modern.reduce((s, p) => s + p.victories, 0),
    medals: modern.reduce((s, p) => s + p.medals.length, 0),
    setpieces: d.setPiecesDone?.length ?? 0
  };
}

export function keyTurned(rec: ModernRecord, key: ArchiveKey): boolean {
  return rec[key.stat] >= key.at;
}

export function describeKey(key: ArchiveKey): string {
  const n = key.at;
  switch (key.stat) {
    case 'sorties': return `${n} modern-era ${n === 1 ? 'sortie' : 'sorties'} flown`;
    case 'victories': return `${n} modern-era ${n === 1 ? 'victory' : 'victories'}`;
    case 'medals': return `${n} modern-era ${n === 1 ? 'decoration' : 'decorations'}`;
    case 'setpieces': return `${n} set-piece ${n === 1 ? 'mission' : 'missions'} completed`;
  }
}

/* -------------------------------- Catalogue -------------------------------- */

export type PhotoScene = 'flight-line' | 'the-mount' | 'portrait' | 'the-field';

interface ItemBase {
  id: string;
  title: string;
  key: ArchiveKey;
}

export interface LetterItem extends ItemBase {
  kind: 'letter';
  /** Days after the founder's first day at the front. */
  dayOffset: number;
  /** Text with {tokens}; one version per side of the lines. */
  body: { entente: string; central: string };
}

export interface PhotoItem extends ItemBase {
  kind: 'photo';
  scene: PhotoScene;
  /** Pencilled on the back; {tokens} allowed. */
  caption: string;
}

export interface SortieItem extends ItemBase {
  kind: 'sortie';
  /** Which of the founder's best sorties this slot holds (0 = the greatest). */
  slot: number;
}

export type ArchiveItem = LetterItem | PhotoItem | SortieItem;

export const ARCHIVE: ArchiveItem[] = [
  {
    id: 'letter-first-week', kind: 'letter', title: 'A letter home, the first week', dayOffset: 6,
    key: { stat: 'sorties', at: 1 },
    body: {
      entente:
        `Dear Mother,\n\nI am arrived and assigned: {squadron}. They have given me a {mount}, which is a small ` +
        `brown thing that smells of castor oil and wants to turn right whatever I ask of it. The Major says a man ` +
        `either learns that in his first week or does not have a second. I have had my first week.\n\n` +
        `The others are kind in the way of people who have decided not to learn your name yet. I do not blame ` +
        `them. There are four empty pegs in the hut and nobody has told me whose they were.\n\n` +
        `Do not worry about me. I am careful, and I am told I have good hands.\n\nYour loving son,\n{first}`,
      central:
        `Dear Mother,\n\nI am arrived and assigned: {squadron}. My machine is a {mount} — three wings, one above ` +
        `the other like shelves, and an engine that drags the whole aeroplane round after it. The Staffel leader ` +
        `says it will out-turn anything in the sky provided the pilot is still conscious. I think he was joking.\n\n` +
        `The men here are quiet at table. There are places laid that nobody sits at, and I have learned not ` +
        `to ask.\n\nDo not worry about me. I am careful, and I am told I have good hands.\n\nYour loving son,\n{first}`
    }
  },
  {
    id: 'photo-flight-line', kind: 'photo', title: 'The flight line', scene: 'flight-line',
    key: { stat: 'sorties', at: 2 },
    caption: '{squadron}, spring 1917. {first} is second from the left. He wrote the names of the others on the back, and then, later, crossed most of them out.'
  },
  {
    id: 'sortie-1', kind: 'sortie', title: 'From the logbook: the best day', slot: 0,
    key: { stat: 'sorties', at: 3 }
  },
  {
    id: 'letter-first-victory', kind: 'letter', title: 'The first one', dayOffset: 19,
    key: { stat: 'victories', at: 1 },
    body: {
      entente:
        `Dear Father,\n\nYou asked me to tell you honestly, so I shall. I shot down an {foe} on Tuesday. He did ` +
        `not see me. I came out of the sun as I was taught and held the trigger for perhaps two seconds, and ` +
        `his machine simply stopped being an aeroplane.\n\nThey stood me a drink. I have the confirmation from ` +
        `the battery that watched it fall. Everyone says the first is the hard one. What nobody says is that it ` +
        `is not hard at all, and that is the part I cannot get past.\n\nI am quite well. Tell Mother the ` +
        `socks arrived.\n\n{first}`,
      central:
        `Dear Father,\n\nYou asked me to tell you honestly, so I shall. I shot down a {foe} on Tuesday. He did ` +
        `not see me. I came out of the sun as I was taught and held the trigger for perhaps two seconds, and ` +
        `his machine simply stopped being an aeroplane.\n\nThere was a cup for me in the mess that evening, ` +
        `with the date on it. Everyone says the first is the hard one. What nobody says is that it is not hard ` +
        `at all, and that is the part I cannot get past.\n\nI am quite well. Tell Mother the parcel arrived.\n\n{first}`
    }
  },
  {
    id: 'photo-the-mount', kind: 'photo', title: 'The machine', scene: 'the-mount',
    key: { stat: 'victories', at: 2 },
    caption: 'His {mount}, with the rigger who kept it flying. "She is not mine," he wrote, "I am hers until further notice."'
  },
  {
    id: 'letter-the-machine', kind: 'letter', title: 'About the machine', dayOffset: 40,
    key: { stat: 'sorties', at: 5 },
    body: {
      entente:
        `Dear Tom,\n\nYou want to know what it is like, so here is the truth of the {mount}. The whole engine ` +
        `spins — cylinders and all — and it is a great heavy flywheel bolted to your nose. Turn left and she ` +
        `lifts her nose and tries to stall. Turn right and she drops it and goes round like a dropped plate. ` +
        `So you learn to go right when it matters. The Hun knows this too, which makes for an odd sort of chess.\n\n` +
        `There is no throttle to speak of. You have a button on the stick that cuts the spark, and you play it ` +
        `like a telegraph key all the way down to the grass.\n\nIf you are ever tempted: be a sailor.\n\n{first}`,
      central:
        `Dear Karl,\n\nYou want to know what it is like, so here is the truth of the {mount}. The whole engine ` +
        `spins — cylinders and all — and it is a great heavy flywheel bolted to your nose. Turn one way and she ` +
        `lifts her nose and tries to stall. Turn the other and she drops it and goes round like a dropped plate. ` +
        `So you learn which way to go when it matters. The English know this too, which makes for an odd sort of chess.\n\n` +
        `There is no throttle to speak of. You have a button on the stick that cuts the spark, and you play it ` +
        `like a telegraph key all the way down to the grass.\n\nIf you are ever tempted: be a sailor.\n\n{first}`
    }
  },
  {
    id: 'sortie-2', kind: 'sortie', title: 'From the logbook: the one they talked about', slot: 1,
    key: { stat: 'victories', at: 3 }
  },
  {
    id: 'letter-empty-chair', kind: 'letter', title: 'The empty chair', dayOffset: 71,
    key: { stat: 'medals', at: 1 },
    body: {
      entente:
        `Dear Mother,\n\nThey have given me a ribbon and I am to wear it. I would rather not write about why. ` +
        `{tally}\n\nWe lost the boy who shared my hut on Thursday. He had been with us eleven days. I packed his ` +
        `kit myself because I did not want a stranger to do it, and found he had been keeping a diary, and that ` +
        `I was in it, and that he thought I was not afraid of anything.\n\nI am afraid of everything. I simply ` +
        `go anyway. I think that is all the ribbon means.\n\nYour son,\n{first}`,
      central:
        `Dear Mother,\n\nThey have given me a cross and I am to wear it. I would rather not write about why. ` +
        `{tally}\n\nWe lost the boy who shared my room on Thursday. He had been with us eleven days. I packed his ` +
        `things myself because I did not want a stranger to do it, and found he had been keeping a diary, and that ` +
        `I was in it, and that he thought I was not afraid of anything.\n\nI am afraid of everything. I simply ` +
        `go anyway. I think that is all the cross means.\n\nYour son,\n{first}`
    }
  },
  {
    id: 'photo-portrait', kind: 'photo', title: 'The portrait', scene: 'portrait',
    key: { stat: 'setpieces', at: 1 },
    caption: '{rank} {first} {surname}. Taken on leave, in a studio, in a uniform that had been pressed for the purpose. He looks about nineteen. He was.'
  },
  {
    id: 'sortie-3', kind: 'sortie', title: 'From the logbook: the last page', slot: 2,
    key: { stat: 'setpieces', at: 2 }
  },
  {
    id: 'photo-the-field', kind: 'photo', title: 'The field', scene: 'the-field',
    key: { stat: 'sorties', at: 8 },
    caption: 'The aerodrome, taken from the road. A row of canvas hangars, a windsock, one machine coming in. Nothing marks the place now.'
  },
  {
    id: 'letter-whoever-flies-next', kind: 'letter', title: 'To whoever flies next', dayOffset: 120,
    key: { stat: 'victories', at: 5 },
    body: {
      entente:
        `To be opened by whichever of mine takes it up after me.\n\nI do not know who you are. A son, a ` +
        `grand-daughter, somebody a hundred years on with my nose and my bad temper. I know only that you fly, ` +
        `because we do, and that somebody has told you about me, and made it sound finer than it was.\n\n` +
        `Here is what I would have you know. Height is life. Speed is life. Look behind you. The machine does not ` +
        `love you and the sky does not care, and you will go up anyway, and that is the family failing and I am ` +
        `sorry for passing it on.\n\nCome home. That is the only victory they do not have to confirm.\n\n{first} {surname}\n{squadron}`,
      central:
        `To be opened by whichever of mine takes it up after me.\n\nI do not know who you are. A son, a ` +
        `grand-daughter, somebody a hundred years on with my nose and my bad temper. I know only that you fly, ` +
        `because we do, and that somebody has told you about me, and made it sound finer than it was.\n\n` +
        `Here is what I would have you know. Height is life. Speed is life. Look behind you. The machine does not ` +
        `love you and the sky does not care, and you will go up anyway, and that is the family failing and I am ` +
        `sorry for passing it on.\n\nCome home. That is the only victory they do not have to confirm.\n\n{first} {surname}\n{squadron}`
    }
  }
];

/* ------------------------------ Archive state ------------------------------ */

export interface ArchiveEntry {
  item: ArchiveItem;
  unlocked: boolean;
  /** For locked items: what opens it, in words. */
  hint: string;
}

/** The whole trunk: every item, open or still sealed. Empty without a founder. */
export function archiveState(d: Dynasty): ArchiveEntry[] {
  if (!founderOf(d)) return [];
  const rec = modernRecord(d);
  return ARCHIVE.map(item => ({
    item,
    unlocked: keyTurned(rec, item.key),
    hint: describeKey(item.key)
  }));
}

/** How many items are open, and how many there are. */
export function archiveProgress(d: Dynasty): { open: number; total: number } {
  const st = archiveState(d);
  return { open: st.filter(e => e.unlocked).length, total: st.length };
}

/* --------------------------------- Letters --------------------------------- */

const MOUNT_NAME = { entente: 'Sopwith Camel', central: 'Fokker Dr.I', nato: 'Viper' } as const;
const FOE_NAME = { entente: 'Albatros', central: 'Sopwith', nato: 'bandit' } as const;

function addDays(iso: string, days: number): string {
  const t = new Date(iso + 'T12:00:00Z');
  t.setUTCDate(t.getUTCDate() + days);
  return t.toISOString().slice(0, 10);
}

/** The founder's first day at the front: his first logged sortie, else April 1917. */
export function founderStartISO(d: Dynasty, founder: PilotRecord): string {
  const first = (d.chronicle ?? []).find(e => e.pilotId === founder.id);
  return first ? addDays(first.dateISO, -2) : '1917-04-01';
}

function fill(text: string, d: Dynasty, f: PilotRecord): string {
  const tally = f.victories >= 5
    ? `It is ${f.victories} now, if you are counting. I have stopped.`
    : f.victories > 0
      ? `It is ${f.victories} now, if you are counting. I try not to.`
      : `I have not yet brought anything down, and they gave it to me anyway, which tells you how things are here.`;
  const tokens: Record<string, string> = {
    first: f.firstName,
    surname: d.surname,
    squadron: SQUADRONS[f.side],
    mount: MOUNT_NAME[f.side],
    foe: FOE_NAME[f.side],
    rank: rankOf(f),
    victories: String(f.victories),
    tally
  };
  return text.replace(/\{(\w+)\}/g, (m, k: string) => tokens[k] ?? m);
}

export interface RenderedLetter {
  title: string;
  dateLine: string;
  body: string;
}

/** A letter with the dynasty's own names, numbers and dates written in. */
export function renderLetter(d: Dynasty, item: LetterItem): RenderedLetter | null {
  const f = founderOf(d);
  if (!f) return null;
  const side = f.side === 'central' ? 'central' : 'entente';
  return {
    title: item.title,
    dateLine: `${SQUADRONS[f.side]} · ${formatDate(addDays(founderStartISO(d, f), item.dayOffset))}`,
    body: fill(item.body[side], d, f)
  };
}

export function renderCaption(d: Dynasty, item: PhotoItem): string {
  const f = founderOf(d);
  return f ? fill(item.caption, d, f) : item.caption;
}

/* ----------------------------- Founder sorties ----------------------------- */

export type ReplayType = 'patrol' | 'balloon' | 'escort' | 'intercept' | 'strafe';

export interface FounderSortie {
  title: string;
  dateISO: string;
  kills: number;
  type: ReplayType;
  enemyCount: number;
  outcome: ChronicleEntry['outcome'];
  note?: string;
  /** True when the logbook had no entry for this slot and family legend fills in. */
  legend: boolean;
}

const TITLE_TYPES: Array<[RegExp, ReplayType]> = [
  [/balloon/i, 'balloon'],
  [/escort/i, 'escort'],
  [/bomber|raid/i, 'intercept'],
  [/strafe|trench/i, 'strafe']
];

/** Recover the mission type of a chronicle entry (old saves only have the title). */
export function replayTypeOf(e: Pick<ChronicleEntry, 'title' | 'missionType'>): ReplayType {
  const known: ReplayType[] = ['patrol', 'balloon', 'escort', 'intercept', 'strafe'];
  if (e.missionType && (known as string[]).includes(e.missionType)) return e.missionType as ReplayType;
  for (const [re, type] of TITLE_TYPES) if (re.test(e.title)) return type;
  return 'patrol';
}

/** What the family says he did, when the logbook is thin. One per slot. */
const LEGENDS: Record<'entente' | 'central', Array<{ title: string; type: ReplayType; dayOffset: number; enemyCount: number }>> = {
  entente: [
    { title: 'Dawn Patrol — Arras', type: 'patrol', dayOffset: 9, enemyCount: 2 },
    { title: 'Balloon Attack — Douai', type: 'balloon', dayOffset: 23, enemyCount: 1 },
    { title: 'Bomber Raid — Lens', type: 'intercept', dayOffset: 58, enemyCount: 1 }
  ],
  central: [
    { title: 'Dawn Patrol — Ypres', type: 'patrol', dayOffset: 9, enemyCount: 2 },
    { title: 'Balloon Attack — Messines', type: 'balloon', dayOffset: 23, enemyCount: 1 },
    { title: 'Escort Duty — the Scarpe', type: 'escort', dayOffset: 58, enemyCount: 2 }
  ]
};

/**
 * The founder's three most famous sorties, best first: the days he scored
 * most, ties going to the ones that made a headline and then to the
 * earliest. Slots the logbook cannot fill are told as family legend.
 */
export function founderSorties(d: Dynasty): FounderSortie[] {
  const f = founderOf(d);
  if (!f) return [];
  const logged = (d.chronicle ?? [])
    .filter(e => e.pilotId === f.id && e.outcome !== 'kia' && replayable(e))
    .sort((a, b) =>
      b.kills - a.kills
      || Number(!!b.note) - Number(!!a.note)
      || Number(b.outcome === 'complete') - Number(a.outcome === 'complete')
      || a.dateISO.localeCompare(b.dateISO))
    .slice(0, 3)
    .map<FounderSortie>(e => ({
      title: e.title, dateISO: e.dateISO, kills: e.kills, type: replayTypeOf(e),
      enemyCount: Math.max(1, Math.min(3, e.enemyCount ?? Math.max(e.kills, 1))),
      outcome: e.outcome, note: e.note, legend: false
    }));
  const side = f.side === 'central' ? 'central' : 'entente';
  const start = founderStartISO(d, f);
  for (let slot = logged.length; slot < 3; slot++) {
    const l = LEGENDS[side][slot];
    logged.push({
      title: l.title, dateISO: addDays(start, l.dayOffset), kills: 0, type: l.type,
      enemyCount: l.enemyCount, outcome: 'complete', legend: true
    });
  }
  return logged;
}

/** Archive replays themselves are never written to the chronicle, but be safe. */
function replayable(e: ChronicleEntry): boolean {
  return e.era === 'wwi';
}

/** Stable 0..1 hash so a re-flown sortie is the same sortie every time. */
export function sortieSeed(s: Pick<FounderSortie, 'title' | 'dateISO'>): number {
  let h = 2166136261;
  for (const ch of `${s.title}|${s.dateISO}`) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 100000) / 100000;
}

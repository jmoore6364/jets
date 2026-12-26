/**
 * A flight session: skirmish (endless respawning bandit) or a career
 * mission (patrol / balloon bust / escort) with objective tracking.
 * Every aircraft — player, bandits, the escorted two-seater — flies the
 * same physics through the same control inputs.
 */
import * as THREE from 'three';
import type { AircraftSpec } from '../engine/flight/aircraft';
import { InputManager } from '../engine/input';
import {
  buildEnvironment, randomTheater, randomConditions, THEATERS,
  type EraEnvironment, type Theater, type TimeOfDay, type Weather
} from '../world/terrain';
import { EffectsPool } from '../world/effects';
import { createHud, type CockpitHud, type CombatInfo } from '../ui/hud';
import { ProjectileSystem, type HitTarget, type GunSpec } from '../engine/combat/projectiles';
import { MissileSystem, SAM, type MissileTargetView, type MissileSpec, type MissileView } from '../engine/combat/missiles';
import { radarSees } from '../engine/sensors/radar';
import { radarFor, RADARS } from '../era/modern/radars';
import { rwrPicture, rwrAlert, type RwrEmitter, type RwrContact, type RwrAlert } from '../engine/sensors/rwr';
import { FlakSystem } from '../engine/combat/flak';
import { WingTrails, trailActive } from '../world/trails';
import { BombSystem, predictImpact } from '../engine/combat/bombs';
import { AiPilot, RoutePilot, StrikerPilot, WingmanPilot } from '../engine/ai/pilot';
import { FlightModel } from '../engine/flight/flightModel';
import { Combatant, gunFor } from './combatant';
import { FOKKER_DR1, SOPWITH_CAMEL, SPAD13, FOKKER_D7, SE5A, ALBATROS, GOTHA } from '../era/wwi/aircraft';
import { MIG29, SU27, BACKFIRE } from '../era/modern/aircraft';
import { TouchControls, isTouchDevice } from '../ui/touch';
import { viewportSize } from '../engine/viewport';
import type { AudioEngine } from '../engine/audio';
import { getHandling } from './handling';
import { getSkirmishOptions } from './skirmish';
import { difficultyParams } from './difficulty';
import { loadDynasty } from '../career/dynasty';
import { dynastyPerks, hasUnlock, familyCallsign, founderOf, noseArtTallies, type DynastyPerks } from '../career/legacyShop';
import { drawEmblem, emblemColors } from '../ui/archiveCards';
import type { Mission } from './mission';
import {
  ObjectiveTracker, type MissionScript, type AirSpawn, type ObjectiveWorld, type ObjectiveReport, type GroundKind
} from './objectives';
import { aircraftById } from '../era/registry';

const PHYSICS_DT = 1 / 120;

/** Bomber defensive armament: wide spread, real bite inside 600 m. */
const TAIL_GUN: GunSpec = {
  name: 'Tail gun', rateHz: 10, muzzleVelMs: 720, dispersionRad: 0.045,
  magazine: 100000, damage: 1, effectiveRangeM: 640, tracerColor: 0xffa050, muzzleOffsets: [0]
};
const SPAWN_ALT = { wwi: 600, modern: 1500 };

interface Pilot {
  wantsFire: boolean;
  /** A missile the pilot has been warned about; AI pilots may defend. */
  missileThreat?: THREE.Vector3 | null;
  update(dt: number, me: Combatant['model'], target: Combatant['model'] | null, aglM: number): void;
}

export interface SessionResult {
  kills: number;
  survived: boolean;
  /** null = skirmish (no objective). */
  missionComplete: boolean | null;
  /** Campaign bookkeeping: how the squadron mates on your wing fared. */
  wingmanKills: number;
  wingmanLost: boolean;
  wingman2Kills: number;
  wingman2Lost: boolean;
  /** The enemy ace flew this mission and went down. */
  aceKilled: boolean;
  /** Player put it down gently on the home strip. */
  landed: boolean;
  /** Set-piece missions: how each scripted objective ended. */
  objectives?: ObjectiveReport[];
  /** Flown under training rules: no victories, no losses, no war. */
  training?: boolean;
}

const WWI_CENTRAL_IDS = ['fokker-dr1', 'fokker-d7', 'albatros'];

/** Enemy pools: what the other side actually flies against you. */
const MODERN_ENEMY_POOL = [MIG29, MIG29, SU27];
const WWI_CENTRAL_POOL = [ALBATROS, ALBATROS, FOKKER_DR1, FOKKER_D7];
const WWI_ENTENTE_POOL = [SOPWITH_CAMEL, SE5A, SPAD13];

function pickEnemy(pool: AircraftSpec[]): AircraftSpec {
  return pool[Math.floor(Math.random() * pool.length)];
}

function enemyPoolFor(player: AircraftSpec): AircraftSpec[] {
  if (player.era === 'modern') return MODERN_ENEMY_POOL;
  return WWI_CENTRAL_IDS.includes(player.id) ? WWI_ENTENTE_POOL : WWI_CENTRAL_POOL;
}

function skirmishBanditFor(player: AircraftSpec): AircraftSpec {
  if (player.era === 'modern') {
    const foe = getSkirmishOptions().foe;
    if (foe === 'mig29') return MIG29;
    if (foe === 'su27') return SU27;
  }
  return pickEnemy(enemyPoolFor(player));
}

export class FlightSession {
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private env: EraEnvironment;
  private effects: EffectsPool;
  private projectiles: ProjectileSystem;

  private combatants: Combatant[] = [];
  private pilots = new Map<Combatant, Pilot>();
  private trails = new Map<Combatant, WingTrails>();
  private player: Combatant;
  private wingman: Combatant | null = null;
  private wingman2: Combatant | null = null;
  private wingman3: Combatant | null = null;
  private furball = false;
  /** Raid bombers this mission — the ones that must not get through. */
  private raidBombers = new Set<Combatant>();
  private tailGunTimers = new Map<Combatant, number>();
  /** Radio chatter state. */
  private radioBox: HTMLElement | null = null;
  private vectorTimer = 14;
  private wingmanEngaged = new Map<Combatant, boolean>();
  private radioCooldown = 0;
  private prevInbound = false;
  /** Kill cam: slow-mo orbit of the victim. */
  private killCam: { victim: Combatant; t: number } | null = null;
  private escortee: Combatant | null = null;
  private respawnTimers = new Map<Combatant, number>();
  private nextId = 0;

  /** Balloon objective (balloon missions). */
  private balloon: { mesh: THREE.Group; pos: THREE.Vector3; hp: number; alive: boolean } | null = null;
  /** Ground objectives: bunkers, SAM sites, convoy trucks, MG posts. */
  private groundTargets: Array<{
    id: number;
    kind: 'bunker' | 'sam' | 'truck' | 'mg';
    mesh: THREE.Group;
    pos: THREE.Vector3;
    hp: number;
    alive: boolean;
    cooldown: number;
    vel?: THREE.Vector3;
  }> = [];
  private nextGroundId = 990;
  /** Ground fire over defended territory. */
  private flak: FlakSystem;
  /** The home strip or carrier deck: land here gently for the bonus. */
  private homeField: { xMin: number; xMax: number; zMin: number; zMax: number } | null = null;
  /** Deck surface height when home plate is the carrier; null on land. */
  private homeDeckY: number | null = null;
  /** Takeoff ground roll: the session owns the physics until rotation. */
  private groundRoll = false;
  private groundSpeed = 0;

  private hud: CockpitHud;
  private input = new InputManager();
  private touch: TouchControls | null = null;

  private accumulator = 0;
  private cameraMode: 'chase' | 'cockpit' | 'flyby' = 'cockpit';
  private flybyPos = new THREE.Vector3();
  /** Black box: last ~30s of flight data, dumped with K for bug reports. */
  private blackBox: object[] = [];
  private blackBoxTimer = 0;
  /** Arcade resupply timers. */
  private gunRegenDelay = 0;
  private missileRegenTimer = 20;
  private bvrRegenTimer = 30;
  private flareRegenTimer = 6;

  private paused = false;
  private bestStreak = 0;
  /** Dynasty legacy unlocks, applied to the player's loadout and airframe. */
  private perks: DynastyPerks;
  private chasePos = new THREE.Vector3();
  private playerDown: 'flying' | 'crashed' | 'shot-down' | 'landed' = 'flying';
  private kills = 0;
  private wingmanKills = 0;
  private wingman2Kills = 0;
  /** The enemy ace's airframe this mission, if he's up. */
  private aceCombatant: Combatant | null = null;
  private aceKilled = false;

  // Modern weapons state
  private missileSystem: MissileSystem | null = null;
  private selectedWeapon: 'gun' | 'msl' | 'bvr' | 'bomb' = 'gun';
  private bombSystem: BombSystem;
  private bombCooldown = 0;
  private bombRegenTimer = 25;
  private lockedTarget: Combatant | null = null;
  private launchCooldown = 0;
  private prevFiring = false;
  private flareCooldown = 0;
  private aiMissileCooldown = new Map<Combatant, number>();
  private aiFlareCooldown = new Map<Combatant, number>();
  private missionState: 'none' | 'running' | 'complete' | 'failed' = 'none';
  /** Heritage: the founder's name as the player's radio callsign (modern era). */
  private callsign: string | null = null;

  // Set-piece (scripted) missions
  private script: MissionScript | null = null;
  private tracker: ObjectiveTracker | null = null;
  private groups = new Map<string, Combatant[]>();
  private pendingSpawns: AirSpawn[] = [];
  private missionTime = 0;
  /** Training rules: aircraft whose kill has been called — out of the fight, unharmed. */
  private calledOut = new Set<Combatant>();
  private trainingDefeat = false;
  /** Altimeter floor every pilot in the fight respects (training duels). */
  private hardDeckAltM: number | null = null;
  private gateRings: Array<{ id: string; rings: THREE.Mesh[] }> = [];
  private completeAnnounced = false;

  onExit: (() => void) | null = null;

  constructor(
    private renderer: THREE.WebGLRenderer,
    uiRoot: HTMLElement,
    spec: AircraftSpec,
    private mission: Mission | null = null,
    private audio: AudioEngine | null = null
  ) {
    // Debug/testing hooks: ?theater=ocean&time=night&weather=overcast force conditions.
    const qp = new URLSearchParams(window.location.search);
    const forced = qp.get('theater') as Theater | null;
    const theater = forced && THEATERS[spec.era].includes(forced)
      ? forced
      : mission?.theater ?? randomTheater(spec.era);
    const cond = mission?.conditions ?? randomConditions();
    const fTime = qp.get('time') as TimeOfDay | null;
    const fWx = qp.get('weather') as Weather | null;
    if (fTime && ['dawn', 'day', 'dusk', 'night'].includes(fTime)) cond.time = fTime;
    if (fWx && ['clear', 'scattered', 'overcast'].includes(fWx)) cond.weather = fWx;
    this.env = buildEnvironment(spec.era, theater, cond);
    this.scene.add(this.env.group);
    this.scene.background = this.env.skyColor;
    this.scene.fog = new THREE.FogExp2(this.env.fogColor, this.env.fogDensity);

    this.camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.5, 40000);
    this.effects = new EffectsPool(this.scene);
    this.projectiles = new ProjectileSystem(this.scene);
    if (spec.era === 'modern') {
      // Wrap the effects sink so missile detonations also reach the speakers.
      const fx = {
        spawn: this.effects.spawn.bind(this.effects),
        explosion: (pos: THREE.Vector3) => {
          this.effects.explosion(pos);
          this.audio?.explosionAt(pos.distanceTo(this.player.model.position));
        }
      };
      this.missileSystem = new MissileSystem(this.scene, fx);
    }

    this.flak = new FlakSystem(
      { spawn: this.effects.spawn.bind(this.effects), explosion: this.effects.explosion.bind(this.effects) },
      spec.era
    );
    this.bombSystem = new BombSystem(this.scene, {
      spawn: this.effects.spawn.bind(this.effects),
      explosion: this.effects.explosion.bind(this.effects)
    });
    this.buildAirfield(spec.era);

    this.player = this.addCombatant(spec, 0, getHandling() === 'arcade');
    const dynasty = loadDynasty();
    this.perks = dynastyPerks(dynasty);
    this.player.applyPerks(this.perks);
    this.callsign = familyCallsign(dynasty);
    if (hasUnlock(dynasty, 'nose-art') && founderOf(dynasty)) {
      this.paintNoseArt(dynasty!.surname, noseArtTallies(dynasty), founderOf(dynasty)!.side);
    }
    const airStart = mission?.script?.rules.airStart;
    if (mission && airStart) {
      // Some set pieces begin at the merge, not on the ramp.
      this.player.respawn(0, this.env.terrainHeight(0, 0) + airStart.aglM, 0, airStart.speedMs, -airStart.headingRad);
    } else if (mission) {
      // A career sortie starts where sorties start: on the strip or the deck.
      this.startGroundRoll();
    } else {
      const alt = this.env.terrainHeight(0, 0) + SPAWN_ALT[spec.era];
      this.player.respawn(0, alt, 0, spec.cruiseSpeedMs * 1.1, 0);
    }

    this.spawnWingman();
    if (mission) {
      this.missionState = 'running';
      this.setupMission(mission);
    } else {
      const opts = getSkirmishOptions();
      this.furball = opts.count >= 4;
      for (let i = 0; i < opts.count; i++) this.spawnSkirmishBandit();
      if (this.furball) this.spawnWingman(); // second pass fills the extra slots
    }

    try {
      this.bestStreak = Number(localStorage.getItem(`jets.best.${spec.era}`)) || 0;
    } catch { /* private browsing */ }

    this.hud = createHud(uiRoot, this.player.model, this.input);
    this.input.attach();
    this.input.throttle = this.groundRoll ? 0 : spec.propulsion.kind === 'jet' ? 0.85 : 0.8;
    if (isTouchDevice()) {
      this.touch = new TouchControls(uiRoot, this.input);
      this.input.touch = this.touch;
    }
  }

  private addCombatant(spec: AircraftSpec, side: number, arcade = false): Combatant {
    const isPlayer = this.combatants.length === 0;
    const c = new Combatant(this.nextId++, this.scene, spec, this.effects, side, arcade);
    // FCS pilot assists are for human hands only — they fight AI controllers.
    if (!isPlayer && c.model instanceof FlightModel) c.model.assists = false;
    this.combatants.push(c);
    this.trails.set(c, new WingTrails(
      this.scene,
      spec.era === 'modern' ? 0xf2f6fa : 0xe8e0c8,
      spec.era === 'modern' ? 0.34 : 0.28
    ));
    return c;
  }

  /** Enemy toughness and stores follow the difficulty setting. */
  private applyDifficulty(enemy: Combatant): void {
    const d = difficultyParams();
    enemy.maxHp = Math.max(2, Math.round(enemy.maxHp * d.hpMult));
    enemy.hp = enemy.maxHp;
    enemy.flares = d.flareCount;
    enemy.chaff = Math.min(enemy.chaff, d.flareCount);
  }

  // ---------------- Mission setup ----------------

  private setupMission(m: Mission): void {
    const modern = this.player.spec.era === 'modern';
    const enemyPool = enemyPoolFor(this.player.spec);
    const groundAtZone = this.env.terrainHeight(m.zone.x, m.zone.z);
    const zonePos = new THREE.Vector3(m.zone.x, groundAtZone, m.zone.z);
    const cruiseAlt = modern ? 1500 : 500;

    // Heritage: the dynasty's WWI ace earns the Viper a Richthofen-red tail.
    if (m.heritage && modern) {
      const fin = this.player.mesh.getObjectByName('fin') as THREE.Mesh | undefined;
      if (fin) (fin.material as THREE.MeshLambertMaterial).color.setHex(0xb02020);
    }

    if (m.script) {
      this.setupScript(m.script);
      return;
    }

    if (m.type === 'intercept') {
      // The raid: a pair of bombers boring toward the base, with escorts.
      const bomberSpec = modern ? BACKFIRE : GOTHA;
      const away = zonePos.clone().sub(this.player.model.position).normalize();
      const spawnDist = modern ? 9000 : 3800;
      for (let i = 0; i < 2; i++) {
        const b = this.addCombatant(bomberSpec, 1);
        const sx = m.zone.x + away.x * spawnDist + (Math.random() - 0.5) * 1200;
        const sz = m.zone.z + away.z * spawnDist + (Math.random() - 0.5) * 1200;
        b.respawn(sx, this.env.terrainHeight(sx, sz) + (modern ? 900 : 700) + i * 120, sz,
          bomberSpec.cruiseSpeedMs, 0);
        this.pilots.set(b, new StrikerPilot(zonePos.clone().setY(groundAtZone + 400), gunFor(bomberSpec), 0.4));
        this.applyDifficulty(b);
        this.raidBombers.add(b);
      }
      for (let i = 0; i < m.enemyCount; i++) {
        const spec = pickEnemy(enemyPool);
        const e = this.addCombatant(spec, 1);
        const sx = m.zone.x + away.x * (spawnDist + 700) + (Math.random() - 0.5) * 1800;
        const sz = m.zone.z + away.z * (spawnDist + 700) + (Math.random() - 0.5) * 1800;
        e.respawn(sx, this.env.terrainHeight(sx, sz) + (modern ? 1300 : 900), sz,
          spec.cruiseSpeedMs, 0);
        this.pilots.set(e, new AiPilot(gunFor(spec), difficultyParams().skill + Math.random() * 0.1));
        this.applyDifficulty(e);
      }
    } else {
      for (let i = 0; i < m.enemyCount; i++) {
        const spec = pickEnemy(enemyPool);
        const e = this.addCombatant(spec, 1);
        const ox = (Math.random() - 0.5) * 800, oz = (Math.random() - 0.5) * 800;
        e.respawn(m.zone.x + ox, groundAtZone + cruiseAlt + Math.random() * 300, m.zone.z + oz,
          spec.cruiseSpeedMs, Math.random() * Math.PI * 2);
        this.pilots.set(e, new AiPilot(gunFor(spec), difficultyParams().skill + Math.random() * 0.1));
        this.applyDifficulty(e);
      }
    }

    // The enemy ace flies as one of them — better, tougher, and marked.
    if (m.ace) {
      const aceBird = this.combatants.find(c => c.side === 1 && c.alive);
      if (aceBird) {
        this.aceCombatant = aceBird;
        this.pilots.set(aceBird, new AiPilot(gunFor(aceBird.spec), 0.95));
        aceBird.maxHp += 2;
        aceBird.hp = aceBird.maxHp;
        this.paintAce(aceBird);
        this.toast(`⚠ ${m.ace.name.toUpperCase()} IS AIRBORNE — ${m.ace.kills} KILLS`, 3200);
      }
    }

    if (m.type === 'balloon' && m.balloonAltM) {
      this.balloon = {
        mesh: this.buildBalloonMesh(),
        pos: new THREE.Vector3(m.zone.x, groundAtZone + m.balloonAltM, m.zone.z),
        hp: 8,
        alive: true
      };
      this.balloon.mesh.position.copy(this.balloon.pos);
      this.scene.add(this.balloon.mesh);
    }

    if (m.type === 'strike') {
      this.addGroundTarget('bunker', m.zone.x, m.zone.z);
      this.addGroundTarget('sam', m.zone.x + 900, m.zone.z - 700);
    }

    if (m.type === 'sead') {
      // A SAM ring: three sites spread around the zone. Kill them all.
      for (const [ox, oz] of [[0, 0], [1400, -900], [-1100, 1100]]) {
        this.addGroundTarget('sam', m.zone.x + ox, m.zone.z + oz);
      }
    }

    if (m.type === 'convoy') {
      // Four trucks crawling along a bearing; stop three before they escape the map.
      const dir = new THREE.Vector3(Math.sin(Math.random() * Math.PI * 2), 0, Math.cos(Math.random() * Math.PI * 2)).normalize();
      for (let i = 0; i < 4; i++) {
        const t = this.addGroundTarget('truck', m.zone.x - dir.x * i * 60, m.zone.z - dir.z * i * 60);
        t.vel = dir.clone().multiplyScalar(8);
      }
    }

    if (m.type === 'strafe') {
      // A machine-gun line dug in along the trenches.
      for (let i = 0; i < 4; i++) {
        this.addGroundTarget('mg', m.zone.x + (i - 1.5) * 130, m.zone.z + (i % 2) * 80);
      }
    }

    if (m.type === 'escort' && m.route) {
      const friendSpec = this.player.spec; // stand-in package until real models
      const friendAlt = modern ? 1400 : 450;
      const f = this.addCombatant(friendSpec, 0);
      f.respawn(-300, this.env.terrainHeight(-300, 200) + friendAlt, 200, friendSpec.cruiseSpeedMs * 0.95, 0);
      const route = m.route.map(w =>
        new THREE.Vector3(w.x, this.env.terrainHeight(w.x, w.z) + friendAlt, w.z));
      this.pilots.set(f, new RoutePilot(route, modern ? 0.8 : 0.7));
      this.escortee = f;
    }
  }

  // ---------------- Set-piece scripts ----------------

  /** Place a scripted mission's cast and start tracking its objectives. */
  private setupScript(script: MissionScript): void {
    this.script = script;
    this.tracker = new ObjectiveTracker(script.objectives);
    for (const g of script.ground) this.addGroundTarget(g.kind, g.x, g.z);
    for (const o of script.objectives) {
      if (o.kind === 'hard-deck') this.hardDeckAltM = o.altM;
      if (o.kind === 'gates') this.buildGateRings(o.id, o.gates, o.radiusM);
    }
    if (script.rules.gunsOnly) {
      for (const c of this.combatants) this.stripStores(c);
      this.selectedWeapon = 'gun';
    }
    for (const a of script.air) {
      if (a.afterObjective) this.pendingSpawns.push(a);
      else this.spawnGroup(a);
    }
  }

  /** Guns-only rules: nothing on the rails, nothing on the racks. */
  private stripStores(c: Combatant): void {
    c.missileCap = 0; c.bvrCap = 0; c.bombCap = 0;
    c.missiles = 0; c.bvrMissiles = 0; c.bombs = 0;
  }

  private spawnGroup(a: AirSpawn): void {
    const spec = aircraftById(a.aircraft);
    if (!spec) return;
    const training = !!this.script?.rules.training;
    const right = new THREE.Vector3(Math.cos(a.headingRad), 0, Math.sin(a.headingRad));
    const list = this.groups.get(a.group) ?? [];
    this.groups.set(a.group, list);
    for (let i = 0; i < a.count; i++) {
      const off = (i - (a.count - 1) / 2) * (a.spacingM ?? 300);
      const x = a.at.x + right.x * off, z = a.at.z + right.z * off;
      const c = this.addCombatant(spec, a.side);
      // Scripts give compass headings (clockwise from north); spawn() takes a yaw about +Y.
      c.respawn(x, this.env.terrainHeight(x, z) + a.aglM + i * 60, z, spec.cruiseSpeedMs, -a.headingRad);
      const skill = a.skill ?? difficultyParams().skill + Math.random() * 0.1;
      const b = a.behavior;
      if (b.kind === 'strike') {
        const dest = new THREE.Vector3(b.dest.x, this.env.terrainHeight(b.dest.x, b.dest.z) + 400, b.dest.z);
        this.pilots.set(c, new StrikerPilot(dest, gunFor(spec), skill));
        if (spec.id === 'backfire' || spec.id === 'gotha') this.raidBombers.add(c); // tail gunners
      } else if (b.kind === 'route') {
        const route = b.route.map(w => new THREE.Vector3(w.x, this.env.terrainHeight(w.x, w.z) + a.aglM, w.z));
        this.pilots.set(c, new RoutePilot(route, 0.8));
      } else {
        this.pilots.set(c, new AiPilot(gunFor(spec), skill));
      }
      // The range instructor flies a stock jet; real enemies follow the difficulty setting.
      if (a.side === 1 && !training) this.applyDifficulty(c);
      if (this.script?.rules.gunsOnly) this.stripStores(c);
      if (a.paint === 'aggressor') this.paintAggressor(c);
      this.resetTrail(c);
      list.push(c);
    }
  }

  /** Heritage: the family emblem under the cockpit, both sides. */
  private paintNoseArt(surname: string, tallies: number, founderSide: string): void {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    drawEmblem(canvas, surname, tallies, emblemColors(founderSide));
    const tex = new THREE.CanvasTexture(canvas);
    const modern = this.player.spec.era === 'modern';
    const size = modern ? 0.95 : 0.62;
    for (const side of [-1, 1]) {
      const decal = new THREE.Mesh(
        new THREE.PlaneGeometry(size, size),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true })
      );
      decal.position.set(side * (modern ? 0.66 : 0.49), modern ? 0.12 : 0.05, modern ? -2.7 : -1.5);
      decal.rotation.y = side * Math.PI / 2;
      decal.name = 'noseArt';
      this.player.mesh.add(decal);
    }
  }

  /** Aggressor squadron colours: desert tan with a dark fin. */
  private paintAggressor(c: Combatant): void {
    const tan = new THREE.Color(0x9a7b4f);
    c.mesh.traverse(obj => {
      const mat = (obj as THREE.Mesh).material as THREE.MeshLambertMaterial | undefined;
      if (!mat?.color || obj.name === 'abFlame' || obj.name === 'muzzleFlash') return;
      if (obj.name === 'fin') mat.color.setHex(0x4a3524);
      else mat.color.lerp(tan, 0.7);
    });
  }

  /** The course, drawn in the sky: one upright ring per gate. */
  private buildGateRings(id: string, gates: Array<{ x: number; z: number }>, radiusM: number): void {
    const rings: THREE.Mesh[] = [];
    gates.forEach((g, i) => {
      const prev = i === 0 ? { x: 0, z: 0 } : gates[i - 1];
      const r = Math.min(radiusM * 0.45, 140);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, 6, 6, 28),
        new THREE.MeshBasicMaterial({ color: 0xffc040, transparent: true, opacity: 0.35, fog: false })
      );
      ring.position.set(g.x, this.env.terrainHeight(g.x, g.z) + r * 0.75 + 30, g.z);
      ring.rotation.y = Math.atan2(g.x - prev.x, g.z - prev.z); // face down the course
      // A thin beacon above the ring so the next gate can be found from far off.
      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(5, 5, 1400, 6),
        new THREE.MeshBasicMaterial({ color: 0xffc040, transparent: true, opacity: 0.3, fog: false })
      );
      beam.position.y = r + 700;
      beam.name = 'gateBeam';
      ring.add(beam);
      this.scene.add(ring);
      rings.push(ring);
    });
    this.gateRings.push({ id, rings });
  }

  /** The world as the objective tracker sees it. */
  private objectiveWorld(): ObjectiveWorld {
    const p = this.player.model.position;
    const inFight = (g: string) => (this.groups.get(g) ?? []).filter(c => c.alive && !this.calledOut.has(c));
    return {
      timeS: this.missionTime,
      player: { x: p.x, z: p.z, altM: p.y, aglM: p.y - this.env.terrainHeight(p.x, p.z) },
      airborne: this.playerDown === 'flying' && !this.groundRoll,
      landed: this.playerDown === 'landed',
      groundAlive: (k: GroundKind) => this.groundTargets.filter(g => g.kind === k && g.alive).length,
      groundTotal: (k: GroundKind) => this.groundTargets.filter(g => g.kind === k).length,
      airAlive: g => inFight(g).length,
      airTotal: g => (this.groups.get(g) ?? []).length,
      airPositions: g => inFight(g).map(c => ({ x: c.model.position.x, z: c.model.position.z }))
    };
  }

  /** Scripted missions: objectives decide the outcome. */
  private evaluateScript(): void {
    const tracker = this.tracker!;
    const events = tracker.update(this.objectiveWorld());
    for (const ev of events) {
      if (ev.status === 'done') this.toast(`✔ ${ev.label.toUpperCase()}`, 2600);
      else if (ev.optional) this.toast(`BONUS LOST — ${ev.label}`, 2600);
    }

    // Scripted arrivals: groups waiting on an objective.
    const due = this.pendingSpawns.filter(a => tracker.isDone(a.afterObjective!));
    if (due.length) {
      this.pendingSpawns = this.pendingSpawns.filter(a => !due.includes(a));
      for (const a of due) this.spawnGroup(a);
      if (due.some(a => a.side === 1)) this.radio('OVERLORD: heads up — bandits airborne, coming your way.');
    }

    // The course: next gate bright, flown gates gone.
    for (const course of this.gateRings) {
      const next = tracker.gateIndex(course.id);
      course.rings.forEach((ring, i) => {
        ring.visible = i >= next;
        (ring.material as THREE.MeshBasicMaterial).opacity = i === next ? 0.95 : 0.3;
        const beam = ring.getObjectByName('gateBeam');
        if (beam) beam.visible = i === next;
      });
    }

    if (this.missionState !== 'running') return;
    if (tracker.state === 'complete' && !this.trainingDefeat) {
      this.missionState = 'complete';
      this.completeAnnounced = true;
      this.hud.clearCrash();
      this.hud.showCrash(this.playerDown === 'landed'
        ? '✔ MISSION COMPLETE — press Esc'
        : '✔ MISSION COMPLETE — land for the bonus, or press Esc');
      this.audio?.sting('victory');
    } else if (this.playerDown !== 'flying' || this.trainingDefeat) {
      this.missionState = 'failed';
    } else if (tracker.state === 'failed') {
      this.missionState = 'failed';
      const broke = events.find(e => e.status === 'failed' && !e.optional);
      const why = broke?.id && this.script!.objectives.find(o => o.id === broke.id)?.kind === 'hard-deck'
        ? 'KNOCK IT OFF — HARD DECK'
        : `FAILED: ${(broke?.label ?? 'objective').toUpperCase()}`;
      this.hud.showCrash(`✘ ${why} — press Esc`);
    }
  }

  /** Training rules: the kill is called, nobody is hurt. */
  private callKill(c: Combatant): void {
    this.calledOut.add(c);
    if (c === this.player) {
      this.trainingDefeat = true;
      this.hud.showCrash('✘ KNOCK IT OFF — he gunned you. Press Esc');
      this.radio('Range: guns kill on the student. Knock it off, knock it off.');
      this.audio?.sting('defeat');
      return;
    }
    // He rocks his wings and heads for the barn.
    this.pilots.set(c, new RoutePilot([new THREE.Vector3(0, c.model.position.y, -200)], 0.7));
    this.toast('GUNS, GUNS, GUNS — KILL CALLED', 2800);
    this.radio('Range: good kill, good kill. Knock it off — fight\'s over.');
  }

  /** Build and register a ground objective at (x, z), sitting on the terrain. */
  private addGroundTarget(kind: 'bunker' | 'sam' | 'truck' | 'mg', x: number, z: number) {
    const y = this.env.terrainHeight(x, z);
    const g = new THREE.Group();
    const lam = (color: number) => new THREE.MeshLambertMaterial({ color, flatShading: true });
    let hp = 6, aimY = 3;

    if (kind === 'bunker') {
      const base = new THREE.Mesh(new THREE.BoxGeometry(14, 5, 14), lam(0x777d72));
      base.position.y = 2.5;
      const top = new THREE.Mesh(new THREE.BoxGeometry(8, 3, 8), lam(0x62685e));
      top.position.y = 6.5;
      g.add(base, top);
      hp = 10; aimY = 4;
    } else if (kind === 'sam') {
      const base = new THREE.Mesh(new THREE.BoxGeometry(6, 2.5, 6), lam(0x5a6152));
      base.position.y = 1.25;
      const dish = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.5, 10), lam(0x8a9182));
      dish.rotation.z = Math.PI / 3;
      dish.position.y = 4;
      dish.name = 'samDish';
      g.add(base, dish);
      hp = 6; aimY = 3;
    } else if (kind === 'truck') {
      const bed = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.2, 6.5), lam(0x4f5a44));
      bed.position.y = 1.6;
      const cab = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.6, 1.8), lam(0x3e4836));
      cab.position.set(0, 1.3, -4);
      g.add(bed, cab);
      hp = 2; aimY = 1.5;
    } else {
      // mg post: sandbag ring + gun stub
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.8, 1.2, 8), lam(0x6a5c40));
      ring.position.y = 0.6;
      const gun = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 2.4), lam(0x333333));
      gun.position.set(0, 1.4, -0.8);
      gun.rotation.x = -0.3;
      g.add(ring, gun);
      hp = 3; aimY = 1;
    }

    g.position.set(x, y, z);
    this.scene.add(g);
    const target = {
      id: this.nextGroundId++,
      kind,
      mesh: g,
      pos: new THREE.Vector3(x, y + aimY, z),
      hp,
      alive: true,
      cooldown: 6 + Math.random() * 4
    } as FlightSession['groundTargets'][number];
    this.groundTargets.push(target);
    return target;
  }

  /** Home plate: a land strip, or the carrier when the theater is blue water. */
  private buildAirfield(era: 'wwi' | 'modern'): void {
    if (this.env.theater === 'ocean') {
      this.buildCarrier();
      return;
    }
    const y = this.env.terrainHeight(0, -200) + 0.4;
    const g = new THREE.Group();

    const strip = new THREE.Mesh(
      new THREE.PlaneGeometry(era === 'modern' ? 44 : 36, 1200),
      new THREE.MeshLambertMaterial({ color: era === 'modern' ? 0x3a3d40 : 0x6b6540 })
    );
    strip.rotation.x = -Math.PI / 2;
    strip.position.set(0, y, -200);
    g.add(strip);

    if (era === 'modern') {
      for (let z = -740; z <= 320; z += 90) {
        const dash = new THREE.Mesh(
          new THREE.PlaneGeometry(1.4, 30),
          new THREE.MeshLambertMaterial({ color: 0xcfd2ce })
        );
        dash.rotation.x = -Math.PI / 2;
        dash.position.set(0, y + 0.1, z);
        g.add(dash);
      }
    }

    // A pair of hangars off the western edge
    for (const z of [-380, -180]) {
      const hangar = new THREE.Mesh(
        new THREE.BoxGeometry(26, 9, 34),
        new THREE.MeshLambertMaterial({ color: era === 'modern' ? 0x5c625f : 0x5c4f38, flatShading: true })
      );
      hangar.position.set(-58, this.env.terrainHeight(-58, z) + 4.5, z);
      g.add(hangar);
    }

    this.scene.add(g);
    this.homeField = { xMin: -26, xMax: 26, zMin: -820, zMax: 420 };
  }

  /** The boat. Hull, deck, island — home plate in the ocean theater. */
  private buildCarrier(): void {
    const g = new THREE.Group();
    const deckY = 20;

    const hull = new THREE.Mesh(
      new THREE.BoxGeometry(34, 18, 300),
      new THREE.MeshLambertMaterial({ color: 0x5d646b, flatShading: true })
    );
    hull.position.y = deckY - 9.8;
    g.add(hull);

    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(46, 1.6, 312),
      new THREE.MeshLambertMaterial({ color: 0x3c4045, flatShading: true })
    );
    deck.position.y = deckY - 0.8;
    g.add(deck);

    // Centerline dashes
    for (let z = -140; z <= 140; z += 34) {
      const dash = new THREE.Mesh(
        new THREE.PlaneGeometry(1.2, 16),
        new THREE.MeshLambertMaterial({ color: 0xd8d8ce })
      );
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(0, deckY + 0.05, z);
      g.add(dash);
    }

    const island = new THREE.Mesh(
      new THREE.BoxGeometry(9, 16, 24),
      new THREE.MeshLambertMaterial({ color: 0x51575d, flatShading: true })
    );
    island.position.set(19, deckY + 8, 42);
    g.add(island);

    g.position.set(0, 0, -200);
    this.scene.add(g);

    this.homeDeckY = deckY;
    this.homeField = { xMin: -23, xMax: 23, zMin: -356, zMax: -44 };
  }

  /**
   * Ground height including the carrier deck (player physics only).
   * The deck only counts near deck height — below that you're alongside
   * the hull, not on the roof.
   */
  private groundHeightAt(x: number, z: number, y = Infinity): number {
    const g = this.env.terrainHeight(x, z);
    const f = this.homeField;
    if (this.homeDeckY !== null && f && y > this.homeDeckY - 2
      && x > f.xMin && x < f.xMax && z > f.zMin && z < f.zMax) {
      return Math.max(g, this.homeDeckY);
    }
    return g;
  }

  // ---------------- Takeoff ----------------

  private rotateSpeed(): number {
    const id = this.player.spec.id;
    if (this.player.spec.era === 'modern') {
      return id === 'f14' || id === 'f22' ? 86 : 72; // the heavies fly later
    }
    return this.player.spec.cruiseSpeedMs * 0.75;
  }

  /** Park on the strip (or the cat) and hand the throttle to the pilot. */
  private startGroundRoll(): void {
    const onCarrier = this.homeDeckY !== null;
    const z0 = onCarrier ? -70 : 380;
    const y = this.groundHeightAt(0, z0) + 1.5;
    this.player.model.spawn(0, y, z0, 0, 0);
    this.groundRoll = true;
    this.groundSpeed = 0;
    const rotKts = Math.round(this.rotateSpeed() * 1.94384);
    this.toast(
      onCarrier ? `ON THE CAT — burner up, rotate at ${rotKts} kt`
        : this.player.spec.era === 'modern' ? `CLEARED FOR TAKEOFF — rotate at ${rotKts} kt`
        : 'CLEARED FOR TAKEOFF — full throttle, ease back when she\'s light',
      4500
    );
  }

  /**
   * Kinematic ground roll: thrust vs rolling drag along the strip, level
   * attitude, nosewheel steering on the rudder. The flight model takes
   * over at rotation (or at the end of the deck, ready or not).
   */
  private stepGroundRoll(dt: number): void {
    const m = this.player.model;
    const c = m.controls;
    const spec = this.player.spec;
    const prop = spec.propulsion;
    const onCarrier = this.homeDeckY !== null;

    let thrust = prop.kind === 'jet'
      ? (c.afterburner ? prop.abThrustN : prop.milThrustN * c.throttle)
      : prop.maxStaticThrustN * c.throttle;
    if (onCarrier && this.groundSpeed < 65) thrust += spec.massKg * 9; // the cat stroke

    const rolling = 0.03 * spec.massKg * 9.81;
    const aeroDrag = 0.5 * 1.225 * this.groundSpeed * this.groundSpeed * spec.wingAreaM2 * 0.06;
    this.groundSpeed = Math.max(0, this.groundSpeed + ((thrust - rolling - aeroDrag) / spec.massKg) * dt);

    // Level attitude; rudder steers the nosewheel once rolling.
    const e = new THREE.Euler().setFromQuaternion(m.quaternion, 'YXZ');
    e.y += -c.yaw * 0.25 * dt * Math.min(this.groundSpeed / 10, 1);
    m.quaternion.setFromEuler(new THREE.Euler(0, e.y, 0, 'YXZ'));
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(m.quaternion);
    m.velocity.copy(fwd).multiplyScalar(this.groundSpeed);
    m.position.addScaledVector(m.velocity, dt);
    m.position.y = this.groundHeightAt(m.position.x, m.position.z) + 1.5;

    // Keep the HUD honest while the session owns the physics.
    const sample = (m as unknown as { lastSample: { speedMs: number; altitudeM: number; headingRad: number } }).lastSample;
    sample.speedMs = this.groundSpeed;
    sample.altitudeM = m.position.y;
    sample.headingRad = Math.atan2(fwd.x, -fwd.z);

    const vRot = this.rotateSpeed();
    if (this.groundSpeed > vRot && c.pitch > 0.15) {
      this.liftOff();
      return;
    }
    const f = this.homeField;
    if (f) {
      const off = m.position.x < f.xMin || m.position.x > f.xMax || m.position.z < f.zMin || m.position.z > f.zMax;
      if (off) {
        // End of the pavement. Fast enough and you fly; too slow and the
        // flight model inherits the problem — the sea is very patient.
        this.groundRoll = false;
        if (this.groundSpeed > vRot * 0.85) this.liftOff();
      }
    }
  }

  private liftOff(): void {
    this.groundRoll = false;
    this.player.model.velocity.y = 3;
    this.toast('AIRBORNE', 2000);
  }

  /** Ground fire while over defended territory (career missions only). */
  private updateFlak(dt: number): void {
    const p = this.player.model.position;
    let active = false;
    if (this.mission && this.missionState === 'running' && this.playerDown === 'flying') {
      const agl = p.y - this.env.terrainHeight(p.x, p.z);
      if (agl < 2600) {
        if (this.player.spec.era === 'wwi') {
          // Archie lives around the objective — enemy territory.
          const m = this.mission;
          active = Math.hypot(p.x - m.zone.x, p.z - m.zone.z) < 2600;
        } else {
          // Modern AAA rings every live ground objective.
          for (const site of this.groundTargets) {
            if (site.alive && Math.hypot(p.x - site.pos.x, p.z - site.pos.z) < 2400) active = true;
          }
        }
      }
    }
    const burstDist = this.flak.update(
      dt, active,
      { position: this.player.model.position, velocity: this.player.model.velocity },
      dmg => this.onCombatantHit(this.player, dmg, -1)
    );
    if (burstDist !== null) this.audio?.explosionAt(burstDist);
  }

  private buildBalloonMesh(): THREE.Group {
    const g = new THREE.Group();
    const envelope = new THREE.Mesh(
      new THREE.SphereGeometry(9, 12, 10),
      new THREE.MeshLambertMaterial({ color: 0xb8b090, flatShading: true })
    );
    envelope.scale.set(1, 0.75, 1.4);
    g.add(envelope);
    const basket = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 1.2, 1.6),
      new THREE.MeshLambertMaterial({ color: 0x4a3b28 })
    );
    basket.position.y = -10;
    g.add(basket);
    return g;
  }

  private noteAceDown(c: Combatant): void {
    if (c !== this.aceCombatant || this.aceKilled || !this.mission?.ace) return;
    this.aceKilled = true;
    this.toast(`★ ${this.mission.ace.name.toUpperCase()} GOES DOWN ★`, 3600);
    this.audio?.sting('ace');
  }

  /** The ace wears his colors: all-red in 1917, red fins in 2026. */
  private paintAce(c: Combatant): void {
    const red = new THREE.Color(0xb02020);
    if (c.spec.era === 'wwi') {
      c.mesh.traverse(obj => {
        const mesh = obj as THREE.Mesh;
        const mat = mesh.material as THREE.MeshLambertMaterial | undefined;
        if (mat?.color) mat.color.lerp(red, 0.7);
      });
    } else {
      c.mesh.traverse(obj => {
        if (obj.name !== 'fin') return;
        const mat = (obj as THREE.Mesh).material as THREE.MeshLambertMaterial | undefined;
        if (mat?.color) mat.color.setHex(0xb02020);
      });
    }
  }

  /** A wingman on your wing, in every fight. Same mount as yours. */
  private spawnWingman(): void {
    if (this.mission?.script?.rules.wingmen === false) return; // a single-ship show
    const spec = this.player.spec;
    if (!this.wingman) {
      this.wingman = this.addCombatant(spec, 0);
      this.pilots.set(this.wingman, new WingmanPilot(gunFor(spec), this.player.model, this.mission?.wingman?.skill ?? 0.75));
    }
    const p = this.player.model.position;
    const off = new THREE.Vector3(70, 12, 90).applyQuaternion(this.player.model.quaternion);
    this.wingman.respawn(p.x + off.x, Math.max(p.y + off.y, this.env.terrainHeight(p.x + off.x, p.z + off.z) + 200),
      p.z + off.z, spec.cruiseSpeedMs * 1.1, this.player.model.sample.headingRad);
    this.resetTrail(this.wingman);

    // A healthy squadron sends a second man — left side of the formation.
    if (this.mission?.wingman2 || this.furball) {
      if (!this.wingman2) {
        this.wingman2 = this.addCombatant(spec, 0);
        this.pilots.set(this.wingman2, new WingmanPilot(gunFor(spec), this.player.model, this.mission?.wingman2?.skill ?? 0.7, -1));
      }
      const off2 = new THREE.Vector3(-70, 12, 90).applyQuaternion(this.player.model.quaternion);
      this.wingman2.respawn(p.x + off2.x, Math.max(p.y + off2.y, this.env.terrainHeight(p.x + off2.x, p.z + off2.z) + 220),
        p.z + off2.z, spec.cruiseSpeedMs * 1.1, this.player.model.sample.headingRad);
      this.resetTrail(this.wingman2);
    }

    // The furball fills a third slot, trailing right.
    if (this.furball) {
      if (!this.wingman3) {
        this.wingman3 = this.addCombatant(spec, 0);
        this.pilots.set(this.wingman3, new WingmanPilot(gunFor(spec), this.player.model, 0.7, 1));
      }
      const off3 = new THREE.Vector3(130, 24, 170).applyQuaternion(this.player.model.quaternion);
      this.wingman3.respawn(p.x + off3.x, Math.max(p.y + off3.y, this.env.terrainHeight(p.x + off3.x, p.z + off3.z) + 240),
        p.z + off3.z, spec.cruiseSpeedMs * 1.1, this.player.model.sample.headingRad);
      this.resetTrail(this.wingman3);
    }
  }

  private resetTrail(c: Combatant): void {
    this.trails.get(c)?.reset(c.model, c.spec.wingSpanM / 2);
  }

  private spawnSkirmishBandit(existing?: Combatant): void {
    const spec = skirmishBanditFor(this.player.spec);
    let bandit = existing;
    if (!bandit) {
      bandit = this.addCombatant(spec, 1);
      this.pilots.set(bandit, new AiPilot(gunFor(spec), difficultyParams().skill));
    }
    const dist = spec.era === 'modern' ? 4000 : 1200;
    const p = this.player.model.position;
    const bearing = Math.random() * Math.PI * 2;
    const x = p.x + Math.sin(bearing) * dist;
    const z = p.z - Math.cos(bearing) * dist;
    const alt = Math.max(p.y + (Math.random() - 0.3) * 400, this.env.terrainHeight(x, z) + 400);
    bandit.respawn(x, alt, z, spec.cruiseSpeedMs, Math.random() * Math.PI * 2);
    this.resetTrail(bandit);
    this.applyDifficulty(bandit);
  }

  private respawnAll(): void {
    const alt = this.env.terrainHeight(0, 0) + SPAWN_ALT[this.player.spec.era];
    this.player.respawn(0, alt, 0, this.player.spec.cruiseSpeedMs * 1.1, 0);
    this.playerDown = 'flying';
    this.spawnWingman();
    if (!this.mission) {
      for (const c of this.combatants) {
        if (c.side === 1) this.spawnSkirmishBandit(c);
      }
      this.respawnTimers.clear();
    }
  }

  getResult(): SessionResult {
    const training = !!this.script?.rules.training;
    return {
      objectives: this.tracker?.report(),
      training,
      kills: training ? 0 : this.kills,
      survived: this.playerDown === 'flying' || this.playerDown === 'landed',
      missionComplete: this.mission ? this.missionState === 'complete' : null,
      wingmanKills: this.wingmanKills,
      wingmanLost: !!this.wingman && !this.wingman.alive,
      wingman2Kills: this.wingman2Kills,
      wingman2Lost: !!this.wingman2 && !this.wingman2.alive,
      aceKilled: this.aceKilled,
      landed: this.playerDown === 'landed'
    };
  }

  resize(w: number, h: number): void {
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.hud.resize();
    this.drawHud(); // resizing clears the canvas, and a paused session draws no frames
  }

  // ---------------- Frame update ----------------

  update(dt: number): boolean {
    if (this.input.menuRequested) {
      this.input.menuRequested = false;
      return false;
    }
    if (this.input.cameraToggleRequested) {
      this.input.cameraToggleRequested = false;
      this.cameraMode = this.cameraMode === 'cockpit' ? 'chase' : this.cameraMode === 'chase' ? 'flyby' : 'cockpit';
    }
    if (this.input.respawnRequested) {
      this.input.respawnRequested = false;
      // In a career mission, death is final — no mid-mission respawns.
      if (!this.mission) {
        this.hud.clearCrash();
        this.respawnAll();
      }
    }
    if (this.input.muteToggleRequested) {
      this.input.muteToggleRequested = false;
      this.audio?.toggleMute();
    }
    if (this.input.blackBoxRequested) {
      this.input.blackBoxRequested = false;
      this.dumpBlackBox();
    }
    if (this.input.wingmanOrderRequested) {
      this.input.wingmanOrderRequested = false;
      const wp = this.wingman ? this.pilots.get(this.wingman) : null;
      if (wp instanceof WingmanPilot) {
        wp.mode = wp.mode === 'engage' ? 'cover' : 'engage';
        const wp2 = this.wingman2 ? this.pilots.get(this.wingman2) : null;
        if (wp2 instanceof WingmanPilot) wp2.mode = wp.mode;
        this.toast(wp.mode === 'engage' ? 'WINGMEN: ENGAGE — cleared to hunt' : 'WINGMEN: COVER — on your wing', 1800);
      }
    }
    if (this.input.pauseRequested) {
      this.input.pauseRequested = false;
      this.paused = !this.paused;
      this.toast(this.paused ? '⏸ PAUSED — P to resume' : '▶ RESUMED', this.paused ? 60000 : 1200);
    }
    if (this.paused) {
      this.renderer.render(this.scene, this.camera);
      return true;
    }
    this.recordBlackBox(dt);
    // Kill cam: the world slows while the camera orbits the victim.
    if (this.killCam) {
      this.killCam.t -= dt;
      if (this.killCam.t <= 0) this.killCam = null;
      else dt *= 0.35;
    }

    this.updateArcadeResupply(dt);
    this.handleWeaponInputs(dt);

    if (this.playerDown === 'flying') this.input.update(this.player.model.controls, dt);

    this.accumulator += Math.min(dt, 0.1);
    while (this.accumulator >= PHYSICS_DT) {
      this.stepPhysics(PHYSICS_DT);
      this.accumulator -= PHYSICS_DT;
    }

    // Skirmish lifecycle: dead bandits respawn after 7s, a lost wingman
    // rejoins after 15s.
    if (!this.mission) {
      for (const c of this.combatants) {
        if (c === this.player || c.alive) { this.respawnTimers.delete(c); continue; }
        const friendly = c === this.wingman || c === this.wingman2 || c === this.wingman3;
        const t = (this.respawnTimers.get(c) ?? (friendly ? 15 : 7)) - dt;
        if (t <= 0) {
          this.respawnTimers.delete(c);
          if (friendly) this.spawnWingman();
          else this.spawnSkirmishBandit(c);
        } else {
          this.respawnTimers.set(c, t);
        }
      }
    }

    this.missionTime += dt;
    this.updateFlak(dt);
    this.updateRadio(dt);
    const stateBefore = this.missionState;
    this.evaluateMission();
    if (stateBefore === 'running' && this.missionState === 'failed') this.audio?.sting('defeat');

    for (const c of this.combatants) c.updateEffects(dt);
    for (const [c, tr] of this.trails) {
      tr.update(dt, c.model, c.spec.wingSpanM / 2, c.alive && trailActive(c.model) && !this.groundRoll);
    }
    this.effects.update(dt);

    // Visual sync
    for (const c of this.combatants) {
      c.mesh.position.copy(c.model.position);
      c.mesh.quaternion.copy(c.model.quaternion);
      const ab = c.mesh.getObjectByName('abFlame');
      if (ab) ab.visible = c.model.controls.afterburner && c.alive;
      const prop = c.mesh.getObjectByName('propDisc');
      const blipped = c.spec.blipSwitch && c.model.controls.brake;
      if (prop) prop.rotation.z += dt * 40 * (blipped ? 0.05 : c.model.controls.throttle);

      const flash = c.mesh.getObjectByName('muzzleFlash') as THREE.Sprite | undefined;
      if (flash) {
        const firing = c === this.player
          ? this.playerDown === 'flying' && this.input.firing && this.selectedWeapon === 'gun' && c.gun.ammo > 0
          : !!this.pilots.get(c)?.wantsFire && c.alive && c.gun.ammo > 0;
        flash.visible = firing && Math.random() > 0.35;
        if (flash.visible) flash.scale.setScalar(1.2 + Math.random() * 1.2);
      }

      // Tomcat swing wings follow airspeed
      if (c.spec.id === 'f14') {
        const sweep = THREE.MathUtils.clamp((c.model.sample.speedMs - 130) / 170, 0, 1) * 0.55;
        const L = c.mesh.getObjectByName('swingL');
        const R = c.mesh.getObjectByName('swingR');
        if (L) L.rotation.y = sweep;
        if (R) R.rotation.y = -sweep;
      }
    }

    // Player gear: out for the roll, the pattern, and the deck.
    {
      const gear = this.player.mesh.getObjectByName('gear');
      if (gear) {
        const agl = this.player.model.position.y - this.env.terrainHeight(this.player.model.position.x, this.player.model.position.z);
        gear.visible = this.groundRoll || this.playerDown === 'landed'
          || (agl < 250 && this.player.model.sample.speedMs < 130);
      }
    }

    this.updateCamera(dt);
    this.touch?.sync();

    if (this.audio) {
      const pc = this.player.model.controls;
      const alive = this.playerDown === 'flying';
      this.audio.update(dt, {
        era: this.player.spec.era,
        throttle: alive ? pc.throttle : 0,
        speedMs: this.player.model.sample.speedMs,
        afterburner: pc.afterburner && alive,
        firingGun: alive && this.input.firing && this.selectedWeapon === 'gun' && this.player.gun.ammo > 0,
        gunRateHz: this.player.gun.spec.rateHz,
        growl: this.player.missileSpec && this.selectedWeapon === 'msl'
          ? (this.lockedTarget ? 'lock' : 'seek')
          : 'off',
        inbound: !!this.missileSystem?.inboundFor(this.player.id),
        rwr: this.rwrAudio(),
        combat: (() => {
          const near = this.pickTarget(this.player);
          if (!near || this.playerDown !== 'flying') return 0;
          const d = near.model.position.distanceTo(this.player.model.position);
          return THREE.MathUtils.clamp(1 - d / 4500, 0, 1);
        })()
      });
    }

    this.drawHud();
    this.renderer.render(this.scene, this.camera);
    return true;
  }

  private drawHud(): void {
    const p = this.player.model.position;
    const agl = p.y - this.env.terrainHeight(p.x, p.z);
    this.hud.update(agl, this.cameraMode === 'cockpit', this.combatInfo());
  }

  // ---------------- Toasts ----------------

  private toastEl: HTMLElement | null = null;

  private toast(text: string, ms = 2200): void {
    this.toastEl?.remove();
    const el = document.createElement('div');
    el.className = 'kill-toast';
    el.textContent = text;
    document.getElementById('ui')?.appendChild(el);
    this.toastEl = el;
    setTimeout(() => { if (this.toastEl === el) { el.remove(); this.toastEl = null; } }, ms);
  }

  private announceKill(): void {
    const wwi = this.player.spec.era === 'wwi';
    const lines = wwi
      ? ['VICTORY!', 'HE GOES DOWN!', 'GOT HIM!']
      : ['SPLASH ONE!', 'GOOD KILL!', 'BANDIT DOWN!'];
    this.toast(lines[Math.min(lines.length - 1, Math.floor(Math.random() * lines.length))]);
    if (this.kills > this.bestStreak) {
      this.bestStreak = this.kills;
      try { localStorage.setItem(`jets.best.${this.player.spec.era}`, String(this.bestStreak)); } catch { /* ok */ }
    }
  }

  // ---------------- Black box ----------------

  private recordBlackBox(dt: number): void {
    this.blackBoxTimer -= dt;
    if (this.blackBoxTimer > 0) return;
    this.blackBoxTimer = 0.1;
    const m = this.player.model;
    const s = m.sample;
    // Raw gamepad axes: catches drift from an idle controller silently
    // overriding the keyboard.
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads && Array.from(pads).find(p => p && p.connected);
    this.blackBox.push({
      pad: pad ? pad.axes.slice(0, 4).map(a => +a.toFixed(2)) : null,
      t: +performance.now().toFixed(0),
      inP: +m.controls.pitch.toFixed(2),
      inR: +m.controls.roll.toFixed(2),
      inY: +m.controls.yaw.toFixed(2),
      thr: +m.controls.throttle.toFixed(2),
      bank: Math.round(s.bankRad * 57.3),
      pitch: Math.round(s.pitchRad * 57.3),
      hdg: Math.round(((s.headingRad * 57.3) + 360) % 360),
      g: +s.gLoad.toFixed(1),
      aoa: +(s.alphaRad * 57.3).toFixed(1),
      beta: +(s.betaRad * 57.3).toFixed(1),
      spd: Math.round(s.speedMs),
      alt: Math.round(s.altitudeM),
      cam: this.cameraMode
    });
    if (this.blackBox.length > 300) this.blackBox.shift();
  }

  private dumpBlackBox(): void {
    const pads = navigator.getGamepads ? Array.from(navigator.getGamepads()).filter(p => p && p.connected) : [];
    const dump = {
      build: typeof __BUILD_TIME__ !== 'undefined' ? __BUILD_TIME__ : 'dev',
      aircraft: this.player.spec.id,
      handling: getHandling(),
      mouseFly: this.input.mouseFly,
      touch: !!this.touch,
      gamepads: pads.map(p => ({ id: p!.id, axes: p!.axes.map(a => +a.toFixed(3)) })),
      samples: this.blackBox
    };
    const text = JSON.stringify(dump);
    void navigator.clipboard?.writeText(text).catch(() => undefined);
    const blob = new Blob([text], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'flight-data.json';
    a.click();
    URL.revokeObjectURL(a.href);
    const note = document.createElement('div');
    note.className = 'crash-banner';
    note.style.borderColor = '#7ec8ff';
    note.style.color = '#7ec8ff';
    note.textContent = 'FLIGHT DATA SAVED (copied + downloaded) — paste it to Claude';
    document.getElementById('ui')?.appendChild(note);
    setTimeout(() => note.remove(), 3500);
  }

  /** Arcade mode: belts refill off-trigger, missiles and flares restock slowly.
   *  Sim mode carries what it carries. */
  private updateArcadeResupply(dt: number): void {
    if (getHandling() !== 'arcade' || this.playerDown !== 'flying') return;

    const firingGun = this.input.firing && this.selectedWeapon === 'gun';
    this.gunRegenDelay = firingGun ? 1.2 : Math.max(0, this.gunRegenDelay - dt);
    if (!firingGun && this.gunRegenDelay <= 0) {
      this.player.gun.regenerate(dt, (this.player.spec.era === 'modern' ? 35 : 12) * this.perks.gunRegenMult);
    }

    const p = this.player;
    if (p.missileSpec && p.missiles < p.missileCap) {
      this.missileRegenTimer -= dt;
      if (this.missileRegenTimer <= 0) {
        this.missileRegenTimer = 20;
        p.missiles++;
      }
    }
    if (p.bvrSpec && p.bvrMissiles < p.bvrCap) {
      this.bvrRegenTimer -= dt;
      if (this.bvrRegenTimer <= 0) {
        this.bvrRegenTimer = 30;
        p.bvrMissiles++;
      }
    }
    if (p.bombs < p.bombCap) {
      this.bombRegenTimer -= dt;
      if (this.bombRegenTimer <= 0) {
        this.bombRegenTimer = 25;
        p.bombs++;
      }
    }
    if (p.missileSpec && (p.flares < p.decoyCap || p.chaff < p.decoyCap)) {
      this.flareRegenTimer -= dt;
      if (this.flareRegenTimer <= 0) {
        this.flareRegenTimer = 6;
        if (p.flares < p.decoyCap) p.flares++;
        if (p.chaff < p.decoyCap) p.chaff++;
      }
    }
  }

  // ---------------- Modern weapons ----------------

  private handleWeaponInputs(dt: number): void {
    this.launchCooldown -= dt;
    this.flareCooldown -= dt;

    if (this.input.weaponToggleRequested) {
      this.input.weaponToggleRequested = false;
      const order: Array<FlightSession['selectedWeapon']> = this.script?.rules.gunsOnly ? ['gun']
        : this.player.missileSpec ? ['gun', 'msl', 'bvr', 'bomb']
        : ['gun', 'bomb'];
      this.selectedWeapon = order[(order.indexOf(this.selectedWeapon) + 1) % order.length];
      this.lockedTarget = null;
    }
    if (this.input.lockRequested) {
      this.input.lockRequested = false;
      this.tryLock();
    }
    if (this.input.flareRequested) {
      this.input.flareRequested = false;
      if (this.missileSystem && this.flareCooldown <= 0 && this.playerDown === 'flying') {
        this.flareCooldown = 0.25;
        if (this.player.flares > 0) {
          this.player.flares--;
          this.missileSystem.dropFlare(this.player.id, this.player.model.position, this.player.model.velocity, 'flare');
        }
        if (this.player.chaff > 0) {
          this.player.chaff--;
          this.missileSystem.dropFlare(this.player.id, this.player.model.position, this.player.model.velocity, 'chaff');
        }
      }
    }

    // Maintain / drop the lock (radar shots hold lock much farther out)
    // A radar lock lives inside the antenna gimbal: turn the target past it
    // and the lock breaks — along with any missile still riding the radar.
    const bvrSel = this.selectedWeapon === 'bvr';
    const lockRange = bvrSel ? (this.player.bvrSpec?.lockRangeM ?? 16000) * 1.05 : 9000;
    const lockCone = bvrSel ? (radarFor(this.player.spec.id)?.gimbalRad ?? 1.0) : 1.0;
    if (this.lockedTarget && (!this.lockedTarget.alive || !this.inSeekerEnvelope(this.lockedTarget, lockCone, lockRange))) {
      this.lockedTarget = null;
    }
    // Missiles want a lock — grab one automatically when selected
    if ((this.selectedWeapon === 'msl' || this.selectedWeapon === 'bvr') && !this.lockedTarget) this.tryLock();

    // Trigger edge: launch a missile
    const firing = this.playerDown === 'flying' && this.input.firing;

    // Pickle: bombs come off the rack while the trigger is held.
    this.bombCooldown -= dt;
    if (this.selectedWeapon === 'bomb' && firing && this.bombCooldown <= 0
      && this.player.bombs > 0 && !this.groundRoll) {
      this.bombCooldown = 0.45;
      this.player.bombs--;
      const m = this.player.model;
      const bay = new THREE.Vector3(0, -1.6, 0).applyQuaternion(m.quaternion).add(m.position);
      this.bombSystem.drop(this.player.id, bay, m.velocity);
      this.audio?.launch();
    }

    if (firing && !this.prevFiring && (this.selectedWeapon === 'msl' || this.selectedWeapon === 'bvr') && this.missileSystem) {
      const bvr = this.selectedWeapon === 'bvr';
      const spec = bvr ? this.player.bvrSpec : this.player.missileSpec;
      const count = bvr ? this.player.bvrMissiles : this.player.missiles;
      if (this.lockedTarget && spec && count > 0 && this.launchCooldown <= 0) {
        this.launchCooldown = 1.0;
        if (bvr) this.player.bvrMissiles--; else this.player.missiles--;
        const m = this.player.model;
        const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(m.quaternion);
        this.missileSystem.launch(spec, this.player.id,
          m.position.clone().addScaledVector(fwd, 3), fwd, m.velocity, this.lockedTarget.id);
        this.audio?.launch();
      }
    }
    this.prevFiring = firing;
  }

  private inSeekerEnvelope(target: Combatant, coneRad: number, rangeM: number): boolean {
    const m = this.player.model;
    const to = target.model.position.clone().sub(m.position);
    const dist = to.length();
    if (dist > rangeM) return false;
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(m.quaternion);
    return to.normalize().dot(fwd) > Math.cos(coneRad);
  }

  private tryLock(): void {
    const spec: MissileSpec | null = this.selectedWeapon === 'bvr' ? this.player.bvrSpec : this.player.missileSpec;
    if (!spec) return;
    let best: Combatant | null = null;
    let bestD = Infinity;
    for (const c of this.combatants) {
      if (!c.alive || c.side === this.player.side || this.calledOut.has(c)) continue;
      if (!this.inSeekerEnvelope(c, Math.min(spec.seekerConeRad * 0.7, 0.5), spec.lockRangeM)) continue;
      const d = c.model.position.distanceToSquared(this.player.model.position);
      if (d < bestD) { bestD = d; best = c; }
    }
    this.lockedTarget = best;
  }

  /** Enemy jets shoot back and defend themselves. */
  private updateAiWeapons(dt: number): void {
    if (!this.missileSystem) return;
    const inboundByTarget = new Map<number, MissileView[]>();
    for (const v of this.missileSystem.views()) {
      if (v.phase === 'lost' || v.phase === 'decoyed') continue;
      const list = inboundByTarget.get(v.targetId);
      if (list) list.push(v); else inboundByTarget.set(v.targetId, [v]);
    }
    for (const c of this.combatants) {
      if (c === this.player || !c.alive || !c.missileSpec) continue;

      // Launch when in the envelope, on a human-ish cadence
      const cd = (this.aiMissileCooldown.get(c) ?? 3) - dt;
      this.aiMissileCooldown.set(c, cd);
      const target = this.pickTarget(c);
      if (cd <= 0 && target && c.missiles > 0) {
        const to = target.model.position.clone().sub(c.model.position);
        const dist = to.length();
        const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(c.model.quaternion);
        const angle = Math.acos(THREE.MathUtils.clamp(to.normalize().dot(fwd), -1, 1));
        // Stealth: the Raptor's return shrinks everyone's engagement basket.
        const stealth = this.signatureOf(target);
        // A radar shot needs a radar lock — no lock, no launch.
        const bvrShot = c.bvrSpec && c.bvrMissiles > 0 && dist > 4500 * stealth && dist < 9500 * stealth && angle < 0.25
          && this.aiRadarLock(c) === target;
        const irShot = dist > 1200 && dist < 5500 && angle < 0.35 && c.missiles > 0;
        if (bvrShot || irShot) {
          const spec = bvrShot ? c.bvrSpec! : c.missileSpec;
          if (bvrShot) c.bvrMissiles--; else c.missiles--;
          const [cadMin, cadMax] = difficultyParams().missileCadence;
          this.aiMissileCooldown.set(c, cadMin + Math.random() * (cadMax - cadMin));
          this.missileSystem.launch(spec, c.id,
            c.model.position.clone().addScaledVector(fwd, 3), fwd, c.model.velocity, target.id);
          if (c.model.position.distanceTo(this.player.model.position) < 4000) this.audio?.launch();
        }
      }

      // Countermeasures in discrete bursts with a real cooldown, matched to
      // the threat: chaff for a radar missile, flares for a heat seeker.
      const inbound = inboundByTarget.get(c.id);
      const radarInbound = !!inbound?.some(v => v.spec.seeker === 'radar');
      const irInbound = !!inbound?.some(v => v.spec.seeker === 'ir');
      const fcd = (this.aiFlareCooldown.get(c) ?? 0) - dt;
      this.aiFlareCooldown.set(c, fcd);
      if (fcd <= 0 && ((irInbound && c.flares > 0) || (radarInbound && c.chaff > 0))) {
        this.aiFlareCooldown.set(c, difficultyParams().flareBurstCooldown);
        for (let i = 0; i < 2; i++) {
          if (irInbound && c.flares > 0) {
            c.flares--;
            this.missileSystem.dropFlare(c.id, c.model.position, c.model.velocity, 'flare');
          }
          if (radarInbound && c.chaff > 0) {
            c.chaff--;
            this.missileSystem.dropFlare(c.id, c.model.position, c.model.velocity, 'chaff');
          }
        }
      }

      // What the pilot knows: his RWR sees a radar missile that is being
      // illuminated or has gone active; a heat seeker he only sees up close.
      const pilot = this.pilots.get(c);
      if (pilot && 'missileThreat' in pilot) {
        let threat: THREE.Vector3 | null = null;
        let nearest = Infinity;
        for (const v of inbound ?? []) {
          const d = v.position.distanceTo(c.model.position);
          const known = v.spec.seeker === 'radar'
            ? (v.phase === 'illuminated' || v.phase === 'active') && d < 9000
            : d < 2200;
          if (known && d < nearest) { nearest = d; threat = v.position; }
        }
        pilot.missileThreat = threat;
      }
    }
  }

  /**
   * Is `ownerId`'s radar still on `targetId`? Semi-active missiles need this
   * all the way in; active ones until their own seeker wakes up.
   */
  private radarSupport = (ownerId: number, targetId: number): boolean => {
    const target = this.combatants.find(c => c.id === targetId);
    if (!target?.alive) return false;
    if (ownerId === this.player.id) {
      return this.playerDown === 'flying' && this.lockedTarget === target && this.selectedWeapon === 'bvr';
    }
    const site = this.groundTargets.find(g => g.id === ownerId);
    if (site) return this.samTracks(site, target);
    const owner = this.combatants.find(c => c.id === ownerId);
    if (!owner?.alive || !owner.bvrSpec) return false;
    return this.aiRadarLock(owner) === target;
  };

  /** The aircraft an AI jet's radar is locked onto right now, if any. */
  private aiRadarLock(c: Combatant): Combatant | null {
    const radar = radarFor(c.spec.id);
    if (!radar?.canLock || !c.bvrSpec || !c.alive) return null;
    const target = this.pickTarget(c);
    if (!target) return null;
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(c.model.quaternion);
    const range = c.bvrSpec.lockRangeM * this.signatureOf(target);
    return radarSees(c.model.position, fwd, target.model.position, radar.gimbalRad, range) ? target : null;
  }

  /** Radar-return multiplier: the Raptor shrinks everyone's engagement basket. */
  private signatureOf(c: Combatant): number {
    return c.spec.id === 'f22' ? 0.55 : 1;
  }

  /** Can this SAM vehicle's radar track the aircraft right now? */
  private samTracks(site: FlightSession['groundTargets'][number], target: Combatant): boolean {
    if (site.kind !== 'sam' || !site.alive || !target.alive) return false;
    // Terrain masking: under the radar floor there is nothing to track.
    const floor = this.script?.rules.samFloorAglM;
    if (floor !== undefined) {
      const p = target.model.position;
      if (p.y - this.env.terrainHeight(p.x, p.z) < floor) return false;
    }
    return site.pos.distanceTo(target.model.position) < SAM.lockRangeM * 1.15 * this.signatureOf(target);
  }

  private stepPhysics(dt: number): void {
    // AI decisions
    for (const c of this.combatants) {
      const pilot = this.pilots.get(c);
      if (!pilot || !c.alive) continue;
      const pos = c.model.position;
      let agl = pos.y - this.env.terrainHeight(pos.x, pos.z);
      // On the range the ground starts at the hard deck — for the AI too.
      if (this.hardDeckAltM !== null) agl = Math.min(agl, pos.y - this.hardDeckAltM);
      pilot.update(dt, c.model, this.pickTarget(c)?.model ?? null, agl);
    }

    for (const c of this.combatants) {
      if (c === this.player && this.groundRoll) {
        this.stepGroundRoll(dt);
        continue;
      }
      c.model.step(dt);
    }

    // Guns
    for (const c of this.combatants) {
      const pilot = this.pilots.get(c);
      const firing = c === this.player
        ? this.playerDown === 'flying' && this.input.firing && this.selectedWeapon === 'gun'
        : !!pilot && c.alive && pilot.wantsFire;
      const m = c.model;
      c.gun.update(dt, firing, c.id, m.position, m.quaternion, m.velocity, this.projectiles);
    }

    // Bomber tail gunners: defensive bursts at anyone closing in.
    for (const b of this.raidBombers) {
      if (!b.alive) continue;
      const t = (this.tailGunTimers.get(b) ?? 0.5) - dt;
      if (t > 0) { this.tailGunTimers.set(b, t); continue; }
      let foe: Combatant | null = null;
      let fd = TAIL_GUN.effectiveRangeM;
      for (const c of this.combatants) {
        if (!c.alive || c.side === b.side) continue;
        if (c === this.player && this.playerDown !== 'flying') continue;
        const d = c.model.position.distanceTo(b.model.position);
        if (d < fd) { fd = d; foe = c; }
      }
      if (!foe) { this.tailGunTimers.set(b, 0.3); continue; }
      this.tailGunTimers.set(b, 0.2 + Math.random() * 0.25);
      const muzzle = b.model.position.clone()
        .add(new THREE.Vector3(0, 1.5, 7).applyQuaternion(b.model.quaternion));
      const lead = foe.model.position.clone()
        .addScaledVector(foe.model.velocity, fd / TAIL_GUN.muzzleVelMs);
      const aim = lead.sub(muzzle).normalize();
      this.projectiles.spawn(b.id, TAIL_GUN, muzzle, aim, b.model.velocity);
    }

    // Missiles
    if (this.missileSystem) {
      this.updateAiWeapons(dt);

      // SAM sites: each tracks and launches at the player inside its ring
      for (const site of this.groundTargets) {
        if (site.kind !== 'sam' || !site.alive || this.playerDown !== 'flying') continue;
        site.cooldown -= dt;
        const dish = site.mesh.getObjectByName('samDish');
        if (dish) dish.rotation.y += dt * 1.5;
        const dist = site.pos.distanceTo(this.player.model.position);
        const samStealth = this.signatureOf(this.player);
        if (site.cooldown <= 0 && dist < SAM.lockRangeM * samStealth && this.samTracks(site, this.player)) {
          site.cooldown = 13 + Math.random() * 6;
          const up = this.player.model.position.clone().sub(site.pos).normalize().add(new THREE.Vector3(0, 0.6, 0)).normalize();
          this.missileSystem.launch(SAM, site.id, site.pos.clone().addScaledVector(up, 4), up, new THREE.Vector3(), this.player.id);
          this.audio?.launch();
          this.toast('⚠ SAM LAUNCH', 1600);
        }
      }
      const views: MissileTargetView[] = this.combatants.map(c => ({
        id: c.id, alive: c.alive, position: c.model.position, velocity: c.model.velocity
      }));
      this.missileSystem.update(dt, views, this.env.terrainHeight, (targetId, damage, by) => {
        const victim = this.combatants.find(c => c.id === targetId);
        if (victim) this.onCombatantHit(victim, damage, by);
      }, this.radarSupport);
    }

    // Projectiles vs airframes + balloon
    const targets: HitTarget[] = [];
    for (const c of this.combatants) {
      if (!c.alive) continue;
      targets.push({
        id: c.id, position: c.model.position, radiusM: c.radiusM,
        onHit: (d, by) => this.onCombatantHit(c, d, by)
      });
    }
    const GT_RADIUS = { bunker: 10, sam: 7, truck: 4, mg: 3.5 } as const;
    const GT_TOAST = { bunker: 'TARGET DESTROYED', sam: 'SAM DESTROYED', truck: 'TRUCK DESTROYED', mg: 'MG POST SILENCED' } as const;
    for (const gt of this.groundTargets) {
      if (!gt.alive) continue;
      targets.push({
        id: gt.id, position: gt.pos, radiusM: GT_RADIUS[gt.kind],
        onHit: d => {
          gt.hp -= d;
          this.effects.spawn(gt.pos.clone(), { size: 3.5, growth: 6, life: 0.6, color: 0xffcc66, opacity: 0.8 });
          if (gt.hp <= 0 && gt.alive) {
            gt.alive = false;
            this.effects.explosion(gt.pos.clone());
            this.audio?.explosionAt(gt.pos.distanceTo(this.player.model.position));
            gt.mesh.visible = false;
            if (gt.kind !== 'bunker') this.kills++;
            this.toast(GT_TOAST[gt.kind]);
          }
        }
      });
    }
    if (this.balloon?.alive) {
      const b = this.balloon;
      targets.push({
        id: 999, position: b.pos, radiusM: 11,
        onHit: d => {
          b.hp -= d;
          this.effects.spawn(b.pos.clone(), { size: 3, growth: 5, life: 0.5, color: 0xffcc66, opacity: 0.8 });
          if (b.hp <= 0 && b.alive) {
            b.alive = false;
            this.effects.explosion(b.pos.clone());
            this.effects.spawn(b.pos.clone(), { size: 20, growth: 25, life: 1.4, color: 0xff6a10, opacity: 0.9 });
            b.mesh.visible = false;
            this.kills++;
          }
        }
      });
    }
    // Convoy trucks keep rolling for the map edge.
    for (const gt of this.groundTargets) {
      if (gt.kind !== 'truck' || !gt.alive || !gt.vel) continue;
      gt.pos.addScaledVector(gt.vel, dt);
      gt.pos.y = this.env.terrainHeight(gt.pos.x, gt.pos.z) + 1.5;
      gt.mesh.position.set(gt.pos.x, gt.pos.y - 1.5, gt.pos.z);
      gt.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), gt.vel.clone().normalize());
    }

    this.projectiles.update(dt, targets, this.env.terrainHeight);
    this.bombSystem.update(dt, this.env.terrainHeight, targets,
      pos => this.audio?.explosionAt(pos.distanceTo(this.player.model.position)));

    for (const c of this.combatants) this.groundCheck(c);
  }

  /** Nearest living combatant on the other side. */
  private pickTarget(me: Combatant): Combatant | null {
    let best: Combatant | null = null;
    let bestD = Infinity;
    if (this.calledOut.has(me)) return null;
    for (const c of this.combatants) {
      if (c === me || !c.alive || c.side === me.side || this.calledOut.has(c)) continue;
      if (c === this.player && this.playerDown !== 'flying') continue;
      const d = me.model.position.distanceToSquared(c.model.position);
      if (d < bestD) { bestD = d; best = c; }
    }
    return best;
  }

  private onCombatantHit(c: Combatant, damage: number, by: number): void {
    if (this.calledOut.has(c)) return;
    if (this.script?.rules.training && c.alive && c.hp - damage <= 0) {
      this.callKill(c);
      return;
    }
    const wasAlive = c.alive;
    c.hit(damage, by);
    if (wasAlive && !c.alive) {
      this.audio?.explosionAt(c.model.position.distanceTo(this.player.model.position));
    }
    if (c === this.player) {
      this.audio?.hitThud();
      if (!this.player.alive && this.playerDown === 'flying') {
        this.playerDown = 'shot-down';
        this.hud.showCrash(this.mission ? '✝ SHOT DOWN — press Esc' : '✝ SHOT DOWN — press R');
        this.startKillCam(this.player);
      }
      return;
    }
    if (wasAlive && !c.alive && c.side !== this.player.side) {
      if (c.lastHitBy === this.player.id) {
        this.kills++;
        this.announceKill();
        this.startKillCam(c);
        if (this.wingman?.alive && Math.random() < 0.45) {
          const who = this.mission?.wingman?.name ?? (this.player.spec.era === 'wwi' ? 'Wingman' : 'Two');
          this.radio(this.player.spec.era === 'wwi' ? `${who}: Oh, well done!` : `${who}: good kill, good kill.`);
        }
      } else if (this.wingman && c.lastHitBy === this.wingman.id) {
        this.wingmanKills++;
        const wm = this.mission?.wingman?.name;
        this.toast(this.player.spec.era === 'wwi'
          ? `${wm ? wm.toUpperCase() : 'YOUR WINGMAN'} GETS ONE!`
          : `${wm ? wm.toUpperCase() : 'WINGMAN'}: SPLASH ONE`);
      } else if (this.wingman2 && c.lastHitBy === this.wingman2.id) {
        this.wingman2Kills++;
        const wm = this.mission?.wingman2?.name;
        this.toast(this.player.spec.era === 'wwi'
          ? `${wm ? wm.toUpperCase() : 'YOUR WINGMAN'} GETS ONE!`
          : `${wm ? wm.toUpperCase() : 'WINGMAN'}: SPLASH ONE`);
      }
    }
    if (wasAlive && !c.alive && c === this.wingman2) {
      const wm2 = this.mission?.wingman2?.name;
      this.toast(`${wm2 ? wm2.toUpperCase() : 'YOUR SECOND WINGMAN'} IS DOWN`, 2600);
    }
    if (wasAlive && !c.alive && c === this.wingman) {
      const wm = this.mission?.wingman?.name;
      this.toast(this.player.spec.era === 'wwi'
        ? `${wm ? wm.toUpperCase() : 'YOUR WINGMAN'} GOES DOWN`
        : `${wm ? wm.toUpperCase() : 'WINGMAN'} IS DOWN`, 2600);
    }
    if (wasAlive && !c.alive) this.noteAceDown(c);
  }

  private groundCheck(c: Combatant): void {
    if (c === this.player && this.groundRoll) return; // takeoff roll owns the ground
    const pos = c.model.position;
    const ground = c === this.player ? this.groundHeightAt(pos.x, pos.z, pos.y) : this.env.terrainHeight(pos.x, pos.z);
    if (pos.y >= ground + 1.5) return;

    if (c === this.player) {
      if (this.playerDown === 'landed') {
        pos.y = ground + 1.5;
        c.model.velocity.setScalar(0);
        return;
      }
      if (this.playerDown === 'flying') {
        // Gentle touchdown on the home strip = a landing, not a crash.
        const f = this.homeField;
        const s = c.model.sample;
        const onRunway = !!f && pos.x > f.xMin && pos.x < f.xMax && pos.z > f.zMin && pos.z < f.zMax;
        const gentle = c.model.velocity.y > -4.5
          && s.speedMs < (c.spec.era === 'modern' ? 105 : 34)
          && Math.abs(s.bankRad) < 0.35;
        if (onRunway && gentle) {
          this.playerDown = 'landed';
          pos.y = ground + 1.5;
          c.model.velocity.setScalar(0);
          const trap = this.homeDeckY !== null;
          this.toast(trap ? 'TRAP — GOOD WIRE' : 'WHEELS DOWN', 2400);
          this.hud.showCrash(
            this.missionState === 'complete'
              ? (trap ? '✔ GOOD TRAP — welcome aboard, press Esc' : '✔ WHEELS DOWN — home safe, press Esc')
              : this.mission ? 'LANDED — objective incomplete, press Esc'
              : '✔ LANDED — press R to fly again'
          );
          return;
        }
        this.playerDown = 'crashed';
        this.player.kill();
        this.audio?.explosionAt(0);
        this.hud.showCrash(this.mission ? '✝ CRASHED — press Esc' : '✝ CRASHED — press R to fly again');
      }
      pos.y = ground + 1.5;
      c.model.velocity.setScalar(0);
    } else {
      if (c.alive) this.audio?.explosionAt(pos.distanceTo(this.player.model.position));
      if (c.alive) {
        c.kill();
        if (c.side !== this.player.side) {
          this.kills++;
          this.announceKill();
        }
        this.noteAceDown(c);
      }
      this.effects.explosion(pos.clone());
      c.mesh.visible = false;
      pos.y = ground - 100;
      c.model.velocity.setScalar(0);
    }
  }

  // ---------------- Mission logic ----------------

  private evaluateMission(): void {
    if (this.tracker) {
      this.evaluateScript();
      return;
    }
    if (!this.mission || this.missionState !== 'running') return;
    const m = this.mission;

    if (this.playerDown !== 'flying') {
      this.missionState = 'failed';
      return;
    }

    const enemiesDown = this.combatants.filter(c => c.side === 1).every(c => !c.alive);

    let complete = false;
    if (m.type === 'patrol') complete = enemiesDown;
    else if (m.type === 'balloon') complete = !!this.balloon && !this.balloon.alive;
    else if (m.type === 'strike') {
      const bunker = this.groundTargets.find(g => g.kind === 'bunker');
      complete = !!bunker && !bunker.alive;
    }
    else if (m.type === 'sead') {
      const sams = this.groundTargets.filter(g => g.kind === 'sam');
      complete = sams.length > 0 && sams.every(g => !g.alive);
    }
    else if (m.type === 'convoy') {
      const trucks = this.groundTargets.filter(g => g.kind === 'truck');
      complete = trucks.filter(g => !g.alive).length >= 3;
      // Trucks that make it 6 km past the zone have escaped.
      for (const t of trucks) {
        if (t.alive && Math.hypot(t.pos.x - m.zone.x, t.pos.z - m.zone.z) > 6000 && !complete) {
          this.missionState = 'failed';
          this.hud.showCrash('THE CONVOY GOT THROUGH — press Esc');
          return;
        }
      }
    }
    else if (m.type === 'strafe') {
      const posts = this.groundTargets.filter(g => g.kind === 'mg');
      complete = posts.length > 0 && posts.every(g => !g.alive);
    }
    else if (m.type === 'intercept') {
      // Any BOMBER reaching the base = mission failed; escorts don't count.
      for (const c of this.raidBombers.size ? this.raidBombers : this.combatants) {
        if (c.side !== 1 || !c.alive) continue;
        const d = Math.hypot(c.model.position.x - m.zone.x, c.model.position.z - m.zone.z);
        if (d < 1200) {
          this.missionState = 'failed';
          this.hud.showCrash('THE BOMBERS GOT THROUGH — press Esc');
          return;
        }
      }
      // The bombers are the mission; escorts can run home if they like.
      complete = this.raidBombers.size
        ? [...this.raidBombers].every(b => !b.alive)
        : enemiesDown;
    }
    else if (m.type === 'escort') {
      if (this.escortee && !this.escortee.alive) {
        this.missionState = 'failed';
        this.hud.showCrash('THE TWO-SEATER IS DOWN — press Esc');
        return;
      }
      const rp = this.escortee ? this.pilots.get(this.escortee) as RoutePilot : null;
      complete = !!rp?.finished;
    }

    if (complete) {
      this.missionState = 'complete';
      if (!this.completeAnnounced) {
        this.completeAnnounced = true;
        this.hud.showCrash('✔ MISSION COMPLETE — press Esc to return');
        this.audio?.sting('victory');
      }
    }
  }

  private combatInfo(): CombatInfo {
    const info: CombatInfo = {
      ammo: this.player.gun.ammo,
      kills: this.kills,
      best: this.bestStreak,
      hpFrac: Math.max(0, this.player.hp / this.player.maxHp)
    };

    // Nearest enemy designator (modern HUD only renders it)
    const enemy = this.lockedTarget ?? this.pickTarget(this.player);
    if (enemy) {
      const vp = viewportSize();
      const v = enemy.model.position.clone().project(this.camera);
      const onScreen = v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1;
      info.target = {
        onScreen,
        sx: (v.x + 1) / 2 * vp.w,
        sy: (1 - v.y) / 2 * vp.h,
        dirX: v.x, dirY: v.y, behind: v.z >= 1,
        rangeM: enemy.model.position.distanceTo(this.player.model.position),
        locked: enemy === this.lockedTarget
      };
    }

    // Wingman status
    if (this.wingman) {
      const wp = this.pilots.get(this.wingman);
      const w2 = this.wingman2?.alive ? this.mission?.wingman2?.name : undefined;
      info.wingman = {
        alive: this.wingman.alive,
        mode: wp instanceof WingmanPilot ? wp.mode : 'engage',
        name: this.mission?.wingman?.name
          ? `${this.mission.wingman.name}${w2 ? ` + ${w2}` : ''}`
          : undefined
      };
    }

    // Radar B-scope contacts (modern): ±60° gimbal, 30 km range
    if (this.player.missileSpec) {
      const myPos = this.player.model.position;
      const heading = this.player.model.sample.headingRad;
      const contacts: NonNullable<CombatInfo['contacts']> = [];
      for (const c of this.combatants) {
        if (c === this.player || !c.alive) continue;
        const range = c.model.position.distanceTo(myPos);
        if (range > 30000) continue;
        const dx = c.model.position.x - myPos.x;
        const dz = c.model.position.z - myPos.z;
        let rel = Math.atan2(dx, -dz) - heading;
        if (rel > Math.PI) rel -= 2 * Math.PI;
        if (rel < -Math.PI) rel += 2 * Math.PI;
        if (Math.abs(rel) > Math.PI / 3) continue;
        const bugged = c === this.lockedTarget;
        let closureMs: number | undefined;
        if (bugged) {
          const rHat = c.model.position.clone().sub(myPos).normalize();
          closureMs = this.player.model.velocity.clone().sub(c.model.velocity).dot(rHat);
        }
        contacts.push({ bearingRad: rel, rangeM: range, hostile: c.side !== 0, bugged, closureMs });
      }
      info.contacts = contacts;
    }

    // Weapons panel + threat warning
    if (this.player.missileSpec) {
      info.weapon = {
        kind: this.selectedWeapon,
        name: this.selectedWeapon === 'gun' ? 'GUN'
          : this.selectedWeapon === 'bomb' ? 'MK-82'
          : this.selectedWeapon === 'bvr' ? this.player.bvrSpec!.name : this.player.missileSpec.name,
        missiles: this.selectedWeapon === 'bomb' ? this.player.bombs
          : this.selectedWeapon === 'bvr' ? this.player.bvrMissiles : this.player.missiles,
        flares: this.player.flares,
        chaff: this.player.chaff,
        locked: !!this.lockedTarget,
        inFlight: this.ownRadarMissileStatus()
      };
      const inbound = this.missileSystem?.inboundFor(this.player.id);
      if (inbound) {
        const v = inbound.pos.clone().project(this.camera);
        info.threat = { dirX: v.x, dirY: v.y, behind: v.z >= 1 };
      }
      info.rwr = this.rwrContacts();
    }

    // WWI carries bombs too — a minimal weapon readout when selected.
    if (!this.player.missileSpec && this.selectedWeapon === 'bomb') {
      info.weapon = { kind: 'bomb', name: 'COOPER', missiles: this.player.bombs, flares: 0, locked: false };
    }

    // CCIP: where the next bomb lands, projected onto the HUD.
    if (this.selectedWeapon === 'bomb' && this.player.bombs > 0 && this.playerDown === 'flying' && !this.groundRoll) {
      const m = this.player.model;
      const impact = new THREE.Vector3();
      if (predictImpact(m.position, m.velocity, this.env.terrainHeight, impact)) {
        const v = impact.project(this.camera);
        const vp = viewportSize();
        info.ccip = {
          onScreen: v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1,
          sx: (v.x + 1) / 2 * vp.w,
          sy: (1 - v.y) / 2 * vp.h
        };
      }
    }

    if (this.mission) {
      const m = this.mission;
      const p = this.player.model.position;
      // Objective point: escort follows the two-seater, others the zone —
      // and once the mission is decided, the marker points home.
      const rtb = this.missionState === 'complete' || this.missionState === 'failed';
      // Scripted missions: the tracker names the goal and where it is.
      const world = this.tracker ? this.objectiveWorld() : null;
      const goal = this.tracker?.current() ?? null;
      const landGoal = goal?.kind === 'land';
      let nav = !rtb && world ? this.tracker!.navPoint(world) : null;
      if (!rtb && goal?.kind === 'destroy-ground') {
        let best = Infinity;
        for (const g of this.groundTargets) {
          const d = Math.hypot(g.pos.x - p.x, g.pos.z - p.z);
          if (g.alive && g.kind === goal.target && d < best) { best = d; nav = { x: g.pos.x, z: g.pos.z }; }
        }
      }
      const ox = rtb || landGoal ? 0 : nav ? nav.x : m.type === 'escort' && this.escortee?.alive ? this.escortee.model.position.x : m.zone.x;
      const oz = rtb || landGoal ? -200 : nav ? nav.z : m.type === 'escort' && this.escortee?.alive ? this.escortee.model.position.z : m.zone.z;
      const bearing = Math.atan2(ox - p.x, -(oz - p.z));
      const dist = Math.hypot(ox - p.x, oz - p.z);
      const hostiles = this.combatants.filter(c => c.side === 1 && c.alive).length;
      const modern = this.player.spec.era === 'modern';
      const home = this.homeDeckY !== null ? 'the boat' : 'home plate';
      const label =
        this.missionState === 'complete' ? `Mission complete — RTB ${home}` :
        this.missionState === 'failed' ? `Mission failed — RTB ${home}` :
        world ? (this.tracker!.warnings(world)[0] ? `⚠ ${this.tracker!.warnings(world)[0]}` : this.tracker!.currentText(world) ?? '') :
        m.type === 'patrol' ? `${modern ? 'CAP' : 'Patrol'}: clear the sector (${hostiles} hostile)` :
        m.type === 'balloon' ? 'Destroy the observation balloon' :
        m.type === 'strike' ? `Strike: destroy the bunker${this.groundTargets.some(g => g.kind === 'sam' && g.alive) ? ' (SAM active)' : ''}` :
        m.type === 'sead' ? `SEAD: kill the SAM ring (${this.groundTargets.filter(g => g.kind === 'sam' && g.alive).length} up)` :
        m.type === 'convoy' ? `Convoy: stop the trucks (${this.groundTargets.filter(g => g.kind === 'truck' && g.alive).length} rolling)` :
        m.type === 'strafe' ? `Silence the machine-gun line (${this.groundTargets.filter(g => g.kind === 'mg' && g.alive).length} firing)` :
        m.type === 'intercept' ? `Intercept: stop the bombers (${hostiles} inbound)` :
        modern ? 'Protect the strike package' : 'Escort the two-seater';
      info.mission = {
        text: label,
        bearingRad: bearing,
        distanceM: dist,
        state: this.missionState
      };
    }

    // Approach guidance: glide slope + speed cue on final to home plate.
    if (this.homeField && this.playerDown === 'flying'
      && (!this.mission || this.missionState !== 'running')) {
      const p = this.player.model.position;
      const aimZ = this.homeDeckY !== null ? -90 : 240; // threshold end
      const aimY = this.groundHeightAt(0, aimZ) + 2;
      const dist = Math.hypot(p.x, p.z - aimZ);
      if (dist < 6000 && dist > 120 && p.y - aimY < 900) {
        const ideal = aimY + dist * 0.0612; // 3.5° glide path
        const dev = THREE.MathUtils.clamp((p.y - ideal) / Math.max(dist * 0.05, 25), -1.5, 1.5);
        const spd = this.player.model.sample.speedMs;
        const target = this.player.spec.era === 'modern'
          ? (this.homeDeckY !== null ? 78 : 88)
          : this.player.spec.cruiseSpeedMs * 0.8;
        info.approach = {
          dev,
          speed: spd > target * 1.12 ? 'FAST' : spd < target * 0.85 ? 'SLOW' : 'ON SPD',
          distanceM: dist
        };
      }
    }
    return info;
  }

  private rwrHeard = new Set<number>();

  /** Warning tone for the worst thing on the scope, plus a blip per new emitter. */
  private rwrAudio(): RwrAlert {
    const contacts = this.rwrContacts();
    const ids = new Set(contacts.map(c => c.id));
    for (const id of ids) {
      if (!this.rwrHeard.has(id)) this.audio?.rwrNewContact();
    }
    this.rwrHeard = ids;
    return rwrAlert(contacts);
  }

  /** Everything radiating at the player right now, classified for the RWR. */
  private rwrContacts(): RwrContact[] {
    if (!this.missileSystem || this.playerDown !== 'flying') return [];
    const me = this.player;
    const views = this.missileSystem.views().filter(v => v.targetId === me.id);
    const guiding = (ownerId: number) => views.some(v => v.ownerId === ownerId && v.phase === 'illuminated');
    const emitters: RwrEmitter[] = [];
    for (const c of this.combatants) {
      if (!c.alive || c.side === me.side) continue;
      const radar = radarFor(c.spec.id);
      if (!radar) continue;
      emitters.push({
        id: c.id, symbol: radar.rwrSymbol, kind: 'air',
        position: c.model.position,
        forward: new THREE.Vector3(0, 0, -1).applyQuaternion(c.model.quaternion),
        gimbalRad: radar.gimbalRad,
        // The RWR hears a radar whether or not that radar can see us; a lock
        // only matters (and only sounds) while he has a radar missile to send.
        searchRangeM: radar.searchRangeM,
        lockedOnMe: (c.bvrMissiles > 0 || guiding(c.id)) && this.aiRadarLock(c) === me,
        guidingAtMe: guiding(c.id)
      });
    }
    for (const site of this.groundTargets) {
      if (site.kind !== 'sam' || !site.alive) continue;
      emitters.push({
        id: site.id, symbol: RADARS.sa8.rwrSymbol, kind: 'ground',
        position: site.pos, forward: null, gimbalRad: Math.PI,
        searchRangeM: RADARS.sa8.searchRangeM,
        lockedOnMe: this.samTracks(site, me),
        guidingAtMe: guiding(site.id)
      });
    }
    views.forEach((v, i) => {
      if (v.phase !== 'active') return;
      emitters.push({
        id: 5000 + i, symbol: 'M', kind: 'missile', position: v.position, forward: null,
        gimbalRad: Math.PI, searchRangeM: (v.spec.pitbullRangeM ?? 4000) * 1.5,
        lockedOnMe: true, guidingAtMe: true
      });
    });
    return rwrPicture({ position: me.model.position, headingRad: me.model.sample.headingRad }, emitters);
  }

  /** What the player's newest radar missile in flight is doing, for the HUD. */
  private ownRadarMissileStatus(): string | undefined {
    const mine = this.missileSystem?.views().filter(v => v.ownerId === this.player.id && v.spec.seeker === 'radar');
    const v = mine?.[mine.length - 1];
    if (!v) return undefined;
    const word = {
      heat: '', illuminated: 'HOLD LOCK', datalink: 'DATALINK', inertial: 'NO LINK',
      active: 'PITBULL', decoyed: 'TRASHED', lost: 'TRASHED'
    }[v.phase];
    return `${v.spec.name} ${word}`;
  }

  /** A line of chatter: stacked, era-styled, self-fading. */
  private radio(text: string): void {
    if (!this.radioBox) {
      this.radioBox = document.createElement('div');
      this.radioBox.className = `radio-box ${this.player.spec.era}`;
      document.getElementById('ui')?.appendChild(this.radioBox);
    }
    this.audio?.radioSquelch();
    const line = document.createElement('div');
    line.className = 'radio-line';
    line.textContent = text;
    this.radioBox.appendChild(line);
    while (this.radioBox.children.length > 3) this.radioBox.firstChild?.remove();
    setTimeout(() => {
      line.classList.add('fade');
      setTimeout(() => line.remove(), 900);
    }, 4500);
  }

  private clockOf(target: Combatant): string {
    const p = this.player.model;
    const to = target.model.position.clone().sub(p.position);
    let rel = Math.atan2(to.x, -to.z) - p.sample.headingRad;
    while (rel > Math.PI) rel -= 2 * Math.PI;
    while (rel < -Math.PI) rel += 2 * Math.PI;
    const clock = ((Math.round(rel / (Math.PI / 6)) + 12) - 1 + 12) % 12 + 1;
    return `${clock} o'clock`;
  }

  private updateRadio(dt: number): void {
    if (this.playerDown !== 'flying') return;
    this.radioCooldown -= dt;
    const wwi = this.player.spec.era === 'wwi';

    // Wingman engage calls, by name
    for (const [wm, name] of [
      [this.wingman, this.mission?.wingman?.name],
      [this.wingman2, this.mission?.wingman2?.name]
    ] as Array<[Combatant | null, string | undefined]>) {
      if (!wm?.alive) continue;
      const tgt = this.pickTarget(wm);
      const engaged = !!tgt && tgt.model.position.distanceTo(wm.model.position) < 2600;
      const was = this.wingmanEngaged.get(wm) ?? false;
      if (engaged && !was && this.radioCooldown <= 0 && tgt) {
        this.radioCooldown = 6;
        const who = name ?? (wwi ? 'Wingman' : 'Two');
        this.radio(wwi
          ? `${who}: Tally-ho! Going in — ${this.clockOf(tgt)}.`
          : `${who}: engaged, bandit ${this.clockOf(tgt)}.`);
      }
      this.wingmanEngaged.set(wm, engaged);
    }

    // Break call when a missile goes live on the player
    const inbound = !!this.missileSystem?.inboundFor(this.player.id);
    if (inbound && !this.prevInbound) {
      const who = this.wingman?.alive ? this.mission?.wingman?.name : null;
      const you = this.callsign ? `${this.callsign}, ` : '';
      this.radio(who ? `${who}: ${you}BREAK — missile inbound!` : 'RWR: MISSILE — defend!');
    }
    this.prevInbound = inbound;

    // Periodic vectors while hostiles live
    this.vectorTimer -= dt;
    if (this.vectorTimer <= 0) {
      this.vectorTimer = 24 + Math.random() * 10;
      const nearest = this.pickTarget(this.player);
      if (nearest) {
        const p = this.player.model.position;
        const to = nearest.model.position.clone().sub(p);
        const brg = String(Math.round((((Math.atan2(to.x, -to.z) * 180 / Math.PI) % 360) + 360) % 360)).padStart(3, '0');
        const distKm = to.length() / 1000;
        if (wwi) {
          const high = nearest.model.position.y > p.y + 150 ? ', above you' : nearest.model.position.y < p.y - 150 ? ', below' : '';
          this.radio(`Flight: enemy machines about, ${this.clockOf(nearest)}${high}.`);
        } else {
          this.radio(`OVERLORD: ${this.callsign ? `${this.callsign}, ` : ''}bandits bearing ${brg}, ${(distKm * 0.539957).toFixed(0)} miles.`);
        }
      }
    }
  }

  private startKillCam(victim: Combatant): void {
    if (this.killCam || this.mission?.type === 'balloon') return;
    this.killCam = { victim, t: 2.4 };
  }

  private updateCamera(dt: number): void {
    // Kill cam: orbit the falling victim, then snap back.
    if (this.killCam) {
      const v = this.killCam.victim.model.position;
      const ang = performance.now() * 0.0005;
      const r = Math.max(this.killCam.victim.spec.wingSpanM * 3.2, 34);
      this.camera.position.set(v.x + Math.cos(ang) * r, v.y + r * 0.35, v.z + Math.sin(ang) * r);
      this.camera.up.set(0, 1, 0);
      this.camera.lookAt(v.x, v.y, v.z);
      this.player.mesh.visible = true;
      return;
    }
    const model = this.player.model;
    const q = model.quaternion;
    if (this.cameraMode === 'flyby') {
      // A camera standing in the sky ahead; the aircraft screams past it.
      this.player.mesh.visible = true;
      const toCam = this.flybyPos.clone().sub(model.position);
      const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(q);
      const ahead = -toCam.dot(fwd);
      if (this.flybyPos.lengthSq() === 0 || ahead < -240 || ahead > 950 || toCam.length() > 1300) {
        const dir = model.velocity.lengthSq() > 1 ? model.velocity.clone().normalize() : fwd;
        this.flybyPos.copy(model.position)
          .addScaledVector(dir, 430)
          .add(new THREE.Vector3((Math.random() - 0.5) * 180, 18 + Math.random() * 45, (Math.random() - 0.5) * 180));
        this.flybyPos.y = Math.max(this.flybyPos.y, this.env.terrainHeight(this.flybyPos.x, this.flybyPos.z) + 10);
      }
      this.camera.position.copy(this.flybyPos);
      this.camera.up.set(0, 1, 0);
      this.camera.lookAt(model.position);
      return;
    }
    if (this.cameraMode === 'cockpit') {
      const eye = new THREE.Vector3(0, 0.65, -0.8).applyQuaternion(q).add(model.position);
      // Padlock: hold L to keep eyes on the bandit through the canopy.
      if (this.input.padlock) {
        const tgt = this.lockedTarget?.alive ? this.lockedTarget : this.pickTarget(this.player);
        if (tgt) {
          this.camera.position.copy(eye);
          this.camera.up.copy(new THREE.Vector3(0, 1, 0).applyQuaternion(q));
          this.camera.lookAt(tgt.model.position);
          this.player.mesh.visible = false;
          return;
        }
      }
      this.camera.position.copy(eye);
      this.camera.quaternion.copy(q);
      this.player.mesh.visible = false;
    } else {
      this.player.mesh.visible = true;
      const dist = model.spec.era === 'modern' ? 26 : 14;
      const target = new THREE.Vector3(0, dist * 0.22, dist).applyQuaternion(q).add(model.position);
      const k = 1 - Math.exp(-dt * 5);
      this.chasePos.lerp(target, this.chasePos.lengthSq() === 0 ? 1 : k);
      this.camera.position.copy(this.chasePos);
      // The camera banks WITH the aircraft (tiny world-up bias only for
      // stability): a 75-degree bank must LOOK like 75 degrees, or a hard
      // turn reads as a straight-up climb.
      const up = new THREE.Vector3(0, 1, 0).applyQuaternion(q).lerp(new THREE.Vector3(0, 1, 0), 0.1).normalize();
      this.camera.up.copy(up);
      this.camera.lookAt(model.position);
    }
  }

  dispose(): void {
    this.input.detach();
    this.touch?.dispose();
    this.hud.dispose();
    this.missileSystem?.dispose();
    this.bombSystem.dispose();
    this.radioBox?.remove();
    this.toastEl?.remove();
    for (const tr of this.trails.values()) tr.dispose();
    this.projectiles.dispose();
    this.effects.dispose();
    for (const c of this.combatants) c.dispose();
    this.scene.traverse(obj => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      const m = mesh.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(m)) m.forEach(x => x.dispose());
      else m?.dispose();
    });
  }
}

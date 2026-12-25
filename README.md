# PROJECT JETS

**A Century of Air Combat — One Bloodline.**

Two games in one: a Red Baron-style WWI campaign and a Falcon 4-inspired modern-era
campaign with Top Gun-flavored missions — connected by a *dynasty*: the family of
aviators you fly across a hundred years. Your 1917 ace founds the line; their
descendant straps into a Viper.

Built with Three.js + TypeScript. One shared 6-DOF flight model powers every
aircraft in every era — a Fokker Dr.I and an F-16 are the same physics with
different numbers.

## Run it

```bash
npm install
npm run dev      # open the printed localhost URL
npm test         # physics, combat, sensors, missions and career tests
npm run build    # production build in dist/
```

## Controls

| Input | Action |
|---|---|
| `W` / `S` | Pitch down / up (pull) |
| `A` / `D` | Roll left / right |
| `Q` / `E` | Rudder left / right |
| `Space` / left click | **Fire** selected weapon |
| `F` | Cycle weapon (gun / heat seeker / radar missile / bombs) |
| `T` | Lock target |
| `X` | Countermeasures (one flare and one chaff bundle) |
| `Shift` / `Ctrl` | Throttle up / down |
| `1`–`9`, `0` | Direct throttle 10–100% |
| `Tab` | Afterburner (jets) |
| `B` | Speedbrake (jets) / ignition blip (WWI rotary) |
| `M` | Mouse-fly toggle (cursor offset from center = stick) |
| `C` | Cockpit / chase camera (cockpit is default) |
| `R` | Respawn |
| `Esc` | Back to menu |

**Gamepad**: left stick pitch/roll · right stick X rudder · RT/LT throttle ·
A afterburner · X brake · Y camera.

**Touch (phone/tablet, landscape recommended)**: right thumb anywhere on the
right half is a floating stick (auto-coordinated rudder) · left-edge throttle
slider · FIRE (hold), AB (toggle), BRK (hold) buttons · ☰ menu · CAM camera ·
tap the banner to respawn.

Both eras fly first-person by default: the F-16 gets a full glass HUD
(pitch ladder, flight-path marker, heading tape, speed/alt/Mach/G/AoA, bank
scale), the WWI birds get a painted cockpit — brass gauges, compass card,
slip ball, twin gun breeches, and a ring-and-bead gunsight.

## What flies today (Milestones 0–4)

**Careers in both eras, one dynasty** — the same family line spans the
century. Fly the WWI career and the modern career side by side: victories
from either era pool into shared dynasty legacy, and if your Great War
founder made ace, your 2026 Viper flies with the family's **red tail** and
the briefings remember why. The modern career brings CAPs, strike escorts,
and alert-scramble intercepts (stop the inbound strikers before they reach
the base), with the USAF decoration ladder up to the Medal of Honor.

**WWI Career** — found your dynasty, name your pilot, choose your side
(RFC Sopwith Camel or Jasta Fokker Dr.I), and fly generated missions over
the Western Front: dawn patrols, balloon attacks, two-seater escorts.
Victories are confirmed, medals and promotions follow the real decoration
ladders (Military Cross → VC, Iron Cross → Pour le Mérite), the campaign
calendar marches on from April 1917 — and death is permanent. When a pilot
falls, the next of kin takes their place and the dynasty endures.
Saved in your browser between sessions.

- **1917** — Fokker Dr.I, Sopwith Camel: rotary-engine gyroscopic coupling,
  adverse yaw, low-speed stall/spin behavior, Flanders farmland. Twin .303s
  with tracer ballistics; fight a bandit flown by the AI.
- **2026** — F-16C: FBW alpha/G limiter (25° / 9 G) with lead anticipation,
  afterburner, speedbrake, desert canyons. M61 Vulcan **and four AIM-9s**:
  cycle weapons with F, lock with T (solid seeker circle = tone), launch on
  Space, break and pump flares (X) when the MISSILE warning flashes — the
  MiG-29 carries R-73s and knows how to use them.
- **Combat** — real projectile physics (muzzle velocity + gravity drop),
  damage with smoke/fire, kill explosions, respawning bandits, kill tally.
  The AI flies the *same flight model* through the same control inputs —
  lead pursuit, break turns when threatened, terrain avoidance.

**Radar missiles, chaff and the RWR (M3.5)** — press `F` to the radar
missile and the lock reaches out to 15 km (24 with the Tomcat's Phoenix).
The HUD tells you what your missile is doing: `DATALINK` while your radar
is feeding it, `PITBULL` once its own seeker is awake, `NO LINK` if you
dropped the lock early. The Flanker's R-27R and the SA-8 are semi-active:
the shooter has to keep its radar on you all the way, so beam it, break its
lock or kill it and the missile goes stupid. Chaff works best from the
beam. The RWR scope (bottom left, beside the radar) shows every radar
painting you by bearing and type — `29` Fulcrum, `27` Flanker, `8` SA-8,
`B` Backfire, `M` an active missile — bare for search, a diamond for lock,
a flashing circle for launch, each with its own tone.

**Set pieces (M3.5)** — modern career → **SET PIECES**. Three hand-authored
sorties with their own objectives, bonus objectives and debrief sheet:
*The Low Road* (six gates down a wadi under the SAM radar floor, one bunker
at the end), *Alert Five* (off the catapult in forty seconds, two bombers
inbound for the ship) and *Knock It Off* (guns-only training duel against
an aggressor, 5,000 ft hard deck, nobody dies).

**Legacy shop and family archive (M4)** — career → **LEGACY** spends the
shared family pool on perks, aircraft and squadron heritage (the founder's
name as your callsign, nose art, and a restored founder's scout you can fly
at the 2026 base). Career → **ARCHIVE** is the founder's trunk: letters,
photographs and logbook pages that open as the family flies the *modern*
career, including three of the founder's sorties you can re-fly in the
founder's own aircraft.

See [docs/DESIGN.md](docs/DESIGN.md) for the full vision and roadmap.

## Layout

```
src/
  engine/flight/   shared 6-DOF flight model + AircraftSpec data contract
  engine/combat/   guns, missiles (IR / semi-active / active radar), decoys, bombs, flak
  engine/sensors/  radar geometry and RWR classification
  engine/ai/       AI pilots (same flight model, same controls)
  engine/input.ts  smoothed keyboard controls
  era/wwi/         WWI aircraft data
  era/modern/      modern aircraft, radar sets, set-piece missions
  world/           procedural terrain (era palettes), placeholder aircraft meshes
  game/            flight session, mission generator, scripted-mission objectives
  ui/              menu, career screens, era-specific HUDs, archive artwork
  career/          dynasty, campaign, legacy shop, family archive
tests/             physics, combat, guidance, RWR, objectives, career, shop and archive tests
```

# Synk Field Test: feature flags that save water

**Toggle Wars (WeMakeDevs × Flagsmith) entry: Track 1 (Test Something Real), Track 2 (AI Agents and Feature Flags), Track 4 (Flagsmith Agent Skills).**

Most small growers water on a fixed timer. A timer is one setting for every pot, so it gets sized for the hottest day and overwaters everywhere else. Synk is an irrigation controller that waters from a soil-moisture sensor. We used Flagsmith to answer one question with data instead of opinion:

> **Does watering on a soil-moisture trigger use less water than a fixed schedule, without hurting the plants?**

**Answer from Flagsmith Experimentation: yes. 25.0% less water (95% credible interval −33.1% to −16.9%), >99% chance to be best, 60 devices per arm.**

- 🎬 Demo video: https://youtu.be/fwKkl7gLtrI
- 🌐 Live results page: https://synkcore.in/field-test
- 🧠 Agent Skill: [`skills/flagsmith-fleet-experiment`](skills/flagsmith-fleet-experiment/SKILL.md)
- 🔌 Real device firmware: [`hardware/`](hardware/README.md)

---

## What's in this repo

| Folder | What it is | Track |
|---|---|---|
| [`field-test/`](field-test/README.md) | Fleet simulator: 120 Synk Core controllers as Flagsmith identities, soil/evaporation/rain model, Flagsmith SDK events | 1 |
| [`src/pages/FieldTest.tsx`](src/pages/FieldTest.tsx) + `public/field-test/results.json` | Results page on the Synk website, built from the live run | 1 |
| [`skills/flagsmith-fleet-experiment/`](skills/flagsmith-fleet-experiment/SKILL.md) | Agent Skill + `fleetx.py`: a coding agent runs a whole fleet experiment through the Flagsmith CLI, with human approval gates | 2, 4 |
| [`hardware/`](hardware/README.md) | ESP32 firmware: a real Synk Core (pump, relay, soil sensor, status LED) driven by the same flags | 1, 2 |

## How Flagsmith is used

```
 120 simulated Synk Core devices ─┐                       ┌─ irrigation_strategy  (multivariate flag, A/B experiment)
 + 1 real ESP32 Synk Core ────────┼── identities/traits ──┤─ pump_enabled         (kill switch for every pump)
                                  │                       └─ watering_mode        (second experiment, run by the agent)
                                  │
                                  └── events ── water_delivered (ml), plant_stress_hour,
                                                in_target_day (%), runoff (ml), $flag_exposure
                                                       │
                                     Flagsmith warehouse → metrics → Bayesian results → winner
                                                       │
   Claude Code + Agent Skill ── Flagsmith CLI v2 ──────┘  (setup, start, verdict, pause, ship, kill switch)
```

| Flagsmith feature | Where |
|---|---|
| **Feature flags** | `pump_enabled` is a fleet-wide kill switch, checked before every watering (simulator and real ESP32) |
| **Remote config / multivariate** | `irrigation_strategy` value = which watering algorithm runs (`fixed_schedule`, `moisture_trigger`, `eco_trigger`) |
| **Identities + traits** | every device is an identity (`synk-core-001`…, `synk-core-real-01`) with `climate_zone`, `crop`, `hardware` traits; identity overrides switch the real device's strategy live |
| **Traits as a live channel** | the real ESP32 writes its readings (soil moisture, soil temp, pump state, water used, last seen) as traits; the website's Home, Platform, Demo and Field test pages read them back and show the device **LIVE** |
| **Experimentation** | two experiments, 4 metrics (Sum, Count, Mean), guardrails, results, `complete` with rollout |
| **Flagsmith CLI v2** | the Agent Skill drives `feature`, `flag`, `config` and `flagsmith api` (Experiments endpoints) |
| **Flagsmith APIs** | Python SDK (`get_experiment_flag`, `track_event`), Edge identities API + Events API from the ESP32 |

## Track 1: the experiment

| | Control: `fixed_schedule` | Variant: `moisture_trigger` |
|---|---|---|
| Rule | 450 ml at 06:00 and 18:00, every pot | water only when moisture drops below the crop's healthy band, back to mid-band |

- **Traffic:** 120 Synk Core identities split 50/50 by the experiment; each calls `get_experiment_flag` on boot (exposure). Devices and weather are simulated (allowed by the track); one real ESP32 runs on the same flags.
- **Primary metric:** `water_delivered` (Sum of ml per device, lower is better).
- **Result in Flagsmith:** **−25.0%** water, 95% CI **−33.1% to −16.9%**, **>99%** chance to be best. The simulation also shows 0 plant-stress hours and 99.8% time in the healthy band, against 42.8% for the timer.
- **Why:** the breakdown by climate shows a timer overwaters temperate and humid pots; the sensor waters *more* in the hot zone and much less everywhere else.
- The `pump_enabled` kill switch was flipped during the live run and every pump stopped within seconds.

## Tracks 2 and 4: an agent that runs the experiment, and knows when to stop

[`skills/flagsmith-fleet-experiment`](skills/flagsmith-fleet-experiment/SKILL.md) takes a coding agent through a complete experiment on physical devices: **preflight → setup → instrument devices → start → verdict with guardrails → ship**, plus an emergency kill switch. Every step is a call to [`scripts/fleetx.py`](skills/flagsmith-fleet-experiment/scripts/fleetx.py), which drives the **Flagsmith CLI v2** and prints one compact JSON line (low token use).

**Who decides what** (enforced by the script, not just the prompt):

| Action | Agent alone | Needs the human |
|---|---|---|
| Read anything, preflight, verdict | ✅ | |
| Setup (creates the flag, variants, metrics, experiment; starts nothing) | ✅ after the plan is OK'd | |
| Start an experiment | | `--confirm <id>` |
| **Pause when a guardrail is 95%+ likely worse** | ✅ then tell the human at once | |
| Ship / roll out any decision | | `--confirm <id>:<decision>` |
| Kill switch on/off | | `--confirm pump_enabled` |
| Production environment | | refused unless the human gives a reason |

**Real run (Claude Code, Flagsmith Cloud, Development environment):**
1. Closed experiment 1609 and shipped `moisture_trigger`, after pointing out that experiment had no plant-health guardrails attached.
2. Set up a new **"eco watering"** test (`watering_mode`: `moisture_trigger` vs `eco_trigger`), this time with guardrails, and started it after approval.
3. Eco saved ~15% water but cut **time in the healthy band by ~80%** (95% CI −84% to −76%). The agent **paused the test by itself**, noticed that pausing left eco devices under-watering, recommended keeping control, and rolled back only after the human said yes.

Token use for the agent run (Claude Code, Opus 5.5): about **2.15M tokens** (2.1M cache read, 44.8K cache write, 7K output, 56 input), **\$1.01**, 98% cache hit. ([screenshot](docs/token-usage.png))

## Run it yourself

### 1. Flagsmith setup (about 15 minutes)
Free account on [flagsmith.com](https://flagsmith.com), project **Synk**, environment **Development**, managed warehouse connected. Full steps (flags, metrics, experiment): [`field-test/README.md`](field-test/README.md). Or let the agent do it, see step 3.

### 2. Fleet simulator
```bash
cd field-test
pip install -r requirements.txt
python simulator.py --dry-run                                  # no Flagsmith needed
FLAGSMITH_SERVER_KEY=<environment key> python simulator.py --hour-seconds 20
# second experiment, new device IDs so events don't mix:
python simulator.py --flag watering_mode --control moisture_trigger --treatment eco_trigger --id-prefix synk-v2 --hour-seconds 5
```
It writes `public/field-test/results.json`, which the website's `/field-test` page reads.

### 3. Agent Skill
```bash
# Flagsmith CLI v2 (Windows: irm https://raw.githubusercontent.com/Flagsmith/flagsmith-cli/main/install.ps1 | iex)
flagsmith login && flagsmith init
# make it a project skill for Claude Code
mkdir -p .claude/skills && cp -r skills/flagsmith-fleet-experiment .claude/skills/
python .claude/skills/flagsmith-fleet-experiment/scripts/fleetx.py preflight \
       .claude/skills/flagsmith-fleet-experiment/examples/watering_mode.json
```
Then ask the agent: *"Use the flagsmith-fleet-experiment skill to set up and run the eco watering test."*

### 4. Real device (ESP32)

![Synk Core block diagram](hardware/block-diagram.png)

Wiring, libraries and calibration: [`hardware/README.md`](hardware/README.md). Set Wi-Fi and the environment's client-side key, flash, and the device appears in Flagsmith as `synk-core-real-01`.

### 5. Website
```bash
npm install   # or bun install
npm run dev
```
Open `/field-test`.

## Honest scope
- The experiment statistics come from **simulated** devices and weather (a soil/evaporation/rain model in `field-test/simulator.py`); the assumptions are in the code. One **real** ESP32 Synk Core runs on the same flags and sends real events.
- The fixed schedule is sized for the hottest zone, as timers usually are. With a smaller dose the timer uses less water but plants wilt, which the plant-stress guardrail catches: a timer can't win on both.
- The ESP32 skips TLS certificate checks to keep the demo simple; pin the certificate before real deployment.

## Screenshots
| | |
|---|---|
| ![Experiment results](docs/experiment-results.png) | ![Eco test: Flagsmith says eco wins on water, but Control was kept because the guardrail failed](docs/eco-guardrail.png) |
| ![Agent pauses the test](docs/agent-pause.png) | ![Real Synk Core](docs/hardware.jpg) |

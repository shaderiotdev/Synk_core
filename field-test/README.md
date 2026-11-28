# Synk Field Test: A/B testing irrigation with Flagsmith

**Toggle Wars hackathon entry, Track 1 (Test Something Real).**

A fleet of simulated Synk Core irrigation controllers runs a real Flagsmith Experimentation A/B test. Half the fleet waters on a fixed timer, and the other half waters only when the soil-moisture sensor says the pot is getting dry. Flagsmith splits the fleet, collects what each device reports, and picks the winner.

## Hypothesis

> Watering on a soil-moisture trigger uses **less water** than a fixed twice-daily schedule, **without increasing plant stress**.

| | Control: `fixed_schedule` | Treatment: `moisture_trigger` |
|---|---|---|
| Rule | 450 ml at 06:00 and 18:00, every pot, every day | Water only when moisture drops below the crop's healthy band, back to mid-band (max 500 ml, 3 h cooldown) |
| Why | Timers are one setting for every pot, so they get sized for the hottest zone | Each pot gets what it needs |

## How Flagsmith is used

| Flagsmith piece | What it does here |
|---|---|
| **Identity** per device (`synk-core-001`…) | Traits: `climate_zone`, `crop`, `hardware_rev` |
| **Multivariate flag** `irrigation_strategy` | Value is `fixed_schedule` (control) or `moisture_trigger` (variant). The experiment decides who gets which. Devices call `get_experiment_flag()` on boot, which records the exposure. |
| **Feature flag** `pump_enabled` | Fleet-wide kill switch. Turn it off and every pump stops at its next check, without a firmware update. |
| **Events → metrics** | `water_delivered` (value = ml), `plant_stress_hour`, `in_target_day` (value = % of hours in the healthy band), `runoff` (value = ml) |

```
 Synk Core devices (simulated)                Flagsmith
 ┌──────────────────────┐   get_experiment_flag   ┌──────────────────────────┐
 │ synk-core-001 … 120  │ ──────────────────────▶ │ irrigation_strategy (A/B)│
 │ soil model + weather │ ◀────── strategy ────── │ pump_enabled (kill sw.)  │
 │ pump decision        │                         │                          │
 │                      │ ── water_delivered ───▶ │ metrics → warehouse →    │
 │                      │ ── plant_stress_hour ─▶ │ Bayesian results, winner │
 └──────────────────────┘                         └──────────────────────────┘
            │ results.json
            ▼
   synkcore.in/field-test  (results page on the Synk website)
```

## 1. Set up Flagsmith (about 15 minutes)

1. Create a free account at [flagsmith.com](https://flagsmith.com), a project called **Synk**, and use its **Development** environment.
2. **Connect a warehouse.** Choose the managed Flagsmith warehouse (see [Connect a Warehouse](https://docs.flagsmith.com/experimentation/connect-a-warehouse/)).
3. **Create the flags:**
   - `irrigation_strategy`: enabled, value `fixed_schedule`, with one multivariate option `moisture_trigger`.
   - `pump_enabled`: enabled (a plain on/off flag).
4. **Create the metrics** (event names must match exactly; they're case-sensitive):

   | Metric | Event | Type | Direction | Role |
   |---|---|---|---|---|
   | Water delivered | `water_delivered` | Sum | Lower is better | **Primary** |
   | Plant stress hours | `plant_stress_hour` | Count | Lower is better | **Guardrail** |
   | Time in healthy band | `in_target_day` | Mean | Higher is better | Secondary |
   | Runoff | `runoff` | Sum | Lower is better | Secondary |

5. **Create the experiment** on `irrigation_strategy`: 100% of traffic, 50/50 split, primary metric = Water delivered. **Start it.**
6. Copy the environment's **server-side key** (it starts with `ser.`). Keep it secret and never commit it.

## 2. Run the fleet

```bash
cd field-test
pip install -r requirements.txt

# Try it locally first; no Flagsmith needed:
python simulator.py --dry-run

# Live: 120 devices, 7 simulated days, as fast as possible
export FLAGSMITH_SERVER_KEY=ser.xxxxxxxx
python simulator.py

# Live, spread over about an hour (1 simulated hour = 20 s), so you can
# flip the kill switch on camera and watch pumps stop:
python simulator.py --hour-seconds 20
```

Options: `--devices 120 --days 7 --seed 42 --out ../public/field-test/results.json`.

The simulator writes `public/field-test/results.json`, which the website's `/field-test` page reads. Commit that file and the page updates on the next deploy.

## 3. Read the results

- **In Flagsmith:** open the experiment's results page to see lift, credible intervals, and win probability. This is the official verdict.
- **On the website:** `/field-test` shows the same story for visitors, including a breakdown by climate zone.

## What the simulation shows (and its limits)

With the default settings (dry run, seed 42), the sensor-led group used **about 26% less water** per device per day, with **no plant-stress hours** and much more time in the healthy band. The breakdown by climate explains why. A timer is sized for the hottest zone, so it overwaters temperate and humid pots (wasting water as runoff). The sensor-led group uses *more* water in the hot zone and much less everywhere else.

This is a model, not field data. Evaporation rates, rain, and pot size are assumptions in `simulator.py`. Try `FIXED_SCHEDULE_ML = 300`: the timer then uses less water than the sensor group, but plants in the hot zone wilt for hours each day, which the guardrail metric catches. That trade-off is the point: a fixed timer can't win on both water and plant health.

## Files

- `field-test/simulator.py`: the fleet, soil and weather model, Flagsmith integration, and stats
- `public/field-test/results.json`: latest results (generated)
- `src/pages/FieldTest.tsx`: results page at `/field-test`

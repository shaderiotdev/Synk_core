#!/usr/bin/env python3
"""
Synk Field Test — a fleet of simulated Synk Core irrigation controllers that
A/B test two watering strategies with Flagsmith Experimentation.

Hypothesis
    Watering only when the soil-moisture sensor says the pot is getting dry
    ("moisture_trigger") uses less water than a fixed twice-a-day schedule
    ("fixed_schedule") without increasing plant stress.

How Flagsmith is used
    * Every device is a Flagsmith identity (e.g. synk-core-007) with traits
      for its climate zone and crop.
    * `irrigation_strategy` is a multivariate flag; the experiment splits the
      fleet between the two strategies. Each device calls get_experiment_flag()
      on boot, which records the exposure.
    * `pump_enabled` is a fleet-wide kill switch. Turn it off in the Flagsmith
      dashboard and every pump stops at its next check.
    * Devices send conversion events that Flagsmith turns into metrics:
        water_delivered   value = ml        primary   (Sum, lower is better)
        plant_stress_hour                   guardrail (Count, lower is better)
        in_target_day     value = % hours   secondary (Mean, higher is better)
        runoff            value = ml        informational (Sum)

Usage
    python simulator.py --dry-run                       # no Flagsmith, local 50/50 split
    FLAGSMITH_SERVER_KEY=ser.xxx python simulator.py    # live, as fast as possible
    FLAGSMITH_SERVER_KEY=ser.xxx python simulator.py --hour-seconds 30
                                                         # live, 1 simulated hour per 30 s
"""

from __future__ import annotations

import argparse
import hashlib
import json
import math
import os
import random
import statistics
import sys
import time
from dataclasses import dataclass, field
from datetime import datetime, timezone
from pathlib import Path

STRATEGY_FLAG = "irrigation_strategy"
KILL_SWITCH_FLAG = "pump_enabled"
CONTROL = "fixed_schedule"
TREATMENT = "moisture_trigger"

# Soil model: a 10 L pot, so 100 ml of water moves volumetric moisture by ~1 %.
ML_PER_PERCENT = 100.0
FIELD_CAPACITY = 48.0  # above this, extra water drains away as runoff

CLIMATES = {
    # daily evapotranspiration (% moisture lost per day), chance of rain per day
    "hot_dry": {"et": 8.0, "rain_p": 0.05},
    "temperate": {"et": 6.0, "rain_p": 0.18},
    "humid": {"et": 4.5, "rain_p": 0.30},
}
CROPS = {
    # healthy moisture band and wilting point, in volumetric %
    "tomato": {"low": 30.0, "high": 42.0, "wilt": 22.0},
    "chilli": {"low": 28.0, "high": 40.0, "wilt": 20.0},
    "basil": {"low": 32.0, "high": 45.0, "wilt": 24.0},
}

# A timer is one setting for every pot, so growers size it for the hottest,
# thirstiest zone to avoid wilting. 2 x 450 ml covers hot_dry demand; a smaller
# dose (try 300) saves water but starves the hot zone — a fixed timer can't win both.
FIXED_SCHEDULE_HOURS = (6, 18)
FIXED_SCHEDULE_ML = 450
TRIGGER_MAX_ML = 500
TRIGGER_COOLDOWN_H = 3
# eco_trigger: wait until the pot is nearly at wilting point, then top up only
# just into the healthy band. Saves water, but risks plant stress on hot days.
ECO_MARGIN_ABOVE_WILT = 2.0
ECO_TOPUP_INTO_BAND = 1.0
STRATEGIES = ("fixed_schedule", "moisture_trigger", "eco_trigger")
RULES = {
    "fixed_schedule": f"{FIXED_SCHEDULE_ML} ml at {FIXED_SCHEDULE_HOURS[0]:02d}:00 and "
                      f"{FIXED_SCHEDULE_HOURS[1]:02d}:00 every day",
    "moisture_trigger": "water only when moisture drops below the crop's healthy band, back to mid-band "
                        f"(max {TRIGGER_MAX_ML} ml, {TRIGGER_COOLDOWN_H} h cooldown)",
    "eco_trigger": f"wait until moisture is within {ECO_MARGIN_ABOVE_WILT:g} points of wilting, then top up "
                   f"just {ECO_TOPUP_INTO_BAND:g} point into the healthy band",
}


# --------------------------------------------------------------------------- #
# Flag / event backends
# --------------------------------------------------------------------------- #
class DryRunBackend:
    """Stands in for Flagsmith: deterministic 50/50 split, events go to a log."""

    live = False

    def __init__(self, log_path: Path | None):
        self.log = open(log_path, "w") if log_path else None
        self.events = 0

    def assign(self, device_id: str, traits: dict) -> tuple[str, bool]:
        bucket = int(hashlib.sha256(device_id.encode()).hexdigest(), 16) % 2
        return (TREATMENT if bucket else CONTROL), True

    def pumps_enabled(self) -> bool:
        return True

    def track(self, event: str, device_id: str, value=None):
        self.events += 1
        if self.log:
            self.log.write(json.dumps({"event": event, "identity": device_id, "value": value}) + "\n")

    def close(self):
        if self.log:
            self.log.close()


class FlagsmithBackend:
    live = True

    def __init__(self, server_key: str, api_url: str | None, events_url: str | None):
        from flagsmith import Flagsmith
        from flagsmith.analytics import EventProcessorConfig

        cfg_kwargs = {"max_buffer_items": 200, "flush_interval_seconds": 5.0}
        if events_url:
            cfg_kwargs["events_api_url"] = events_url
        kwargs = dict(
            environment_key=server_key,
            enable_events=True,
            event_processor_config=EventProcessorConfig(**cfg_kwargs),
        )
        if api_url:
            kwargs["api_url"] = api_url
        self.fs = Flagsmith(**kwargs)
        self.events = 0
        self._kill_cache: tuple[float, bool] = (0.0, True)

    def assign(self, device_id: str, traits: dict) -> tuple[str, bool]:
        flag = self.fs.get_experiment_flag(STRATEGY_FLAG, identifier=device_id, traits=traits)
        enrolled = bool(getattr(flag, "experiment", None) and flag.experiment.in_experiment)
        value = flag.value if flag.enabled and flag.value in (CONTROL, TREATMENT) else CONTROL
        return value, enrolled

    def pumps_enabled(self) -> bool:
        # Re-check the kill switch at most every 3 real seconds.
        checked_at, cached = self._kill_cache
        if time.monotonic() - checked_at < 3:
            return cached
        try:
            enabled = self.fs.get_environment_flags().is_feature_enabled(KILL_SWITCH_FLAG)
        except Exception as exc:  # keep the fleet running if the API blips
            print(f"  ! kill-switch check failed ({exc}); keeping last value", file=sys.stderr)
            enabled = cached
        if enabled != cached:
            print(f"  >> {KILL_SWITCH_FLAG} is now {'ON' if enabled else 'OFF'}")
        self._kill_cache = (time.monotonic(), enabled)
        return enabled

    def track(self, event: str, device_id: str, value=None):
        self.events += 1
        self.fs.track_event(event, identifier=device_id, value=value)

    def close(self):
        print("Flushing events to Flagsmith…")
        self.fs.flush_events()


# --------------------------------------------------------------------------- #
# Device model
# --------------------------------------------------------------------------- #
@dataclass
class Device:
    device_id: str
    climate: str
    crop: str
    strategy: str
    enrolled: bool
    rng: random.Random
    moisture: float = 0.0
    last_water_h: int = -99
    rain_left: float = 0.0  # % moisture still to arrive from an ongoing shower
    totals: dict = field(default_factory=lambda: {"water_ml": 0.0, "runoff_ml": 0.0,
                                                  "stress_hours": 0, "in_target_hours": 0,
                                                  "hours": 0, "waterings": 0, "blocked": 0})
    daily: list = field(default_factory=list)

    @property
    def band(self):
        return CROPS[self.crop]

    def start(self):
        b = self.band
        self.moisture = self.rng.uniform(b["low"], b["high"])
        self._day = {"water_ml": 0.0, "stress_hours": 0, "in_target_hours": 0, "runoff_ml": 0.0}

    def _add_water(self, pct: float) -> float:
        """Add moisture, return runoff in ml."""
        self.moisture += pct
        if self.moisture > FIELD_CAPACITY:
            spill = self.moisture - FIELD_CAPACITY
            self.moisture = FIELD_CAPACITY
            return spill * ML_PER_PERCENT
        return 0.0

    def decide_ml(self, hour_of_day: int, abs_hour: int) -> int:
        b = self.band
        cooled = abs_hour - self.last_water_h >= TRIGGER_COOLDOWN_H
        if self.strategy == "fixed_schedule":
            return FIXED_SCHEDULE_ML if hour_of_day in FIXED_SCHEDULE_HOURS else 0
        if self.strategy == "moisture_trigger":
            if self.moisture < b["low"] and cooled:
                target = (b["low"] + b["high"]) / 2
                return int(min(TRIGGER_MAX_ML, (target - self.moisture) * ML_PER_PERCENT))
            return 0
        if self.strategy == "eco_trigger":
            if self.moisture < b["wilt"] + ECO_MARGIN_ABOVE_WILT and cooled:
                target = b["low"] + ECO_TOPUP_INTO_BAND
                return int(min(TRIGGER_MAX_ML, (target - self.moisture) * ML_PER_PERCENT))
            return 0
        raise ValueError(f"unknown strategy {self.strategy}")

    def step(self, abs_hour: int, pumps_on: bool, backend) -> None:
        h = abs_hour % 24
        clim = CLIMATES[self.climate]

        # Weather: maybe start a shower at the start of a day.
        if h == 0 and self.rng.random() < clim["rain_p"]:
            self.rain_left = self.rng.uniform(4, 10)
        runoff = 0.0
        if self.rain_left > 0 and 8 <= h <= 16:
            drop = min(self.rain_left, self.rain_left / 3 + 0.5)
            self.rain_left -= drop
            runoff += self._add_water(drop)

        # Evapotranspiration, peaking mid-day.
        diurnal = 0.15 + max(0.0, math.sin(math.pi * (h - 6) / 12))
        self.moisture -= clim["et"] * diurnal / 8.6 * self.rng.uniform(0.85, 1.15)
        self.moisture = max(self.moisture, 5.0)

        # Irrigation decision.
        ml = self.decide_ml(h, abs_hour)
        if ml > 0:
            if not pumps_on:
                self.totals["blocked"] += 1
            else:
                runoff += self._add_water(ml / ML_PER_PERCENT)
                self.last_water_h = abs_hour
                self.totals["water_ml"] += ml
                self.totals["waterings"] += 1
                self._day["water_ml"] += ml
                backend.track("water_delivered", self.device_id, ml)

        if runoff > 0:
            self.totals["runoff_ml"] += runoff
            self._day["runoff_ml"] += runoff
            backend.track("runoff", self.device_id, round(runoff, 1))

        # Plant health this hour.
        b = self.band
        self.totals["hours"] += 1
        if self.moisture < b["wilt"]:
            self.totals["stress_hours"] += 1
            self._day["stress_hours"] += 1
            backend.track("plant_stress_hour", self.device_id)
        if b["low"] <= self.moisture <= b["high"]:
            self.totals["in_target_hours"] += 1
            self._day["in_target_hours"] += 1

        # End of simulated day.
        if h == 23:
            pct = round(100 * self._day["in_target_hours"] / 24, 1)
            backend.track("in_target_day", self.device_id, pct)
            self.daily.append({**self._day, "in_target_pct": pct})
            self._day = {"water_ml": 0.0, "stress_hours": 0, "in_target_hours": 0, "runoff_ml": 0.0}


# --------------------------------------------------------------------------- #
# Stats
# --------------------------------------------------------------------------- #
def prob_lower(a: list[float], b: list[float], rng: random.Random, n: int = 4000) -> float:
    """Bootstrap P(mean(a) < mean(b))."""
    if not a or not b:
        return 0.0
    wins = 0
    for _ in range(n):
        ma = statistics.fmean(rng.choices(a, k=len(a)))
        mb = statistics.fmean(rng.choices(b, k=len(b)))
        wins += ma < mb
    return wins / n


def summarise(devices: list[Device], days: int, seed: int) -> dict:
    groups = {CONTROL: [], TREATMENT: []}
    for d in devices:
        groups[d.strategy].append(d)

    def per_device(ds, key, scale=1.0):
        return [d.totals[key] * scale / days for d in ds]

    out = {}
    for name, ds in groups.items():
        water = per_device(ds, "water_ml", 1 / 1000)  # litres / device / day
        stress = per_device(ds, "stress_hours")
        runoff = per_device(ds, "runoff_ml", 1 / 1000)
        in_target = [100 * d.totals["in_target_hours"] / max(1, d.totals["hours"]) for d in ds]
        out[name] = {
            "devices": len(ds),
            "water_l_per_device_day": round(statistics.fmean(water), 3) if ds else 0,
            "stress_hours_per_device_day": round(statistics.fmean(stress), 3) if ds else 0,
            "runoff_l_per_device_day": round(statistics.fmean(runoff), 3) if ds else 0,
            "time_in_target_pct": round(statistics.fmean(in_target), 1) if ds else 0,
            "total_water_l": round(sum(d.totals["water_ml"] for d in ds) / 1000, 1),
            "waterings": sum(d.totals["waterings"] for d in ds),
            "blocked_waterings": sum(d.totals["blocked"] for d in ds),
            "_water": water,
            "_stress": stress,
        }

    c, t = out[CONTROL], out[TREATMENT]
    rng = random.Random(seed + 1)
    water_lift = (t["water_l_per_device_day"] - c["water_l_per_device_day"]) / c["water_l_per_device_day"] * 100 \
        if c["water_l_per_device_day"] else 0.0
    p_less_water = prob_lower(t["_water"], c["_water"], rng)
    p_no_more_stress = 1 - prob_lower(c["_stress"], t["_stress"], rng)
    for g in out.values():
        g.pop("_water"), g.pop("_stress")

    # Per-day averages for charts.
    series = []
    for day in range(days):
        row = {"day": day + 1}
        for name, ds in groups.items():
            rows = [d.daily[day] for d in ds if len(d.daily) > day]
            row[name] = {
                "water_l": round(statistics.fmean(r["water_ml"] for r in rows) / 1000, 3) if rows else 0,
                "stress_hours": round(statistics.fmean(r["stress_hours"] for r in rows), 2) if rows else 0,
                "in_target_pct": round(statistics.fmean(r["in_target_pct"] for r in rows), 1) if rows else 0,
            }
        series.append(row)

    by_climate = {}
    for clim in CLIMATES:
        by_climate[clim] = {}
        for name, ds in groups.items():
            sub = [d for d in ds if d.climate == clim]
            by_climate[clim][name] = round(
                statistics.fmean(d.totals["water_ml"] / 1000 / days for d in sub), 3) if sub else 0

    winner = TREATMENT if (p_less_water >= 0.95 and p_no_more_stress >= 0.5) else (
        CONTROL if p_less_water <= 0.05 else "inconclusive")
    return {
        "variants": out,
        "comparison": {
            "water_change_pct": round(water_lift, 1),
            "prob_treatment_uses_less_water": round(p_less_water, 3),
            "prob_treatment_no_more_stress": round(p_no_more_stress, 3),
            "winner": winner,
        },
        "series": series,
        "water_by_climate": by_climate,
    }


# --------------------------------------------------------------------------- #
# Main
# --------------------------------------------------------------------------- #
def main() -> int:
    global STRATEGY_FLAG, KILL_SWITCH_FLAG, CONTROL, TREATMENT
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--devices", type=int, default=120, help="fleet size (default 120)")
    ap.add_argument("--days", type=int, default=7, help="simulated days (default 7)")
    ap.add_argument("--hour-seconds", type=float, default=0.0,
                    help="real seconds per simulated hour; 0 = as fast as possible")
    ap.add_argument("--seed", type=int, default=42)
    ap.add_argument("--dry-run", action="store_true", help="don't call Flagsmith")
    ap.add_argument("--out", default=str(Path(__file__).resolve().parent.parent / "public" / "field-test" / "results.json"),
                    help="where to write results JSON (default: public/field-test/results.json)")
    ap.add_argument("--event-log", default=None, help="dry-run only: write events to this .jsonl file")
    ap.add_argument("--flag", default=STRATEGY_FLAG, help="experiment flag (default irrigation_strategy)")
    ap.add_argument("--kill-switch", default=KILL_SWITCH_FLAG, help="kill-switch flag (default pump_enabled)")
    ap.add_argument("--control", default=CONTROL, choices=STRATEGIES, help="control strategy (flag's control value)")
    ap.add_argument("--treatment", default=TREATMENT, choices=STRATEGIES, help="treatment strategy (variant value)")
    ap.add_argument("--id-prefix", default="synk-core",
                    help="device id prefix; use a new one per experiment so events don't mix")
    args = ap.parse_args()
    STRATEGY_FLAG, KILL_SWITCH_FLAG = args.flag, args.kill_switch
    CONTROL, TREATMENT = args.control, args.treatment
    if CONTROL == TREATMENT:
        ap.error("--control and --treatment must differ")
    if args.flag != "irrigation_strategy" and "--out" not in sys.argv:
        # Keep the website's results.json for the main experiment.
        args.out = str(Path(__file__).resolve().parent / f"results-{args.flag}.json")

    server_key = os.environ.get("FLAGSMITH_SERVER_KEY")
    if args.dry_run:
        backend = DryRunBackend(Path(args.event_log) if args.event_log else None)
    elif not server_key:
        print("FLAGSMITH_SERVER_KEY is not set. Use --dry-run, or export your server-side key.", file=sys.stderr)
        return 2
    else:
        backend = FlagsmithBackend(server_key, os.environ.get("FLAGSMITH_API_URL"),
                                   os.environ.get("FLAGSMITH_EVENTS_URL"))

    rng = random.Random(args.seed)
    climates, crops = list(CLIMATES), list(CROPS)
    devices: list[Device] = []
    print(f"Booting {args.devices} Synk Core devices ({'dry run' if args.dry_run else 'live Flagsmith'})…")
    for i in range(args.devices):
        did = f"{args.id_prefix}-{i + 1:03d}"
        traits = {"climate_zone": climates[i % 3], "crop": crops[(i // 3) % 3], "hardware_rev": "rev-b"}
        strategy, enrolled = backend.assign(did, traits)
        d = Device(did, traits["climate_zone"], traits["crop"], strategy, enrolled, random.Random(rng.random()))
        d.start()
        devices.append(d)

    split = {CONTROL: 0, TREATMENT: 0}
    for d in devices:
        split[d.strategy] += 1
    not_enrolled = sum(not d.enrolled for d in devices)
    print(f"  split: {split}" + (f"  ({not_enrolled} not enrolled in a running experiment)" if not_enrolled else ""))
    if not_enrolled == len(devices) and backend.live:
        print("  ! No device is in a running experiment yet — start the experiment in Flagsmith, "
              "otherwise exposures won't be recorded.", file=sys.stderr)

    total_hours = args.days * 24
    for hr in range(total_hours):
        tick = time.monotonic()
        pumps_on = backend.pumps_enabled()
        for d in devices:
            d.step(hr, pumps_on, backend)
        if hr % 24 == 23:
            day = hr // 24 + 1
            w = {k: round(statistics.fmean(d.daily[-1]["water_ml"] for d in devices if d.strategy == k) / 1000, 2)
                 for k in split if split[k]}
            print(f"  day {day}/{args.days}: avg water per device {w} L   events sent: {backend.events}")
        if args.hour_seconds > 0:
            time.sleep(max(0.0, args.hour_seconds - (time.monotonic() - tick)))

    backend.close()

    result = summarise(devices, args.days, args.seed)
    result["meta"] = {
        "generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "mode": "dry_run" if args.dry_run else "live",
        "devices": args.devices,
        "days": args.days,
        "seed": args.seed,
        "events_sent": backend.events,
        "flags": {"experiment": STRATEGY_FLAG, "kill_switch": KILL_SWITCH_FLAG},
        "hypothesis": (f"{TREATMENT} uses less water than {CONTROL}, without increasing plant stress."
                       if (CONTROL, TREATMENT) != ("fixed_schedule", "moisture_trigger") else
                       "Watering on a soil-moisture trigger uses less water than a fixed twice-daily "
                       "schedule, without increasing plant stress."),
        "control": {"key": CONTROL, "rule": RULES[CONTROL]},
        "treatment": {"key": TREATMENT, "rule": RULES[TREATMENT]},
    }
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(result, indent=2))

    c, t, cmp_ = result["variants"][CONTROL], result["variants"][TREATMENT], result["comparison"]
    print("\nResult")
    print(f"  {CONTROL:>16}: {c['water_l_per_device_day']} L/device/day, "
          f"{c['stress_hours_per_device_day']} stress h/day, {c['time_in_target_pct']}% in target")
    print(f"  {TREATMENT:>16}: {t['water_l_per_device_day']} L/device/day, "
          f"{t['stress_hours_per_device_day']} stress h/day, {t['time_in_target_pct']}% in target")
    print(f"  water change: {cmp_['water_change_pct']}%   P(less water)={cmp_['prob_treatment_uses_less_water']}"
          f"   P(no more stress)={cmp_['prob_treatment_no_more_stress']}   winner: {cmp_['winner']}")
    print(f"  wrote {out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

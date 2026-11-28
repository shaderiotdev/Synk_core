---
name: flagsmith-fleet-experiment
description: Run a Flagsmith A/B experiment on a fleet of physical devices (IoT controllers, sensors, pumps) end to end with the Flagsmith CLI - set up the flag, kill switch, metrics and experiment, instrument device code, start, judge results with guardrails, and roll out or stop. Use when someone wants to test a device behaviour change across a fleet, or asks whether a running fleet experiment is safe to ship.
---

# Flagsmith fleet experiment

Physical devices can't be hot-fixed like a web page: a bad variant floods a field or starves a plant. So this skill puts a **kill switch** in place before anything changes, judges every result against **guardrails**, and keeps a human on every irreversible step.

Requires Flagsmith CLI v2+ (`flagsmith login && flagsmith init` done in this repo), Python 3, and a warehouse connected in Flagsmith. All calls run through `scripts/fleetx.py`, which prints one JSON line. Never print or ask for API keys.

## Who decides what

| Action | Agent alone | Needs the human |
|---|---|---|
| preflight, verdict, read anything | ✅ | |
| setup (creates things, starts nothing) | ✅ after the human OKs the plan | |
| edit device code | | show diff, apply after OK |
| start experiment | | `--confirm <id>` |
| pause on GUARDRAIL_BREACH or BLOCKED | ✅ then tell the human at once | |
| pause for any other reason | | `--confirm <id>` |
| ship / complete (any decision) | | `--confirm <id>:<decision>` |
| kill switch on/off | | `--confirm <kill_switch>` |
| production environment | | refuse unless the human gives a reason |

The script enforces these gates; if it returns `"refused"`, ask the human. Never invent a `--confirm` value they did not give you.

## Workflow

1. **Spec.** Write `fleet-experiment.json` (copy `examples/watering_mode.json`). One metric has `"role":"primary"`; others are guardrails. Each variant needs a `key`.
2. **Preflight.** `python scripts/fleetx.py preflight fleet-experiment.json`. Fix any `blockers`. Show the human the `todo` list as the plan and wait for OK.
3. **Setup.** `python scripts/fleetx.py setup fleet-experiment.json`. Idempotent: safe to re-run. The experiment is created, not started.
4. **Instrument devices.** Read `references/device-code.md` and change the device code so each device: uses its stable device ID as the identity; calls the experiment flag on boot (records the exposure); polls the kill switch before every actuation; tracks each metric event with exactly the spec's event name; flushes before sleep. Show the diff; apply after OK.
5. **Start.** Ask: "Start experiment <id> on <env>?" On yes: `start fleet-experiment.json --confirm <id>`. It refuses if the kill switch is missing or off.
6. **Watch.** `verdict fleet-experiment.json --refresh` (refresh is allowed once per 5 min). Verdicts:
   - `WAIT` / `INCONCLUSIVE`: keep running; tell the human how long.
   - `GUARDRAIL_BREACH` or `BLOCKED`: run `pause` straight away, then tell the human what broke and recommend `control`.
   - `WINNER` / `CONTROL_WINS`: report lift, 95% interval and guardrails in 3 lines; ask which decision to ship.
7. **Ship.** `ship fleet-experiment.json --confirm <id>:<decision>`. It re-reads results and refuses a variant the data doesn't support unless the human gives `--override-reason`. Report `flag_now`.
8. **Emergency.** If the human reports a leak or flood: `killswitch fleet-experiment.json off --confirm <kill_switch>`.

## Rules

- Run commands from the repo root that holds `flagsmith.json`; paths above are relative to this skill folder.
- On `"ok":false` with `"error"`, stop and show the error. Don't work around it.
- Don't re-read files or re-run a command whose JSON you already have.
- Keep reports to the human short: verdict, numbers, the one decision you need.

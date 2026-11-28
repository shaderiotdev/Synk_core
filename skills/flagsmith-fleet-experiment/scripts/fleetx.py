#!/usr/bin/env python3
"""fleetx: run a Flagsmith A/B experiment on a fleet of physical devices.

Every call goes through the Flagsmith CLI (v2+), using its stored login and the
flagsmith.json in the current directory. The script never handles API keys.

Output is one compact JSON line per command so a coding agent spends few tokens
reading it. Exit 0 = ok, 1 = refused (a safety gate said no), 2 = error.

  preflight SPEC                        read-only checks + what setup would do
  setup SPEC                            create/reuse flag, variants, kill switch,
                                        metrics, experiment (left NOT started)
  start SPEC --confirm EXP_ID           start the experiment            [human]
  verdict SPEC [--refresh]              read results, apply the gates
  pause SPEC                            pause; allowed alone only on a guardrail
                                        breach, otherwise needs --confirm EXP_ID
  ship SPEC --confirm EXP_ID:DECISION   complete + roll out          [human]
                                        DECISION = <variant key> | control | disable
  killswitch SPEC on|off --confirm FLAG flip the fleet kill switch    [human]
"""

from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import sys

MIN_PER_ARM = 50          # Flagsmith shows no inference below this
WIN = 0.95                # chance_to_win needed to call a winner
BREACH = 0.05             # guardrail chance_to_win at/below this = 95% likely worse
SRM_ALARM = 0.001         # sample-ratio-mismatch p-value alarm
PRIMARY = {"down": "decrease", "up": "increase"}
GUARD = {"down": "not_increase", "up": "not_decrease"}


# --------------------------------------------------------------------------- io
def out(obj: dict, code: int = 0) -> None:
    print(json.dumps(obj, separators=(",", ":"), default=str))
    sys.exit(code)


def fail(step: str, msg: str) -> None:
    out({"ok": False, "step": step, "error": msg.strip()[-400:]}, 2)


def refuse(reason: str, **extra) -> None:
    out({"ok": False, "refused": reason, **extra}, 1)


EXE = shutil.which("flagsmith")


def cli(*args: str, body: dict | None = None, step: str = "cli"):
    if not EXE:
        fail("cli", "Flagsmith CLI not found. Install v2+: https://docs.flagsmith.com/integrating-with-flagsmith/CLI")
    cmd = [EXE, *args, "--no-input"]
    if body is not None:
        cmd += ["--input", "-"]
    p = subprocess.run(cmd, input=json.dumps(body) if body is not None else None,
                       capture_output=True, text=True, encoding="utf-8")
    if p.returncode != 0:
        fail(step, f"{' '.join(args[:3])}: {p.stderr or p.stdout}")
    text = p.stdout.strip()
    try:
        return json.loads(text) if text else None
    except json.JSONDecodeError:
        return text


class Ctx:
    def __init__(self, spec_path: str):
        try:
            with open(spec_path, encoding="utf-8") as f:
                self.spec = json.load(f)
        except (OSError, json.JSONDecodeError) as e:
            fail("spec", str(e))
        s = self.spec
        for k in ("flag", "control", "variants", "kill_switch", "metrics", "name", "hypothesis"):
            if k not in s:
                fail("spec", f"missing '{k}'")
        if sum(1 for m in s["metrics"] if m.get("role") == "primary") != 1:
            fail("spec", "exactly one metric needs role 'primary'")
        cfg = cli("config", "--json", step="config")
        env = (cfg or {}).get("environment") or {}
        self.env_key = env.get("value")
        self.env_name = env.get("name") or ""
        if not self.env_key:
            fail("config", "No environment bound. Run: flagsmith login && flagsmith init")
        self.base = f"api/v1/environments/{self.env_key}/"

    def api(self, path: str, method: str = "GET", body: dict | None = None, step: str = "api"):
        args = ["api", self.base + path]
        if method != "GET":
            args += ["-X", method]
        if body is None and method != "GET":
            body = {}
        return cli(*args, body=body, step=step)

    def is_prod(self) -> bool:
        return "prod" in self.env_name.lower()

    # ------------------------------------------------------------ lookups
    def features(self) -> dict:
        return {f["name"]: f for f in (cli("feature", "list", "--json", step="features") or [])}

    def metrics(self) -> list:
        res = self.api("experiment-metrics/", step="metrics")
        return res.get("results", res) if isinstance(res, dict) else (res or [])

    def experiment(self):
        res = self.api(f"experiments/?q={self.spec['flag']}", step="experiments")
        items = res.get("results", res) if isinstance(res, dict) else (res or [])
        live = [e for e in items
                if (e.get("feature") or {}).get("name") == self.spec["flag"] and e.get("status") != "completed"]
        return live[0] if live else None

    def warehouse(self) -> str:
        res = self.api("warehouse-connections/", step="warehouse")
        items = res if isinstance(res, list) else (res or {}).get("results", [])
        if not items:
            return "none"
        w = items[0]
        # Flagsmith's managed warehouse needs no credentials; treat it as ready unless it errored.
        if w.get("warehouse_type") == "flagsmith" and w.get("status") != "errored":
            return "connected"
        return w.get("status", "unknown")

    def kill_switch_state(self):
        if self.spec["kill_switch"] not in self.features():
            return None
        return bool((cli("flag", "get", self.spec["kill_switch"], "--json", step="kill_switch") or {}).get("enabled"))


def match_metric(existing: list, m: dict):
    for e in existing:
        if (e.get("definition") or {}).get("event") == m["event"] and e.get("aggregation") == m["aggregation"]:
            return e
    return None


# ------------------------------------------------------------------ commands
def preflight(c: Ctx) -> None:
    s, feats = c.spec, c.features()
    flag = feats.get(s["flag"])
    have_keys = {v.get("key") for v in (flag or {}).get("variants") or []}
    existing = c.metrics()
    exp = c.experiment()
    todo = []
    if not flag:
        todo.append(f"create flag {s['flag']} (control={s['control']})")
    todo += [f"add variant {v['key']}" for v in s["variants"] if v["key"] not in have_keys]
    if s["kill_switch"] not in feats:
        todo.append(f"create kill switch {s['kill_switch']} (on)")
    todo += [f"create metric {m['name']}" for m in s["metrics"] if not match_metric(existing, m)]
    if not exp:
        todo.append("create experiment (not started)")
    wh = c.warehouse()
    blockers = []
    if wh != "connected":
        blockers.append(f"warehouse is '{wh}': connect one in Flagsmith > Metrics first")
    if c.is_prod():
        blockers.append("environment looks like production: needs explicit human OK")
    out({"ok": not blockers, "env": c.env_name, "warehouse": wh,
         "kill_switch_on": c.kill_switch_state(),
         "experiment": exp and {"id": exp["id"], "status": exp["status"]},
         "todo": todo, "blockers": blockers}, 1 if blockers else 0)


def setup(c: Ctx) -> None:
    s = c.spec
    if c.is_prod():
        refuse("production environment: run setup in a non-production environment")
    if c.warehouse() != "connected":
        refuse("no connected warehouse: events would not be stored")
    feats, made = c.features(), []

    # kill switch first: the fleet must be stoppable before anything changes
    if s["kill_switch"] not in feats:
        cli("feature", "create", s["kill_switch"], "--enabled", "--description",
            "Fleet kill switch: off stops every pump", "--json", step="kill_switch")
        made.append(s["kill_switch"])

    if s["flag"] not in feats:
        cli("feature", "create", s["flag"], "--value", s["control"], "--enabled", "--json", step="flag")
        made.append(s["flag"])
        have = set()
    else:
        have = {v.get("key") for v in feats[s["flag"]].get("variants") or []}
    for v in s["variants"]:
        if v["key"] not in have:
            cli("feature", "variant", "add", s["flag"], "--value", str(v["value"]), "--key", v["key"],
                "--weight", "0", "--json", step="variant")
            made.append(f"variant:{v['key']}")
    flag = c.features()[s["flag"]]
    by_key = {v.get("key"): v["id"] for v in flag.get("variants") or []}
    missing = [v["key"] for v in s["variants"] if v["key"] not in by_key]
    if missing:
        fail("variant", f"variants without keys record no exposures; missing keys: {missing}")

    existing, attach = c.metrics(), []
    for m in s["metrics"]:
        e = match_metric(existing, m)
        if not e:
            e = c.api("experiment-metrics/", "POST", {
                "name": m["name"], "description": m.get("description", ""),
                "aggregation": m["aggregation"], "direction": m["direction"],
                "definition": {"version": 1, "event": m["event"]}}, step="metric")
            made.append(f"metric:{m['name']}")
        table = PRIMARY if m.get("role") == "primary" else GUARD
        attach.append({"metric": e["id"], "expected_direction": table[m["direction"]]})

    exp = c.experiment()
    if not exp:
        exp = c.api("experiments/", "POST", {
            "feature": flag["id"], "name": s["name"], "hypothesis": s["hypothesis"],
            "metrics": attach,
            "experiment_rollout": {
                "enabled": True,
                "rollout_percentage": s.get("rollout_percentage", 100),
                "feature_state_value": {"type": "string", "value": s["control"]},
                "multivariate_feature_state_values": [
                    {"multivariate_feature_option": by_key[v["key"]], "percentage_allocation": v["percentage"]}
                    for v in s["variants"]]}}, step="experiment")
        made.append("experiment")
    out({"ok": True, "experiment": {"id": exp["id"], "status": exp["status"]},
         "created": made, "next": "instrument devices, then ask the human to approve start"})


def start(c: Ctx, confirm: str | None) -> None:
    exp = c.experiment() or fail("start", "no experiment: run setup first")
    if confirm != str(exp["id"]):
        refuse("start needs the human's go-ahead", need=f"--confirm {exp['id']}")
    if c.kill_switch_state() is not True:
        refuse("kill switch is missing or off: devices could not be stopped")
    if exp["status"] == "created":
        exp = c.api(f"experiments/{exp['id']}/start/", "POST", step="start")
    out({"ok": exp["status"] == "running", "experiment": {"id": exp["id"], "status": exp["status"]}})


def judge(c: Ctx, refresh: bool) -> dict:
    exp = c.experiment() or fail("verdict", "no running experiment for this flag")
    eid = exp["id"]
    note = None
    if refresh:
        p = subprocess.run([EXE, "api", c.base + f"experiments/{eid}/results/refresh/", "-X", "POST",
                            "--no-input"], capture_output=True, text=True, encoding="utf-8")
        if p.returncode != 0:
            note = "refresh skipped (Flagsmith allows one per 5 min)"
    res = (c.api(f"experiments/{eid}/results/", step="results") or {}).get("results")
    v = {"experiment": eid, "status": exp["status"]}
    if note:
        v["note"] = note
    if not res or not res.get("payload"):
        return {**v, "verdict": "WAIT", "why": "no results computed yet; refresh in 5 min"}
    v["as_of"] = res.get("as_of")
    detail = c.api(f"experiments/{eid}/", step="experiment")
    roles = {m["metric"]: ("primary" if m["expected_direction"] in ("increase", "decrease") else "guardrail",
                           m.get("metric_name")) for m in detail.get("metrics", [])}
    payload = res["payload"]
    srm = payload.get("srm_p_value")
    rows, primary, breaches, small = [], {}, [], False
    for mr in payload.get("metrics", []):
        role, name = roles.get(mr["metric_id"], ("guardrail", str(mr["metric_id"])))
        ns = {k: s.get("n", 0) for k, s in mr.get("variants", {}).items()}
        small = small or any(n < MIN_PER_ARM for n in ns.values())
        for key, inf in (mr.get("inference") or {}).items():
            row = {"metric": name, "role": role, "variant": key, "n": ns}
            if inf:
                row.update(lift=round(inf["lift"], 3), ci=[round(inf["ci_low"], 3), round(inf["ci_high"], 3)],
                           p_win=round(inf["chance_to_win"], 3))
                if role == "primary":
                    primary[key] = inf["chance_to_win"]
                elif inf["chance_to_win"] <= BREACH:
                    breaches.append(f"{name} ({key})")
            rows.append(row)
    v["metrics"] = rows
    if srm is not None and srm < SRM_ALARM:
        return {**v, "verdict": "BLOCKED", "why": f"sample ratio mismatch p={srm:.2g}: assignment is broken",
                "agent_may": ["pause"]}
    if breaches:
        return {**v, "verdict": "GUARDRAIL_BREACH", "why": f"95%+ likely worse on {', '.join(breaches)}",
                "recommend": "control", "agent_may": ["pause"]}
    if small or not primary:
        return {**v, "verdict": "WAIT", "why": f"need {MIN_PER_ARM}+ devices per arm and a primary result"}
    best = max(primary, key=primary.get)
    if primary[best] >= WIN:
        return {**v, "verdict": "WINNER", "recommend": best, "why": f"{best} p_win={primary[best]:.3f}",
                "ask_human": f"ship --confirm {eid}:{best}"}
    if all(p <= 1 - WIN for p in primary.values()):
        return {**v, "verdict": "CONTROL_WINS", "recommend": "control",
                "ask_human": f"ship --confirm {eid}:control"}
    return {**v, "verdict": "INCONCLUSIVE", "why": "no variant at 95%; keep running or keep control"}


def verdict(c: Ctx, refresh: bool) -> None:
    out({"ok": True, **judge(c, refresh)})


def pause(c: Ctx, confirm: str | None) -> None:
    v = judge(c, refresh=False)
    eid = v["experiment"]
    if v["verdict"] not in ("GUARDRAIL_BREACH", "BLOCKED") and confirm != str(eid):
        refuse("pausing without a breach needs the human", need=f"--confirm {eid}")
    exp = c.api(f"experiments/{eid}/pause/", "POST", step="pause")
    out({"ok": exp["status"] == "paused", "experiment": {"id": eid, "status": exp["status"]},
         "because": v["verdict"]})


def ship(c: Ctx, confirm: str | None, override: str | None) -> None:
    v = judge(c, refresh=False)
    eid = v["experiment"]
    if not confirm or ":" not in confirm or confirm.split(":", 1)[0] != str(eid):
        refuse("shipping needs the human's decision", need=f"--confirm {eid}:<variant key|control|disable>",
               verdict=v["verdict"], recommend=v.get("recommend"))
    decision = confirm.split(":", 1)[1]
    if c.is_prod() and override is None:
        refuse("production: pass --override-reason with the human's reason")
    if decision not in ("control", "disable"):
        if v["verdict"] != "WINNER" or v.get("recommend") != decision:
            if not override:
                refuse(f"results do not support shipping '{decision}'", verdict=v["verdict"],
                       recommend=v.get("recommend"), need="--override-reason '<human reason>'")
        flag = c.features()[c.spec["flag"]]
        ids = {x.get("key"): x["id"] for x in flag.get("variants") or []}
        if decision not in ids:
            fail("ship", f"unknown variant key {decision}")
        body = {"rollout_decision": "variant", "rollout_variant": ids[decision]}
    else:
        body = {"rollout_decision": decision}
    exp = c.api(f"experiments/{eid}/complete/", "POST", body, step="complete")
    live = cli("flag", "get", c.spec["flag"], "--json", step="verify") or {}
    out({"ok": exp["status"] == "completed", "experiment": {"id": eid, "status": exp["status"]},
         "shipped": decision, "flag_now": {"enabled": live.get("enabled"), "value": live.get("value")},
         "override": override})


def killswitch(c: Ctx, state: str, confirm: str | None) -> None:
    ks = c.spec["kill_switch"]
    if confirm != ks:
        refuse(f"turning every pump {state} needs the human", need=f"--confirm {ks}")
    cli("flag", "enable" if state == "on" else "disable", ks, "--yes", "--json", step="killswitch")
    out({"ok": c.kill_switch_state() == (state == "on"), "kill_switch": ks, "now": state})


def main() -> None:
    ap = argparse.ArgumentParser(prog="fleetx", description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("command", choices=["preflight", "setup", "start", "verdict", "pause", "ship", "killswitch"])
    ap.add_argument("spec")
    ap.add_argument("state", nargs="?", choices=["on", "off"])
    ap.add_argument("--confirm")
    ap.add_argument("--refresh", action="store_true")
    ap.add_argument("--override-reason")
    a = ap.parse_args()
    c = Ctx(a.spec)
    if a.command == "preflight":
        preflight(c)
    elif a.command == "setup":
        setup(c)
    elif a.command == "start":
        start(c, a.confirm)
    elif a.command == "verdict":
        verdict(c, a.refresh)
    elif a.command == "pause":
        pause(c, a.confirm)
    elif a.command == "ship":
        ship(c, a.confirm, a.override_reason)
    elif a.command == "killswitch":
        if not a.state:
            fail("args", "killswitch needs on|off")
        killswitch(c, a.state, a.confirm)


if __name__ == "__main__":
    main()

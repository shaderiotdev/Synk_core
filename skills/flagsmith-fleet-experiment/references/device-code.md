# Instrumenting devices

Exposures and metric events are joined **per identity**, so every call from one device must use the same stable ID (serial number, MAC, or e.g. `synk-core-042`). Use the environment's **client-side key** on devices, never a server or admin key.

## A. Gateways / Raspberry Pi / anything with Python (Flagsmith SDK)

```python
from flagsmith import Flagsmith
from flagsmith.analytics import EventProcessorConfig

fs = Flagsmith(environment_key=ENV_KEY, enable_events=True,
               event_processor_config=EventProcessorConfig(flush_interval_seconds=10))

# On boot: get the strategy for THIS device. Records the exposure.
flag = fs.get_experiment_flag("watering_mode", identifier=DEVICE_ID,
                              traits={"climate_zone": ZONE, "crop": CROP})
strategy = flag.value if flag.enabled else "moisture_trigger"   # control as fallback

# Before every actuation: the kill switch wins over the experiment.
if fs.get_environment_flags().is_feature_enabled("pump_enabled"):
    ml = pump.run(strategy)
    fs.track_event("water_delivered", identifier=DEVICE_ID, value=ml)

fs.flush_events()   # before deep sleep or shutdown, or buffered events are lost
```

Cache the kill-switch result for a few seconds, not minutes: it is the emergency stop.

## B. Microcontrollers without an SDK (ESP32 / MicroPython over HTTPS)

```python
import urequests, ujson, time
API = "https://edge.api.flagsmith.com/api/v1/"
EVENTS = "https://events.api.flagsmith.com/v1/events"
H = {"X-Environment-Key": ENV_KEY, "Content-Type": "application/json"}

def identity_flags():
    r = urequests.post(API + "identities/", headers=H, data=ujson.dumps(
        {"identifier": DEVICE_ID, "traits": [{"trait_key": "crop", "trait_value": CROP}]}))
    flags = {f["feature"]["name"]: f for f in r.json()["flags"]}; r.close()
    return flags

def now_ms():  # needs NTP sync first (ntptime.settime()); ESP32 epoch is 2000-01-01
    return (time.time() + 946684800) * 1000

def send(events):  # batch to save radio time; Flagsmith rejects timestamps before 2020
    r = urequests.post(EVENTS, headers=H, data=ujson.dumps({"events": events})); r.close()

f = identity_flags()["watering_mode"]
exp = (f.get("metadata") or {}).get("experiment") or {}
strategy = f["feature_state_value"] if f["enabled"] else "moisture_trigger"
batch = []
if exp.get("in_experiment") and f.get("variant"):          # exposure: only when enrolled
    batch.append({"event": "$flag_exposure", "feature_name": "watering_mode",
                  "identifier": DEVICE_ID, "value": f["variant"],
                  "metadata": {"experiment_id": exp["id"]}, "timestamp": now_ms()})

# later, after each watering (re-check pump_enabled via identity_flags() first):
batch.append({"event": "water_delivered", "identifier": DEVICE_ID,
              "value": str(ml), "timestamp": now_ms()})
send(batch)
```

## Checklist for the diff you show the human
- [ ] identity = stable device ID, same in every call
- [ ] experiment flag read on boot via `get_experiment_flag` (A) or exposure event sent only when `in_experiment` (B)
- [ ] fallback to the control value if the flag is missing or disabled
- [ ] kill switch checked before every actuation
- [ ] event names exactly match the spec's metrics
- [ ] events flushed/sent before sleep

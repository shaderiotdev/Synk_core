# Synk Core x Flagsmith: the real device

One physical Synk Core (ESP32) joins the fleet as the Flagsmith identity `synk-core-real-01`. Flagsmith decides how it waters and can stop its pump instantly.

| What you do in Flagsmith | What the device does |
|---|---|
| `pump_enabled` OFF | pump stops at once, LED **red** |
| Flagsmith unreachable | pump stays off, LED **purple** (fail-safe) |
| `irrigation_strategy` = `moisture_trigger` | waters only when soil is dry and it isn't raining |
| `irrigation_strategy` = `fixed_schedule` (identity override) | waters every minute, even when wet or raining |
| `irrigation_strategy` = `eco_trigger` | waits until nearly wilting, short top-up |

Every watering sends a real `water_delivered` event (ml) to Flagsmith. LED: **green** ready, **blue** watering, **amber** rain detected.

## Wiring (soldered on a perfboard)

![Wiring diagram](wiring.svg)

The ESP32 sits on female headers so it can be removed; 5V, 3.3V and GND are bare-wire buses along the board, and sensors plug into 3-pin headers.

| Part | Part pin | ESP32 pin |
|---|---|---|
| Capacitive soil sensor v1.2 | VCC / GND / AOUT | **VIN (5V)** / GND / **D35** |
| DS18B20 (soil temperature) | Red / Black / Yellow | 3V3 / GND / **D4** |
| WS2812 LED breakout | 5V / DI / GND | **VIN** / **D25** / GND |
| Relay module | VCC / GND / IN | **VIN** / GND / **D26** |
| Pump | via relay | battery + → COM, NO → pump +, pump − → battery − |

- The soil sensor read 0 on 3.3V; on 5V it works, and its output stays below 3.3V, so D35 is safe.
- The DS18B20 uses the ESP32's internal pull-up (set in the code). A 4.7 kΩ resistor from data to 3.3V is more reliable on long cables.
- Boot pins (0, 2, 5, 12, 15) and ADC2 pins (they stop working while Wi-Fi is on) are avoided.
- Rain sensor (D27) and AHT10 (D21/D22) are supported but optional: set `HAS_RAIN_SENSOR` / `HAS_AHT10` to `true` if you wire them.

## Flash it (Arduino IDE)

1. Boards Manager: install **esp32 by Espressif Systems**.
2. Library Manager: install **ArduinoJson** (v7), **OneWire**, **DallasTemperature**, **Adafruit AHTX0**, **Adafruit NeoPixel**.
3. Open `synk_core_flagsmith/synk_core_flagsmith.ino` and set `WIFI_SSID` and `WIFI_PASSWORD`.
4. Tools → Board: **ESP32 Dev Module**, and pick the COM port that appears when you plug the board in.
5. Upload, then open Serial Monitor at **115200**.

## Calibrate (2 minutes)

- Soil sensor: note `raw` in the Serial Monitor with the probe in dry air → `MOISTURE_RAW_DRY`; in a cup of water → `MOISTURE_RAW_WET`.
- Pump: time how many seconds it takes to pump 100 ml → `PUMP_ML_PER_SEC = 100 / seconds`.
- If the relay clicks the wrong way round, flip `RELAY_ACTIVE_LOW`.

## Honest scope

The experiment statistics come from 120 simulated devices; this board is one real device on the same flags, sending real sensor-driven events. Certificate checking is skipped (`setInsecure()`) to keep the demo simple; pin the certificate before real deployment.

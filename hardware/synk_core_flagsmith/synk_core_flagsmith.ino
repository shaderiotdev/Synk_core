/*
  Synk Core x Flagsmith: a real irrigation controller driven by feature flags.

  Board: classic ESP32 (ESP32 DevKit V1 / ESP32-WROOM-32). Arduino board: "ESP32 Dev Module".
  Every POLL_MS the device asks Flagsmith for ITS flags (it is an identity,
  e.g. "synk-core-real-01"), then:
    - pump_enabled OFF          -> pump stops at once, LED red     (kill switch)
    - Flagsmith unreachable     -> pump stays off, LED purple      (fail-safe)
    - irrigation_strategy value -> which watering logic runs:
        fixed_schedule   : water every FIXED_PERIOD_MS, ignores soil and rain
        moisture_trigger : water only when the soil is dry and it's not raining
        eco_trigger      : wait until nearly wilting, then a short top-up
  Each watering sends a real "water_delivered" event (ml) to Flagsmith.

  Libraries (Arduino Library Manager): ArduinoJson (v7), OneWire,
  DallasTemperature, Adafruit AHTX0, Adafruit NeoPixel.  Board package: esp32 by Espressif.
*/

#define ARDUINOJSON_USE_LONG_LONG 1
#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>
#include <Wire.h>
#include <OneWire.h>
#include <DallasTemperature.h>
#include <Adafruit_AHTX0.h>
#include <Adafruit_NeoPixel.h>
#include <time.h>

// ----------------------------------------------------------- your settings
const char* WIFI_SSID     = "YOUR_WIFI_NAME";
const char* WIFI_PASSWORD = "YOUR_WIFI_PASSWORD";
// Development environment's CLIENT-side key (safe on devices; never a ser. key)
const char* ENV_KEY       = "TPYMUSpZwuQ8ZMgphCVAM6";
const char* DEVICE_ID     = "synk-core-real-01";
const char* STRATEGY_FLAG = "irrigation_strategy";
const char* KILL_FLAG     = "pump_enabled";
const char* CROP          = "tomato";

// Pins for a classic ESP32 DevKit. Avoids boot pins (0, 2, 5, 12, 15) and ADC2,
// which stops working while Wi-Fi is on.
const int PIN_MOISTURE = 35;   // capacitive sensor AOUT (ADC1, input-only pin); sensor powered from 5V
const int PIN_RAIN     = 27;   // rain sensor DO (LOW = wet on most modules)
const int PIN_ONEWIRE  = 4;    // DS18B20 data (internal pull-up; a 4.7k to 3.3V is more reliable)
const int PIN_SDA      = 21;   // AHT10 (default I2C pins)
const int PIN_SCL      = 22;
const int PIN_RELAY    = 26;   // relay IN, through 3 diodes in series (stripes toward D26)
const int PIN_LED      = 25;   // WS2812 status LED, DI pin
// Optional parts: set true only if they are wired.
const bool HAS_RAIN_SENSOR = false;
const bool HAS_AHT10       = false;
const bool RAIN_ACTIVE_LOW  = true;

// Calibration: print raw values (see Serial) with the probe in dry air and in a cup of water
const int MOISTURE_RAW_DRY = 2500;   // your probe in dry air on 5V (~2450-2510)
const int MOISTURE_RAW_WET = 1100;   // provisional: re-measure with the tip in water
const float PUMP_ML_PER_SEC = 25.0;   // time how long your pump takes to fill 100 ml

// Demo timing (minutes, not hours, so it shows on camera)
const float LOW_PCT = 35.0, HIGH_PCT = 55.0, WILT_PCT = 20.0;
const float STOP_PCT = 45.0;   // moisture_trigger: start below LOW_PCT, stop at STOP_PCT
const unsigned long POLL_MS         = 2000;
const unsigned long FIXED_PERIOD_MS = 60000;
const unsigned long FIXED_RUN_MS    = 6000;   // long enough to flip the kill switch mid-run
const unsigned long MAX_RUN_MS      = 15000;  // hard safety cap per watering run
const unsigned long COOLDOWN_MS     = 5000;   // pause after a run before re-checking

const char* FLAGS_URL  = "https://edge.api.flagsmith.com/api/v1/identities/";
const char* EVENTS_URL = "https://events.api.flagsmith.com/v1/events";

// ----------------------------------------------------------------- state
OneWire oneWire(PIN_ONEWIRE);
DallasTemperature ds18b20(&oneWire);
Adafruit_AHTX0 aht;
Adafruit_NeoPixel led(1, PIN_LED, NEO_GRB + NEO_KHZ800);
bool ahtOk = false;

struct Readings { float moisture; int raw; float soilC; float airC; float humidity; bool raining; } r;
struct Flags { bool ok; bool pumpEnabled; String strategy; String variant; bool inExperiment; int experimentId; } f;

bool pumping = false;
unsigned long pumpStartedAt = 0, pumpRunMs = 0, lastWaterAt = 0, lastFixedAt = 0, lastPoll = 0;
bool exposureSent = false;
long waterTotalMl = 0;   // shown on the website as "water since power-on"
String lastStrategy = "";

// ----------------------------------------------------------------- helpers
// Relay board: LOW on IN = ON, HIGH = OFF. Its 5V input leaks at the ESP32's 3.3V "high",
// so 3 diodes in series on the IN wire (stripes toward D26) block the leak.
void setRelay(bool on) {
  digitalWrite(PIN_RELAY, on ? LOW : HIGH);
}

void setLed(uint8_t red, uint8_t green, uint8_t blue) {
  led.setPixelColor(0, led.Color(red, green, blue));
  led.show();
}

uint64_t nowMs() { return (uint64_t)time(nullptr) * 1000ULL; }

unsigned long lastWifiTry = 0;

// Lists nearby networks once at boot, so you can see if yours is visible (2.4 GHz only).
void scanWifi() {
  Serial.println("Scanning Wi-Fi (ESP32 only sees 2.4 GHz)...");
  int n = WiFi.scanNetworks();
  bool found = false;
  for (int i = 0; i < n && i < 15; i++) {
    bool mine = WiFi.SSID(i) == WIFI_SSID;
    found |= mine;
    Serial.printf("  %s \"%s\" signal %d dBm%s\n", mine ? ">>" : "  ", WiFi.SSID(i).c_str(), WiFi.RSSI(i),
                  mine ? "  <- your network" : "");
  }
  if (!found) Serial.printf("!! \"%s\" not found: check the name, and that it is 2.4 GHz\n", WIFI_SSID);
  WiFi.scanDelete();
}

void connectWifi() {
  if (WiFi.status() == WL_CONNECTED) return;
  if (lastWifiTry && millis() - lastWifiTry < 15000) return;  // don't restart a connection in progress
  lastWifiTry = millis();
  WiFi.disconnect(true);
  delay(100);
  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  Serial.print("WiFi");
  for (int i = 0; i < 40 && WiFi.status() != WL_CONNECTED; i++) { delay(250); Serial.print("."); }
  if (WiFi.status() == WL_CONNECTED) {
    Serial.printf(" connected, IP %s\n", WiFi.localIP().toString().c_str());
  } else {
    Serial.printf(" FAILED (status %d: 1 = network not found, 4 = wrong password, 6 = not connected yet)\n",
                  (int)WiFi.status());
  }
}

void readSensors() {
  long sum = 0;
  for (int i = 0; i < 16; i++) { sum += analogRead(PIN_MOISTURE); delayMicroseconds(200); }
  r.raw = sum / 16;  // average of 16 samples: steadier reading
  r.moisture = constrain(100.0 * (MOISTURE_RAW_DRY - r.raw) / (MOISTURE_RAW_DRY - MOISTURE_RAW_WET), 0.0, 100.0);
  ds18b20.requestTemperatures();
  r.soilC = ds18b20.getTempCByIndex(0);
  if (HAS_AHT10 && ahtOk) {
    sensors_event_t hum, temp;
    aht.getEvent(&hum, &temp);
    r.airC = temp.temperature;
    r.humidity = hum.relative_humidity;
  }
  r.raining = HAS_RAIN_SENSOR && ((digitalRead(PIN_RAIN) == LOW) == RAIN_ACTIVE_LOW);
}

// Ask Flagsmith for this device's flags; also tells Flagsmith its live traits.
void fetchFlags() {
  f.ok = false;
  if (WiFi.status() != WL_CONNECTED) return;
  WiFiClientSecure client;
  client.setInsecure();  // demo shortcut: no certificate pinning
  HTTPClient http;
  http.setTimeout(4000);
  if (!http.begin(client, FLAGS_URL)) return;
  http.addHeader("Content-Type", "application/json");
  http.addHeader("X-Environment-Key", ENV_KEY);

  JsonDocument body;
  body["identifier"] = DEVICE_ID;
  JsonArray traits = body["traits"].to<JsonArray>();
  JsonObject t1 = traits.add<JsonObject>(); t1["trait_key"] = "hardware";      t1["trait_value"] = "esp32";
  JsonObject t2 = traits.add<JsonObject>(); t2["trait_key"] = "crop";          t2["trait_value"] = CROP;
  JsonObject t3 = traits.add<JsonObject>(); t3["trait_key"] = "soil_moisture"; t3["trait_value"] = (int)r.moisture;
  // Live readings for the website (it reads these traits back from Flagsmith)
  JsonObject t4 = traits.add<JsonObject>(); t4["trait_key"] = "soil_temp";      t4["trait_value"] = round(r.soilC * 10) / 10.0;
  JsonObject t5 = traits.add<JsonObject>(); t5["trait_key"] = "pump_state";     t5["trait_value"] = pumping ? "running" : "idle";
  JsonObject t6 = traits.add<JsonObject>(); t6["trait_key"] = "water_total_ml"; t6["trait_value"] = waterTotalMl;
  if (time(nullptr) > 1600000000) {  // only once the clock is set by NTP
    JsonObject t7 = traits.add<JsonObject>(); t7["trait_key"] = "last_seen";    t7["trait_value"] = (long)time(nullptr);
  }
  String payload;
  serializeJson(body, payload);

  int code = http.POST(payload);
  if (code != 200) { Serial.printf("flags HTTP %d\n", code); http.end(); return; }

  JsonDocument filter;
  filter["flags"][0]["enabled"] = true;
  filter["flags"][0]["feature_state_value"] = true;
  filter["flags"][0]["variant"] = true;
  filter["flags"][0]["feature"]["name"] = true;
  filter["flags"][0]["metadata"]["experiment"] = true;
  String resp = http.getString();  // handles chunked responses, unlike getStream()
  http.end();
  JsonDocument doc;
  DeserializationError err = deserializeJson(doc, resp, DeserializationOption::Filter(filter));
  if (err) { Serial.printf("flags JSON: %s\n", err.c_str()); return; }

  bool sawKill = false, sawStrategy = false;
  for (JsonObject fl : doc["flags"].as<JsonArray>()) {
    const char* name = fl["feature"]["name"] | "";
    if (strcmp(name, KILL_FLAG) == 0) { f.pumpEnabled = fl["enabled"] | false; sawKill = true; }
    if (strcmp(name, STRATEGY_FLAG) == 0) {
      sawStrategy = true;
      bool enabled = fl["enabled"] | false;
      f.strategy = enabled ? String(fl["feature_state_value"] | "moisture_trigger") : String("moisture_trigger");
      f.variant = String(fl["variant"] | "");
      f.inExperiment = fl["metadata"]["experiment"]["in_experiment"] | false;
      f.experimentId = fl["metadata"]["experiment"]["id"] | 0;
    }
  }
  if (!sawStrategy) f.strategy = "moisture_trigger";
  f.ok = sawKill;  // no kill switch in the answer = not safe to water
}

void sendEvent(const char* event, const String& value, const char* featureName = nullptr, int experimentId = 0) {
  if (WiFi.status() != WL_CONNECTED || time(nullptr) < 1600000000) return;  // need NTP time
  WiFiClientSecure client;
  client.setInsecure();
  HTTPClient http;
  http.setTimeout(4000);
  if (!http.begin(client, EVENTS_URL)) return;
  http.addHeader("Content-Type", "application/json");
  http.addHeader("X-Environment-Key", ENV_KEY);
  JsonDocument doc;
  JsonObject e = doc["events"].to<JsonArray>().add<JsonObject>();
  e["event"] = event;
  e["identifier"] = DEVICE_ID;
  e["value"] = value;
  e["timestamp"] = nowMs();
  if (featureName) { e["feature_name"] = featureName; e["metadata"]["experiment_id"] = experimentId; }
  String payload;
  serializeJson(doc, payload);
  int code = http.POST(payload);
  http.end();
  Serial.printf("  event %s=%s -> HTTP %d\n", event, value.c_str(), code);
}

void startPump(unsigned long runMs, const char* why) {
  pumpRunMs = min(runMs, MAX_RUN_MS);
  pumpStartedAt = millis();
  pumping = true;
  setRelay(true);
  Serial.printf(">> PUMP ON %lums (%s)\n", pumpRunMs, why);
}

void stopPump(const char* why) {
  if (!pumping) return;
  setRelay(false);
  pumping = false;
  unsigned long ran = millis() - pumpStartedAt;
  lastWaterAt = millis();
  int ml = (int)(ran / 1000.0 * PUMP_ML_PER_SEC);
  waterTotalMl += ml;
  Serial.printf(">> PUMP OFF after %lums, %d ml (%s)\n", ran, ml, why);
  sendEvent("water_delivered", String(ml));
}

// Called every poll (2 s). Starts and stops the pump from the soil reading.
void decideWatering() {
  unsigned long now = millis();
  bool cooled = lastWaterAt == 0 || now - lastWaterAt > COOLDOWN_MS;

  if (f.strategy == "fixed_schedule") {
    // The wasteful timer: ignores the soil completely.
    if (!pumping && (lastFixedAt == 0 || now - lastFixedAt >= FIXED_PERIOD_MS)) {
      lastFixedAt = now;
      startPump(FIXED_RUN_MS, "fixed schedule (ignores soil)");
    }
    return;
  }

  float startBelow = LOW_PCT, stopAt = STOP_PCT;           // moisture_trigger (default)
  if (f.strategy == "eco_trigger") { startBelow = WILT_PCT + 2; stopAt = LOW_PCT + 1; }

  if (pumping) {
    if (r.moisture >= stopAt) stopPump("soil is wet enough");
  } else if (r.moisture < startBelow && !r.raining && cooled) {
    startPump(MAX_RUN_MS, "soil is dry");                   // runs until wet, or the safety cap
  }
}

void showStatus() {
  if (!f.ok)                 setLed(160, 0, 160);   // purple: can't reach Flagsmith -> pump off
  else if (!f.pumpEnabled)   setLed(255, 0, 0);     // red: kill switch OFF
  else if (pumping)          setLed(0, 0, 255);     // blue: watering
  else if (r.raining)        setLed(255, 140, 0);   // amber: rain detected
  else                       setLed(0, 200, 0);     // green: ready
  const char* soilState = r.moisture < LOW_PCT ? "DRY" : (r.moisture >= STOP_PCT ? "WET" : "OK");
  Serial.printf("[%s] strategy=%s%s kill_switch=%s moisture=%.0f%% %s (raw %d) soil=%.1fC pump=%s",
                f.ok ? "online" : "OFFLINE", f.strategy.c_str(),
                f.inExperiment ? (" (experiment, variant " + f.variant + ")").c_str() : "",
                f.pumpEnabled ? "ON" : "OFF", r.moisture, soilState, r.raw, r.soilC, pumping ? "RUNNING" : "off");
  if (HAS_AHT10) Serial.printf(" air=%.1fC hum=%.0f%%", r.airC, r.humidity);
  if (HAS_RAIN_SENSOR) Serial.printf(" rain=%s", r.raining ? "yes" : "no");
  Serial.println();
}

// ----------------------------------------------------------------- main
void setup() {
  Serial.begin(115200);
  pinMode(PIN_RELAY, OUTPUT);
  setRelay(false);  // pump off before anything else
  pinMode(PIN_RAIN, INPUT_PULLUP);
  led.begin();
  led.setBrightness(30);  // visible on camera, low current (avoids brownout resets)
  setLed(160, 0, 160);
  analogReadResolution(12);
  pinMode(PIN_ONEWIRE, INPUT_PULLUP);  // no external resistor on our board
  ds18b20.begin();
  if (HAS_AHT10) {
    Wire.begin(PIN_SDA, PIN_SCL);
    ahtOk = aht.begin(&Wire);
    if (!ahtOk) Serial.println("AHT10 not found (check SDA/SCL)");
  }
  WiFi.mode(WIFI_STA);
  WiFi.disconnect();
  delay(100);
  scanWifi();
  connectWifi();
  configTime(19800, 0, "pool.ntp.org", "time.google.com");  // IST, needed for event timestamps
  Serial.printf("Synk Core %s starting\n", DEVICE_ID);
}

void loop() {
  unsigned long now = millis();

  // A running pump always stops on time, whatever else happens.
  if (pumping && now - pumpStartedAt >= pumpRunMs) stopPump("run complete");

  if (now - lastPoll >= POLL_MS || lastPoll == 0) {
    lastPoll = now;
    connectWifi();
    readSensors();
    static int netFails = 0;
    Flags prev = f;
    fetchFlags();
    if (f.ok) netFails = 0;
    else if (++netFails < 3 && prev.ok) f = prev;  // brief network hiccup: keep last known flags (~6 s max)

    if (!f.ok) stopPump("fail-safe: Flagsmith unreachable");
    else if (!f.pumpEnabled) stopPump("KILL SWITCH OFF in Flagsmith");
    else {
      if (f.strategy != lastStrategy) {
        Serial.printf("** strategy is now %s\n", f.strategy.c_str());
        lastStrategy = f.strategy;
        lastFixedAt = 0;
        exposureSent = false;
      }
      if (f.inExperiment && f.variant.length() && !exposureSent) {
        sendEvent("$flag_exposure", f.variant, STRATEGY_FLAG, f.experimentId);
        exposureSent = true;
      }
      decideWatering();
    }
    showStatus();
  }
  delay(20);
}

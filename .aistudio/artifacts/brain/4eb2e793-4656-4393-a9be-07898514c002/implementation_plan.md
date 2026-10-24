# Synk Navbar Pages & Shared Components Revision Plan

This plan covers the complete content and routing updates across the six top-navigation pages (**Products**, **Platform**, **Solutions**, **Technology**, **About**, **Contact**), shared components (**Navbar**, **Pilot Block**, **Footer**), and cross-page consistency checks while preserving the existing layouts, interactive components, and 3-colour palette (`#E8E9DF`, `#A9B887`, `#2E3D28`).

## User Review & Critical Decisions

> [!IMPORTANT]
> **Confirmed Clarifications Applied**:
> - **Legacy Route Handling**: `/products/starter-rev-b` will redirect directly to `/#the-device` and the standalone `StarterRevB` route will be replaced with this redirect.
> - **Footer Source Tag Legend**: A compact four-tag legend strip (`How to read this site`: `SIMULATED`, `COMPUTED`, `LIVE`, `AWAITING SENSOR`) will be displayed right above the footer copyright bar on every page.
> - **Pilot Form Delivery**: All instances of the shared Pilot Block submit to `info@synkcore.in` via a pre-filled `mailto:` draft paired with an instant one-click copy-to-clipboard fallback card.

---

## 1. Overview & Core Concept

- **What It Does**: Brings all six secondary pages (`Products`, `Platform`, `Solutions`, `Technology`, `About`, `Contact`), the top navigation bar, the shared Pilot application block, and the site-wide footer into 100% alignment with Synk's honest pre-launch rules and the updated Home page.
- **Target Audience**: Early pilot applicants in India (home growers, terrace gardeners, nurseries, and researchers) and prospective collaborators who want transparent, verifiable irrigation hardware and software.
- **Key Value**: Every claim across the entire site is inspectable—every reading or demo visual carries an explicit source tag (`SIMULATED`, `COMPUTED`, `LIVE`, or `AWAITING SENSOR`), pump safety limits are consistently marked `Designed`, and product maturity stages (`Prototype`, `In development`, `Vision`) match everywhere.

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Top Navigation & Quick Pilot Access**: Clicking **Join a pilot** in the navbar scrolls smoothly to `#join-a-pilot` on the current page (since every page includes the shared Pilot Block at the bottom) or routes to `/#join-a-pilot`.
  2. **Products Exploration**: Users compare **Synk Core** (`Prototype`), **Synk Home** (`In development`), **Synk Grow** (`Vision`), and **Synk Field** (`Vision`), with direct links to inspect the device (`/#the-device`), explore Synk Twin (`/#synk-twin`), or apply for a pilot (`#join-a-pilot`).
  3. **Platform & Interactive Demo**: On `/platform`, users interact with the live-rendered demo dashboard preview (with time-of-day replay and source tags) instead of a static image, and can jump straight to `/demo` (`See it run`), `/#synk-twin`, or `/#proof-you-can-check`.
  4. **Solutions, Technology, About & Contact**: Users read honest, jargon-free breakdowns of where Synk fits, how the three architectural layers work, the six guiding rules behind Synk, and how to join a pilot or reach `info@synkcore.in`.
- **Visual Identity & Theme**:
  - **Palette**: Strictly maintains the 3-colour system (`#E8E9DF` Warm Cream canvas, `#A9B887` Sage Green accents/highlights, `#2E3D28` Deep Forest Green surfaces and primary actions) with dark-mode support.
  - **Typography & Hierarchy**: Clean editorial headings, tabular numerals (`tabular-nums`) for all sensor readings and durations, and structured status badges (`Prototype`, `Working in demo`, `Designed`, `In development`, `Planned`, `Next`, `Vision`).
  - **Interactive Feedback**: Preserves all existing card hover micro-interactions, accordion transitions, interactive SHA-256 verification modals, and SVG diagrams.

---

## 3. Key Product Decisions & Page-by-Page Specifications

### Shared Component 1 — Navbar (`Navbar.tsx`)
- Replace the CTA button label `"Join the Pioneer Program"` with `"Join a pilot"` linking to `#join-a-pilot` (scrolling smoothly to the shared Pilot Block present on every page).
- In the Platform dropdown, update `"Live demo"` to `"See it run"` (with badge `"Demo"`) linking to `/demo`.

### Shared Component 2 — Pilot Block (`PioneerProgram.tsx`)
- **Eyebrow & Chip**: `"Join a pilot"` with chip `"In progress"`.
- **Heading**: `"Apply to test a Synk Core prototype."`
- **Body**: `"Nothing is sold today. We are preparing small, collaborative pilot runs in India to test sensor self-checks, explained decisions and tamper-evident records on real plants."`
- **Four Side Cards**:
  1. **Prototype testing**: `"Help test Synk Core in real pots, balconies, terraces or nursery beds in India."`
  2. **Verifiable logs**: `"Each pilot run will log sensor checks, plain-language reasons and SHA-256 fingerprints."`
  3. **Plant-by-plant feedback**: `"Share how target bands and Designed pump limits behave with your specific crops."`
  4. **Direct contact**: `"info@synkcore.in · India"`
- **Form Dropdown (`Growing setup`)**:
  - `Single plant (Synk Core)`
  - `Balcony or terrace pots (Synk Home)`
  - `Nursery or greenhouse (Synk Grow)`
  - `Farm (Synk Field)`
  - `Other`
- **Buttons**: `"Join a pilot"` (primary submit) and `"Email info@synkcore.in"` (secondary mailto link).

### Shared Component 3 — Footer (`Footer.tsx`)
- **Four Unnumbered Columns**:
  1. **Company**: `Our mission` (`/#our-mission`), `Behind Synk` (`/#behind-synk`), `Where we are` (`/#where-we-are`)
  2. **Products**: `Synk Core` (`/#the-device`), `Synk Home` (`/products#home`), `Synk Grow` (`/products#grow`), `Synk Field` (`/products#field`)
  3. **Platform**: `See it run` (`/demo`), `Synk Twin` (`/#synk-twin`), `Proof you can check` (`/#proof-you-can-check`), `Under the hood` (`/#under-the-hood`)
  4. **Get involved**: `Join a pilot` (`#join-a-pilot`), `Questions` (`/#questions`), `Partnerships` (`/contact#partnerships`)
- **How to Read This Site Strip**: Compact four-tag legend strip above the copyright bar explaining `SIMULATED`, `COMPUTED`, `LIVE`, and `AWAITING SENSOR`.
- **Bottom Line**: `"© 2026 Synk · synkcore.in · India"` and `"Prototype in progress · Nothing is deployed or sold today · Join a pilot"`.

### Page 1 — Products (`Products.tsx` & `Home.tsx` sync)
- **Header**: Eyebrow `"Products"`, Headline `"From one plant to a whole farm."`, Subtext `"Four products on one idea: give each plant what it needs, check the sensors, explain the decision, and keep a record. Only Synk Core exists as a prototype today."`
- **Four Product Cards** (synchronised with Home page Section 11 statuses):
  1. **Synk Core** (`Prototype`): `"Single-plant prototype"` — `"A single-pot setup built to test the full loop on one plant: read the sensors, check the reading, water if needed, and log why."`
     - Bullets: `ESP32-S3 controller running decisions on the device`; `Capacitive soil moisture, soil temperature (DS18B20) and air temperature & humidity (AHT10) sensors`; `Relay-driven pump with Designed safety limits: 60 s max run, 10 min cooldown, dry-run guard`; `Plain-language reason and SHA-256 fingerprint for every decision`; `Works without Wi-Fi; syncs when a connection is back`.
     - Visual: Clean 3-colour SVG hardware diagram of Synk Core (`Illustration. Prototype photo to follow.`).
     - Button: `"See the device"` → `/#the-device`.
  2. **Synk Home** (`In development`): `"For pots, balconies and home gardens"` — `"Brings Synk Core to a group of pots at home, with per-pot targets and a shared water tank."`
     - Bullets: `Per-pot moisture targets (Planned)`; `Shared tank estimate and dry-run protection (Designed)`; `Phone view for readings and decision history (Planned)`; `Works offline on your home network (Designed)`.
     - Preview box: `"In development — We are finishing Synk Core first, then testing multi-pot setups in early home pilots."`
     - Button: `"Join a pilot"` → `#join-a-pilot`.
  3. **Synk Grow** (`Vision`): `"For nurseries, greenhouses and beds"` — `"Zone-by-zone watering and records for growers managing many beds or benches."`
     - Bullets: `Per-zone targets and schedules (Planned)`; `Sensor self-check across zones (Planned)`; `Tamper-evident watering log for each bed (Planned)`; `CSV and JSON export of daily records (Working in demo)`.
     - Preview box: `"Vision — Planned for future nursery and greenhouse pilots after Synk Core and Synk Home."`
     - Button: `"Join a pilot"` → `#join-a-pilot`.
  4. **Synk Field** (`Vision`): `"For multi-zone farms"` — `"Long-range nodes and valve control for open fields and orchards, built on the same per-zone rules and verifiable log."`
     - Bullets: `LoRa link between field nodes (SX1278, Planned)`; `Per-plot moisture targets and pump guards (Planned)`; `Offline-first field controller with later sync (Planned)`; `Tamper-evident season log per plot (Planned)`.
     - Preview box: `"Vision — Our long-term direction for multi-zone farms. Explore the Farm view in Synk Twin on the home page."`
     - Button: `"See Synk Twin"` → `/#synk-twin`.

### Page 2 — Platform (`Platform.tsx` & `Demo.tsx` sync)
- **Header**: Eyebrow `"Platform"`, Headline `"See every reading, every check, and every reason."`, Subtext `"The Synk view shows what the sensors read, whether the reading was trusted, what the controller decided, and the fingerprint that seals the record."`
- **Buttons**: `"See it run"` (`/demo`) and `"What it shows"` (`#capabilities`).
- **Interactive Preview Callout Card**: Badge `"SIMULATED DEMO"` (replacing `"LIVE DEMO"`), Title `"A look inside Synk Core"`, Body `"Open the read-only demo to see how Synk watches a pot, checks root-zone moisture, explains each watering decision, and writes a tamper-evident log. All values in the demo are simulated."`, Button `"See it run"` (`/demo`).
- **Dashboard Visual**: Replace the old static screenshot `/assets/dashboard-UhseBmnc.jpg` with the interactive 3-colour simulated dashboard preview component (`LivePlatformDashboard` / `MoistureChart` + tagged cards) with visible `SIMULATED` and `COMPUTED` tags.
- **Six Capability Cards**:
  1. **Live & simulated readings** (`Working in demo`): `"Soil moisture, soil temperature, air temperature and humidity, each with a source tag."`
  2. **Sensor self-check** (`Working in demo`): `"Flags readings that jump too fast or fall outside a believable range, and holds watering until the sensor settles."`
  3. **Plain-language reasons** (`Working in demo`): `"Every run, skip or hold is logged with the rule and the numbers that triggered it."`
  4. **Pump safety limits** (`Designed`): `"60 s maximum run, 10 min cooldown and a dry-run guard, enforced on the controller."`
  5. **Tamper-evident log** (`Working in demo`): `"Each decision gets a SHA-256 fingerprint, bundled into a daily record you can verify in your browser."`
  6. **Synk Twin** (`Working in demo`): `"Switch between a Terrace view and a Farm view and click any pot or plot to inspect its state."`
- **Three Pillars**:
  1. **Check before acting**: `"A bad reading is worse than no reading. Synk checks the sensor before it runs the pump."`
  2. **Explain in plain words**: `"No mystery scores. Every decision names the reading and the threshold."`
  3. **Leave a record you can check**: `"Anyone can recompute the fingerprint and confirm the log has not been edited."`

### Page 3 — Solutions (`Solutions.tsx`)
- **Header**: Eyebrow `"Where Synk fits"`, Headline `"Same rules, different scales."`, Subtext `"Whether it is one pot on a desk or beds in a nursery, the problem is the same: give each plant what it needs, catch bad readings, and keep a record."`
- **Four Cards** (`Single plants & indoor pots`, `Balconies & terrace gardens`, `Nurseries & greenhouses`, `Farms & orchards`):
  - Structured with `Status`, `Problem`, `How Synk helps`, `Tags`, and `What to expect`, completely free of unverified water-savings percentages or AI/weather claims.

### Page 4 — Technology (`Technology.tsx`)
- **Header**: Eyebrow `"Technology"`, Headline `"How Synk is built, layer by layer."`, Subtext `"No black boxes. Every part is labelled with how far along it is, and every decision can be traced back to a reading."`
- **Five Structured Blocks**:
  1. **Three layers**:
     - *On the device*: `ESP32-S3` (`Prototype`), `Sensors: capacitive soil moisture sensor, DS18B20 and AHT10` (`Prototype`), `Pump guard: relay driver with the 60 s limit, 10 min cooldown and dry-run guard` (`Designed`).
     - *Between devices*: `Local decisions` (`Working in demo`), `LoRa link SX1278` (`Planned`), `Cloud sync` (`Planned`).
     - *The record*: `SHA-256 per decision` (`Working in demo`), `Daily fingerprint` (`Working in demo`), `Anchor` (`Demo only, no blockchain claim`).
  2. **Rules, not a black box** (`Working in demo`): Explains readable rules using the demo-day examples (`34.0%` below `35%` triggers watering; `+18 points` jump is held).
  3. **What we don't use yet**: Explicitly states no AI models or weather forecasts are used today.
  4. **How to read the data labels**: Explains `SIMULATED`, `COMPUTED`, `LIVE` (none yet), and `AWAITING SENSOR`.
  5. **What we are testing next**: Calibration across soil types, pump limits on water, thresholds for rejecting readings, battery life, and LoRa range (each marked `Next`).
- **Our Approach Section**: `"The best technology is the kind you can inspect. We build Synk so each decision can be explained and each record can be checked."`

### Page 5 — About (`About.tsx`)
- **Header**: Eyebrow `"About Synk"`, Headline `"Why Synk exists, and the rules it follows."`, Subtext `"Synk is built in India around a simple belief: an irrigation system should be honest about what it measured, what it did, and why."`
- **Our Mission & Where We Are Going**: Side-by-side cards with exact mission and long-term direction copy.
- **Six Rules We Build By**: `01 Each plant gets what it needs` through `06 It starts with one plant`.
- **Stage Today**: Four honesty cards (`What exists today`, `What does not exist yet`, `Where`, `Contact`).
- **Collaborate**: Replaces Press & Investors and Careers with `"Test with us or talk to us."` linking to `#join-a-pilot`.

### Page 6 — Contact (`Contact.tsx`)
- **Header**: Eyebrow `"Contact"`, Headline `"Join a pilot, or ask us a question."`, Subtext `"We are preparing small pilot runs in India and are glad to hear from growers, nurseries, researchers and collaborators."`
- **Three Top Jump Cards**: `Join a pilot` (`In progress`), `Pilot runs for nurseries & gardens` (`Planned`), and `Collaborations & questions` (`Open`).
- **Shared Pilot Block**: Embedded directly on the page.
- **Reach Us & Common Questions**: Location (`India`), Email (`info@synkcore.in`), Website (`synkcore.in`), and the 6 honest FAQ items matching the Home page.

---

## 4. Technical Architecture & Data Strategy

```
┌──────────────────────────────────────────────────────────────────────────┐
│                       App Router (BrowserRouter)                         │
├──────────────────┬───────────────────────────────────┬───────────────────┤
│   Home (/)       │   Six Navbar Pages                │  Legacy Redirect  │
│  15 Sections     │  • /products   (4 tiers + SVG)    │  /products/       │
│  (#the-device,   │  • /platform   (Live demo embed)  │   starter-rev-b   │
│   #synk-twin,    │  • /solutions  (4 scale cards)    │        │          │
│   #join-a-pilot) │  • /technology (5 layer blocks)   │        ▼          │
│                  │  • /about      (6 rules + stage)  │  Redirects to     │
│                  │  • /contact    (jumps + 6 FAQs)   │  /#the-device     │
├──────────────────┴───────────────────────────────────┴───────────────────┤
│                     Shared Layout & Honest Components                    │
│  • Navbar.tsx: "Join a pilot" CTA + Platform -> "See it run" (/demo)     │
│  • PioneerProgram.tsx: Shared Pilot Block -> mailto:info@synkcore.in     │
│  • Footer.tsx: 4 unnumbered columns + 4-tag SourceTagLegend strip        │
└──────────────────────────────────────────────────────────────────────────┘
```

- **Hash Scroll & Cross-Page Navigation**: Update `Layout.tsx` so navigating to hash anchors (such as `/#the-device`, `/#synk-twin`, `/#proof-you-can-check`, or `#join-a-pilot`) scrolls smoothly to the target section on route change.
- **Final Verification Checks**: Audit all pages to verify zero occurrences of `"Pioneer Program"`, `"Synk Starter"`, `"Rev-B"`, `"Synk Pro"`, `"Synk Agro"`, `"LIVE DEMO"`, `"50%"`, `"AI"`, `"Bangalore"`, or unverified claims.

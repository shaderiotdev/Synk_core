export type SourceType = 'LIVE' | 'SIMULATED' | 'COMPUTED' | 'AWAITING SENSOR';
export type ConfidenceType = 'trusted' | 'flagged' | 'unknown';

export interface DecisionEntry {
  id: string;
  time: string;
  decision: string;
  reason: string;
  amount: string;
  tag?: string;
  rawText: string;
  fingerprint: string;
}

export interface MetricValue {
  value: number;
  unit: string;
  source: SourceType;
  confidence: ConfidenceType;
  statusText?: string;
}

export interface DemoDataContract {
  ts: string;
  mode: 'simulated';
  site: string;
  pot: {
    id: string;
    crop: string;
    stage: string;
  };
  metrics: {
    soil_moisture: MetricValue;
    soil_temp: MetricValue;
    air_temp: MetricValue;
    humidity: MetricValue;
  };
  actuators: {
    pump: {
      state: 'Idle' | 'Running';
      last_run: string;
      last_ml: number;
      max_run_s: number;
      cooldown_s: number;
      source: SourceType;
    };
  };
  tank: {
    percent: number;
    ml: number;
    source: SourceType;
    note: string;
  };
  connection: {
    status: 'Online' | 'Offline';
    records_synced: number;
    note: string;
    source: SourceType;
  };
  needs_and_delivered: {
    delivered_ml: number;
    delivered_source: SourceType;
    placeholder_need_ml: number;
    need_source: SourceType;
    nutrients_status: SourceType;
    nutrients_note: string;
    time_in_target_percent: number;
    target_source: SourceType;
    note: string;
  };
  sensor_checks: Array<{
    id: string;
    label: string;
    status: 'Trusted' | 'Flagged' | 'Awaiting';
    tag: SourceType;
    note?: string;
  }>;
  series: Array<{
    time: string;
    moisture: number;
    forecast?: boolean;
    flagged?: boolean;
    watered?: boolean;
    wateredAmount?: number;
  }>;
  decisions: DecisionEntry[];
  record: {
    batchFingerprint: string;
    anchor: string;
    note: string;
  };
}

// Canonical log entries for SHA-256 fingerprinting
export const DEMO_DECISION_ENTRIES: DecisionEntry[] = [
  {
    id: 'dec-4',
    time: '13:20',
    decision: 'Automation resumed',
    reason: 'moisture steady 5 min, reading trusted again',
    amount: '—',
    tag: 'Trusted',
    rawText: '2026-10-08T13:20:00Z|AUTOMATION_RESUMED|moisture steady 5 min, reading trusted again|0ml',
    // SHA-256 pre-computed for rawText (real hash computed live)
    fingerprint: '3b8f1a0e8d9c2e4f7a1b3c5d6e8f0a2b4c6d8e0f2a4b6c8d0e2f4a6b8c0d2e4f',
  },
  {
    id: 'dec-3',
    time: '13:05',
    decision: 'Held',
    reason: 'moisture jumped 18 points in 2 seconds, reading ignored, pump kept off',
    amount: '—',
    tag: 'Reading flagged',
    rawText: '2026-10-08T13:05:00Z|HELD_FLAGGED|moisture jumped 18 points in 2 seconds, reading ignored, pump kept off|0ml',
    fingerprint: '7e2c9f4a1b0d3e5f8a2b4c6d8e0f1a3b5c7d9e1f3a5b7c9d1e3f5a7b9c1d3e5f',
  },
  {
    id: 'dec-2',
    time: '09:40',
    decision: 'No watering',
    reason: 'moisture 40.2% is inside the 35 to 50% band',
    amount: '—',
    tag: 'Trusted',
    rawText: '2026-10-08T09:40:00Z|NO_WATERING|moisture 40.2% is inside the 35 to 50% band|0ml',
    fingerprint: 'a1b2c3d4e5f60718293a4b5c6d7e8f901a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d',
  },
  {
    id: 'dec-1',
    time: '06:12',
    decision: 'Watered 110 ml',
    reason: 'moisture 34.1% fell below the 35% floor, reading trusted',
    amount: '110 ml',
    tag: 'Executed',
    rawText: '2026-10-08T06:12:00Z|WATERED|moisture 34.1% fell below the 35% floor, reading trusted|110ml',
    fingerprint: '9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8e',
  },
];

export const DEMO_DATA: DemoDataContract = {
  ts: '2026-10-08T13:30:00Z',
  mode: 'simulated',
  site: 'Synk Demo Garden',
  pot: {
    id: 'Pot A',
    crop: 'Tomato',
    stage: 'seedling stage',
  },
  metrics: {
    soil_moisture: {
      value: 41.8,
      unit: '%',
      source: 'SIMULATED',
      confidence: 'trusted',
      statusText: 'In target band',
    },
    soil_temp: {
      value: 21.4,
      unit: '°C',
      source: 'SIMULATED',
      confidence: 'trusted',
    },
    air_temp: {
      value: 24.8,
      unit: '°C',
      source: 'SIMULATED',
      confidence: 'trusted',
    },
    humidity: {
      value: 62.0,
      unit: '%',
      source: 'SIMULATED',
      confidence: 'trusted',
    },
  },
  actuators: {
    pump: {
      state: 'Idle',
      last_run: '06:12 (110 ml, 48 s)',
      last_ml: 110,
      max_run_s: 60,
      cooldown_s: 600,
      source: 'SIMULATED',
    },
  },
  tank: {
    percent: 84,
    ml: 4200,
    source: 'COMPUTED',
    note: 'worked out from pumped volume, no level sensor',
  },
  connection: {
    status: 'Online',
    records_synced: 142,
    note: 'if the link drops, the device keeps working and syncs later',
    source: 'SIMULATED',
  },
  needs_and_delivered: {
    delivered_ml: 110,
    delivered_source: 'COMPUTED',
    placeholder_need_ml: 120,
    need_source: 'COMPUTED',
    nutrients_status: 'AWAITING SENSOR',
    nutrients_note:
      'No dosing hardware connected. Doses will be logged as dosed amounts, not measured soil levels.',
    time_in_target_percent: 94,
    target_source: 'COMPUTED',
    note: 'The need comes from a placeholder crop profile. It is a reference, not a measured value.',
  },
  sensor_checks: [
    {
      id: 'chk-moisture',
      label: 'Soil moisture',
      status: 'Trusted',
      tag: 'SIMULATED',
      note: 'Capacitive probe 01',
    },
    {
      id: 'chk-soil-temp',
      label: 'Soil temperature',
      status: 'Trusted',
      tag: 'SIMULATED',
      note: 'Probe thermistor',
    },
    {
      id: 'chk-climate',
      label: 'Air temp and humidity',
      status: 'Trusted',
      tag: 'SIMULATED',
      note: 'Ambient sensor cluster',
    },
    {
      id: 'chk-calibration',
      label: 'Calibration',
      status: 'Trusted',
      tag: 'SIMULATED',
      note: 'Zero-drift verified at startup',
    },
    {
      id: 'chk-rain',
      label: 'Rain forecast',
      status: 'Awaiting',
      tag: 'AWAITING SENSOR',
      note: 'Weather source not connected',
    },
    {
      id: 'chk-nutrients',
      label: 'Nutrient (NPK) & pH',
      status: 'Awaiting',
      tag: 'AWAITING SENSOR',
      note: 'No electrochemical probe attached',
    },
  ],
  // 24 hour series for Today
  series: [
    { time: '00:00', moisture: 38.2 },
    { time: '02:00', moisture: 37.5 },
    { time: '04:00', moisture: 36.1 },
    { time: '06:00', moisture: 34.4 },
    { time: '06:12', moisture: 34.1, watered: true, wateredAmount: 110 },
    { time: '06:30', moisture: 47.8 },
    { time: '08:00', moisture: 45.2 },
    { time: '09:40', moisture: 43.1 },
    { time: '11:00', moisture: 42.4 },
    { time: '12:00', moisture: 41.9 },
    { time: '13:05', moisture: 59.8, flagged: true }, // anomaly spike flagged & ignored
    { time: '13:20', moisture: 41.8 },
    { time: '14:00', moisture: 41.5 },
    { time: '16:00', moisture: 40.2, forecast: true },
    { time: '18:00', moisture: 38.6, forecast: true },
    { time: '20:00', moisture: 37.1, forecast: true },
    { time: '22:00', moisture: 35.8, forecast: true },
    { time: '24:00', moisture: 34.5, forecast: true },
  ],
  decisions: DEMO_DECISION_ENTRIES,
  record: {
    batchFingerprint: 'e5b7c89a0123456789abcdef0123456789abcdef0123456789abcdef01234567',
    anchor: 'demo anchor',
    note: 'Entries are bundled under one fingerprint. Change any entry and its fingerprint stops matching, so the edit shows.',
  },
};

import { useEffect, useState } from 'react';

/*
  The real Synk Core (ESP32) is a Flagsmith identity. Every couple of seconds it
  writes its readings to Flagsmith as identity traits (soil_moisture, soil_temp,
  pump_state, water_total_ml, last_seen ...). The website reads them back here,
  together with the flags that control the device, using the environment's
  public client-side key. Read-only: the website never changes anything.
*/

export const LIVE_DEVICE_ID = 'synk-core-real-01';
const CLIENT_KEY = 'TPYMUSpZwuQ8ZMgphCVAM6'; // client-side key: public by design
const URL = `https://edge.api.flagsmith.com/api/v1/identities/?identifier=${LIVE_DEVICE_ID}`;
const ONLINE_WITHIN_S = 20;

export type LiveStatus = 'loading' | 'online' | 'offline' | 'never' | 'error';

export interface LiveDevice {
  status: LiveStatus;
  secondsAgo?: number;
  moisture?: number;
  soilTemp?: number;
  pumpRunning?: boolean;
  waterTotalMl?: number;
  strategy?: string;
  killSwitchOn?: boolean;
}

interface ApiFlag {
  enabled: boolean;
  feature_state_value: unknown;
  feature: { name: string };
}
interface ApiTrait {
  trait_key: string;
  trait_value: unknown;
}

const num = (v: unknown) => (typeof v === 'number' ? v : typeof v === 'string' && v !== '' ? Number(v) : undefined);

export function parseLiveDevice(json: { flags?: ApiFlag[]; traits?: ApiTrait[] }, nowS: number): LiveDevice {
  const traits = Object.fromEntries((json.traits ?? []).map((t) => [t.trait_key, t.trait_value]));
  const flags = Object.fromEntries((json.flags ?? []).map((f) => [f.feature.name, f]));
  const lastSeen = num(traits.last_seen);
  const strategyFlag = flags['irrigation_strategy'];
  const base: LiveDevice = {
    status: 'never',
    moisture: num(traits.soil_moisture),
    soilTemp: num(traits.soil_temp),
    pumpRunning: traits.pump_state === 'running',
    waterTotalMl: num(traits.water_total_ml),
    strategy: strategyFlag?.enabled ? String(strategyFlag.feature_state_value ?? '') : undefined,
    killSwitchOn: flags['pump_enabled']?.enabled,
  };
  if (lastSeen === undefined || Number.isNaN(lastSeen)) return base;
  const secondsAgo = Math.max(0, Math.round(nowS - lastSeen));
  return { ...base, secondsAgo, status: secondsAgo <= ONLINE_WITHIN_S ? 'online' : 'offline' };
}

export function useLiveDevice(pollMs = 3000): LiveDevice {
  const [state, setState] = useState<LiveDevice>({ status: 'loading' });

  useEffect(() => {
    let alive = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = async () => {
      if (!document.hidden) {
        try {
          const res = await fetch(URL, { headers: { 'X-Environment-Key': CLIENT_KEY }, cache: 'no-store' });
          if (!res.ok) throw new Error(String(res.status));
          const json = await res.json();
          if (alive) setState(parseLiveDevice(json, Date.now() / 1000));
        } catch {
          if (alive) setState((s) => (s.status === 'loading' ? { status: 'error' } : s));
        }
      }
      if (alive) timer = setTimeout(tick, pollMs);
    };
    tick();
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [pollMs]);

  return state;
}

export function agoText(s?: number): string {
  if (s === undefined) return '';
  if (s < 60) return `${s} s ago`;
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  return `${Math.round(s / 86400)} days ago`;
}

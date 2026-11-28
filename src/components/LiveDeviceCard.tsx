import React from 'react';
import { Link } from 'react-router-dom';
import { Droplets, Thermometer, Waves, Power, Cpu, Flag, ArrowRight } from 'lucide-react';
import { IconBadge } from './IconBadge';
import { SourceTag } from './SourceTag';
import { useLiveDevice, agoText, LIVE_DEVICE_ID } from '../lib/liveDevice';

const STRATEGY_LABEL: Record<string, string> = {
  moisture_trigger: 'Moisture trigger',
  fixed_schedule: 'Fixed schedule',
  eco_trigger: 'Eco trigger',
};

interface Props {
  title?: string;
  showFieldTestLink?: boolean;
}

/** The real Synk Core, read live from Flagsmith (identity traits + flags). */
export const LiveDeviceCard: React.FC<Props> = ({ title = 'The real Synk Core, right now', showFieldTestLink = true }) => {
  const d = useLiveDevice();
  const online = d.status === 'online';
  const hasData = d.status === 'online' || d.status === 'offline';

  const statusPill = {
    loading: { text: 'Connecting to Flagsmith…', cls: 'bg-muted text-muted-foreground' },
    online: { text: `Online · updated ${agoText(d.secondsAgo)}`, cls: 'bg-[#2E3D28] text-[#E8E9DF]' },
    offline: { text: `Offline · last seen ${agoText(d.secondsAgo)}`, cls: 'bg-muted text-foreground' },
    never: { text: 'Waiting for its first reading', cls: 'bg-muted text-muted-foreground' },
    error: { text: "Couldn't reach Flagsmith", cls: 'bg-destructive/10 text-destructive' },
  }[d.status];

  const val = (v: string | undefined) => (hasData && v !== undefined ? v : '—');
  const soilTemp = d.soilTemp !== undefined && d.soilTemp > -100 ? `${d.soilTemp.toFixed(1)}` : undefined;

  const tiles: Array<{ icon: React.ElementType; label: string; value: string; unit?: string; tag: 'LIVE' | 'COMPUTED' | 'AWAITING SENSOR'; note: string }> = [
    { icon: Droplets, label: 'Soil moisture', value: val(d.moisture !== undefined ? `${Math.round(d.moisture)}` : undefined), unit: '%', tag: 'LIVE', note: 'Capacitive probe' },
    { icon: Thermometer, label: 'Soil temp', value: val(soilTemp), unit: soilTemp ? '°C' : undefined, tag: soilTemp ? 'LIVE' : 'AWAITING SENSOR', note: 'DS18B20 probe' },
    { icon: Waves, label: 'Pump', value: val(d.pumpRunning === undefined ? undefined : d.pumpRunning ? 'Running' : 'Idle'), tag: 'LIVE', note: 'Relay state' },
    { icon: Droplets, label: 'Water since power-on', value: val(d.waterTotalMl !== undefined ? `${d.waterTotalMl}` : undefined), unit: 'ml', tag: 'COMPUTED', note: 'Pump run time × flow' },
  ];

  return (
    <div className="rounded-3xl border border-border bg-card p-6 md:p-7">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
        <div className="flex items-start gap-3">
          <span className="relative flex h-3 w-3 mt-2 shrink-0">
            {online && <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />}
            <span className={`relative inline-flex h-3 w-3 rounded-full ${online ? 'bg-primary' : 'bg-muted-foreground/40'}`} />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="dm-22 text-foreground">{title}</h3>
              {online && <SourceTag type="LIVE" />}
            </div>
            <p className="dm-11 text-muted-foreground mt-1">
              <Cpu className="inline h-3 w-3 mr-1 -mt-0.5" />
              {LIVE_DEVICE_ID} · ESP32 · read live from Flagsmith
            </p>
          </div>
        </div>
        <span className={`dm-11 self-start md:self-auto px-3 py-1 rounded-full ${statusPill.cls}`}>{statusPill.text}</span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {tiles.map(({ icon, label, value, unit, tag, note }) => (
          <div key={label} className={`rounded-2xl border border-border bg-background p-4 ${hasData ? '' : 'opacity-60'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="dm-11 uppercase text-muted-foreground flex items-center gap-2">
                <IconBadge icon={icon} size="sm" />
                {label}
              </span>
              {online && <SourceTag type={tag} />}
            </div>
            <div className="flex items-baseline gap-1">
              <span className="dm-22 text-foreground">{value}</span>
              {unit && value !== '—' && <span className="dm-11 text-muted-foreground">{unit}</span>}
            </div>
            <p className="text-xs text-muted-foreground mt-1">{hasData && !online ? 'Last reading · ' : ''}{note}</p>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-3 mt-3">
        <div className="rounded-2xl border border-border bg-background p-4 flex items-center justify-between gap-3">
          <span className="dm-11 uppercase text-muted-foreground flex items-center gap-2">
            <IconBadge icon={Flag} size="sm" />
            Watering strategy (Flagsmith flag)
          </span>
          <span className="dm-16 text-foreground">{d.strategy ? STRATEGY_LABEL[d.strategy] ?? d.strategy : '—'}</span>
        </div>
        <div className="rounded-2xl border border-border bg-background p-4 flex items-center justify-between gap-3">
          <span className="dm-11 uppercase text-muted-foreground flex items-center gap-2">
            <IconBadge icon={Power} size="sm" />
            Pump kill switch (Flagsmith flag)
          </span>
          <span
            className={`dm-11 px-3 py-1 rounded-full ${
              d.killSwitchOn === undefined ? 'bg-muted text-muted-foreground'
                : d.killSwitchOn ? 'bg-[#A9B887] text-[#2E3D28]' : 'bg-destructive text-white'
            }`}
          >
            {d.killSwitchOn === undefined ? '—' : d.killSwitchOn ? 'ON · pumps allowed' : 'OFF · every pump stopped'}
          </span>
        </div>
      </div>

      <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
        The device writes its readings to Flagsmith as identity traits every few seconds, and this page reads them back.
        Flip <code>pump_enabled</code> in Flagsmith and the pump, the device's light and this card all change together.
        {!hasData && d.status !== 'loading' && ' When the device is switched off, its last readings stay here, marked as such.'}
        {showFieldTestLink && (
          <>
            {' '}
            <Link to="/field-test" className="text-primary underline underline-offset-2 inline-flex items-center gap-1">
              See the field test <ArrowRight className="h-3 w-3" />
            </Link>
          </>
        )}
      </p>
    </div>
  );
};

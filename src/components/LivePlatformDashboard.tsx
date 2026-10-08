import React, { useState, useEffect } from 'react';
import {
  Droplets,
  Thermometer,
  Wind,
  Gauge,
  Waves,
  BatteryCharging,
  CloudSun,
  Sun,
  CloudRain,
  Clock,
} from 'lucide-react';
import { IconBadge } from './IconBadge';

const WEATHER_DAYS = [
  { day: 'Mon', icon: Sun, temp: 32, rain: 0 },
  { day: 'Tue', icon: CloudSun, temp: 30, rain: 10 },
  { day: 'Wed', icon: CloudRain, temp: 27, rain: 80 },
  { day: 'Thu', icon: CloudSun, temp: 29, rain: 20 },
  { day: 'Fri', icon: Sun, temp: 33, rain: 0 },
];

const ZONE_SCHEDULES = [
  { zone: 'Zone 01 · Greenhouse A', time: '06:00', dur: '12 min', state: 'Running' },
  { zone: 'Zone 02 · Field North', time: '06:20', dur: '18 min', state: 'Queued' },
  { zone: 'Zone 03 · Nursery', time: '17:30', dur: '08 min', state: 'Scheduled' },
  { zone: 'Zone 04 · Field South', time: '18:00', dur: '22 min', state: 'Skipped · rain' },
];

const clamp = (val: number, min: number, max: number) => Math.min(max, Math.max(min, val));

interface SparklineProps {
  points: number[];
}

const Sparkline: React.FC<SparklineProps> = ({ points }) => {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const pathD = points
    .map((val, idx) => `${(idx / (points.length - 1)) * 100},${28 - ((val - min) / range) * 24}`)
    .join(' L ');

  return (
    <svg
      viewBox="0 0 100 28"
      preserveAspectRatio="none"
      className="w-full h-8"
      aria-hidden="true"
    >
      <path
        d={`M ${pathD}`}
        fill="none"
        stroke="hsl(var(--primary))"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
};

export const LivePlatformDashboard: React.FC = () => {
  const [moisture, setMoisture] = useState(42);
  const [airTemp, setAirTemp] = useState(28.4);
  const [humidity, setHumidity] = useState(61);
  const [battery, setBattery] = useState(87);
  const [tank, setTank] = useState(72);
  const [flowRate, setFlowRate] = useState(14.2);
  const [history, setHistory] = useState([38, 40, 39, 43, 41, 44, 42, 45, 42, 46, 44, 42]);
  const [selectedRange, setSelectedRange] = useState('Today');

  useEffect(() => {
    const interval = setInterval(() => {
      setMoisture((prev) => {
        const next = clamp(prev + (Math.random() - 0.45) * 2, 34, 52);
        setHistory((prevHist) => [...prevHist.slice(1), next]);
        return next;
      });
      setAirTemp((prev) => clamp(prev + (Math.random() - 0.5) * 0.6, 24, 33));
      setHumidity((prev) => clamp(prev + (Math.random() - 0.5) * 3, 48, 74));
      setBattery((prev) => clamp(prev + (Math.random() - 0.48) * 0.6, 72, 100));
      setTank((prev) => clamp(prev - Math.random() * 0.35, 40, 100));
      setFlowRate((prev) => clamp(prev + (Math.random() - 0.5) * 1.4, 10, 19));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="live-dashboard" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
            Live Platform
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
            Every growing environment,
            <br />
            in one live view.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Soil, climate, water and hardware health — streaming in real time, from
            a single site or a hundred.
          </p>
        </div>

        <div className="rounded-[2rem] border border-border bg-card shadow-[0_40px_120px_-60px_hsl(var(--primary)/0.55)] overflow-hidden">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center gap-4 justify-between border-b border-border px-6 py-4 bg-muted/40">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-70 animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
              </span>
              <p className="text-sm font-semibold text-foreground">
                Greenhouse Cluster — Bangalore
              </p>
              <span className="hidden sm:inline text-xs text-muted-foreground">
                Synced just now
              </span>
            </div>

            <div className="flex items-center gap-2">
              {['Today', '7 days', '30 days'].map((range) => (
                <button
                  key={range}
                  type="button"
                  onClick={() => setSelectedRange(range)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    selectedRange === range
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground bg-background border border-border hover:text-foreground'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          {/* Main Stats Grid */}
          <div className="grid lg:grid-cols-3 gap-px bg-border">
            {/* Left 2 Cols: Moisture & Environment */}
            <div className="lg:col-span-2 bg-card p-6 md:p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <IconBadge icon={Droplets} size="sm" />
                  <div>
                    <p className="text-sm text-muted-foreground">Soil Moisture</p>
                    <p className="text-3xl font-semibold text-foreground tabular-nums transition-all duration-700">
                      {moisture.toFixed(1)}
                      <span className="text-lg text-muted-foreground">%</span>
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  Optimal range
                </span>
              </div>

              <Sparkline points={history} />

              <div className="mt-6 h-2 w-full rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-1000 ease-out"
                  style={{ width: `${moisture}%` }}
                />
              </div>

              <div className="mt-6 grid sm:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden">
                {[
                  { icon: Thermometer, label: 'Air Temp', value: `${airTemp.toFixed(1)}°C` },
                  { icon: Wind, label: 'Humidity', value: `${humidity.toFixed(0)}%` },
                  { icon: Gauge, label: 'Flow Rate', value: `${flowRate.toFixed(1)} L/m` },
                ].map((stat) => (
                  <div key={stat.label} className="bg-card px-5 py-4">
                    <div className="flex items-center gap-2 mb-1">
                      <stat.icon className="h-3.5 w-3.5 text-primary" />
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                    <p className="text-xl font-semibold text-foreground tabular-nums transition-all duration-700">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Col: Pump Status & Batteries */}
            <div className="bg-card p-6 md:p-8 space-y-6">
              <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <IconBadge icon={Waves} size="sm" />
                    <p className="text-sm font-medium text-foreground">Pump Status</p>
                  </div>
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                    Running
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mb-3">
                  Zone 01 · 7 min remaining
                </p>
                <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <div className="h-full w-2/5 rounded-full bg-primary animate-pulse" />
                </div>
              </div>

              {[
                {
                  icon: BatteryCharging,
                  label: 'Battery Backup',
                  value: battery,
                  unit: '%',
                  note: 'Charging · 18h runtime',
                },
                {
                  icon: Droplets,
                  label: 'Water Tank',
                  value: tank,
                  unit: '%',
                  note: '1,440 L remaining',
                },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <IconBadge icon={item.icon} size="sm" />
                      <p className="text-sm font-medium text-foreground">{item.label}</p>
                    </div>
                    <p className="text-sm font-semibold text-foreground tabular-nums">
                      {item.value.toFixed(0)}
                      {item.unit}
                    </p>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-1000 ease-out"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">{item.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Grid: Weather Forecast & Irrigation Schedule */}
          <div className="grid lg:grid-cols-3 gap-px bg-border border-t border-border">
            <div className="bg-card p-6 md:p-8">
              <div className="flex items-center gap-2 mb-5">
                <IconBadge icon={CloudSun} size="sm" />
                <p className="text-sm font-medium text-foreground">Weather Forecast</p>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {WEATHER_DAYS.map((forecast, idx) => {
                  const Icon = forecast.icon;
                  return (
                    <div
                      key={forecast.day}
                      tabIndex={0}
                      style={{
                        animationDelay: `${idx * 90}ms`,
                        animationFillMode: 'backwards',
                      }}
                      className="group animate-fade-in-up rounded-2xl bg-muted/50 px-2 py-3 text-center cursor-default"
                    >
                      <p className="text-[0.7rem] text-muted-foreground mb-1.5">
                        {forecast.day}
                      </p>
                      <div className="flex justify-center mb-1.5">
                        <IconBadge icon={Icon} size="sm" />
                      </div>
                      <p className="text-sm font-semibold text-foreground tabular-nums">
                        {forecast.temp}°
                      </p>
                      <p className="text-[0.65rem] text-muted-foreground tabular-nums">
                        {forecast.rain}%
                      </p>
                    </div>
                  );
                })}
              </div>

              <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
                Rain expected Wednesday — Zone 04 irrigation automatically deferred.
              </p>
            </div>

            <div className="lg:col-span-2 bg-card p-6 md:p-8">
              <div className="flex items-center gap-2 mb-5">
                <IconBadge icon={Clock} size="sm" />
                <p className="text-sm font-medium text-foreground">
                  Irrigation Schedule
                </p>
              </div>

              <ul className="space-y-px bg-border rounded-2xl overflow-hidden">
                {ZONE_SCHEDULES.map((sched) => (
                  <li
                    key={sched.zone}
                    className="flex flex-wrap items-center gap-x-4 gap-y-1 bg-card px-5 py-3.5"
                  >
                    <span className="text-sm font-medium text-foreground flex-1 min-w-[10rem]">
                      {sched.zone}
                    </span>
                    <span className="text-sm text-muted-foreground tabular-nums">
                      {sched.time}
                    </span>
                    <span className="text-sm text-muted-foreground tabular-nums w-16">
                      {sched.dur}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        sched.state === 'Running'
                          ? 'bg-primary text-primary-foreground'
                          : sched.state.startsWith('Skipped')
                          ? 'bg-accent/20 text-accent-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {sched.state === 'Running' && (
                        <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-primary-foreground animate-pulse align-middle" />
                      )}
                      {sched.state}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Droplets,
  Thermometer,
  Wind,
  Waves,
  Wifi,
  Check,
  ArrowRight,
  ShieldCheck,
  Play,
  RotateCcw,
} from 'lucide-react';
import { IconBadge } from './IconBadge';
import { SourceTag, SourceTagLegend } from './SourceTag';
import { MoistureChart } from './MoistureChart';
import { LiveDeviceCard } from './LiveDeviceCard';
import { DEMO_DATA, DEMO_DECISION_ENTRIES } from '../data/demoFixtures';

const TIMELINE_SNAPSHOTS = [
  {
    index: 0,
    time: '06:00',
    moisture: 34.8,
    soilTemp: 23.1,
    airTemp: 24.8,
    humidity: 66.0,
    pumpRunToday: '0 s (0 ml)',
    pumpState: 'Idle' as const,
    tankPct: 78,
    tankMl: 3900,
    activeDecisionId: 'dec-1',
    banner: '06:00 — Pre-dawn check: soil moisture approaching lower target band (35%).',
  },
  {
    index: 1,
    time: '06:12',
    moisture: 34.0,
    soilTemp: 23.2,
    airTemp: 25.1,
    humidity: 65.2,
    pumpRunToday: '22 s (110 ml)',
    pumpState: 'Running' as const,
    tankPct: 76,
    tankMl: 3790,
    activeDecisionId: 'dec-1',
    banner: '06:12 — Watered 110 ml (22 s): moisture 34.0% fell below 35% target band.',
  },
  {
    index: 2,
    time: '09:40',
    moisture: 41.2,
    soilTemp: 24.4,
    airTemp: 27.6,
    humidity: 61.5,
    pumpRunToday: '22 s (110 ml)',
    pumpState: 'Idle' as const,
    tankPct: 76,
    tankMl: 3790,
    activeDecisionId: 'dec-2',
    banner: '09:40 — No watering: moisture 41.2% is inside the 35–46% target band.',
  },
  {
    index: 3,
    time: '13:05',
    moisture: 58.2,
    soilTemp: 25.1,
    airTemp: 28.9,
    humidity: 58.4,
    pumpRunToday: '22 s (110 ml)',
    pumpState: 'Idle' as const,
    tankPct: 76,
    tankMl: 3790,
    activeDecisionId: 'dec-3',
    banner: '13:05 — Held (reading flagged): +18 point jump in 2 seconds rejected by sensor self-check.',
  },
  {
    index: 4,
    time: '13:20',
    moisture: 41.2,
    soilTemp: 24.6,
    airTemp: 27.8,
    humidity: 62.0,
    pumpRunToday: '22 s (110 ml)',
    pumpState: 'Idle' as const,
    tankPct: 76,
    tankMl: 3790,
    activeDecisionId: 'dec-4',
    banner: '13:20 — Automation resumed: moisture steady for 5 min, reading trusted again.',
  },
];

export const LivePlatformDashboard: React.FC = () => {
  const [stepIdx, setStepIdx] = useState(4);
  const [isReplaying, setIsReplaying] = useState(false);
  const [selectedDecisionId, setSelectedDecisionId] = useState<string>('dec-4');

  const currentSnapshot = TIMELINE_SNAPSHOTS[stepIdx] ?? TIMELINE_SNAPSHOTS[4];

  useEffect(() => {
    if (!isReplaying) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= TIMELINE_SNAPSHOTS.length - 1) {
          setIsReplaying(false);
          return prev;
        }
        const next = prev + 1;
        setSelectedDecisionId(TIMELINE_SNAPSHOTS[next].activeDecisionId);
        return next;
      });
    }, 1400);
    return () => clearInterval(timer);
  }, [isReplaying]);

  const handleReplayDay = () => {
    setStepIdx(0);
    setSelectedDecisionId(TIMELINE_SNAPSHOTS[0].activeDecisionId);
    setIsReplaying(true);
  };

  const handleReplayJump = () => {
    setIsReplaying(false);
    setStepIdx(3);
    setSelectedDecisionId('dec-3');
  };

  return (
    <section id="see-it-run" className="py-24 md:py-32 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <p className="dm-11 uppercase text-primary">
                See it run
              </p>
              <span className="dm-11 px-2.5 py-0.5 rounded-full bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35">
                Working in demo
              </span>
              <SourceTag type="SIMULATED" />
            </div>
            <h2 className="tanker-h2 text-foreground">
              One plant, one day, every decision.
            </h2>
            <p className="mt-4 text-base md:text-lg text-muted-foreground leading-[1.6] max-w-[62ch]">
              A simulated day on a demo plot. Replay it, and open any decision to
              see why it happened.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#proof-you-can-check"
              className="dm-16 nav-btn-interactive inline-flex h-11 items-center justify-center rounded-xl border border-border bg-background px-5 text-foreground"
            >
              Verify SHA-256 log
            </a>
            <Link
              to="/demo"
              className="dm-16 inline-flex h-11 items-center justify-center rounded-xl bg-primary px-5 text-primary-foreground shadow hover:bg-primary/90 transition-colors"
            >
              Open full demo page <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mb-6">
          <SourceTagLegend />
        </div>

        <div className="mb-8">
          <LiveDeviceCard />
        </div>

        <p className="dm-11 uppercase text-muted-foreground mb-3">Replay a recorded day on the demo plot</p>

        <div className="rounded-[2rem] border border-border bg-card shadow-[0_40px_120px_-60px_hsl(var(--primary)/0.45)] overflow-hidden">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center gap-4 justify-between border-b border-border px-6 py-4 bg-muted/40">
            <div className="flex flex-wrap items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-70 animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
              </span>
              <p className="dm-16 text-foreground">
                Demo plot · {DEMO_DATA.pot.id} ({DEMO_DATA.pot.crop}, {DEMO_DATA.pot.stage})
              </p>
              <SourceTag type="SIMULATED" />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleReplayDay}
                className="dm-16 inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground px-4 py-1.5 transition-colors hover:bg-primary/90 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" />
                Replay the day
              </button>
              <button
                type="button"
                onClick={handleReplayJump}
                className="dm-16 inline-flex items-center gap-1.5 rounded-full border border-border bg-background text-foreground px-4 py-1.5 transition-colors hover:bg-muted cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 text-primary" />
                Replay the sensor jump
              </button>
            </div>
          </div>

          {/* Interactive Time Slider Bar */}
          <div className="px-6 py-4 border-b border-border bg-background/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1">
              <label
                htmlFor="demo-time-slider"
                className="dm-11 uppercase text-muted-foreground shrink-0"
              >
                Time of day ({currentSnapshot.time})
              </label>
              <input
                id="demo-time-slider"
                type="range"
                min={0}
                max={TIMELINE_SNAPSHOTS.length - 1}
                step={1}
                value={stepIdx}
                onChange={(e) => {
                  setIsReplaying(false);
                  const next = Number(e.target.value);
                  setStepIdx(next);
                  setSelectedDecisionId(TIMELINE_SNAPSHOTS[next].activeDecisionId);
                }}
                className="w-full max-w-xs accent-[#2E3D28] cursor-pointer"
              />
              <div className="hidden sm:flex items-center gap-1.5 dm-11 text-muted-foreground">
                {TIMELINE_SNAPSHOTS.map((snap) => (
                  <button
                    key={snap.time}
                    type="button"
                    onClick={() => {
                      setIsReplaying(false);
                      setStepIdx(snap.index);
                      setSelectedDecisionId(snap.activeDecisionId);
                    }}
                    className={`dm-11 px-2 py-0.5 rounded cursor-pointer ${
                      snap.index === stepIdx
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:text-foreground'
                    }`}
                  >
                    {snap.time}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-sm font-medium text-foreground/90">{currentSnapshot.banner}</p>
          </div>

          {/* Main Grid */}
          <div className="p-6 md:p-8 grid lg:grid-cols-12 gap-8 items-start">
            {/* Left 8 Cols: MoistureChart + Small Readouts + Decision List */}
            <div className="lg:col-span-8 space-y-6">
              <MoistureChart data={DEMO_DATA} />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-border bg-background p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="dm-11 uppercase text-muted-foreground flex items-center gap-2">
                      <IconBadge icon={Thermometer} size="sm" />
                      Soil Temp
                    </span>
                    <SourceTag type="SIMULATED" />
                  </div>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="dm-22 text-foreground">
                      {currentSnapshot.soilTemp.toFixed(1)}
                    </span>
                    <span className="dm-11 text-muted-foreground">°C</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    DS18B20 probe · Trusted
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-background p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="dm-11 uppercase text-muted-foreground flex items-center gap-2">
                      <IconBadge icon={Wind} size="sm" />
                      Air &amp; Humidity
                    </span>
                    <SourceTag type="SIMULATED" />
                  </div>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="dm-22 text-foreground">
                      {currentSnapshot.airTemp.toFixed(1)}°C
                    </span>
                    <span className="dm-11 text-muted-foreground">
                      / {currentSnapshot.humidity.toFixed(0)}%
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    AHT10 sensor · Trusted
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-background p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="dm-11 uppercase text-muted-foreground flex items-center gap-2">
                      <IconBadge icon={Waves} size="sm" />
                      Pump run today
                    </span>
                    <SourceTag type="COMPUTED" />
                  </div>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="dm-22 text-foreground">
                      {currentSnapshot.pumpRunToday}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Computed from logged runs
                  </p>
                </div>
              </div>

              {/* Selectable Decisions List */}
              <div className="rounded-2xl border border-border bg-background p-5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="dm-22 text-foreground">
                    Decisions on demo plot (click any decision to inspect)
                  </h4>
                  <SourceTag type="SIMULATED" />
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {DEMO_DECISION_ENTRIES.map((entry) => {
                    const isSelected = selectedDecisionId === entry.id;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => setSelectedDecisionId(entry.id)}
                        className={`text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-primary bg-primary/10'
                            : 'border-border bg-card hover:border-primary/40'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="dm-11 text-foreground">
                            {entry.time} · {entry.decision}
                          </span>
                          <span className="dm-11 px-2 py-0.5 rounded-full bg-muted text-foreground">
                            {entry.tag}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{entry.reason}</p>
                        {isSelected && (
                          <p className="dm-11 text-primary mt-2 pt-2 border-t border-border/60 truncate">
                            SHA-256: {entry.fingerprint}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right 4 Cols: Pump, Water Tank, Connection & Sensor Checks */}
            <div className="lg:col-span-4 space-y-5">
              {/* Pump Card */}
              <div className="rounded-2xl border border-border bg-background p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <IconBadge icon={Waves} size="sm" />
                    <div>
                      <h4 className="dm-22 text-foreground">Pump status</h4>
                      <p className="text-sm text-muted-foreground">
                        60 s max, 10 min cooldown (Designed)
                      </p>
                    </div>
                  </div>
                  <SourceTag type={DEMO_DATA.actuators.pump.source} />
                </div>

                <div className="flex items-center justify-between my-3">
                  <span className="dm-16 inline-flex items-center gap-2 text-foreground">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    {currentSnapshot.pumpState}
                  </span>
                  <span className="dm-11 text-muted-foreground">
                    Last run: {DEMO_DATA.actuators.pump.last_run}
                  </span>
                </div>

                <div className="pt-3 border-t border-border text-sm text-muted-foreground space-y-1">
                  <p className="font-medium text-foreground">Safety limits (Designed):</p>
                  <p>
                    60 s maximum run · 10 min cooldown · dry-run guard (Designed)
                  </p>
                </div>
              </div>

              {/* Water Tank Card */}
              <div className="rounded-2xl border border-border bg-background p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <IconBadge icon={Droplets} size="sm" />
                    <div>
                      <h4 className="dm-22 text-foreground">Tank</h4>
                      <p className="text-sm text-muted-foreground">
                        Estimated from pumped volume (COMPUTED)
                      </p>
                    </div>
                  </div>
                  <SourceTag type="COMPUTED" />
                </div>

                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="dm-22 text-foreground">
                    {currentSnapshot.tankPct}%
                  </span>
                  <span className="dm-11 text-muted-foreground">
                    {currentSnapshot.tankMl.toLocaleString()} ml remaining
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-muted overflow-hidden mb-3">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${currentSnapshot.tankPct}%` }}
                  />
                </div>
                <div className="pt-2.5 border-t border-border flex items-center justify-between gap-2 text-sm text-muted-foreground">
                  <span>Direct tank-level sensor:</span>
                  <SourceTag type="AWAITING SENSOR" />
                </div>
              </div>

              {/* Sensor Self-Check Summary */}
              <div className="rounded-2xl border border-border bg-background p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <IconBadge icon={ShieldCheck} size="sm" />
                    <h4 className="dm-22 text-foreground">Sensor self-check</h4>
                  </div>
                  <SourceTag type="COMPUTED" />
                </div>

                <ul className="space-y-2 text-sm">
                  {DEMO_DATA.sensor_checks.map((chk) => (
                    <li
                      key={chk.id}
                      className="flex items-center justify-between gap-2 py-1 border-b border-border/50 last:border-0"
                    >
                      <span className="text-foreground font-medium">{chk.label}</span>
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`dm-11 inline-flex items-center gap-1 px-2 py-0.5 rounded-full ${
                            chk.status === 'Trusted'
                              ? 'bg-[#A9B887] text-[#2E3D28]'
                              : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          {chk.status === 'Trusted' && <Check className="h-2.5 w-2.5" />}
                          {chk.status}
                        </span>
                        <SourceTag type={chk.tag} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Offline / Connection Card */}
              <div className="rounded-2xl border border-border bg-background p-5">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <IconBadge icon={Wifi} size="sm" />
                    <h4 className="dm-22 text-foreground">Connection</h4>
                  </div>
                  <SourceTag type={DEMO_DATA.connection.source} />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {DEMO_DATA.connection.note}. Last decision at 13:20 (Automation resumed after
                  13:05 flagged jump was ignored).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

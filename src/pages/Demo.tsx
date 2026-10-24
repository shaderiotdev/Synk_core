import React, { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { SourceTag, SourceTagLegend } from '../components/SourceTag';
import { MoistureChart } from '../components/MoistureChart';
import { VerifyModal } from '../components/VerifyModal';
import { PioneerProgram } from '../components/PioneerProgram';
import { IconBadge } from '../components/IconBadge';
import { DEMO_DATA, type DecisionEntry } from '../data/demoFixtures';
import { calculateSha256, computeBatchFingerprint } from '../lib/crypto';
import {
  Thermometer,
  Wind,
  Droplets,
  Activity,
  Waves,
  ShieldCheck,
  Download,
  KeyRound,
  Check,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Wifi,
  Info,
  Calendar,
  Sparkles,
} from 'lucide-react';

export const Demo: React.FC = () => {
  const [selectedRange, setSelectedRange] = useState<'Today' | '7 days' | '30 days'>('Today');
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);
  const [verifyEntryId, setVerifyEntryId] = useState<string>(DEMO_DATA.decisions[0].id);
  const [computedBatchHash, setComputedBatchHash] = useState<string>('');

  // Dynamically compute real hashes for decisions and batch on load
  const [decisionsWithHashes, setDecisionsWithHashes] = useState<DecisionEntry[]>(DEMO_DATA.decisions);

  useEffect(() => {
    async function initHashes() {
      const updated = await Promise.all(
        DEMO_DATA.decisions.map(async (d) => {
          const hash = await calculateSha256(d.rawText);
          return { ...d, fingerprint: hash };
        })
      );
      setDecisionsWithHashes(updated);

      const batchHash = await computeBatchFingerprint(updated.map((u) => u.fingerprint));
      setComputedBatchHash(batchHash);
    }
    initHashes();
  }, []);

  const handleDownloadCsv = () => {
    const headers = 'Time,Decision,Reason,Amount,Tag,Raw_Payload,SHA256_Fingerprint\n';
    const rows = decisionsWithHashes
      .map(
        (d) =>
          `"${d.time}","${d.decision}","${d.reason}","${d.amount}","${d.tag || ''}","${d.rawText}","${d.fingerprint}"`
      )
      .join('\n');

    const csvContent = `data:text/csv;charset=utf-8,${encodeURIComponent(headers + rows)}`;
    const link = document.createElement('a');
    link.setAttribute('href', csvContent);
    link.setAttribute('download', `synk-demo-log-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openVerifyFor = (id: string) => {
    setVerifyEntryId(id);
    setIsVerifyOpen(true);
  };

  return (
    <Layout>
      {/* Page Header */}
      <PageHeader
        eyebrow="PLATFORM · SIMULATED DEMO"
        title="A look inside Synk Core"
        description="This demo shows how Synk watches a pot, decides whether to water, and records what it did. Every value carries a tag that says where it came from."
      >
        <div className="space-y-4">
          <div className="rounded-2xl border border-primary/30 bg-primary/5 p-4 max-w-2xl">
            <p className="text-sm font-semibold text-foreground">
              Irrigation you can verify
            </p>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
              An irrigation system that gives each plant what it needs, checks its own sensors,
              explains every decision and keeps a tamper-evident record, online or off, from a
              single plant to a whole farm.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="inline-flex h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="font-semibold text-foreground">
              Demo environment
            </span>
            <span>·</span>
            <span>Synk is in early development. This demo displays simulated data only.</span>
          </div>
        </div>
      </PageHeader>

      <div className="container mx-auto px-6 pb-24 space-y-10">
        {/* Source Tags Legend */}
        <SourceTagLegend />

        {/* 1. HEADER BAR */}
        <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-3 md:gap-4">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
              </span>

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg md:text-xl font-bold tracking-tight text-foreground">
                    {DEMO_DATA.site}
                  </h2>
                  <SourceTag type="SIMULATED" />
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {DEMO_DATA.pot.id} · {DEMO_DATA.pot.crop}, {DEMO_DATA.pot.stage}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-primary" />
                Synced just now
              </span>

              {/* Range Buttons */}
              <div
                className="inline-flex p-1 rounded-2xl bg-muted border border-border text-xs"
                role="group"
                aria-label="Time range selector"
              >
                {(['Today', '7 days', '30 days'] as const).map((range) => (
                  <button
                    key={range}
                    type="button"
                    onClick={() => setSelectedRange(range)}
                    className={`px-3.5 py-1.5 rounded-xl font-medium transition-all cursor-pointer ${
                      selectedRange === range
                        ? 'bg-background text-foreground shadow-sm font-semibold'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Empty state when 7 days or 30 days is selected */}
          {selectedRange !== 'Today' && (
            <div className="mt-6 p-4 rounded-2xl border border-dashed border-border bg-muted/30 text-center animate-fade-in">
              <p className="text-sm text-muted-foreground font-medium">
                The demo only has today's data.
              </p>
              <button
                type="button"
                onClick={() => setSelectedRange('Today')}
                className="text-xs text-primary hover:underline font-semibold mt-1 cursor-pointer"
              >
                Switch back to Today
              </button>
            </div>
          )}
        </div>

        {/* 2. SOIL MOISTURE PANEL & 4. RIGHT COLUMN (GRID LAYOUT) */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Main Left: 2. Soil moisture panel & 3. Three small tiles */}
          <div className="lg:col-span-8 space-y-6">
            {/* 2. Soil Moisture Panel (Line chart with target band, watering, flagged marker, forecast) */}
            <MoistureChart data={DEMO_DATA} />

            {/* 3. Three Small Tiles: Soil Temp, Air Temp, Humidity */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Soil Temperature */}
              <div tabIndex={0} className="interactive-card group rounded-2xl border border-border bg-card p-5 shadow-sm cursor-default">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <IconBadge icon={Thermometer} size="sm" />
                    Soil Temp
                  </span>
                  <SourceTag type={DEMO_DATA.metrics.soil_temp.source} />
                </div>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-2xl font-bold tabular-nums text-foreground">
                    {DEMO_DATA.metrics.soil_temp.value.toFixed(1)}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {DEMO_DATA.metrics.soil_temp.unit}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">
                  Root-zone thermal equilibrium
                </p>
              </div>

              {/* Air Temperature */}
              <div tabIndex={0} className="interactive-card group rounded-2xl border border-border bg-card p-5 shadow-sm cursor-default">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <IconBadge icon={Thermometer} size="sm" />
                    Air Temp
                  </span>
                  <SourceTag type={DEMO_DATA.metrics.air_temp.source} />
                </div>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-2xl font-bold tabular-nums text-foreground">
                    {DEMO_DATA.metrics.air_temp.value.toFixed(1)}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {DEMO_DATA.metrics.air_temp.unit}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">
                  Canopy ambient microclimate
                </p>
              </div>

              {/* Humidity */}
              <div tabIndex={0} className="interactive-card group rounded-2xl border border-border bg-card p-5 shadow-sm cursor-default">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <IconBadge icon={Wind} size="sm" />
                    Humidity
                  </span>
                  <SourceTag type={DEMO_DATA.metrics.humidity.source} />
                </div>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-2xl font-bold tabular-nums text-foreground">
                    {DEMO_DATA.metrics.humidity.value.toFixed(1)}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {DEMO_DATA.metrics.humidity.unit}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">
                  Vapour pressure deficit baseline
                </p>
              </div>
            </div>
          </div>

          {/* 4. RIGHT COLUMN (Stacks under on mobile) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Pump Card */}
            <div tabIndex={0} className="interactive-card group rounded-3xl border border-border bg-card p-6 shadow-sm cursor-default">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <IconBadge icon={Waves} size="sm" />
                  <div>
                    <h4 className="text-base font-semibold text-foreground">Pump</h4>
                    <p className="text-xs text-muted-foreground">Actuator 01 (Submersible)</p>
                  </div>
                </div>
                <SourceTag type={DEMO_DATA.actuators.pump.source} />
              </div>

              <div className="flex items-center gap-2 my-3">
                <span className="h-2.5 w-2.5 rounded-full bg-primary inline-block" />
                <span className="font-semibold text-sm text-foreground">
                  {DEMO_DATA.actuators.pump.state}
                </span>
                <span className="text-xs text-muted-foreground ml-auto">
                  Last run: {DEMO_DATA.actuators.pump.last_run}
                </span>
              </div>

              <div className="pt-3 border-t border-border text-xs text-muted-foreground space-y-1">
                <p className="font-medium text-foreground/80">Safety limits (Designed):</p>
                <p>
                  {DEMO_DATA.actuators.pump.max_run_s} s maximum run,{' '}
                  {DEMO_DATA.actuators.pump.cooldown_s / 60} min cooldown, dry-run guard (Designed)
                </p>
              </div>
            </div>

            {/* Water Tank Card */}
            <div tabIndex={0} className="interactive-card group rounded-3xl border border-border bg-card p-6 shadow-sm cursor-default">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <IconBadge icon={Droplets} size="sm" />
                  <div>
                    <h4 className="text-base font-semibold text-foreground">Water tank</h4>
                    <p className="text-xs text-muted-foreground">Estimated reservoir</p>
                  </div>
                </div>
                <SourceTag type={DEMO_DATA.tank.source} />
              </div>

              <div className="my-3">
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="text-2xl font-bold text-foreground tabular-nums">
                    {DEMO_DATA.tank.percent}%
                  </span>
                  <span className="text-sm font-medium text-muted-foreground tabular-nums">
                    {DEMO_DATA.tank.ml.toLocaleString()} ml
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-700"
                    style={{ width: `${DEMO_DATA.tank.percent}%` }}
                  />
                </div>
              </div>

              <p className="text-xs text-muted-foreground pt-3 border-t border-border leading-relaxed">
                {DEMO_DATA.tank.note}
              </p>
            </div>

            {/* Connection Card */}
            <div tabIndex={0} className="interactive-card group rounded-3xl border border-border bg-card p-6 shadow-sm cursor-default">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <IconBadge icon={Wifi} size="sm" />
                  <div>
                    <h4 className="text-base font-semibold text-foreground">Connection</h4>
                    <p className="text-xs text-muted-foreground">Edge to Cloud link</p>
                  </div>
                </div>
                <SourceTag type={DEMO_DATA.connection.source} />
              </div>

              <div className="flex items-center justify-between my-3 text-sm">
                <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  {DEMO_DATA.connection.status}
                </span>
                <span className="text-xs text-muted-foreground font-mono">
                  {DEMO_DATA.connection.records_synced} records synced
                </span>
              </div>

              <p className="text-xs text-muted-foreground pt-3 border-t border-border leading-relaxed">
                {DEMO_DATA.connection.note}
              </p>
            </div>
          </div>
        </div>

        {/* 5. NEEDS AND DELIVERED TODAY */}
        <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-sm">
          <div className="mb-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <h3 className="text-xl font-semibold text-foreground">
                Needs and delivered today
              </h3>
              <SourceTag type="COMPUTED" />
            </div>
            <p className="text-xs text-muted-foreground">
              {DEMO_DATA.needs_and_delivered.note}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Water Delivered vs Placeholder Need */}
            <div className="rounded-2xl border border-border bg-background p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Water Balance
                </span>
                <SourceTag type={DEMO_DATA.needs_and_delivered.delivered_source} />
              </div>

              <div className="flex items-baseline justify-between mb-2">
                <div>
                  <span className="text-3xl font-bold tabular-nums text-foreground">
                    {DEMO_DATA.needs_and_delivered.delivered_ml}
                  </span>
                  <span className="text-sm text-muted-foreground font-medium ml-1">ml delivered</span>
                </div>
                <span className="text-xs text-muted-foreground font-mono">
                  / {DEMO_DATA.needs_and_delivered.placeholder_need_ml} ml need
                </span>
              </div>

              <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-700"
                  style={{
                    width: `${Math.min(
                      100,
                      (DEMO_DATA.needs_and_delivered.delivered_ml /
                        DEMO_DATA.needs_and_delivered.placeholder_need_ml) *
                        100
                    )}%`,
                  }}
                />
              </div>
              <p className="text-[11px] text-muted-foreground mt-2">
                1 single cycle executed at 06:12
              </p>
            </div>

            {/* Nutrients Awaiting Sensor */}
            <div className="rounded-2xl border border-dashed border-border bg-muted/20 p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Nutrients & Dosing
                </span>
                <SourceTag type={DEMO_DATA.needs_and_delivered.nutrients_status} />
              </div>

              <div className="my-2">
                <span className="text-lg font-semibold text-foreground/80">
                  Awaiting dosing hardware
                </span>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                {DEMO_DATA.needs_and_delivered.nutrients_note}
              </p>
            </div>

            {/* Time in Target Band */}
            <div className="rounded-2xl border border-border bg-background p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Time in target band
                </span>
                <SourceTag type={DEMO_DATA.needs_and_delivered.target_source} />
              </div>

              <div className="flex items-baseline justify-between mb-2">
                <span className="text-3xl font-bold tabular-nums text-primary">
                  {DEMO_DATA.needs_and_delivered.time_in_target_percent}%
                </span>
                <span className="text-xs text-muted-foreground">
                  Target: 35% – 50%
                </span>
              </div>

              <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-700"
                  style={{
                    width: `${DEMO_DATA.needs_and_delivered.time_in_target_percent}%`,
                  }}
                />
              </div>
              <p className="text-[11px] text-muted-foreground mt-2">
                Only dipped below band prior to 06:12 watering cycle
              </p>
            </div>
          </div>
        </div>

        {/* 6. SENSOR CHECKS */}
        <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-sm">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-foreground mb-1">
              Sensor checks
            </h3>
            <p className="text-xs text-muted-foreground">
              Internal sanity checks, impedance evaluation and confidence ratings
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {DEMO_DATA.sensor_checks.map((chk) => {
              const isTrusted = chk.status === 'Trusted';
              const isAwaiting = chk.status === 'Awaiting';

              return (
                <div
                  key={chk.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    isAwaiting
                      ? 'border-dashed border-border bg-muted/20'
                      : 'border-border bg-background'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-sm text-foreground">
                      {chk.label}
                    </span>
                    <SourceTag type={chk.tag} />
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        isTrusted
                          ? 'bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35'
                          : 'bg-muted text-muted-foreground border border-dashed border-border'
                      }`}
                    >
                      {isTrusted ? (
                        <>
                          <Check className="h-3 w-3" />
                          Trusted
                        </>
                      ) : (
                        'Awaiting sensor'
                      )}
                    </span>
                    <span className="text-[11px] text-muted-foreground truncate max-w-[140px]">
                      {chk.note}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 7. DECISION LOG */}
        <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-xl font-semibold text-foreground">
                  Decision log
                </h3>
                <SourceTag type="COMPUTED" />
              </div>
              <p className="text-xs text-muted-foreground">
                Chronological record of every evaluation cycle and control outcome (newest first)
              </p>
            </div>

            <button
              type="button"
              onClick={() => openVerifyFor(decisionsWithHashes[0].id)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 text-xs font-semibold transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
            >
              <KeyRound className="h-3.5 w-3.5" />
              Verify an entry
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="py-3 px-4 font-semibold">Time</th>
                  <th className="py-3 px-4 font-semibold">Decision</th>
                  <th className="py-3 px-4 font-semibold">Reason</th>
                  <th className="py-3 px-4 font-semibold">Amount</th>
                  <th className="py-3 px-4 font-semibold text-right">Fingerprint</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {decisionsWithHashes.map((entry) => {
                  const isFlagged = entry.tag === 'Reading flagged';
                  const isWatered = entry.decision.startsWith('Watered');

                  return (
                    <tr
                      key={entry.id}
                      className="hover:bg-muted/40 transition-colors group cursor-pointer"
                      onClick={() => openVerifyFor(entry.id)}
                      title="Click to verify this entry's cryptographic fingerprint"
                    >
                      <td className="py-3.5 px-4 font-mono font-medium text-foreground whitespace-nowrap">
                        {entry.time}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-foreground whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span>{entry.decision}</span>
                          {isFlagged && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-[#A9B887] text-[#2E3D28] border-[1.5px] border-dashed border-[#2E3D28]">
                              <AlertTriangle className="h-3 w-3" />
                              Reading flagged
                            </span>
                          )}
                          {isWatered && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-primary/15 text-primary border border-primary/30">
                              <Droplets className="h-3 w-3" />
                              Watered
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-muted-foreground max-w-md">
                        {entry.reason}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-foreground whitespace-nowrap">
                        {entry.amount}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap font-mono text-xs">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-muted text-foreground/80 group-hover:border-primary/40 border border-transparent transition-colors">
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                          <span>{entry.fingerprint.slice(0, 10)}...</span>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 8. TODAY'S RECORD & BATCH ANCHOR */}
        <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-border">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <h3 className="text-xl font-semibold text-foreground">
                  Today's record
                </h3>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                  Anchored (demo anchor)
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                {DEMO_DATA.record.note}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsVerifyOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-semibold transition-colors shadow cursor-pointer"
              >
                <KeyRound className="h-4 w-4" />
                Verify an entry
              </button>

              <button
                type="button"
                onClick={handleDownloadCsv}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-background hover:bg-muted text-sm font-medium text-foreground transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Download log
              </button>
            </div>
          </div>

          <div className="pt-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">
              Batch Fingerprint (SHA-256 over all daily decision signatures):
            </span>
            <div className="font-mono text-xs break-all bg-background p-3.5 rounded-xl border border-border text-foreground/85 flex items-center justify-between gap-4">
              <span>{computedBatchHash || DEMO_DATA.record.batchFingerprint}</span>
              <span className="shrink-0 text-xs text-primary font-semibold flex items-center gap-1">
                <ShieldCheck className="h-4 w-4" />
                Valid
              </span>
            </div>
          </div>
        </div>

        {/* FOOTER NOTE (Mandatory on the page) */}
        <div className="rounded-2xl border border-border/60 bg-muted/30 p-5 text-center text-xs text-muted-foreground">
          Demo only. Every value on this page is simulated and the page is read-only.
          No control here is connected to real equipment.
        </div>
      </div>

      <PioneerProgram />

      {/* Real Web Crypto Verification Modal */}
      <VerifyModal
        entries={decisionsWithHashes}
        isOpen={isVerifyOpen}
        onClose={() => setIsVerifyOpen(false)}
        initialEntryId={verifyEntryId}
      />
    </Layout>
  );
};

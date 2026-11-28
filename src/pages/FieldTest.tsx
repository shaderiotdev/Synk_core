import React, { useEffect, useState } from 'react';
import { Droplets, ShieldCheck, Target, Power, FlaskConical, Cpu, Trophy, Waves } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { SourceTag } from '../components/SourceTag';
import { LiveDeviceCard } from '../components/LiveDeviceCard';

// Shape of public/field-test/results.json, written by field-test/simulator.py
interface VariantStats {
  devices: number;
  water_l_per_device_day: number;
  stress_hours_per_device_day: number;
  runoff_l_per_device_day: number;
  time_in_target_pct: number;
  total_water_l: number;
  waterings: number;
  blocked_waterings: number;
}
type VariantKey = 'fixed_schedule' | 'moisture_trigger';
interface Results {
  meta: {
    generated_at: string;
    mode: 'dry_run' | 'live';
    devices: number;
    days: number;
    events_sent: number;
    hypothesis: string;
    flags: { experiment: string; kill_switch: string };
    control: { key: string; rule: string };
    treatment: { key: string; rule: string };
  };
  variants: Record<VariantKey, VariantStats>;
  comparison: {
    water_change_pct: number;
    prob_treatment_uses_less_water: number;
    prob_treatment_no_more_stress: number;
    winner: VariantKey | 'inconclusive';
  };
  series: Array<{ day: number } & Record<VariantKey, { water_l: number; stress_hours: number; in_target_pct: number }>>;
  water_by_climate: Record<string, Record<VariantKey, number>>;
}

const LABEL: Record<VariantKey, string> = {
  fixed_schedule: 'Fixed schedule',
  moisture_trigger: 'Moisture trigger',
};
const COLOR: Record<VariantKey, string> = {
  fixed_schedule: '#A9B887', // control: sage
  moisture_trigger: '#2E3D28', // treatment: deep green
};
const CLIMATE_LABEL: Record<string, string> = {
  hot_dry: 'Hot & dry',
  temperate: 'Temperate',
  humid: 'Humid',
};

const pct = (n: number) => (n >= 0.995 ? '>99%' : n <= 0.005 ? '<1%' : `${Math.round(n * 100)}%`);

/* ------------------------------------------------------------------------ */
/* Small chart: grouped bars, one group per category                         */
/* ------------------------------------------------------------------------ */
const GroupedBars: React.FC<{
  groups: Array<{ label: string; values: Record<VariantKey, number> }>;
  unit: string;
  ariaLabel: string;
}> = ({ groups, unit, ariaLabel }) => {
  const W = 640;
  const H = 240;
  const padL = 44;
  const padB = 28;
  const padT = 28;
  const max = Math.max(0.001, ...groups.flatMap((g) => Object.values(g.values))) * 1.15;
  const ticks = 4;
  const groupW = (W - padL) / groups.length;
  const barW = Math.min(28, groupW / 3);
  const y = (v: number) => padT + (H - padT - padB) * (1 - v / max);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={ariaLabel}>
      {Array.from({ length: ticks + 1 }, (_, i) => {
        const v = (max / ticks) * i;
        return (
          <g key={i}>
            <line x1={padL} x2={W} y1={y(v)} y2={y(v)} stroke="currentColor" strokeOpacity={0.12} />
            <text x={padL - 8} y={y(v) + 4} textAnchor="end" fontSize={11} fill="currentColor" fillOpacity={0.6}>
              {v.toFixed(v < 1 ? 2 : 1)}
            </text>
          </g>
        );
      })}
      <text x={4} y={12} fontSize={11} fill="currentColor" fillOpacity={0.6}>
        {unit}
      </text>
      {groups.map((g, gi) => {
        const cx = padL + groupW * gi + groupW / 2;
        return (
          <g key={g.label}>
            {(['fixed_schedule', 'moisture_trigger'] as VariantKey[]).map((k, ki) => {
              const v = g.values[k];
              const x = cx + (ki === 0 ? -barW - 2 : 2);
              return (
                <rect key={k} x={x} y={y(v)} width={barW} height={Math.max(0, H - padB - y(v))} rx={4} fill={COLOR[k]}>
                  <title>{`${LABEL[k]} · ${g.label}: ${v} ${unit}`}</title>
                </rect>
              );
            })}
            <text x={cx} y={H - 8} textAnchor="middle" fontSize={11} fill="currentColor" fillOpacity={0.7}>
              {g.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const Legend = () => (
  <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
    {(['fixed_schedule', 'moisture_trigger'] as VariantKey[]).map((k) => (
      <span key={k} className="inline-flex items-center gap-2">
        <span className="h-3 w-3 rounded-sm" style={{ background: COLOR[k] }} />
        {LABEL[k]} {k === 'fixed_schedule' ? '(control)' : '(treatment)'}
      </span>
    ))}
  </div>
);

/* ------------------------------------------------------------------------ */
export const FieldTest: React.FC = () => {
  const [data, setData] = useState<Results | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/field-test/results.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then(setData)
      .catch((e) => setError(String(e)));
  }, []);

  return (
    <Layout>
      <PageHeader
        eyebrow="FIELD TEST · A/B EXPERIMENT"
        title="Does Synk really save water?"
        description="We split a fleet of Synk Core controllers into two groups with a Flagsmith experiment: one waters on a fixed timer, the other only when its soil sensor says the pot is getting dry. Then we let the data pick the winner."
      >
        <p className="dm-11 text-foreground mb-3">
          Synk's entry for Toggle Wars (WeMakeDevs × Flagsmith) ·{' '}
          <a href="https://github.com/shaderiotdev/Synk_core" target="_blank" rel="noreferrer" className="text-primary underline underline-offset-2">
            code on GitHub
          </a>
        </p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="inline-flex h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span className="dm-11 text-foreground">Simulated fleet</span>
          <span>·</span>
          <span>120 devices and their weather are simulated; one real ESP32 Synk Core runs on the same flags. The experiment, flags and events run through Flagsmith.</span>
        </div>
      </PageHeader>

      <div className="container mx-auto px-6 pb-24 space-y-10">
        {error && (
          <div className="rounded-2xl border border-destructive/40 bg-destructive/5 p-6 text-sm">
            Couldn't load results ({error}). Run <code>python field-test/simulator.py --dry-run</code> to generate them.
          </div>
        )}
        {!data && !error && <div className="text-sm text-muted-foreground">Loading results…</div>}

        {data && <ResultsView data={data} />}
      </div>
    </Layout>
  );
};

const ResultsView: React.FC<{ data: Results }> = ({ data }) => {
  const c = data.variants.fixed_schedule;
  const t = data.variants.moisture_trigger;
  const cmp = data.comparison;
  const saved = -cmp.water_change_pct;
  const winnerKnown = cmp.winner !== 'inconclusive';

  return (
    <>
      {/* Hypothesis + setup */}
      <section className="grid lg:grid-cols-3 gap-6">
        <div className="rounded-3xl border border-border bg-card p-6 lg:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <FlaskConical className="h-4 w-4 text-primary" />
            <p className="dm-11 uppercase text-primary">Hypothesis</p>
          </div>
          <p className="dm-16 text-foreground leading-relaxed">{data.meta.hypothesis}</p>
          <p className="text-xs text-muted-foreground mt-4">
            Primary metric: water delivered (lower is better). Guardrail: plant-stress hours (must not go up).
          </p>
        </div>
        {(['fixed_schedule', 'moisture_trigger'] as VariantKey[]).map((k) => {
          const v = data.variants[k];
          const rule = k === 'fixed_schedule' ? data.meta.control.rule : data.meta.treatment.rule;
          return (
            <div key={k} className="rounded-3xl border border-border bg-card p-6">
              <div className="flex items-center justify-between mb-3">
                <p className="dm-11 uppercase text-muted-foreground">
                  {k === 'fixed_schedule' ? 'Control' : 'Treatment'}
                </p>
                <span className="dm-11 px-2 py-0.5 rounded" style={{ background: COLOR[k], color: k === 'fixed_schedule' ? '#2E3D28' : '#E8E9DF' }}>
                  {v.devices} devices
                </span>
              </div>
              <h3 className="dm-22 text-foreground mb-2">{LABEL[k]}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{rule}.</p>
              <p className="dm-11 text-muted-foreground mt-4">
                flag value: <code>{k}</code>
              </p>
            </div>
          );
        })}
      </section>

      {/* Verdict */}
      <section className="rounded-3xl border border-primary/30 bg-primary/5 p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center gap-6 justify-between">
          <div className="flex items-start gap-4">
            <Trophy className="h-8 w-8 text-primary shrink-0 mt-1" />
            <div>
              <p className="dm-11 uppercase text-primary mb-1">Verdict</p>
              <h2 className="tanker-h3 text-foreground">
                {winnerKnown ? `${LABEL[cmp.winner as VariantKey]} wins` : 'No clear winner yet'}
              </h2>
              <p className="text-sm text-muted-foreground mt-2 max-w-[60ch]">
                {winnerKnown && cmp.winner === 'moisture_trigger'
                  ? `Watering on the sensor used ${saved.toFixed(1)}% less water per device per day, and plant stress did not go up.`
                  : `Water change: ${cmp.water_change_pct}%. Keep the experiment running for more data.`}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 shrink-0">
            <div className="rounded-2xl bg-card border border-border p-4 min-w-[150px]">
              <p className="dm-11 text-muted-foreground">P(less water)</p>
              <p className="dm-22 text-foreground">{pct(cmp.prob_treatment_uses_less_water)}</p>
            </div>
            <div className="rounded-2xl bg-card border border-border p-4 min-w-[150px]">
              <p className="dm-11 text-muted-foreground">P(no extra stress)</p>
              <p className="dm-22 text-foreground">{pct(cmp.prob_treatment_no_more_stress)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* KPI comparison */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Droplets, label: 'Water / device / day', unit: 'L', key: 'water_l_per_device_day' as const, better: 'lower' },
          { icon: ShieldCheck, label: 'Stress hours / device / day', unit: 'h', key: 'stress_hours_per_device_day' as const, better: 'lower' },
          { icon: Target, label: 'Time in healthy band', unit: '%', key: 'time_in_target_pct' as const, better: 'higher' },
          { icon: Waves, label: 'Runoff / device / day', unit: 'L', key: 'runoff_l_per_device_day' as const, better: 'lower' },
        ].map(({ icon: Icon, label, unit, key, better }) => (
          <div key={key} className="rounded-3xl border border-border bg-card p-5">
            <div className="flex items-center justify-between mb-4">
              <Icon className="h-4 w-4 text-primary" />
              <span className="dm-11 text-muted-foreground">{better} is better</span>
            </div>
            <p className="text-xs text-muted-foreground mb-3">{label}</p>
            <div className="space-y-2">
              {(['fixed_schedule', 'moisture_trigger'] as VariantKey[]).map((k) => (
                <div key={k} className="flex items-baseline justify-between">
                  <span className="text-xs text-muted-foreground inline-flex items-center gap-2">
                    <span className="h-2 w-2 rounded-sm" style={{ background: COLOR[k] }} />
                    {LABEL[k]}
                  </span>
                  <span className="dm-16 text-foreground">
                    {data.variants[k][key]}
                    <span className="text-xs text-muted-foreground"> {unit}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Charts */}
      <section className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-border bg-card p-6 text-foreground">
          <div className="flex items-center justify-between mb-4 gap-4 flex-wrap">
            <h3 className="dm-16">Water per device, by day</h3>
            <SourceTag type="SIMULATED" />
          </div>
          <GroupedBars
            ariaLabel="Average litres of water per device per day for each strategy"
            unit="L"
            groups={data.series.map((s) => ({
              label: `Day ${s.day}`,
              values: { fixed_schedule: s.fixed_schedule.water_l, moisture_trigger: s.moisture_trigger.water_l },
            }))}
          />
          <div className="mt-3"><Legend /></div>
        </div>
        <div className="rounded-3xl border border-border bg-card p-6 text-foreground">
          <div className="flex items-center justify-between mb-4 gap-4 flex-wrap">
            <h3 className="dm-16">Water per device, by climate zone</h3>
            <SourceTag type="COMPUTED" />
          </div>
          <GroupedBars
            ariaLabel="Average litres per device per day by climate zone"
            unit="L / day"
            groups={Object.entries(data.water_by_climate).map(([zone, v]) => ({
              label: CLIMATE_LABEL[zone] ?? zone,
              values: v,
            }))}
          />
          <div className="mt-3"><Legend /></div>
          <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
            A timer gives every pot the same dose, so it's set for the hottest zone. The sensor-led group uses more
            where plants are thirsty and much less where they aren't.
          </p>
        </div>
      </section>

      {/* The real device on the same flags */}
      <LiveDeviceCard title="Device #121: a real Synk Core on the same flags" showFieldTestLink={false} />

      {/* How Flagsmith is used */}
      <section className="rounded-3xl border border-border bg-card p-6 md:p-8">
        <h3 className="tanker-h3 text-foreground mb-6">How the experiment runs</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <Cpu className="h-5 w-5 text-primary mb-3" />
            <p className="dm-16 text-foreground mb-1">Every device is an identity</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Each controller (<code>synk-core-001</code>…) asks Flagsmith for <code>{data.meta.flags.experiment}</code> on boot,
              with its climate zone and crop as traits. The experiment assigns its strategy and records the exposure.
            </p>
          </div>
          <div>
            <Droplets className="h-5 w-5 text-primary mb-3" />
            <p className="dm-16 text-foreground mb-1">Devices report what happened</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every watering sends <code>water_delivered</code> with the millilitres used. Dry hours send{' '}
              <code>plant_stress_hour</code>. Flagsmith turns these into the metrics and works out the winner.
            </p>
          </div>
          <div>
            <Power className="h-5 w-5 text-primary mb-3" />
            <p className="dm-16 text-foreground mb-1">One switch stops every pump</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              <code>{data.meta.flags.kill_switch}</code> is a fleet-wide kill switch. Turn it off in Flagsmith (a leak, a
              storm) and pumps stop at their next check, without a firmware update.
            </p>
          </div>
        </div>
        <p className="dm-11 text-muted-foreground mt-8">
          {data.meta.devices} devices · {data.meta.days} simulated days · {data.meta.events_sent.toLocaleString()} events ·{' '}
          {data.meta.mode === 'live' ? 'sent to Flagsmith' : 'dry run'} · generated{' '}
          {new Date(data.meta.generated_at).toLocaleString()}
        </p>
      </section>
    </>
  );
};

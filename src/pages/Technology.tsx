import React from 'react';
import {
  Cpu,
  Sprout,
  Waves,
  WifiOff,
  Radio,
  Cloud,
  KeyRound,
  FileCheck2,
  Stamp,
  Sliders,
  ShieldAlert,
  FlaskConical,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { PioneerProgram } from '../components/PioneerProgram';
import { IconBadge } from '../components/IconBadge';
import { SourceTag } from '../components/SourceTag';
import { type SourceType } from '../data/demoFixtures';

const THREE_LAYERS = [
  {
    groupTitle: 'On the device',
    items: [
      {
        icon: Cpu,
        title: 'ESP32-S3',
        status: 'Prototype',
        highlight: true,
        desc: 'Decisions run here, so watering does not depend on a server.',
      },
      {
        icon: Sprout,
        title: 'Sensors: capacitive soil moisture sensor, DS18B20 and AHT10',
        status: 'Prototype',
        highlight: true,
        desc: 'Capacitive sensing resists the corrosion that damages cheap resistive probes.',
      },
      {
        icon: Waves,
        title: 'Pump guard',
        status: 'Designed',
        highlight: true,
        desc: 'Relay driver with the 60 s limit, 10 min cooldown and dry-run guard.',
      },
    ],
  },
  {
    groupTitle: 'Between devices',
    items: [
      {
        icon: WifiOff,
        title: 'Local decisions',
        status: 'Working in demo',
        highlight: true,
        desc: 'Target-band checks, sensor sanity rules, and pump limits run locally on the controller.',
      },
      {
        icon: Radio,
        title: 'LoRa link SX1278',
        status: 'Planned',
        highlight: false,
        desc: 'Long-range radio link between nodes for terraces, nurseries, and field plots without Wi-Fi.',
      },
      {
        icon: Cloud,
        title: 'Cloud sync',
        status: 'Planned',
        highlight: false,
        desc: 'Stores and syncs signed local records when a connection returns.',
      },
    ],
  },
  {
    groupTitle: 'The record',
    items: [
      {
        icon: KeyRound,
        title: 'SHA-256 per decision',
        status: 'Working in demo',
        highlight: true,
        desc: 'Every watering run, skip, or sensor hold is hashed with its timestamp, readings, and rule.',
      },
      {
        icon: FileCheck2,
        title: 'Daily fingerprint',
        status: 'Working in demo',
        highlight: true,
        desc: 'Individual decision hashes are bundled into a daily fingerprint anyone can recompute in the browser.',
      },
      {
        icon: Stamp,
        title: 'Anchor',
        status: 'Demo only, no blockchain claim',
        highlight: false,
        desc: 'Daily batch fingerprint summary shown in the demo for inspection.',
      },
    ],
  },
];

const DATA_LABELS: Array<{ type: SourceType; desc: string }> = [
  {
    type: 'SIMULATED',
    desc: 'The demo day (sample values from a recorded demo run).',
  },
  {
    type: 'COMPUTED',
    desc: 'Tank level estimated from pumped volume, or the fingerprint check.',
  },
  {
    type: 'LIVE',
    desc: 'A real reading; none yet.',
  },
  {
    type: 'AWAITING SENSOR',
    desc: 'A reading that has not arrived.',
  },
];

const TESTING_NEXT = [
  {
    title: 'Calibration across soil types',
    desc: 'Testing how capacitive moisture readings behave across potting mixes, coco peat, and red soil.',
  },
  {
    title: 'Pump limits on water',
    desc: 'Verifying the Designed 60 s maximum run, 10 min cooldown, and dry-run guard with real water reservoirs.',
  },
  {
    title: 'Thresholds for rejecting readings',
    desc: 'Tuning jump-rate and bounds rules so genuine watering rises pass while bumped probes are held.',
  },
  {
    title: 'Battery life',
    desc: 'Measuring power draw across sleep and sensing intervals.',
  },
  {
    title: 'LoRa range',
    desc: 'Testing SX1278 packet delivery across walls, terraces, and open beds.',
  },
];

export const Technology: React.FC = () => {
  return (
    <Layout>
      <PageHeader
        eyebrow="Technology"
        title="How Synk is built, layer by layer."
        description="No black boxes. Every part is labelled with how far along it is, and every decision can be traced back to a reading."
      />

      {/* Block 1: Three layers */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-6 space-y-14">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-3">
              1. Three layers
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
              On the device, between devices, and in the record.
            </h2>
          </div>

          {THREE_LAYERS.map((layer) => (
            <div key={layer.groupTitle} className="space-y-5">
              <h3 className="text-xl font-semibold text-foreground border-b border-border pb-3">
                {layer.groupTitle}
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {layer.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      tabIndex={0}
                      className="interactive-card group rounded-3xl border border-border bg-card p-7 cursor-default flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-5">
                          <IconBadge icon={Icon} active={item.highlight} />
                          <span
                            className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                              item.highlight
                                ? 'bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35'
                                : 'bg-muted text-muted-foreground border border-border'
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <h4 className="text-lg font-semibold mb-2 text-foreground">
                          {item.title}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Block 2 & Block 3: Rules, not a black box + What we don't use yet */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-8">
          {/* 2. Rules, not a black box */}
          <div className="lg:col-span-7 rounded-3xl border border-border bg-card p-8 md:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <IconBadge icon={Sliders} active />
                  <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                    2. Rules, not a black box
                  </span>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35">
                  Working in demo
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
                Every decision names the rule that triggered it.
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Synk&apos;s decisions come from readable rules: a target band, a check
                for implausible jumps, and safety limits. For every decision you can
                see which rule applied.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-border">
              <div className="rounded-2xl border border-border bg-background p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono font-semibold text-foreground">
                    06:12 · Watered
                  </span>
                  <SourceTag type="SIMULATED" />
                </div>
                <p className="text-sm text-foreground font-medium">
                  34.0% is below 35%, so water.
                </p>
                <p className="text-xs text-muted-foreground mt-1 font-mono">
                  110 ml · 22 s run (within 60 s Designed limit)
                </p>
              </div>

              <div className="rounded-2xl border border-dashed border-border bg-background p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono font-semibold text-foreground">
                    13:05 · Held
                  </span>
                  <SourceTag type="SIMULATED" />
                </div>
                <p className="text-sm text-foreground font-medium">
                  +18 points in one minute is held.
                </p>
                <p className="text-xs text-muted-foreground mt-1 font-mono">
                  Implausible jump · Pump kept off
                </p>
              </div>
            </div>
          </div>

          {/* 3. What we don't use yet */}
          <div className="lg:col-span-5 rounded-3xl border border-border bg-card p-8 md:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <IconBadge icon={ShieldAlert} />
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                  3. What we don&apos;t use yet
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
                Plain rules today.
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                No AI model makes watering decisions today. Weather forecasts are not
                used. If we add either, it will appear on the roadmap first.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-border text-xs text-muted-foreground">
              Every rule running in the demo or on the prototype bench can be read in
              a single sentence.
            </div>
          </div>
        </div>
      </section>

      {/* Block 4 & Block 5: How to read the data labels + What we are testing next */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 space-y-16">
          {/* 4. How to read the data labels */}
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-3">
              4. How to read the data labels
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-8">
              Four source tags across the entire site.
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {DATA_LABELS.map((item) => (
                <div
                  key={item.type}
                  tabIndex={0}
                  className="interactive-card rounded-3xl border border-border bg-card p-6 cursor-default"
                >
                  <div className="mb-4">
                    <SourceTag type={item.type} />
                  </div>
                  <p className="text-sm text-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 5. What we are testing next */}
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-3">
              5. What we are testing next
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-8">
              Bench and pilot checks on the list.
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {TESTING_NEXT.map((item) => (
                <div
                  key={item.title}
                  tabIndex={0}
                  className="interactive-card rounded-3xl border border-border bg-card p-6 cursor-default flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <IconBadge icon={FlaskConical} size="sm" />
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground border border-border">
                        Next
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 md:py-32 bg-muted/30">
        <div className="container mx-auto px-6 max-w-4xl">
          <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
            Our approach
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight mb-6">
            The best technology is the kind you can inspect.
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            The best technology is the kind you can inspect. We build Synk so each
            decision can be explained and each record can be checked.
          </p>
        </div>
      </section>

      <PioneerProgram />
    </Layout>
  );
};

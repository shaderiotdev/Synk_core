import React from 'react';
import {
  FlaskConical,
  Sprout,
  Handshake,
  MapPin,
  Mail,
  Globe,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { PioneerProgram } from '../components/PioneerProgram';
import { IconBadge } from '../components/IconBadge';

const CONTACT_JUMPS = [
  {
    id: 'join-a-pilot',
    icon: FlaskConical,
    status: 'In progress',
    highlight: true,
    title: 'Join a pilot',
    desc: 'Apply to test a Synk Core prototype on real plants in India.',
  },
  {
    id: 'join-a-pilot',
    icon: Sprout,
    status: 'Planned',
    highlight: false,
    title: 'Pilot runs for nurseries & gardens',
    desc: 'Share your multi-pot or nursery setup so we can plan upcoming Synk Home and Synk Grow pilot runs.',
  },
  {
    id: 'collaborations',
    icon: Handshake,
    status: 'Open',
    highlight: true,
    title: 'Collaborations & questions',
    desc: 'Reach out directly by email for research collaborations, technical questions, or feedback.',
  },
];

const CONTACT_FAQS = [
  {
    q: 'What exists today, and is anything for sale?',
    a: 'Only a prototype (Synk Core) and this interactive demo exist today. The prototype runs on an ESP32-S3 with a capacitive soil moisture probe, a DS18B20 soil temperature sensor, an AHT10 air temperature and humidity sensor, and a small pump with Designed safety limits. LoRa, a tank-level sensor, a pump-run check, and the mobile app are Planned. Nothing is deployed or sold yet.',
  },
  {
    q: 'Does Synk keep working when the internet drops?',
    a: 'Yes (Designed / Working in demo). Sensor checks, target-band comparisons, and pump decisions run on the controller itself. When offline, decisions continue and every entry is signed with SHA-256 and stored locally to sync later.',
  },
  {
    q: 'How does Synk check its own sensors before watering?',
    a: 'Before acting on a reading, Synk checks whether the value is within physical bounds and whether it jumped faster than water can move through soil (for example, +18 percentage points in 2 seconds). If a reading looks faulty, Synk flags it, keeps the pump off, and records the reason in the log.',
  },
  {
    q: 'What safety limits protect against over-watering?',
    a: 'Pump control is Designed with three guardrails: a 60 s maximum continuous run time, a 10 min mandatory cooldown between runs, and a dry-run guard (Designed).',
  },
  {
    q: 'What do the four source tags mean?',
    a: 'Every reading, decision, or visual carries one of four labels: SIMULATED (sample value from a recorded demo run), COMPUTED (worked out by the controller from other values, such as estimated tank volume or SHA-256 hashes), AWAITING SENSOR (slot ready for hardware not connected yet), or LIVE (direct reading from a connected sensor — nothing is LIVE on this site today).',
  },
  {
    q: 'How do I join a pilot?',
    a: 'Use the Join a pilot form above or email info@synkcore.in directly. Pilot applications are open for early testing in India.',
  },
];

export const Contact: React.FC = () => {
  return (
    <Layout>
      <PageHeader
        eyebrow="Contact"
        title="Join a pilot, or ask us a question."
        description="We are preparing small pilot runs in India and are glad to hear from growers, nurseries, researchers and collaborators."
      />

      {/* Quick Cards */}
      <section className="py-12">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-5">
          {CONTACT_JUMPS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.title}
                href={`#${item.id}`}
                className="interactive-card group rounded-3xl border border-border bg-card p-8 cursor-pointer flex flex-col justify-between"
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
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {item.desc}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Shared Pilot Block */}
      <PioneerProgram />

      {/* Direct Contact Info & Honest Common Questions */}
      <section
        id="collaborations"
        className="py-24 md:py-32 bg-muted/30 scroll-mt-24"
      >
        <div id="partnerships" className="sr-only" aria-hidden="true" />
        <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              Reach us
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight mb-6">
              Direct contact.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Write to us any time with questions about the Synk Core prototype,
              pilot runs, or collaborations.
            </p>
            <div className="space-y-4 text-foreground">
              <div className="flex items-center gap-3 group">
                <IconBadge icon={MapPin} size="sm" />
                <span>India</span>
              </div>
              <div className="flex items-center gap-3 group">
                <IconBadge icon={Mail} size="sm" />
                <a
                  className="hover:underline transition-colors font-medium"
                  href="mailto:info@synkcore.in"
                >
                  info@synkcore.in
                </a>
              </div>
              <div className="flex items-center gap-3 group">
                <IconBadge icon={Globe} size="sm" />
                <span>synkcore.in</span>
              </div>
            </div>
          </div>

          <div id="faq" className="lg:col-span-7">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              Questions
            </p>
            <h3 className="text-2xl font-semibold mb-6 text-foreground">
              Common questions
            </h3>
            <div className="space-y-4">
              {CONTACT_FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <p className="font-semibold text-foreground mb-1.5">{faq.q}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

import React from 'react';
import {
  Sparkles,
  FlaskConical,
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
    id: 'pioneer-program',
    icon: Sparkles,
    title: 'LINN Pioneer Program',
    desc: 'Join early adopters helping shape the future of intelligent irrigation and environmental intelligence.',
  },
  {
    id: 'pilots',
    icon: FlaskConical,
    title: 'Pilot Programs',
    desc: 'Test LINN at home, in a nursery, greenhouse or commercial site.',
  },
  {
    id: 'partnerships',
    icon: Handshake,
    title: 'Partnerships',
    desc: 'Distribution, retail, agricultural and strategic partnerships.',
  },
];

const CONTACT_FAQS = [
  {
    q: 'Where is LINN available?',
    a: 'LINN Starter is rolling out through early access. Sign up to be notified for your region.',
  },
  {
    q: 'Is LINN suitable for commercial use?',
    a: 'Yes — LINN Pro and LINN Agro are designed for nurseries, greenhouses and commercial agriculture.',
  },
  {
    q: 'How much water can LINN save?',
    a: 'LINN customers see up to 50% less water waste through precision, plant-specific irrigation.',
  },
  {
    q: 'How do I become a partner?',
    a: 'Use the form above and select Partnerships — our team will get back to you.',
  },
];

export const Contact: React.FC = () => {
  return (
    <Layout>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let's build the future
            <br />
            of intelligent irrigation.
          </>
        }
        description="Whether you're a customer, investor, distributor or commercial grower — we'd love to hear from you."
      />

      {/* Quick Cards */}
      <section className="py-12">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-5">
          {CONTACT_JUMPS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="card-interactive group rounded-3xl border border-border bg-card p-8 hover:border-primary/40 hover:shadow-[0_20px_60px_-30px_hsl(var(--primary)/0.4)] transition-all cursor-pointer"
              >
                <IconBadge icon={Icon} className="mb-5" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </a>
            );
          })}
        </div>
      </section>

      {/* Pioneer Program Anchor */}
      <section id="pioneer-program" className="scroll-mt-24">
        <PioneerProgram />
      </section>

      {/* Partnerships & Direct Contact Info */}
      <section
        id="partnerships"
        className="py-24 md:py-32 bg-muted/30 scroll-mt-24"
      >
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              Reach us
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight mb-8">
              Talk to the LINN team.
            </h2>
            <div className="space-y-4 text-foreground">
              <div className="flex items-center gap-3 group">
                <IconBadge icon={MapPin} size="sm" />
                <span>Bangalore, India</span>
              </div>
              <div className="flex items-center gap-3 group">
                <IconBadge icon={Mail} size="sm" />
                <a
                  className="hover:underline transition-colors"
                  href="mailto:hello@linnagro.com"
                >
                  hello@linnagro.com
                </a>
              </div>
              <div className="flex items-center gap-3 group">
                <IconBadge icon={Globe} size="sm" />
                <span>linnagro.com</span>
              </div>
            </div>
          </div>

          <div id="faq">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
              FAQ
            </p>
            <h3 className="text-2xl font-semibold mb-6 text-foreground">
              Common questions
            </h3>
            <div className="space-y-5">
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

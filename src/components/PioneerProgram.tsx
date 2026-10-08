import React, { useState } from 'react';
import { Sparkles, Mail, FlaskConical, Handshake, CheckCircle2 } from 'lucide-react';
import { IconBadge } from './IconBadge';

const PIONEER_BENEFITS = [
  {
    icon: Sparkles,
    title: 'Platform previews',
    desc: 'Early looks at upcoming LINN innovations and platform releases.',
  },
  {
    icon: Mail,
    title: 'Product updates',
    desc: 'Quiet, occasional notes on development milestones and launches.',
  },
  {
    icon: FlaskConical,
    title: 'Pilot opportunities',
    desc: 'Help shape LINN in your home, nursery, greenhouse or farm.',
  },
  {
    icon: Handshake,
    title: 'Partnerships',
    desc: 'Commercial, agricultural, distribution and channel partners.',
  },
];

export const PioneerProgram: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interest: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', interest: '' });
    setTimeout(() => {
      setSubmitted(false);
    }, 6000);
  };

  return (
    <section
      id="pioneer-program"
      className="py-24 md:py-32 bg-gradient-to-b from-background to-muted/40 scroll-mt-24"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
            LINN Pioneer Program
          </p>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-foreground mb-6 leading-[1.05]">
            Help shape the future of
            <br />
            intelligent irrigation.
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            Join a community of early adopters helping shape the future of intelligent
            irrigation and environmental intelligence. Receive product updates, pilot
            opportunities, platform previews and early access to upcoming LINN innovations.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-8 items-start">
          {/* Benefit Cards */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {PIONEER_BENEFITS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  tabIndex={0}
                  className="card-interactive group rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-sm cursor-default"
                >
                  <IconBadge icon={Icon} className="mb-3" />
                  <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-card border border-border rounded-3xl p-8 md:p-10 shadow-[0_30px_80px_-30px_hsl(var(--primary)/0.25)]"
          >
            {submitted && (
              <div className="mb-6 rounded-2xl border border-primary/30 bg-primary/10 p-4 text-foreground flex items-start gap-3 animate-fade-in">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm">Welcome to the LINN Pioneer Program</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    You're on the list. We'll be in touch with updates, previews and pilot opportunities.
                  </p>
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="Full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <input
                type="email"
                placeholder="Email address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            <input
              type="text"
              placeholder="I'm interested in... (pilot program, partnership, distribution)"
              value={formData.interest}
              onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
              className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mb-6"
            />

            <div className="grid sm:grid-cols-2 gap-3">
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-6 text-base font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Join the Pioneer Program
              </button>
              <a
                href="mailto:hello@linnagro.com?subject=LINN%20Information%20Request"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-border bg-background px-6 text-base font-medium text-foreground transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Request Information
              </a>
            </div>

            <p className="text-xs text-muted-foreground text-center mt-4">
              No spam. Only meaningful updates from LINN.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

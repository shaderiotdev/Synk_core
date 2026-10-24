import React, { useState } from 'react';
import { FlaskConical, Mail, ShieldCheck, Sprout, CheckCircle2, Copy, Check } from 'lucide-react';
import { IconBadge } from './IconBadge';

const PILOT_NOTES = [
  {
    icon: FlaskConical,
    title: 'Prototype testing',
    desc: 'Help test Synk Core in real pots, balconies, terraces or nursery beds in India.',
  },
  {
    icon: ShieldCheck,
    title: 'Verifiable logs',
    desc: 'Each pilot run will log sensor checks, plain-language reasons and SHA-256 fingerprints.',
  },
  {
    icon: Sprout,
    title: 'Plant-by-plant feedback',
    desc: 'Share how target bands and Designed pump limits behave with your specific crops.',
  },
  {
    icon: Mail,
    title: 'Direct contact',
    desc: 'info@synkcore.in · India',
  },
];

const GROWING_SETUPS = [
  'Single plant (Synk Core)',
  'Balcony or terrace pots (Synk Home)',
  'Nursery or greenhouse (Synk Grow)',
  'Farm (Synk Field)',
  'Other',
];

export const PioneerProgram: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    setupType: GROWING_SETUPS[0],
    notes: '',
  });
  const [submittedText, setSubmittedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const buildApplicationBody = () => {
    return [
      `Synk Pilot Application`,
      `----------------------`,
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Growing setup: ${formData.setupType}`,
      `Notes: ${formData.notes || 'None provided'}`,
    ].join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const bodyText = buildApplicationBody();
    setSubmittedText(bodyText);

    const subject = encodeURIComponent(`Synk Pilot Application — ${formData.name}`);
    const body = encodeURIComponent(bodyText);
    window.location.href = `mailto:info@synkcore.in?subject=${subject}&body=${body}`;
  };

  const handleCopyFallback = async () => {
    if (!submittedText) return;
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback if clipboard permission denied
    }
  };

  return (
    <section
      id="join-a-pilot"
      className="py-24 md:py-32 bg-gradient-to-b from-background to-muted/40 scroll-mt-24"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4">
            <p className="text-sm font-medium uppercase tracking-widest text-primary">
              Join a pilot
            </p>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35">
              In progress
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-foreground mb-6 leading-[1.05]">
            Apply to test a Synk Core prototype.
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            Nothing is sold today. We are preparing small, collaborative pilot runs in
            India to test sensor self-checks, explained decisions and tamper-evident
            records on real plants.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-8 items-start">
          {/* Pilot Cards */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {PILOT_NOTES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  tabIndex={0}
                  className="interactive-card group rounded-2xl border border-border bg-card p-5 cursor-default"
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

          {/* Pilot Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-card border border-border rounded-3xl p-8 md:p-10 shadow-[0_30px_80px_-30px_hsl(var(--primary)/0.25)]"
          >
            {submittedText && (
              <div className="mb-6 rounded-2xl border border-primary/40 bg-primary/10 p-5 text-foreground space-y-3 animate-fade-in">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-sm">
                        Email draft prepared for info@synkcore.in
                      </h4>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        If your email client did not open automatically, copy the
                        application details below and send them to{' '}
                        <a
                          href="mailto:info@synkcore.in"
                          className="underline font-semibold text-foreground"
                        >
                          info@synkcore.in
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyFallback}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2E3D28] text-[#E8E9DF] text-xs font-semibold shrink-0 cursor-pointer hover:opacity-90"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#A9B887]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy details
                      </>
                    )}
                  </button>
                </div>
                <pre className="text-xs font-mono bg-background p-3 rounded-xl border border-border overflow-x-auto text-foreground">
                  {submittedText}
                </pre>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                Growing setup
              </label>
              <select
                value={formData.setupType}
                onChange={(e) => setFormData({ ...formData, setupType: e.target.value })}
                className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {GROWING_SETUPS.map((setup) => (
                  <option key={setup} value={setup}>
                    {setup}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                About your plants or setup (optional)
              </label>
              <textarea
                rows={3}
                placeholder="Tell us what you grow and what you would like to test..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="flex w-full rounded-xl border border-input bg-background p-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-6 text-base font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 cursor-pointer"
              >
                Join a pilot
              </button>
              <a
                href="mailto:info@synkcore.in?subject=Synk%20Pilot%20Inquiry"
                className="nav-btn-interactive inline-flex h-12 items-center justify-center rounded-xl border border-border bg-background px-6 text-base font-medium text-foreground"
              >
                Email info@synkcore.in
              </a>
            </div>

            <p className="text-xs text-muted-foreground text-center mt-4">
              Pilot applications open · India · synkcore.in
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

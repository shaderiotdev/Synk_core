import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Leaf,
  MapPin,
  Mail,
  Phone,
  Globe,
  ArrowRight,
  ShieldCheck,
  Award,
  Recycle,
  Linkedin,
  Twitter,
  Youtube,
  Instagram,
  CheckCircle2,
} from 'lucide-react';

const FOOTER_GROUPS = [
  {
    title: 'Company',
    links: [
      { label: 'About LINN', to: '/about' },
      { label: 'Vision', to: '/about#vision' },
      { label: 'Careers', to: '/about#careers' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Products',
    links: [
      { label: 'LINN STARTER Rev-B', to: '/products/starter-rev-b' },
      { label: 'LINN Home', to: '/products#home' },
      { label: 'LINN Pro', to: '/products#pro' },
      { label: 'LINN Agro', to: '/products#agro' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { label: 'Environmental Intelligence', to: '/platform#intelligence' },
      { label: 'Smart Monitoring', to: '/platform#monitoring' },
      { label: 'Predictive Irrigation', to: '/platform#predictive' },
      { label: 'AI Recommendations', to: '/platform#ai' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', to: '/technology' },
      { label: 'Installation Guide', to: '/technology#install' },
      { label: 'FAQ', to: '/#faq' },
      { label: 'Support', to: '/contact' },
    ],
  },
  {
    title: 'Partner with LINN',
    links: [
      { label: 'Become a Distributor', to: '/#distributor' },
      { label: 'Partnership Opportunities', to: '/contact#partnerships' },
      { label: 'Commercial Inquiries', to: '/contact#partnerships' },
      { label: 'Media Inquiries', to: '/contact' },
      { label: 'Press Kit', to: '/about#press' },
    ],
  },
];

const CERTIFICATIONS = [
  { label: 'CE Ready Design', Icon: ShieldCheck },
  { label: 'IP65 Enclosure', Icon: Award },
  { label: 'RoHS Compliant Components', Icon: Recycle },
];

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 4000);
    }
  };

  return (
    <footer className="bg-foreground text-background pt-20 pb-10">
      <div className="container mx-auto px-6">
        {/* Top Section with Company Bio & Navigation Links */}
        <div className="grid lg:grid-cols-12 gap-12 pb-16 border-b border-background/10">
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center transition-transform group-hover:scale-105">
                <Leaf className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold tracking-tight">LINN</span>
            </Link>

            <p className="text-background/70 leading-relaxed mb-6 max-w-sm">
              LINN is building the future of intelligent irrigation and environmental intelligence.
            </p>
            <p className="text-background/50 text-sm leading-relaxed max-w-sm mb-8">
              From home gardens to commercial agriculture, LINN helps growers make smarter decisions through data-driven insights.
            </p>

            <div className="space-y-2.5 text-sm text-background/70">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-secondary" />
                <span>Bangalore, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-secondary" />
                <a href="mailto:hello@linnagro.com" className="hover:text-background transition-colors">
                  hello@linnagro.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-secondary" />
                <a href="tel:+918000000000" className="hover:text-background transition-colors">
                  +91 80 0000 0000
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-secondary" />
                <span>linnagro.com</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-5 gap-8">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-background/60 mb-4">
                  {group.title}
                </h4>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-background/80 hover:text-background transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter & Certifications */}
        <div className="grid lg:grid-cols-2 gap-10 py-12 border-b border-background/10">
          <div>
            <h4 className="text-lg font-semibold mb-2">Stay ahead of the season</h4>
            <p className="text-sm text-background/60 mb-5 max-w-md">
              Product updates, pilot results and launch news — a few times a year, never spam.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-sm text-secondary bg-background/10 px-4 py-3 rounded-xl max-w-md">
                <CheckCircle2 className="h-5 w-5 text-secondary" />
                <span>You're on the list. We'll share product updates and launch news.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  aria-label="Email address"
                  className="flex h-10 w-full rounded-md border border-background/20 bg-background/10 px-3 py-2 text-sm text-background placeholder:text-background/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                />
                <button
                  type="submit"
                  className="inline-flex h-10 items-center justify-center shrink-0 rounded-md bg-secondary px-4 text-sm font-medium text-secondary-foreground shadow hover:bg-secondary/90 transition-colors"
                >
                  Subscribe <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </form>
            )}
          </div>

          <div className="lg:justify-self-end">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-background/60 mb-4">
              Standards & Certifications
            </h4>
            <ul className="space-y-3">
              {CERTIFICATIONS.map(({ label, Icon }) => (
                <li key={label} className="flex items-center gap-3 text-sm text-background/70">
                  <span className="h-8 w-8 rounded-lg border border-background/15 flex items-center justify-center">
                    <Icon className="h-4 w-4 text-secondary" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Icons & Pilot Notice */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 py-8 border-b border-background/10">
          <div className="flex items-center gap-3">
            {[
              { Icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
              { Icon: Twitter, href: 'https://twitter.com', label: 'X' },
              { Icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
              { Icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full border border-background/15 flex items-center justify-center hover:bg-background hover:text-foreground transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <p className="text-sm text-background/60 max-w-2xl md:text-right">
            Currently accepting pilot partnerships for home gardens, nurseries and controlled growing environments.
          </p>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 text-xs text-background/50">
          <p>© 2026 LINN Technologies Pvt. Ltd. All rights reserved. Bangalore, India.</p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-background transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-background transition-colors">
              Terms of Service
            </a>
            <a href="#cookies" className="hover:text-background transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

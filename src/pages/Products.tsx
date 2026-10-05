import React from 'react';
import { Link } from 'react-router-dom';
import { House, Trees, Building2, Wheat, ArrowRight, Check } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { PioneerProgram } from '../components/PioneerProgram';

const PRODUCTS = [
  {
    id: 'starter',
    name: 'LINN Starter',
    tagline: 'Smart monitoring for homes and balconies',
    status: 'Available now',
    icon: House,
    description:
      "An elegant, plug-and-play device that monitors your plant's environment and waters it precisely — designed for apartments, balconies and plant lovers.",
    features: [
      'Continuous soil, climate and light monitoring',
      'Automatic precision irrigation',
      'Live access from your phone',
      'Gentle, proactive alerts',
      'Five-minute setup',
    ],
    cta: { label: 'Explore Rev-B', to: '/products/starter-rev-b' },
    accent: 'primary',
    image: '/assets/linn-starter-Bs0uN2rg.jpg',
  },
  {
    id: 'home',
    name: 'LINN Home',
    tagline: 'Connected home gardening platform',
    status: 'Coming 2026',
    icon: Trees,
    description:
      'Multi-zone intelligence for gardens, terraces and outdoor spaces — one connected platform across every plant you grow at home.',
    features: [
      'Multi-zone irrigation control',
      'Garden-wide environmental sensing',
      'Family-friendly app experience',
      'Voice assistant integrations',
      'Energy and water reporting',
    ],
    cta: { label: 'Notify me', to: '/contact#early-access' },
    accent: 'neutral',
  },
  {
    id: 'pro',
    name: 'LINN Pro',
    tagline: 'Intelligence for nurseries and greenhouses',
    status: 'In development',
    icon: Building2,
    description:
      'A professional-grade platform for greenhouses, nurseries and indoor farms — built for operators who care about every square meter.',
    features: [
      'Operator dashboards and roles',
      'Multi-site management',
      'Scheduled and adaptive irrigation',
      'Climate-aware decision making',
      'Data exports and reporting',
    ],
    cta: { label: 'Partner with us', to: '/contact#partnerships' },
    accent: 'neutral',
  },
  {
    id: 'agro',
    name: 'LINN Agro',
    tagline: 'Commercial agriculture intelligence',
    status: 'Flagship platform',
    icon: Wheat,
    description:
      'Our most capable platform, built for broadacre agriculture, commercial orchards and high-value crops. Field-scale environmental intelligence paired with AI-driven irrigation strategy.',
    features: [
      'Field-scale sensing network',
      'AI water budget models',
      'Satellite and forecast fusion',
      'Enterprise telemetry & API',
      'Agronomic advisory layers',
    ],
    cta: { label: 'Learn about Agro', to: '/contact#partnerships' },
    accent: 'flagship',
  },
];

export const Products: React.FC = () => {
  return (
    <Layout>
      <PageHeader
        eyebrow="Products"
        title={
          <>
            Hardware and intelligence,
            <br />
            built for every scale.
          </>
        }
        description="From single house plants to commercial fields — explore the LINN product family."
      />

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-6 space-y-12">
          {PRODUCTS.map((prod) => {
            const Icon = prod.icon;
            const isFlagship = prod.accent === 'flagship';

            return (
              <div
                key={prod.id}
                id={prod.id}
                className={`scroll-mt-32 rounded-3xl border p-8 md:p-12 transition-all ${
                  isFlagship
                    ? 'bg-foreground text-background border-foreground shadow-2xl'
                    : 'bg-card border-border hover:border-primary/40'
                }`}
              >
                <div className="grid lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3 mb-4">
                      <span
                        className={`h-11 w-11 rounded-2xl flex items-center justify-center ${
                          isFlagship
                            ? 'bg-secondary/20 text-secondary'
                            : 'bg-primary/10 text-primary'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span
                        className={`text-xs px-3 py-1 rounded-full font-medium ${
                          prod.status === 'Available now'
                            ? 'bg-primary/15 text-primary'
                            : isFlagship
                            ? 'bg-background/20 text-background'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {prod.status}
                      </span>
                    </div>

                    <h2
                      className={`text-3xl md:text-4xl font-semibold mb-2 ${
                        isFlagship ? 'text-background' : 'text-foreground'
                      }`}
                    >
                      {prod.name}
                    </h2>
                    <p
                      className={`text-lg font-medium mb-4 ${
                        isFlagship ? 'text-secondary' : 'text-primary'
                      }`}
                    >
                      {prod.tagline}
                    </p>
                    <p
                      className={`leading-relaxed mb-8 max-w-xl ${
                        isFlagship ? 'text-background/70' : 'text-muted-foreground'
                      }`}
                    >
                      {prod.description}
                    </p>

                    <div className="space-y-2.5 mb-8">
                      {prod.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3 text-sm">
                          <span
                            className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${
                              isFlagship
                                ? 'bg-secondary/20 text-secondary'
                                : 'bg-primary/15 text-primary'
                            }`}
                          >
                            <Check className="h-3 w-3" />
                          </span>
                          <span className={isFlagship ? 'text-background/90' : 'text-foreground/90'}>
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    <Link
                      to={prod.cta.to}
                      className={`inline-flex h-12 items-center justify-center rounded-xl px-6 text-sm font-semibold transition-colors shadow ${
                        isFlagship
                          ? 'bg-secondary text-secondary-foreground hover:bg-secondary/90'
                          : 'bg-primary text-primary-foreground hover:bg-primary/90'
                      }`}
                    >
                      {prod.cta.label} <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>

                  <div className="lg:col-span-5">
                    {prod.image ? (
                      <div className="relative rounded-2xl overflow-hidden border border-border shadow-xl">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-full h-auto object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        className={`rounded-2xl border p-8 flex flex-col justify-center items-center text-center min-h-[16rem] ${
                          isFlagship
                            ? 'bg-background/5 border-background/10'
                            : 'bg-muted/40 border-border'
                        }`}
                      >
                        <Icon
                          className={`h-12 w-12 mb-4 ${
                            isFlagship ? 'text-secondary/60' : 'text-primary/60'
                          }`}
                        />
                        <h4
                          className={`text-lg font-semibold mb-2 ${
                            isFlagship ? 'text-background' : 'text-foreground'
                          }`}
                        >
                          {prod.name} Preview
                        </h4>
                        <p
                          className={`text-xs max-w-xs ${
                            isFlagship ? 'text-background/60' : 'text-muted-foreground'
                          }`}
                        >
                          Designed for future rollout across regional partners and enterprise grower pilots.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <PioneerProgram />
    </Layout>
  );
};

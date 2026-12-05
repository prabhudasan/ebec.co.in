import { useState } from 'react';
import { ArrowRight, Download, ExternalLink, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { BROCHURE_LIBRARY, CAPABILITY_PAGES, CAPABILITY_SLUGS } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal, SPRING_TAB } from '../components/MotionPrimitives';
import type { CapabilitySlug, RoutePath } from '../utils/router';

interface CapabilitiesIndexPageProps {
  onNavigate: (route: RoutePath, hash?: string) => void;
  onStartEnquiry: (requirement?: string) => void;
}

type DisciplineGroup = 'All' | 'Steam & Outages' | 'Pollution Control' | 'Handling & EPC';

const GROUP_MAP: Record<Exclude<DisciplineGroup, 'All'>, CapabilitySlug[]> = {
  'Steam & Outages': ['/capabilities/boilers', '/capabilities/erection-shutdowns'],
  'Pollution Control': ['/capabilities/esp-pollution-control', '/capabilities/bag-filters'],
  'Handling & EPC': [
    '/capabilities/ash-handling',
    '/capabilities/fuel-handling',
    '/capabilities/ibr-piping',
    '/capabilities/fabrication-epc',
  ],
};

const GROUPS: DisciplineGroup[] = [
  'All',
  'Steam & Outages',
  'Pollution Control',
  'Handling & EPC',
];

export function CapabilitiesIndexPage({
  onNavigate,
  onStartEnquiry,
}: CapabilitiesIndexPageProps) {
  const [activeGroup, setActiveGroup] = useState<DisciplineGroup>('All');

  const visibleSlugs =
    activeGroup === 'All' ? CAPABILITY_SLUGS : GROUP_MAP[activeGroup];

  return (
    <div className="pt-20 bg-brand-white">
      {/* Header */}
      <section className="ambient-white-mesh engineering-grid-light py-14 lg:py-20 border-b border-brand-border">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Breadcrumbs route="/capabilities" onNavigate={onNavigate} />

          <Reveal className="mt-8 max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                Engineering &amp; Manufacturing Capabilities
              </p>
            </div>
            <h1 className="mt-4 font-display font-semibold text-4xl sm:text-5xl lg:text-[52px] tracking-tight text-brand-navy leading-[1.06] text-balance">
              Eight specialized disciplines. One accountable engineering partner.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-brand-slate leading-relaxed">
              From registered IBR boiler manufacturing and 125 kg/cm² Class-I erection to pollution
              control, fuel handling, ash handling, piping, and Balance of Plant EPC—select any
              discipline below to review detailed specifications.
            </p>
          </Reveal>

          {/* Interactive Discipline Group Filter */}
          <Reveal delay={0.06} className="mt-9 flex flex-wrap items-center gap-2">
            {GROUPS.map((group) => {
              const selected = activeGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setActiveGroup(group)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap ${
                    selected
                      ? 'text-white font-semibold'
                      : 'bg-white/85 border border-brand-border text-brand-slate hover:border-brand-blue hover:text-brand-navy'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="capabilities-group-tab"
                      transition={SPRING_TAB}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-xl glass-btn-primary"
                    />
                  )}
                  <span className="relative z-10">{group}</span>
                </button>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* Discipline Visual Directory */}
      <section className="py-16 lg:py-24 ambient-light-mesh">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visibleSlugs.map((slug, idx) => {
              const page = CAPABILITY_PAGES[slug];
              const globalNumber = CAPABILITY_SLUGS.indexOf(slug) + 1;
              return (
                <Reveal key={slug} delay={(idx % 2) * 0.04}>
                  <a
                    href={slug}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(slug);
                    }}
                    className="glass-panel group flex flex-col h-full rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/60"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-brand-navy-deep">
                      <img
                        src={page.heroImage}
                        alt={page.heroImageAlt}
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-brand-navy/65 via-brand-navy/10 to-transparent"
                      />
                      <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                        <span className="glass-nav-dark px-3 py-1 rounded-lg font-mono text-[11px] font-medium text-white tabular-nums">
                          {page.keyFacts[0]?.label}: {page.keyFacts[0]?.value}
                        </span>
                        <span className="glass-nav-dark px-2.5 py-1 rounded-lg font-mono text-[11px] text-brand-orange tabular-nums">
                          {String(globalNumber).padStart(2, '0')}
                        </span>
                      </div>
                    </div>

                    <div className="p-7 flex flex-col flex-1 justify-between">
                      <div>
                        <h2 className="font-display font-semibold text-2xl text-brand-navy leading-snug group-hover:text-brand-blue-hover transition-colors">
                          {page.title}
                        </h2>
                        <p className="mt-3 text-sm text-brand-slate leading-relaxed">
                          {page.subtitle}
                        </p>
                      </div>

                      <div className="mt-6 pt-5 border-t border-brand-border/70 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue-hover group-hover:text-brand-orange-hover transition-colors">
                          <span>Explore Capability</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <span className="text-xs text-brand-slate">
                          {page.blocks.length} technical sections
                        </span>
                      </div>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Official Technical Brochures & Line Cards */}
      <section
        id="brochures"
        className="py-20 lg:py-24 bg-brand-white border-t border-brand-border scroll-mt-20"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
                <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                  Technical Literature &amp; Brochures
                </p>
              </div>
              <h2 className="mt-3 font-display font-semibold text-3xl sm:text-4xl tracking-tight text-brand-navy">
                Official product catalogues &amp; spares line cards.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-brand-slate leading-relaxed">
                Preview or download EBEC&apos;s complete corporate brochures covering boilers,
                fuel handling, ash handling, pollution control, and industrial spares.
              </p>
            </div>
          </div>

          <div className="mt-10 glass-panel rounded-2xl divide-y divide-brand-border/80 overflow-hidden">
            {BROCHURE_LIBRARY.map((doc) => (
              <div
                key={doc.id}
                className="px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/75 transition-colors"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <FileText className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-base text-brand-navy">
                      {doc.title}
                    </p>
                    <p className="text-xs text-brand-slate mt-0.5">
                      {doc.category} · Official PDF
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <a
                    href={doc.pdfHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-brand-border bg-white text-xs font-medium text-brand-navy hover:border-brand-blue hover:text-brand-blue-hover transition-colors whitespace-nowrap"
                  >
                    <span>Open PDF</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={doc.pdfHref}
                    download
                    className="glass-btn-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-xs font-semibold transition-all whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 ambient-light-mesh border-t border-brand-border">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="ambient-dark-mesh rounded-2xl p-8 sm:p-10 text-white flex flex-col md:flex-row md:items-center justify-between gap-8 shadow-lg">
            <div className="max-w-2xl">
              <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-white">
                Need an integrated multi-discipline EPC package?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-brand-surface/80 leading-relaxed">
                Share your plant parameters or tender scope with our Suryapet engineering desk to
                review manufacturing capacity and execution timelines.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onStartEnquiry('Industrial Fabrication & EPC')}
                className="glass-btn-primary px-6 py-3.5 rounded-xl text-white text-sm font-semibold transition-all whitespace-nowrap"
              >
                Discuss Your Project
              </button>
              <a
                href="/facility"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/facility');
                }}
                className="glass-nav-dark px-6 py-3.5 rounded-xl text-white text-sm font-medium hover:border-brand-orange transition-colors whitespace-nowrap"
              >
                View Manufacturing Facility
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { ArrowRight, Download, ExternalLink, FileText } from 'lucide-react';
import { CAPABILITY_PAGES, CAPABILITY_SLUGS } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal } from '../components/MotionPrimitives';
import type { CapabilitySlug, RoutePath } from '../utils/router';

interface CapabilityDetailPageProps {
  slug: CapabilitySlug;
  onNavigate: (route: RoutePath, hash?: string) => void;
  onStartEnquiry: (requirement?: string) => void;
}

export function CapabilityDetailPage({
  slug,
  onNavigate,
  onStartEnquiry,
}: CapabilityDetailPageProps) {
  const page = CAPABILITY_PAGES[slug];
  const currentIdx = CAPABILITY_SLUGS.indexOf(slug);
  const nextSlug = CAPABILITY_SLUGS[(currentIdx + 1) % CAPABILITY_SLUGS.length];
  const nextPage = CAPABILITY_PAGES[nextSlug];

  return (
    <div className="pt-20 bg-brand-white">
      {/* Header Band with Hero Visual & Floating Glass Key Facts Dock */}
      <section className="ambient-white-mesh pt-12 pb-14 lg:pt-16 lg:pb-20 border-b border-brand-border">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Breadcrumbs route={slug} onNavigate={onNavigate} />

          <Reveal className="mt-8 max-w-4xl">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                {page.eyebrow}
              </p>
            </div>
            <h1 className="mt-4 font-display font-semibold text-4xl sm:text-5xl lg:text-[52px] tracking-tight text-brand-navy leading-[1.06] text-balance">
              {page.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-brand-slate leading-relaxed max-w-3xl">
              {page.subtitle}
            </p>
          </Reveal>

          {/* Hero Visual + Integrated Bottom Dark-Glass Spec Dock */}
          <Reveal delay={0.08} className="mt-10">
            <div className="relative rounded-2xl overflow-hidden bg-brand-navy-deep border border-brand-border shadow-lg">
              <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
                <img
                  src={page.heroImage}
                  alt={page.heroImageAlt}
                  loading="eager"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand-navy-deep/85 to-transparent"
              />

              <div className="sm:absolute sm:inset-x-4 sm:bottom-4 glass-dark sm:rounded-xl p-5 grid grid-cols-2 lg:grid-cols-4 gap-5 border-t sm:border border-white/15">
                {page.keyFacts.map((fact) => (
                  <div key={fact.label}>
                    <p className="font-mono text-lg sm:text-xl font-semibold text-white tabular-nums">
                      {fact.value}
                    </p>
                    <p className="mt-0.5 text-xs text-brand-surface/75">{fact.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Detailed Engineering & Scope Blocks */}
      <section className="py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-16 lg:space-y-20">
          {page.blocks.map((block) => (
            <Reveal
              key={block.code}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-12 border-t border-brand-border first:border-t-0 first:pt-0"
            >
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-semibold text-brand-blue-hover tabular-nums">
                  {block.code}
                </p>
                <h2 className="mt-2 font-display font-semibold text-2xl sm:text-3xl tracking-tight text-brand-navy leading-snug">
                  {block.title}
                </h2>
                <p className="mt-4 text-base text-brand-slate leading-relaxed">{block.summary}</p>
              </div>

              <div className="lg:col-span-7 space-y-6">
                {block.specs && block.specs.length > 0 && (
                  <dl className="glass-panel-subtle grid grid-cols-2 gap-x-6 gap-y-5 p-6 rounded-2xl">
                    {block.specs.map((spec) => (
                      <div key={spec.label}>
                        <dt className="text-xs text-brand-slate">{spec.label}</dt>
                        <dd className="mt-1 font-mono text-sm sm:text-base font-medium text-brand-navy tabular-nums">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                <ul className="space-y-3 text-sm sm:text-base text-brand-navy/90 leading-relaxed">
                  {block.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {block.image && (
                  <div className="pt-2">
                    <div className="glass-panel rounded-2xl overflow-hidden aspect-[16/10]">
                      <img
                        src={block.image}
                        alt={block.imageAlt || block.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Related Brochures */}
      {page.brochures.length > 0 && (
        <section className="py-16 ambient-light-mesh border-y border-brand-border">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <h2 className="text-xs font-semibold text-brand-blue-hover tracking-wide">
              Technical Brochures &amp; Documentation
            </h2>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
              {page.brochures.map((doc) => (
                <div
                  key={doc.id}
                  className="glass-panel rounded-2xl p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <FileText className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-sm sm:text-base text-brand-navy truncate">
                        {doc.title}
                      </p>
                      <p className="text-xs text-brand-slate mt-0.5">{doc.category} · PDF</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={doc.pdfHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${doc.title}`}
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-brand-border bg-white text-xs font-medium text-brand-navy hover:border-brand-blue hover:text-brand-blue-hover transition-colors whitespace-nowrap"
                    >
                      <span>Open</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={doc.pdfHref}
                      download
                      aria-label={`Download ${doc.title}`}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-brand-border bg-white text-brand-navy hover:border-brand-blue hover:text-brand-blue-hover transition-colors"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Enquiry & Next Capability Navigation */}
      <section className="py-20 bg-brand-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-brand-navy">
              Discuss your {page.navLabel} requirement.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-brand-slate leading-relaxed">
              Send your operating pressure, capacity, fuel specifications, or site schedule to our
              engineering desk for a technical proposal.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onStartEnquiry(page.defaultEnquiryRequirement)}
                className="glass-btn-primary px-6 py-3.5 rounded-xl text-white text-sm font-semibold transition-all whitespace-nowrap"
              >
                Request Technical Proposal
              </button>
              <a
                href="/capabilities"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/capabilities');
                }}
                className="px-5 py-3.5 rounded-xl border border-brand-border bg-white text-brand-navy text-sm font-medium hover:border-brand-blue hover:text-brand-blue-hover transition-colors whitespace-nowrap"
              >
                All Capabilities
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <a
              href={nextSlug}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(nextSlug);
              }}
              className="glass-panel-subtle group block rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/60"
            >
              <p className="text-xs font-medium text-brand-slate">Next Capability</p>
              <p className="mt-2 font-display font-semibold text-xl text-brand-navy group-hover:text-brand-blue-hover transition-colors">
                {nextPage.title}
              </p>
              <p className="mt-1.5 text-sm text-brand-slate">{nextPage.shortDesc}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue-hover group-hover:text-brand-orange-hover transition-colors">
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

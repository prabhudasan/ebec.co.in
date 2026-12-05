import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { EBEC_COMPANY, PROCESS_STAGES } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { APPLE_EASE, Reveal, SPRING_TAB } from '../components/MotionPrimitives';
import type { RoutePath } from '../utils/router';

interface ProcessPageProps {
  onNavigate: (route: RoutePath, hash?: string) => void;
  onStartEnquiry: (requirement?: string) => void;
}

export function ProcessPage({ onNavigate, onStartEnquiry }: ProcessPageProps) {
  const [activeStep, setActiveStep] = useState(PROCESS_STAGES[0].step);

  useEffect(() => {
    const elements = PROCESS_STAGES.map((stage) =>
      document.getElementById(`stage-${stage.step}`)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.id.replace('stage-', '');
          setActiveStep(id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: 0.1,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const activeIdx = Math.max(
    0,
    PROCESS_STAGES.findIndex((s) => s.step === activeStep)
  );

  return (
    <div className="pt-20 bg-brand-white">
      {/* Header Band */}
      <section className="ambient-white-mesh engineering-grid-light pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-brand-border">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Breadcrumbs route="/process" onNavigate={onNavigate} />

          <Reveal className="mt-8 max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                Project Execution Process
              </p>
            </div>
            <h1 className="mt-4 font-display font-semibold text-4xl sm:text-5xl lg:text-[52px] tracking-tight text-brand-navy leading-[1.06] text-balance">
              Disciplined delivery from engineering review to commissioned steam.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-brand-slate leading-relaxed">
              Boiler, piping, material handling, pollution control, and shutdown projects follow a
              traceable six-stage workflow integrating in-house Suryapet manufacturing, applicable
              statutory inspection stages, and site execution.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Interactive Split Execution Timeline with Scroll-Spy */}
      <section className="py-20 lg:py-24 ambient-light-mesh">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Sticky Left Glass Stage Navigator */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="glass-panel rounded-2xl p-4 sm:p-5 space-y-2">
              <div className="px-3 py-1.5 flex items-center justify-between gap-2">
                <p className="text-[11px] font-semibold text-brand-slate tracking-wide">
                  Execution Sequence
                </p>
                <span className="font-mono text-[11px] font-semibold text-brand-blue-hover tabular-nums">
                  {activeStep} / 06
                </span>
              </div>

              <div className="mx-3 mb-2 h-1 rounded-full bg-brand-border/80 overflow-hidden">
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={{ scaleX: (activeIdx + 1) / PROCESS_STAGES.length }}
                  transition={{ duration: 0.3, ease: APPLE_EASE }}
                  className="h-full w-full origin-left bg-gradient-to-r from-brand-blue to-brand-orange rounded-full will-change-transform"
                />
              </div>

              <div className="space-y-1">
                {PROCESS_STAGES.map((stage) => {
                  const selected = activeStep === stage.step;
                  return (
                    <a
                      key={stage.step}
                      href={`#stage-${stage.step}`}
                      onClick={() => setActiveStep(stage.step)}
                      className={`relative flex items-start gap-3 rounded-xl px-3.5 py-3 transition-colors duration-150 ${
                        selected ? 'text-white' : 'hover:bg-white/80 text-brand-navy'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="process-page-active-tab"
                          transition={SPRING_TAB}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-xl bg-brand-navy shadow-sm"
                        />
                      )}
                      <span
                        className={`relative z-10 font-mono text-xs font-semibold tabular-nums mt-0.5 transition-colors duration-150 ${
                          selected ? 'text-brand-orange' : 'text-brand-blue-hover'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <span className="relative z-10 text-sm font-medium leading-snug">
                        {stage.title}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Right Detailed 6-Stage Timeline Cards */}
          <div className="lg:col-span-8 space-y-6">
            {PROCESS_STAGES.map((stage, idx) => {
              const isCurrent = activeStep === stage.step;
              return (
                <Reveal key={stage.step} delay={(idx % 2) * 0.04}>
                  <article
                    id={`stage-${stage.step}`}
                    onMouseEnter={() => setActiveStep(stage.step)}
                    className={`glass-panel scroll-mt-24 rounded-2xl p-7 sm:p-9 space-y-6 transition-all duration-200 ${
                      isCurrent ? 'border-brand-blue/50 shadow-md' : 'hover:border-brand-blue/40'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="font-mono text-xs font-semibold text-brand-blue-hover tabular-nums">
                        Stage {stage.step} of 06
                      </p>
                      <span className="font-mono text-xs text-brand-slate">
                        Deliverable: <strong className="text-brand-navy">{stage.deliverable}</strong>
                      </span>
                    </div>

                    <div>
                      <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-brand-navy leading-snug">
                        {stage.title}
                      </h2>
                      <p className="mt-3 text-sm sm:text-base text-brand-slate leading-relaxed">
                        {stage.summary}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-brand-border/75">
                      <p className="text-xs font-medium text-brand-slate mb-3">
                        Key Execution Activities
                      </p>
                      <ul className="space-y-2.5 text-sm text-brand-navy/90 leading-relaxed">
                        {stage.activities.map((activity) => (
                          <li key={activity} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Codes & Governance Band */}
      <section className="py-20 bg-brand-white border-t border-brand-border">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="glass-panel rounded-2xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                Quality &amp; Statutory Governance
              </p>
              <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-brand-navy text-balance">
                Engineered in alignment with national and international design codes.
              </h2>
              <p className="font-mono text-xs sm:text-sm font-medium text-brand-slate">
                {EBEC_COMPANY.standards.join(' · ')}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-3">
              <button
                type="button"
                onClick={() => onStartEnquiry('Boiler Erection, Commissioning & Shutdown Services')}
                className="glass-btn-primary px-6 py-3.5 rounded-xl text-white text-sm font-semibold transition-all whitespace-nowrap active:scale-[0.99]"
              >
                Plan Project Schedule
              </button>
              <a
                href="/credentials"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/credentials');
                }}
                className="glass-btn-secondary inline-flex items-center gap-1.5 px-5 py-3.5 rounded-xl text-brand-navy text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Inspect Credentials</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

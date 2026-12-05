import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import {
  EBEC_COMPANY,
  HOME_CAPABILITY_CARDS,
  HOME_MANUFACTURING_CAPABILITIES,
  INDUSTRIES_SERVED,
  PROCESS_STAGES,
  WHY_EBEC_PILLARS,
} from '../data/siteData';
import {
  APPLE_EASE,
  Reveal,
  SPRING_TAB,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { buildWhatsAppHref } from '../utils/enquiry';
import type { RoutePath } from '../utils/router';

interface HomePageProps {
  onNavigate: (route: RoutePath, hash?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [stageDirection, setStageDirection] = useState<1 | -1>(1);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const glowBlueY = useTransform(heroScroll, [0, 1], [0, 38]);
  const glowOrangeY = useTransform(heroScroll, [0, 1], [0, -28]);

  const selectStage = (nextIdx: number, explicitDir?: 1 | -1) => {
    if (nextIdx === activeStageIdx) return;
    setStageDirection(explicitDir ?? (nextIdx > activeStageIdx ? 1 : -1));
    setActiveStageIdx(nextIdx);
  };

  const activeStage = PROCESS_STAGES[activeStageIdx];
  const quickWhatsAppHref = buildWhatsAppHref(
    'Hello Efficient Boiler & Energy Consultants team, I would like to discuss a project requirement.'
  );

  return (
    <div>
      {/* 1. TYPOGRAPHY-LED APPLE & iOS 26 LIQUID GLASS HERO */}
      <section
        ref={heroRef}
        className="relative hero-liquid-canvas overflow-hidden border-b border-brand-border/80 pt-30 pb-16 sm:pt-34 sm:pb-20 lg:pt-38 lg:pb-22 text-brand-navy"
      >
        {/* Soft Blue/Orange Ambient Depth & Whisper-Faint Specular Reflections */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-glass-reflection opacity-75"
        />
        <motion.div
          aria-hidden="true"
          style={{ y: glowBlueY }}
          className="pointer-events-none absolute -top-24 left-[14%] h-[360px] w-[520px] rounded-full bg-brand-blue/[0.065] blur-3xl will-change-transform"
        />
        <motion.div
          aria-hidden="true"
          style={{ y: glowOrangeY }}
          className="pointer-events-none absolute top-12 right-[10%] h-[300px] w-[420px] rounded-full bg-brand-orange/[0.045] blur-3xl will-change-transform"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 h-[240px] w-[680px] rounded-full bg-brand-blue/[0.045] blur-3xl"
        />

        <div className="relative z-10 max-w-[1160px] w-full mx-auto px-5 sm:px-8">
          {/* Dominant Centered Typographic Statement */}
          <motion.div
            initial={{ opacity: 0.9, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: APPLE_EASE }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center justify-center gap-3">
              <span className="w-5 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
              <p className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.14em] text-brand-slate">
                BOILER MANUFACTURING · INDUSTRIAL ENGINEERING · EPC
              </p>
              <span className="w-5 h-0.5 bg-brand-blue/70 shrink-0" aria-hidden="true" />
            </div>

            <h1 className="mt-6 font-display font-semibold text-[1.95rem] sm:text-[2.65rem] lg:text-[3.15rem] xl:text-[3.45rem] tracking-[-0.028em] leading-[1.08] text-balance text-brand-navy">
              Boiler Engineering. Manufacturing.
              <br className="hidden md:inline" />{' '}
              <span className="hero-headline-accent">EPC Solutions.</span>
            </h1>

            <p className="mt-6 max-w-2xl mx-auto text-[15px] sm:text-[17px] text-brand-slate leading-[1.68]">
              Integrated engineering, manufacturing and project execution solutions for power plants
              and process industries. From IBR pressure parts and industrial piping to material
              handling and pollution control systems, EBEC brings engineering, fabrication and
              execution capabilities together.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="/capabilities"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/capabilities');
                }}
                className="glass-btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-white text-sm font-semibold transition-all duration-200 whitespace-nowrap active:scale-[0.99]"
              >
                <span>Explore Our Capabilities</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#home-contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('home-contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="glass-btn-secondary inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-brand-navy text-sm font-semibold transition-all duration-200 whitespace-nowrap active:scale-[0.99]"
              >
                <span>Discuss Your Project</span>
              </a>
            </div>
          </motion.div>

          {/* Clean Hairline Credential & Facility Strip */}
          <motion.div
            initial={{ opacity: 0.9, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.08, ease: APPLE_EASE }}
            className="mt-12 sm:mt-14 pt-7 border-t border-brand-border/80 max-w-4xl mx-auto flex flex-col sm:flex-row flex-wrap items-center justify-center gap-y-2.5 gap-x-5 text-xs sm:text-sm font-medium text-brand-slate"
          >
            <a
              href="/credentials"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/credentials');
              }}
              className="text-brand-navy/90 hover:text-brand-blue-hover transition-colors whitespace-nowrap"
            >
              IBR Class-I Boiler Contractor
            </a>
            <span aria-hidden="true" className="hidden sm:inline text-brand-border select-none">
              |
            </span>
            <a
              href="/credentials"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/credentials');
              }}
              className="text-brand-navy/90 hover:text-brand-blue-hover transition-colors whitespace-nowrap"
            >
              Registered IBR Boiler Manufacturer
            </a>
            <span aria-hidden="true" className="hidden sm:inline text-brand-border select-none">
              |
            </span>
            <a
              href="/facility"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/facility');
              }}
              className="text-brand-navy/90 hover:text-brand-blue-hover transition-colors whitespace-nowrap"
            >
              In-house Fabrication Facility
            </a>
          </motion.div>
        </div>
      </section>

      {/* 2. COMPANY PROFILE & INDUSTRIES SERVED — CONSOLIDATED EDITORIAL SPLIT */}
      <section
        id="company-profile"
        className="ambient-white-mesh engineering-grid-light py-20 lg:py-28 border-b border-brand-border scroll-mt-20"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
                <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                  Company Profile
                </p>
              </div>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-brand-navy leading-[1.08] text-balance">
                Integrated boiler engineering, manufacturing, and EPC execution.
              </h2>
              <p className="text-base text-brand-slate leading-relaxed">
                Efficient Boiler &amp; Energy Consultants (EBEC) serves process industries and
                captive thermal power plants across India—unifying in-house pressure-part
                fabrication, Balance of Plant engineering, site erection, commissioning, and
                lifecycle spares under one accountable engineering partner.
              </p>

              {/* Verified Experience & Scope Summary */}
              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="glass-panel-subtle rounded-xl p-3.5">
                  <p className="font-mono text-lg sm:text-xl font-semibold text-brand-navy tabular-nums">
                    7+ Years
                  </p>
                  <p className="mt-0.5 text-[11px] sm:text-xs text-brand-slate leading-snug">
                    Company Operations
                  </p>
                </div>
                <div className="glass-panel-subtle rounded-xl p-3.5">
                  <p className="font-mono text-lg sm:text-xl font-semibold text-brand-navy tabular-nums">
                    18+ Years
                  </p>
                  <p className="mt-0.5 text-[11px] sm:text-xs text-brand-slate leading-snug">
                    Leadership Experience
                  </p>
                </div>
                <div className="glass-panel-subtle rounded-xl p-3.5">
                  <p className="font-mono text-lg sm:text-xl font-semibold text-brand-navy tabular-nums">
                    1–60 MW
                  </p>
                  <p className="mt-0.5 text-[11px] sm:text-xs text-brand-slate leading-snug">
                    Boiler &amp; EPC Scope
                  </p>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-semibold">
                <a
                  href="/credentials"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/credentials');
                  }}
                  className="inline-flex items-center gap-1.5 text-brand-blue-hover hover:text-brand-orange-hover transition-colors"
                >
                  <span>View Credentials</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="/process"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/process');
                  }}
                  className="inline-flex items-center gap-1.5 text-brand-navy hover:text-brand-blue-hover transition-colors"
                >
                  <span>See Execution Process</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-7 space-y-5">
              {/* Consolidated Engineering Differentiators */}
              <div className="glass-panel rounded-2xl p-6 sm:p-7">
                <div className="pb-4 border-b border-brand-border/70">
                  <h3 className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                    How We Deliver Across Every Mandate
                  </h3>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {WHY_EBEC_PILLARS.map((pillar) => (
                    <div key={pillar.index} className="space-y-1.5">
                      <p className="font-mono text-[11px] font-semibold text-brand-orange tabular-nums">
                        {pillar.index}
                      </p>
                      <h4 className="font-display font-semibold text-base text-brand-navy leading-snug">
                        {pillar.title}
                      </h4>
                      <p className="text-xs sm:text-[13px] text-brand-slate leading-relaxed">
                        {pillar.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Industries Served */}
              <div className="glass-panel rounded-2xl p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h3 className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                    Industries Served
                  </h3>
                  <span className="text-xs text-brand-slate">
                    Continuous Process &amp; Captive Power
                  </span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-x-5 gap-y-2.5 text-xs sm:text-[13px] text-brand-navy/90">
                  {INDUSTRIES_SERVED.map((sector) => (
                    <li key={sector} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0"
                      />
                      <span>{sector}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Applicable Design Codes Strip */}
              <div className="glass-panel-subtle rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-medium text-brand-slate shrink-0">
                  Design &amp; Code Compliance
                </span>
                <p className="font-mono text-xs font-medium text-brand-navy">
                  {EBEC_COMPANY.standards.join(' · ')}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. EXECUTION PROCESS — PROMINENT SIX-STAGE INTERACTIVE PROJECT DELIVERY */}
      <section
        id="execution-process"
        className="ambient-light-mesh py-20 lg:py-28 border-b border-brand-border scroll-mt-20"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
                <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                  Execution Process · Six-Stage Project Delivery
                </p>
              </div>
              <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl lg:text-[44px] tracking-tight text-brand-navy leading-[1.08] text-balance">
                Disciplined engineering and execution from design review to live steam.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-brand-slate leading-relaxed max-w-2xl">
                Every project follows a traceable six-stage workflow uniting design coordination,
                Suryapet fabrication, inspection readiness, and site commissioning.
              </p>
            </div>

            <a
              href="/process"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/process');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue-hover hover:text-brand-orange-hover transition-colors whitespace-nowrap shrink-0"
            >
              <span>Full Execution Overview</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </Reveal>

          {/* Two-Panel Interactive EPC Execution Presentation */}
          <Reveal delay={0.06} className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Panel: Six-Stage Execution Sequence */}
            <div className="lg:col-span-5">
              <div
                role="tablist"
                aria-label="Six-stage project execution sequence"
                className="glass-panel rounded-2xl p-4 sm:p-5 space-y-1.5"
              >
                <p className="px-3.5 py-2 text-[11px] font-semibold text-brand-slate tracking-wide">
                  Execution Sequence (01–06)
                </p>
                {PROCESS_STAGES.map((stage, idx) => {
                  const selected = idx === activeStageIdx;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls="home-execution-stage-detail"
                      onClick={() => selectStage(idx)}
                      className={`relative w-full text-left flex items-start justify-between gap-3 rounded-xl px-3.5 py-3.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                        selected ? 'text-white' : 'hover:bg-white/80 text-brand-navy'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="home-process-active-tab"
                          transition={SPRING_TAB}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-xl bg-brand-navy shadow-sm"
                        />
                      )}
                      <div className="relative z-10 flex items-start gap-3 min-w-0">
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums mt-0.5 shrink-0 transition-colors duration-150 ${
                            selected ? 'text-brand-orange' : 'text-brand-blue-hover'
                          }`}
                        >
                          {stage.step}
                        </span>
                        <span className="text-sm sm:text-[15px] font-medium leading-snug">
                          {stage.title}
                        </span>
                      </div>
                      <ArrowRight
                        className={`relative z-10 w-4 h-4 shrink-0 mt-0.5 transition-all duration-150 ${
                          selected
                            ? 'text-brand-orange translate-x-0.5'
                            : 'text-brand-slate/45'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Panel: Selected Stage Scope, Activities & Deliverable */}
            <div className="lg:col-span-7">
              <article
                id="home-execution-stage-detail"
                role="tabpanel"
                className="glass-panel rounded-2xl p-7 sm:p-9 lg:p-10 space-y-6 overflow-hidden"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono text-xs font-semibold text-brand-blue-hover tabular-nums">
                      Stage {activeStage.step} of 06
                    </p>
                    <p className="text-xs text-brand-slate">
                      Interactive Project Lifecycle
                    </p>
                  </div>
                  {/* Smooth Stage Progress Track */}
                  <div className="h-1 w-full rounded-full bg-brand-border/75 overflow-hidden">
                    <motion.div
                      aria-hidden="true"
                      initial={false}
                      animate={{ scaleX: (activeStageIdx + 1) / PROCESS_STAGES.length }}
                      transition={{ duration: 0.34, ease: APPLE_EASE }}
                      className="h-full w-full origin-left bg-gradient-to-r from-brand-blue to-brand-orange rounded-full will-change-transform"
                    />
                  </div>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeStage.step}
                    initial={{ opacity: 0, y: stageDirection * 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: stageDirection * -6 }}
                    transition={{ duration: 0.24, ease: APPLE_EASE }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-brand-navy leading-snug">
                        {activeStage.step}. {activeStage.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-brand-slate leading-relaxed">
                        {activeStage.summary}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-brand-border/75">
                      <p className="text-xs font-semibold text-brand-navy tracking-wide mb-3.5">
                        Key Execution Activities
                      </p>
                      <ul className="space-y-3 text-sm sm:text-[15px] text-brand-navy/90 leading-relaxed">
                        {activeStage.activities.map((activity) => (
                          <li key={activity} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="w-4 h-4 text-brand-blue shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Stage Deliverable Strip */}
                    <div className="rounded-xl bg-brand-surface/85 border border-brand-border px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-brand-blue-hover shrink-0">
                        Stage Deliverable
                      </span>
                      <span className="text-sm font-medium text-brand-navy">
                        {activeStage.deliverable}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Stage Step Controls & Process Link */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        selectStage(
                          activeStageIdx === 0 ? PROCESS_STAGES.length - 1 : activeStageIdx - 1,
                          -1
                        )
                      }
                      aria-label="Previous execution stage"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-brand-border bg-white text-xs font-medium text-brand-navy hover:border-brand-blue hover:text-brand-blue-hover active:scale-[0.98] transition-all whitespace-nowrap"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        selectStage((activeStageIdx + 1) % PROCESS_STAGES.length, 1)
                      }
                      aria-label="Next execution stage"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-brand-border bg-white text-xs font-medium text-brand-navy hover:border-brand-blue hover:text-brand-blue-hover active:scale-[0.98] transition-all whitespace-nowrap"
                    >
                      <span>Next Stage</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/contact');
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue-hover hover:text-brand-orange-hover transition-colors whitespace-nowrap"
                  >
                    <span>Discuss Project Schedule</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. CORE CAPABILITIES — COMPACT CATALOGUE ACROSS ALL 8 SERVICE AREAS */}
      <section className="bg-brand-white py-20 lg:py-24 border-b border-brand-border">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
                <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                  Core Capabilities · Eight Service Areas
                </p>
              </div>
              <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl tracking-tight text-brand-navy leading-[1.08] text-balance">
                Engineering disciplines across the thermal and process plant lifecycle.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-brand-slate leading-relaxed">
                Select any service area below to inspect detailed technical specifications and
                product catalogues.
              </p>
            </div>

            <a
              href="/capabilities"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/capabilities');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue-hover hover:text-brand-orange-hover transition-colors whitespace-nowrap shrink-0"
            >
              <span>All 8 Capabilities &amp; Brochures</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </Reveal>

          <StaggerGrid className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOME_CAPABILITY_CARDS.map((card, idx) => (
              <StaggerItem key={card.id} className="h-full">
                <a
                  href={card.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(card.route);
                  }}
                  className="glass-panel group flex flex-col h-full rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/60"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-navy-deep">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-300 ease-out"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-brand-navy/35 via-transparent to-transparent"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1 justify-between">
                    <div>
                      <p className="font-mono text-[11px] font-semibold text-brand-blue-hover tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </p>
                      <h3 className="mt-1 font-display font-semibold text-base text-brand-navy leading-snug group-hover:text-brand-blue-hover transition-colors">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-[13px] text-brand-slate leading-relaxed line-clamp-2">
                        {card.description}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue-hover group-hover:text-brand-orange-hover transition-colors">
                      <span>Explore Scope</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </a>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. MANUFACTURING INFRASTRUCTURE — TYPOGRAPHIC & SPECIFICATION PRESENTATION (ZERO IMAGES) */}
      <section className="ambient-light-mesh py-20 lg:py-24 border-b border-brand-border">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
                <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                  Suryapet Works · Registered IBR Manufacturing
                </p>
              </div>
              <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl lg:text-[44px] tracking-tight text-brand-navy leading-[1.08] text-balance">
                Manufacturing Infrastructure
              </h2>
              <p className="mt-4 text-sm sm:text-base text-brand-slate leading-relaxed max-w-2xl">
                An integrated 1-acre engineering and fabrication works at Suryapet, Telangana—uniting
                enclosed pressure-part fabrication, forming and machining stations, TIG/MIG/SMAW
                welding bays, and heavy outdoor yard staging.
              </p>
            </div>

            {/* Verified Workshop & Outdoor Yard Footprint Highlights */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="glass-panel rounded-2xl p-5 sm:p-6 transition-transform duration-200 hover:-translate-y-0.5">
                <p className="font-mono text-2xl sm:text-[28px] font-semibold text-brand-navy tabular-nums">
                  4,000 sq. ft.
                </p>
                <p className="mt-1.5 text-xs sm:text-sm font-medium text-brand-blue-hover">
                  Covered Fabrication Workshop
                </p>
                <p className="mt-1 text-xs text-brand-slate leading-relaxed">
                  Indoor bending, lathe machining, drilling &amp; welding bays.
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-5 sm:p-6 transition-transform duration-200 hover:-translate-y-0.5">
                <p className="font-mono text-2xl sm:text-[28px] font-semibold text-brand-navy tabular-nums">
                  15,000 sq. ft.
                </p>
                <p className="mt-1.5 text-xs sm:text-sm font-medium text-brand-blue-hover">
                  Outdoor Fabrication Yard
                </p>
                <p className="mt-1 text-xs text-brand-slate leading-relaxed">
                  25 mm plate rolling pit, EOT gantry &amp; BOP structural staging.
                </p>
              </div>
            </div>
          </Reveal>

          {/* 4 Core In-House Capabilities (Text & Specifications Only) */}
          <StaggerGrid className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5" stagger={0.05}>
            {HOME_MANUFACTURING_CAPABILITIES.map((item) => (
              <StaggerItem key={item.id} className="h-full">
                <div className="glass-panel h-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/50">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-brand-orange tabular-nums">
                        {item.code}
                      </span>
                      <span aria-hidden="true" className="text-brand-slate/50">
                        ·
                      </span>
                      <span className="font-mono font-medium text-brand-blue-hover tabular-nums">
                        {item.spec}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display font-semibold text-xl text-brand-navy leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-brand-slate leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Facility Schedule Direct Link */}
          <div className="mt-8 pt-6 border-t border-brand-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-brand-slate">
              View all 9 installed machine stations, segregated material stores, and welding QA protocols.
            </p>
            <a
              href="/facility"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/facility');
              }}
              className="glass-btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-semibold transition-all whitespace-nowrap shrink-0 active:scale-[0.99]"
            >
              <span>Explore Facility &amp; Machinery</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 6. EXECUTIVE CONTACT & ENQUIRY CTA — COMPACT LIQUID GLASS SPLIT */}
      <section id="home-contact" className="ambient-white-mesh py-20 lg:py-28 scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
                  <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                    Executive Contact
                  </p>
                </div>
                <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl tracking-tight text-brand-navy leading-[1.08] text-balance">
                  Direct access to our leadership and sales engineering desk.
                </h2>
                <p className="mt-4 text-sm sm:text-base text-brand-slate leading-relaxed">
                  Reach our Director or Sales &amp; Marketing desk immediately for urgent shutdowns,
                  IBR manufacturing schedules, or Balance of Plant proposals—or open our structured
                  RFQ page to specify plant capacity, pressure, and timelines.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="glass-btn-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-white text-sm font-semibold transition-all whitespace-nowrap"
                >
                  <span>Open Technical RFQ Form</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={quickWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-btn-secondary inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-brand-navy text-sm font-semibold transition-all whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-brand-blue-hover" />
                  <span>WhatsApp Enquiry</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Director & Sales Cards */}
              {EBEC_COMPANY.team.map((person) => (
                <div key={person.name} className="glass-panel rounded-2xl p-6 space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                      {person.role}
                    </p>
                    <h3 className="mt-1 font-display font-semibold text-lg text-brand-navy">
                      {person.name}
                    </h3>
                  </div>
                  <div className="pt-2 border-t border-brand-border/70 space-y-1.5 font-mono text-sm tabular-nums">
                    {person.phones.map((phone) => (
                      <a
                        key={`${person.name}-${phone.href}`}
                        href={phone.href}
                        className="flex items-center gap-2 text-brand-navy hover:text-brand-blue-hover transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                        <span>{phone.display}</span>
                      </a>
                    ))}
                  </div>
                </div>
              ))}

              {/* Official Corporate Emails Card */}
              <div className="glass-panel rounded-2xl p-6 space-y-3">
                <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                  Official Corporate Emails
                </p>
                <div className="space-y-2 text-sm">
                  {EBEC_COMPANY.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="flex items-center gap-2 font-medium text-brand-navy hover:text-brand-blue-hover transition-colors break-all"
                    >
                      <Mail className="w-4 h-4 text-brand-blue shrink-0" />
                      <span>{email}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Suryapet Plant Visit & Directions Card (Full address & GSTIN in Footer) */}
              <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between space-y-3">
                <div>
                  <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                    Manufacturing Works Visit
                  </p>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-brand-slate leading-relaxed">
                    Janagam X Road, Suryapet, Telangana — open for client inspections and vendor
                    qualification audits.
                  </p>
                </div>
                <div className="pt-2 border-t border-brand-border/70 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <a
                    href={EBEC_COMPANY.workshopAddress.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-brand-blue-hover hover:text-brand-orange-hover transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/contact');
                    }}
                    className="inline-flex items-center gap-1 font-medium text-brand-navy hover:text-brand-blue-hover transition-colors"
                  >
                    <span>All 3 Offices</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

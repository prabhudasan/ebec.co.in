import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import {
  EBEC_COMPANY,
  FACILITY_ACTIVITIES,
  FACILITY_MACHINERY_SCHEDULE,
  FACILITY_WELDING_INFRASTRUCTURE,
  FACILITY_WORKSHOP_AREAS,
} from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import type { RoutePath } from '../utils/router';

interface FacilityPageProps {
  onNavigate: (route: RoutePath, hash?: string) => void;
  onStartEnquiry: (requirement?: string) => void;
}

export function FacilityPage({ onNavigate, onStartEnquiry }: FacilityPageProps) {
  return (
    <div className="pt-20 bg-brand-white">
      {/* 1. FACILITY OVERVIEW — LIGHT INDUSTRIAL SPECIFICATION HEADER (ZERO IMAGES) */}
      <section className="ambient-white-mesh engineering-grid-light pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-brand-border">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Breadcrumbs route="/facility" onNavigate={onNavigate} />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
                <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                  Manufacturing Facility · Suryapet, Telangana
                </p>
              </div>
              <h1 className="mt-4 font-display font-semibold text-4xl sm:text-5xl lg:text-[52px] tracking-tight text-brand-navy leading-[1.06] text-balance">
                Manufacturing infrastructure engineered for IBR fabrication.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-brand-slate leading-relaxed">
                Situated on a dedicated 1-acre industrial plot at Janagam X Road, Pillala Marri
                Village, Suryapet, EBEC&apos;s manufacturing works integrate enclosed pressure-part
                fabrication, precision machining, multi-process welding, segregated material stores,
                and an outdoor overhead-gantry yard under active IBR Manufacturer Registration{' '}
                <span className="font-mono font-medium text-brand-navy tabular-nums">
                  TG/R-BM-01/2026
                </span>
                .
              </p>
            </div>

            {/* Verified Facility Specifications Grid */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="glass-panel rounded-2xl p-5">
                <p className="font-mono text-2xl sm:text-[26px] font-semibold text-brand-navy tabular-nums">
                  1 Acre
                </p>
                <p className="mt-1 text-xs sm:text-sm text-brand-slate">
                  Integrated Works Campus
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-5">
                <p className="font-mono text-2xl sm:text-[26px] font-semibold text-brand-navy tabular-nums">
                  4,000 sq. ft.
                </p>
                <p className="mt-1 text-xs sm:text-sm text-brand-slate">
                  Covered Fabrication Workshop
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-5">
                <p className="font-mono text-2xl sm:text-[26px] font-semibold text-brand-navy tabular-nums">
                  15,000 sq. ft.
                </p>
                <p className="mt-1 text-xs sm:text-sm text-brand-slate">
                  Outdoor Fabrication Yard
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-5">
                <p className="font-mono text-2xl sm:text-[26px] font-semibold text-brand-navy tabular-nums">
                  25 / 100 mm
                </p>
                <p className="mt-1 text-xs sm:text-sm text-brand-slate">
                  Rolling &amp; Drilling Capacity
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-brand-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-brand-slate">
            <p>
              <strong className="font-semibold text-brand-navy">Statutory Framework:</strong>{' '}
              IBR Boiler Manufacturer (<span className="font-mono text-brand-navy">TG/R-BM-01/2026</span>) ·
              IBR Class-I Erector (<span className="font-mono text-brand-navy">TG/BE-37/2025</span>) ·
              ISO 9001:2015 (<span className="font-mono text-brand-navy">0930Q642726</span>)
            </p>
            <a
              href="/credentials"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/credentials');
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-brand-blue-hover hover:text-brand-orange-hover transition-colors whitespace-nowrap shrink-0"
            >
              <span>Inspect Certificates</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. WORKSHOP AND OUTDOOR FABRICATION AREAS */}
      <section className="ambient-light-mesh py-20 lg:py-24 border-b border-brand-border">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                Facility Zones &amp; Material Flow
              </p>
            </div>
            <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl tracking-tight text-brand-navy leading-[1.1] text-balance">
              Workshop, outdoor yard, and segregated storage bays.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-brand-slate leading-relaxed">
              Work zones are organized to separate enclosed precision pressure-part machining from
              heavy plate rolling and outdoor crane staging while preserving raw material and
              welding consumable traceability.
            </p>
          </div>

          <StaggerGrid className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6" stagger={0.05}>
            {FACILITY_WORKSHOP_AREAS.map((area) => (
              <StaggerItem key={area.code} className="h-full">
                <article className="glass-panel h-full rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/50">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-brand-orange tabular-nums">
                        {area.code}
                      </span>
                      <span aria-hidden="true" className="text-brand-slate/50">
                        ·
                      </span>
                      <span className="font-mono font-medium text-brand-blue-hover tabular-nums">
                        {area.footprint}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display font-semibold text-xl sm:text-2xl text-brand-navy leading-snug">
                      {area.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-brand-navy/85">{area.role}</p>

                    <ul className="mt-5 pt-4 border-t border-brand-border/70 space-y-2.5 text-sm text-brand-slate leading-relaxed">
                      {area.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0 mt-2"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. AVAILABLE MACHINERY & MANUFACTURING CAPABILITIES */}
      <section className="bg-brand-white py-20 lg:py-24 border-b border-brand-border">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                Installed Machinery &amp; Equipment Schedule
              </p>
            </div>
            <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl tracking-tight text-brand-navy leading-[1.1] text-balance">
              In-house forming, machining, welding, and material handling equipment.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-brand-slate leading-relaxed">
              Every installed machine station supports traceable boiler pressure-part production under
              Telangana Boilers Department Registration{' '}
              <span className="font-mono font-medium text-brand-navy tabular-nums">
                TG/R-BM-01/2026
              </span>{' '}
              alongside structural steel, ducting, hopper, and Balance of Plant fabrication.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-brand-border bg-white shadow-xs">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-brand-surface border-b border-brand-border text-xs font-semibold text-brand-slate">
                  <th className="py-3.5 px-5 w-24">Code</th>
                  <th className="py-3.5 px-5">Equipment / Station</th>
                  <th className="py-3.5 px-5">Capacity / Specification</th>
                  <th className="py-3.5 px-5">Primary Application</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border text-sm">
                {FACILITY_MACHINERY_SCHEDULE.map((row) => (
                  <tr key={row.code} className="hover:bg-brand-surface/65 transition-colors">
                    <td className="py-4 px-5 font-mono text-xs font-semibold text-brand-blue-hover tabular-nums">
                      {row.code}
                    </td>
                    <td className="py-4 px-5 font-medium text-brand-navy">{row.equipment}</td>
                    <td className="py-4 px-5 font-mono text-xs sm:text-[13px] text-brand-navy tabular-nums">
                      {row.specification}
                    </td>
                    <td className="py-4 px-5 text-brand-slate leading-relaxed">
                      {row.application}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. IN-HOUSE FABRICATION AND MACHINING ACTIVITIES */}
      <section className="ambient-light-mesh py-20 lg:py-24 border-b border-brand-border">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                In-House Production Scope
              </p>
            </div>
            <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl tracking-tight text-brand-navy leading-[1.1] text-balance">
              Core fabrication and machining activities executed at Suryapet.
            </h2>
          </div>

          <StaggerGrid className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6" stagger={0.05}>
            {FACILITY_ACTIVITIES.map((group) => (
              <StaggerItem key={group.code} className="h-full">
                <article className="glass-panel h-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/50">
                  <div>
                    <p className="font-mono text-xs font-semibold text-brand-orange tabular-nums">
                      {group.code}
                    </p>
                    <h3 className="mt-2 font-display font-semibold text-xl text-brand-navy leading-snug">
                      {group.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-brand-slate leading-relaxed">
                      {group.summary}
                    </p>

                    <ul className="mt-5 pt-4 border-t border-brand-border/70 space-y-2.5 text-xs sm:text-[13px] text-brand-slate leading-relaxed">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0 mt-1.5"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. WELDING AND MANUFACTURING INFRASTRUCTURE */}
      <section className="bg-brand-white py-20 lg:py-24 border-b border-brand-border">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
                  <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                    Welding &amp; Quality Infrastructure
                  </p>
                </div>
                <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl tracking-tight text-brand-navy leading-[1.1] text-balance">
                  Multi-process welding bays, edge preparation, and stage inspection.
                </h2>
              </div>

              <div className="glass-panel rounded-2xl divide-y divide-brand-border/80 overflow-hidden">
                {FACILITY_WELDING_INFRASTRUCTURE.processes.map((proc, idx) => (
                  <div key={proc.name} className="p-6 sm:p-7">
                    <div className="flex items-center gap-2 text-xs font-mono text-brand-blue-hover font-semibold tabular-nums">
                      <span>{String(idx + 1).padStart(2, '0')}</span>
                      <span aria-hidden="true">·</span>
                      <span>Welding &amp; Preparation Infrastructure</span>
                    </div>
                    <h3 className="mt-2 font-display font-semibold text-lg text-brand-navy">
                      {proc.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-brand-slate leading-relaxed">{proc.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="glass-panel-subtle rounded-2xl p-6 sm:p-7 space-y-5">
                <h3 className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                  Quality Assurance &amp; Traceability Protocol
                </h3>
                <ul className="space-y-3 text-sm text-brand-slate leading-relaxed">
                  {FACILITY_WELDING_INFRASTRUCTURE.qualityControls.map((ctrl) => (
                    <li key={ctrl} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0 mt-2"
                      />
                      <span>{ctrl}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-brand-border/80">
                  <p className="text-xs font-medium text-brand-slate">Applicable Design Standards</p>
                  <p className="mt-1.5 font-mono text-xs font-medium text-brand-navy leading-relaxed">
                    {EBEC_COMPANY.standards.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="glass-panel-subtle rounded-2xl p-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-brand-navy">
                    Review 6-Stage Execution Process
                  </p>
                  <p className="mt-1 text-xs text-brand-slate">
                    From engineering coordination and MTC procurement to shop QC and hydro-testing.
                  </p>
                </div>
                <a
                  href="/process"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/process');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue-hover hover:text-brand-orange-hover whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>View Process</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FACILITY LOCATION & VENDOR AUDIT CTA */}
      <section className="ambient-light-mesh py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="glass-panel rounded-2xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue-hover">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
                <span>{EBEC_COMPANY.workshopAddress.label}</span>
              </p>
              <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-brand-navy text-balance">
                Schedule a facility visit or vendor qualification audit.
              </h2>
              <p className="text-sm sm:text-base text-brand-slate leading-relaxed">
                Janagam X Road, Pillala Marri Village, Suryapet — open for client inspections,
                pre-dispatch checks, and statutory stage witnesses.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-3">
              <button
                type="button"
                onClick={() => onStartEnquiry('Vendor Registration & Facility Visit')}
                className="glass-btn-primary px-6 py-3.5 rounded-xl text-white text-sm font-semibold transition-all whitespace-nowrap"
              >
                Arrange a Plant Visit
              </button>
              <a
                href={EBEC_COMPANY.workshopAddress.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-btn-secondary inline-flex items-center gap-1.5 px-5 py-3.5 rounded-xl text-brand-navy text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Open Google Maps</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

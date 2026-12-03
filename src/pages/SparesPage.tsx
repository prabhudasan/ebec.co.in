import { useMemo, useState } from 'react';
import { ArrowRight, Download, ExternalLink, Search, X } from 'lucide-react';
import {
  BROCHURE_LIBRARY,
  OEM_COMPATIBLE_MAKES,
  SPARE_CATEGORIES,
  SPARES_CATALOG,
} from '../data/siteData';
import { filterSparesCatalog, type SpareCategory } from '../utils/enquiry';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal } from '../components/MotionPrimitives';
import type { RoutePath } from '../utils/router';

interface SparesPageProps {
  onNavigate: (route: RoutePath, hash?: string) => void;
  onStartEnquiry: (requirement?: string) => void;
}

const SPARE_CATEGORY_SUMMARIES: Record<'All' | SpareCategory, string> = {
  All: 'Complete 15-group spares line card spanning IBR pressure parts, pollution control internals, handling systems, and OEM burner assemblies.',
  'Boiler Pressure Parts':
    'IBR-manufactured drums, headers, 1D bent water wall, economizer & superheater coils, steam spools, and boiler mountings.',
  'Non-Pressure Parts':
    'ESP emitting & collecting electrodes, rapping spares, bag filter bags & cages, pulse valves, ducts, bellows, and ID fan impellers.',
  'Fuel Handling Components':
    'Belt conveyor idlers & pulleys, swing hammer crusher beaters & manganese liners, fuel spreaders, screw flights, and rotary airlocks.',
  'Ash Handling Components':
    'Pneumatic conveying vessels, dome valves & inflatable silicon seals, cast basalt & ceramic bends, fluidizing air slides, and conditioner paddles.',
  'Industrial Boiler & Burner Spares':
    'Burner nozzles, ignition electrodes, UV flame detectors, fuel oil pumps, solenoid valves, pressure switches, RTDs, and PLC/SCADA panels.',
};

const QUICK_FILTER_TERMS = ['Siemens', 'Danfoss', 'Riello', 'Honeywell', 'Basalt', 'Coils'] as const;

export function SparesPage({ onNavigate, onStartEnquiry }: SparesPageProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | SpareCategory>('All');

  const filteredItems = useMemo(
    () => filterSparesCatalog(SPARES_CATALOG, query, activeCategory),
    [query, activeCategory]
  );

  const sparesBrochure = BROCHURE_LIBRARY[4];

  return (
    <div className="pt-20 bg-brand-white">
      {/* Header Band */}
      <section className="ambient-white-mesh engineering-grid-light pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-brand-border">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Breadcrumbs route="/spares" onNavigate={onNavigate} />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <Reveal className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
                <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                  Industrial Spares &amp; Components
                </p>
              </div>
              <h1 className="mt-4 font-display font-semibold text-4xl sm:text-5xl lg:text-[52px] tracking-tight text-brand-navy leading-[1.06] text-balance">
                Pressure parts, handling components, and multi-OEM boiler spares.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-brand-slate leading-relaxed">
                From in-house IBR boiler coils, headers, and wear-resistant ash bends to genuine
                multi-OEM burner, valve, and instrumentation spares supporting continuous industrial
                operation.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={sparesBrochure.pdfHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-btn-primary inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-white text-sm font-semibold transition-all whitespace-nowrap"
                >
                  <span>Open Spares Line Card PDF</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={sparesBrochure.pdfHref}
                  download
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-brand-border bg-white text-brand-navy text-sm font-medium hover:border-brand-blue hover:text-brand-blue-hover transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="glass-panel rounded-2xl overflow-hidden aspect-[4/3]">
                <img
                  src="/assets/products/burner-boiler-spares.jpg"
                  alt="Industrial steam boiler and burner spare assemblies"
                  loading="eager"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="glass-panel rounded-2xl overflow-hidden aspect-[4/3]">
                <img
                  src="/assets/products/boiler-mountings-valves.jpg"
                  alt="Industrial boiler valves, pressure switches and instrumentation mountings"
                  loading="eager"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive Searchable Spares Catalogue (High-Contrast Readable Table) */}
      <section id="spares-catalogue" className="py-20 lg:py-24 ambient-light-mesh scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                Searchable Spares Line Card
              </p>
              <h2 className="mt-3 font-display font-semibold text-3xl sm:text-4xl tracking-tight text-brand-navy">
                Filter by category, component, or OEM make.
              </h2>
            </div>

            {/* Frosted Glass Search Input + Quick Terms */}
            <div className="w-full lg:w-[420px] space-y-2.5">
              <div className="relative">
                <Search
                  className="w-4 h-4 text-brand-slate absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search industrial spares by component or OEM make"
                  placeholder="Search Siemens, Danfoss, dome valve, coils..."
                  className="glass-input w-full pl-11 pr-10 py-3 rounded-xl text-sm text-brand-navy placeholder:text-brand-slate/65 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-slate hover:text-brand-navy"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-brand-slate mr-1">Quick filter:</span>
                {QUICK_FILTER_TERMS.map((term) => {
                  const active = query.toLowerCase() === term.toLowerCase();
                  return (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        setQuery(active ? '' : term);
                        setActiveCategory('All');
                      }}
                      className={`px-2.5 py-1 rounded-lg transition-colors ${
                        active
                          ? 'bg-brand-navy text-white font-medium'
                          : 'bg-white/80 border border-brand-border text-brand-slate hover:border-brand-blue hover:text-brand-navy'
                      }`}
                    >
                      {term}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Unified Category Selector with Item Counts & Scope Summary */}
          <div className="mt-7 space-y-3">
            <div
              role="tablist"
              aria-label="Filter spares by category"
              className="flex flex-wrap items-center gap-2"
            >
              {SPARE_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                const count =
                  cat === 'All'
                    ? SPARES_CATALOG.length
                    : SPARES_CATALOG.filter((item) => item.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-[13px] font-medium transition-all whitespace-nowrap ${
                      active
                        ? 'glass-btn-primary text-white font-semibold'
                        : 'bg-white/85 border border-brand-border text-brand-slate hover:border-brand-blue hover:text-brand-navy'
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        active ? 'text-white/85' : 'text-brand-slate/80'
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="glass-panel-subtle rounded-xl px-4 py-3 text-xs sm:text-sm text-brand-slate leading-relaxed">
              <strong className="font-semibold text-brand-navy">{activeCategory}:</strong>{' '}
              {SPARE_CATEGORY_SUMMARIES[activeCategory]}
            </p>
          </div>

          {/* Catalog Table — High Contrast Solid Surface */}
          <div className="mt-8 overflow-x-auto rounded-2xl bg-white border border-brand-border shadow-sm">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="bg-brand-surface border-b border-brand-border text-xs font-semibold text-brand-slate">
                  <th className="py-3.5 px-5 w-16">#</th>
                  <th className="py-3.5 px-5 w-52">Category</th>
                  <th className="py-3.5 px-5 w-64">Component / Equipment</th>
                  <th className="py-3.5 px-5">Makes, Materials &amp; Specifications</th>
                  <th className="py-3.5 px-5 w-36 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border text-sm">
                {filteredItems.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 px-6 text-center text-brand-slate">
                      No matching spares found for &ldquo;{query}&rdquo;. Try another make or clear
                      the filter, or{' '}
                      <button
                        type="button"
                        onClick={() =>
                          onStartEnquiry(`Industrial Spares: ${query || 'Custom Part'}`)
                        }
                        className="text-brand-blue-hover font-semibold underline underline-offset-4"
                      >
                        send us your part number directly
                      </button>
                      .
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item) => (
                    <tr key={item.srNo} className="hover:bg-brand-surface/70 transition-colors">
                      <td className="py-4 px-5 font-mono text-xs text-brand-slate tabular-nums">
                        {item.srNo}
                      </td>
                      <td className="py-4 px-5 text-xs font-semibold text-brand-blue-hover">
                        {item.category}
                      </td>
                      <td className="py-4 px-5 font-medium text-brand-navy leading-snug">
                        {item.equipment}
                      </td>
                      <td className="py-4 px-5 text-brand-slate leading-relaxed">
                        {item.makesAndSpecs}
                      </td>
                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onStartEnquiry(`Spares Enquiry — ${item.equipment}`)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue-hover hover:text-brand-orange-hover transition-colors"
                        >
                          <span>Request Quote</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs text-brand-slate font-mono tabular-nums">
            Showing {filteredItems.length} of {SPARES_CATALOG.length} component groups
          </p>
        </div>
      </section>

      {/* Multi-OEM Compatibility Band */}
      <section className="py-20 bg-brand-white border-t border-brand-border">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
              Multi-OEM Spares Compatibility
            </p>
            <h2 className="mt-3 font-display font-semibold text-2xl sm:text-3xl tracking-tight text-brand-navy">
              Supporting leading boiler and burner makes.
            </h2>
            <p className="mt-3 text-sm text-brand-slate leading-relaxed">
              We supply replacement spares and service kits compatible with major industrial steam
              boiler, thermic fluid heater, and burner installations across India.
            </p>
          </div>

          <div className="lg:col-span-7 glass-panel-subtle rounded-2xl p-6 sm:p-8 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4">
            {OEM_COMPATIBLE_MAKES.map((make) => (
              <p key={make} className="font-display font-medium text-sm text-brand-navy">
                {make}
              </p>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

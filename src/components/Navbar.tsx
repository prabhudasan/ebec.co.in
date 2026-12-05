import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { CAPABILITY_PAGES, CAPABILITY_SLUGS, EBEC_COMPANY } from '../data/siteData';
import { APPLE_EASE, SPRING_TAB } from './MotionPrimitives';
import { isCapabilityRoute, type RoutePath } from '../utils/router';

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath, hash?: string) => void;
}

const TOP_LEVEL_PAGES: { route: RoutePath; label: string }[] = [
  { route: '/facility', label: 'Facility' },
  { route: '/process', label: 'Process' },
  { route: '/credentials', label: 'Credentials' },
  { route: '/spares', label: 'Spares' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [capabilitiesOpen, setCapabilitiesOpen] = useState(false);
  const [hoveredSlug, setHoveredSlug] = useState(CAPABILITY_SLUGS[0]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCapabilitiesOpen, setMobileCapabilitiesOpen] = useState(
    isCapabilityRoute(currentRoute)
  );
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isDarkHeroTop = false;
  const capabilitiesActive = isCapabilityRoute(currentRoute);

  useEffect(() => {
    if (capabilitiesOpen && isCapabilityRoute(currentRoute) && currentRoute !== '/capabilities') {
      setHoveredSlug(currentRoute as (typeof CAPABILITY_SLUGS)[number]);
    }
  }, [capabilitiesOpen, currentRoute]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCapabilitiesOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCapabilitiesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleNavClick = (route: RoutePath, hash?: string) => {
    setCapabilitiesOpen(false);
    setMobileOpen(false);
    onNavigate(route, hash);
  };

  const previewPage = CAPABILITY_PAGES[hoveredSlug];

  return (
    <header className="fixed top-2.5 sm:top-3.5 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="max-w-[1200px] mx-auto pointer-events-auto relative">
        {/* Floating Liquid Glass Header Capsule */}
        <div
          className={`rounded-2xl px-3.5 sm:px-6 h-14 sm:h-[60px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-6 transition-all duration-300 ${
            isDarkHeroTop
              ? 'glass-nav-dark text-white'
              : 'glass-nav-light text-brand-navy'
          }`}
        >
          {/* Zone 1: Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/');
            }}
            className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 shrink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-lg"
          >
            <BrandMark className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
            <span className="font-display font-semibold text-[11px] sm:text-[13px] xl:text-[14px] tracking-tight truncate">
              {EBEC_COMPANY.shortName}
            </span>
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] font-medium shrink-0"
          >
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={capabilitiesOpen}
                aria-haspopup="menu"
                onClick={() => setCapabilitiesOpen((prev) => !prev)}
                className={`relative inline-flex items-center gap-1 py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded ${
                  capabilitiesActive
                    ? isDarkHeroTop
                      ? 'text-white font-semibold'
                      : 'text-brand-blue-hover font-semibold'
                    : isDarkHeroTop
                      ? 'text-white/85 hover:text-white'
                      : 'text-brand-slate hover:text-brand-blue-hover'
                }`}
              >
                <span>Capabilities</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    capabilitiesOpen ? 'rotate-180 text-brand-orange' : ''
                  }`}
                />
                {capabilitiesActive && (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={SPRING_TAB}
                    aria-hidden="true"
                    className="absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-brand-orange"
                  />
                )}
              </button>

              <AnimatePresence>
                {capabilitiesOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 10, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.985 }}
                    transition={{ duration: 0.18, ease: APPLE_EASE }}
                    className="glass-dropdown absolute left-1/2 -translate-x-1/2 top-full mt-4 w-[760px] rounded-2xl text-brand-navy p-4"
                  >
                    <div className="px-3 py-2 mb-3 border-b border-brand-border/70 flex items-center justify-between gap-4">
                      <p className="text-[11px] font-medium text-brand-slate tracking-wide">
                        Engineering &amp; Manufacturing Disciplines
                      </p>
                      <a
                        role="menuitem"
                        href="/capabilities"
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick('/capabilities');
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue-hover hover:text-brand-orange-hover transition-colors whitespace-nowrap"
                      >
                        <span>All 8 Capabilities</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <div className="grid grid-cols-12 gap-4 items-stretch">
                      {/* Left Discipline List */}
                      <div className="col-span-7 space-y-1">
                        {CAPABILITY_SLUGS.map((slug, idx) => {
                          const page = CAPABILITY_PAGES[slug];
                          const active = currentRoute === slug;
                          const previewed = hoveredSlug === slug;
                          return (
                            <a
                              key={slug}
                              role="menuitem"
                              href={slug}
                              onMouseEnter={() => setHoveredSlug(slug)}
                              onFocus={() => setHoveredSlug(slug)}
                              onClick={(e) => {
                                e.preventDefault();
                                handleNavClick(slug);
                              }}
                              className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2 transition-all duration-150 ${
                                active || previewed
                                  ? 'bg-brand-blue/10 text-brand-blue-hover'
                                  : 'hover:bg-white/80 text-brand-navy'
                              }`}
                            >
                              <div className="min-w-0 flex items-baseline gap-2.5">
                                <span className="font-mono text-[11px] text-brand-slate/80 tabular-nums shrink-0">
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                                <span className="text-[13px] font-semibold truncate">
                                  {page.navLabel}
                                </span>
                              </div>
                              <ArrowRight
                                className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                                  previewed ? 'translate-x-0.5 text-brand-orange' : 'opacity-40'
                                }`}
                              />
                            </a>
                          );
                        })}
                      </div>

                      {/* Right Live Visual Preview Card */}
                      <div className="col-span-5 flex flex-col">
                        <a
                          href={previewPage.slug}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(previewPage.slug);
                          }}
                          className="group flex-1 flex flex-col rounded-xl overflow-hidden bg-brand-navy text-white border border-brand-navy/10 shadow-md"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-navy-deep">
                            <img
                              src={previewPage.heroImage}
                              alt={previewPage.heroImageAlt}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/30 to-transparent"
                            />
                          </div>
                          <div className="p-4 flex-1 flex flex-col justify-between">
                            <div>
                              <p className="font-mono text-[11px] text-brand-orange tabular-nums">
                                {previewPage.keyFacts[0]?.label} · {previewPage.keyFacts[0]?.value}
                              </p>
                              <p className="mt-1 font-display font-semibold text-sm text-white leading-snug">
                                {previewPage.title}
                              </p>
                              <p className="mt-1.5 text-xs text-brand-surface/75 line-clamp-2 leading-relaxed">
                                {previewPage.shortDesc}
                              </p>
                            </div>
                            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-blue">
                              <span>Open Discipline</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {TOP_LEVEL_PAGES.map((item) => {
              const active = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.route);
                  }}
                  className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded ${
                    active
                      ? isDarkHeroTop
                        ? 'text-white font-semibold'
                        : 'text-brand-blue-hover font-semibold'
                      : isDarkHeroTop
                        ? 'text-white/85 hover:text-white'
                        : 'text-brand-slate hover:text-brand-blue-hover'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={SPRING_TAB}
                      aria-hidden="true"
                      className="absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-brand-orange"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/contact');
              }}
              className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-[13px] font-semibold rounded-xl transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-blue ${
                currentRoute === '/contact'
                  ? isDarkHeroTop
                    ? 'bg-white/20 text-white border border-white/30 hover:bg-white/25'
                    : 'bg-brand-navy text-white hover:bg-brand-navy-deep'
                  : 'glass-btn-primary text-white'
              }`}
            >
              Enquire
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl transition-colors ${
                isDarkHeroTop
                  ? 'text-white hover:bg-white/15'
                  : 'text-brand-navy hover:bg-brand-surface'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Floating Liquid Glass Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.99 }}
              transition={{ duration: 0.2, ease: APPLE_EASE }}
              className="lg:hidden mt-2.5 rounded-2xl glass-dropdown text-brand-navy max-h-[calc(100vh-5.5rem)] overflow-y-auto"
            >
              <div className="px-5 py-5 space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      aria-expanded={mobileCapabilitiesOpen}
                      aria-controls="mobile-capabilities-accordion"
                      onClick={() => setMobileCapabilitiesOpen((prev) => !prev)}
                      className={`flex-1 flex items-center justify-between py-2.5 px-3 rounded-xl text-[15px] font-semibold transition-colors ${
                        capabilitiesActive
                          ? 'bg-brand-blue/10 text-brand-blue-hover'
                          : 'text-brand-navy hover:bg-white/80'
                      }`}
                    >
                      <span>Capabilities ({CAPABILITY_SLUGS.length})</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          mobileCapabilitiesOpen ? 'rotate-180 text-brand-orange' : 'text-brand-slate'
                        }`}
                      />
                    </button>
                    <a
                      href="/capabilities"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick('/capabilities');
                      }}
                      className="text-xs font-semibold text-brand-blue-hover px-2 py-2 whitespace-nowrap shrink-0"
                    >
                      View All →
                    </a>
                  </div>

                  <AnimatePresence initial={false}>
                    {mobileCapabilitiesOpen && (
                      <motion.div
                        id="mobile-capabilities-accordion"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: APPLE_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pt-2 pl-2 space-y-1">
                          {CAPABILITY_SLUGS.map((slug, idx) => {
                            const page = CAPABILITY_PAGES[slug];
                            return (
                              <a
                                key={slug}
                                href={slug}
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleNavClick(slug);
                                }}
                                className={`flex items-center gap-2.5 py-2 px-3 rounded-xl text-[14px] font-medium transition-colors ${
                                  currentRoute === slug
                                    ? 'bg-brand-blue/10 text-brand-blue-hover font-semibold'
                                    : 'text-brand-navy hover:bg-white/80'
                                }`}
                              >
                                <span className="font-mono text-[11px] text-brand-slate/80 tabular-nums shrink-0">
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                                <span className="truncate">{page.navLabel}</span>
                              </a>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="border-t border-brand-border/70 pt-4 space-y-1">
                  <p className="text-[11px] font-medium text-brand-slate tracking-wide mb-2 px-1">
                    Corporate Pages
                  </p>
                  {TOP_LEVEL_PAGES.map((item) => (
                    <a
                      key={item.route}
                      href={item.route}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.route);
                      }}
                      className={`block py-2.5 px-3 rounded-xl text-[15px] font-medium transition-colors ${
                        currentRoute === item.route
                          ? 'bg-brand-blue/10 text-brand-blue-hover font-semibold'
                          : 'text-brand-slate hover:bg-white/80 hover:text-brand-navy'
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>

                <div className="border-t border-brand-border/70 pt-4 flex flex-col gap-2.5">
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick('/contact');
                    }}
                    className="w-full py-3 px-4 rounded-xl glass-btn-primary text-white text-center text-[15px] font-semibold transition-all"
                  >
                    Discuss Your Project
                  </a>
                  <a
                    href={EBEC_COMPANY.phones[0].href}
                    className="w-full py-2.5 px-4 rounded-xl border border-brand-border bg-white/75 text-brand-navy text-center text-[14px] font-medium hover:border-brand-blue transition-colors"
                  >
                    Call {EBEC_COMPANY.phones[0].display}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

import { ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { EBEC_COMPANY } from '../data/siteData';
import { buildWhatsAppHref } from '../utils/enquiry';
import type { RoutePath } from '../utils/router';

interface SiteFooterProps {
  onNavigate: (route: RoutePath, hash?: string) => void;
}

const FOOTER_CAPABILITIES: { route: RoutePath; label: string }[] = [
  { route: '/capabilities', label: 'All Capabilities' },
  { route: '/capabilities/boilers', label: 'Industrial Boilers & Power' },
  { route: '/capabilities/erection-shutdowns', label: 'Erection & Shutdowns' },
  { route: '/capabilities/esp-pollution-control', label: 'ESP & Pollution Control' },
  { route: '/capabilities/bag-filters', label: 'Bag Filter Systems' },
  { route: '/capabilities/fuel-handling', label: 'Fuel Handling Systems' },
  { route: '/capabilities/ash-handling', label: 'Ash Handling Systems' },
  { route: '/capabilities/ibr-piping', label: 'IBR & Non-IBR Piping' },
  { route: '/capabilities/fabrication-epc', label: 'Industrial Fabrication & EPC' },
];

const FOOTER_COMPANY_PAGES: { route: RoutePath; label: string; hash?: string }[] = [
  { route: '/', hash: 'company-profile', label: 'Company Profile' },
  { route: '/facility', label: 'Manufacturing Facility' },
  { route: '/process', label: 'Execution Process' },
  { route: '/credentials', label: 'IBR & ISO Credentials' },
  { route: '/spares', label: 'Industrial Spares' },
  { route: '/contact', label: 'Contact & Enquiry' },
];

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const whatsAppHref = buildWhatsAppHref(
    'Hello Efficient Boiler & Energy Consultants team, I would like to discuss an industrial engineering requirement.'
  );

  return (
    <footer className="ambient-dark-mesh text-brand-surface/85 border-t border-white/12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Statutory Identifiers */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-3 text-white"
            >
              <BrandMark className="w-10 h-10 shrink-0" />
              <span className="font-display font-semibold text-base tracking-tight">
                {EBEC_COMPANY.name}
              </span>
            </a>

            <div className="w-10 h-0.5 bg-brand-orange" aria-hidden="true" />

            <p className="text-sm text-brand-surface/75 leading-relaxed max-w-sm">
              {EBEC_COMPANY.positioning}
            </p>

            <div className="rounded-2xl glass-dark p-4 space-y-1.5 text-sm">
              <p className="font-mono text-xs text-brand-surface/75 tabular-nums">
                GSTIN: <span className="text-white">{EBEC_COMPANY.gstin}</span>
              </p>
              <p className="font-mono text-xs text-brand-surface/75 tabular-nums">
                IBR Manufacturer: <span className="text-white">TG/R-BM-01/2026</span>
              </p>
              <p className="font-mono text-xs text-brand-surface/75 tabular-nums">
                IBR Class-I Contractor: <span className="text-white">TG/BE-37/2025</span>
              </p>
              <p className="font-mono text-xs text-brand-surface/75 tabular-nums">
                ISO 9001:2015: <span className="text-white">0930Q642726</span>
              </p>
            </div>
          </div>

          {/* Capabilities */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold text-white tracking-wide">Capabilities</h2>
            <ul className="space-y-2 text-sm">
              {FOOTER_CAPABILITIES.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className="text-brand-surface/80 hover:text-brand-orange transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Pages */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-semibold text-white tracking-wide">Company</h2>
            <ul className="space-y-2 text-sm">
              {FOOTER_COMPANY_PAGES.map((item) => {
                const href = item.hash ? `${item.route}#${item.hash}` : item.route;
                return (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.route, item.hash);
                      }}
                      className="text-brand-surface/80 hover:text-brand-orange transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Direct Contact & Works */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold text-white tracking-wide">
              Direct Contact &amp; Works
            </h2>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs text-brand-surface/60 mb-1">Email</p>
                {EBEC_COMPANY.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="block text-brand-surface hover:text-brand-orange transition-colors break-all"
                  >
                    {email}
                  </a>
                ))}
              </div>

              <div>
                <p className="text-xs text-brand-surface/60 mb-1">Telephone</p>
                <div className="space-y-1 font-mono tabular-nums">
                  {EBEC_COMPANY.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="block text-brand-surface hover:text-brand-orange transition-colors"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs text-brand-surface/60 mb-1">Manufacturing Works</p>
                <address className="not-italic text-xs text-brand-surface/80 leading-relaxed">
                  {EBEC_COMPANY.workshopAddress.lines.join(' ')}
                </address>
              </div>

              <div className="pt-1 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium">
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-brand-orange hover:text-white transition-colors"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={EBEC_COMPANY.workshopAddress.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-brand-surface hover:text-brand-orange transition-colors"
                >
                  <span>Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-brand-surface/65">
          <p>
            © {new Date().getFullYear()} {EBEC_COMPANY.name}. All rights reserved.
          </p>
          <p>Suryapet, Telangana, India</p>
        </div>
      </div>
    </footer>
  );
}

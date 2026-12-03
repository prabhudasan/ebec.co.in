import { useState } from 'react';
import { ArrowUpRight, MessageSquare, Phone } from 'lucide-react';
import { EBEC_COMPANY } from '../data/siteData';
import { buildWhatsAppHref } from '../utils/enquiry';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EnquiryForm } from '../components/EnquiryForm';
import { Reveal } from '../components/MotionPrimitives';
import type { RoutePath } from '../utils/router';

interface ContactPageProps {
  initialRequirement?: string;
  onNavigate: (route: RoutePath, hash?: string) => void;
}

export function ContactPage({ initialRequirement, onNavigate }: ContactPageProps) {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const handleCopyEmail = (email: string) => {
    navigator.clipboard?.writeText(email).catch(() => {});
    setCopiedEmail(email);
    window.setTimeout(() => setCopiedEmail((curr) => (curr === email ? null : curr)), 2000);
  };

  const quickWhatsAppHref = buildWhatsAppHref(
    'Hello Efficient Boiler & Energy Consultants team, I would like to discuss an industrial engineering or spares requirement.'
  );

  return (
    <div className="pt-20 ambient-light-mesh">
      <section className="py-12 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Breadcrumbs route="/contact" onNavigate={onNavigate} />

          <Reveal className="mt-8 max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                Contact &amp; Project Enquiry
              </p>
            </div>
            <h1 className="mt-4 font-display font-semibold text-4xl sm:text-5xl lg:text-[52px] tracking-tight text-brand-navy leading-[1.06] text-balance">
              Let&apos;s discuss your next industrial project.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-brand-slate leading-relaxed">
              Connect directly with our Suryapet engineering and sales team for boiler
              manufacturing, IBR piping, fuel and ash handling, ESP and bag filter systems, plant
              shutdowns, or industrial spares.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Reusable Validated Glass Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm initialRequirement={initialRequirement} />
            </div>

            {/* Right Column: Dark-Glass Leadership Card & Light-Glass Addresses */}
            <div className="lg:col-span-5 space-y-6">
              <div className="ambient-dark-mesh rounded-2xl p-6 sm:p-7 text-white space-y-5 shadow-lg">
                <h2 className="text-xs font-semibold text-brand-orange tracking-wide">
                  Direct Leadership &amp; Sales Contacts
                </h2>
                {EBEC_COMPANY.team.map((person) => (
                  <div key={person.name} className="glass-dark rounded-xl p-4 space-y-1.5">
                    <p className="font-display font-semibold text-lg text-white">{person.name}</p>
                    <p className="text-xs text-brand-surface/75">{person.role}</p>
                    <div className="pt-1 flex flex-wrap gap-x-5 gap-y-1.5">
                      {person.phones.map((phone) => (
                        <a
                          key={`${person.name}-${phone.href}`}
                          href={phone.href}
                          className="inline-flex items-center gap-1.5 font-mono text-sm text-white hover:text-brand-orange tabular-nums transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-brand-blue" />
                          <span>{phone.display}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="pt-1">
                  <a
                    href={quickWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-btn-primary inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white text-sm font-semibold transition-all"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Enquiry (+91 89775 29777)</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-6 sm:p-7 space-y-3">
                <h2 className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                  Official Email Addresses
                </h2>
                {EBEC_COMPANY.emails.map((email) => (
                  <div key={email} className="flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${email}`}
                      className="text-sm font-medium text-brand-navy hover:text-brand-blue-hover break-all transition-colors"
                    >
                      {email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyEmail(email)}
                      aria-label={`Copy ${email}`}
                      className="text-xs font-medium text-brand-slate hover:text-brand-blue-hover shrink-0 transition-colors"
                    >
                      {copiedEmail === email ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                ))}
              </div>

              <div className="glass-panel rounded-2xl p-6 sm:p-7 space-y-5 text-sm">
                <div>
                  <h2 className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                    {EBEC_COMPANY.workshopAddress.label}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-brand-navy">
                    Fabrication works, vendor facility audits, and material dispatch
                  </p>
                  <p className="mt-1.5 text-brand-slate leading-relaxed">
                    {EBEC_COMPANY.workshopAddress.lines.join(' ')}
                  </p>
                  <a
                    href={EBEC_COMPANY.workshopAddress.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-blue-hover hover:text-brand-orange-hover transition-colors"
                  >
                    <span>Open Location in Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="pt-4 border-t border-brand-border/70">
                  <p className="text-xs font-semibold text-brand-navy">
                    {EBEC_COMPANY.headOfficeAddress.label}
                  </p>
                  <p className="mt-0.5 text-xs text-brand-slate">
                    Commercial administration and billing correspondence
                  </p>
                  <p className="mt-1.5 text-brand-slate leading-relaxed">
                    {EBEC_COMPANY.headOfficeAddress.lines.join(' ')}
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-border/70">
                  <p className="text-xs font-semibold text-brand-navy">
                    {EBEC_COMPANY.erectionBaseAddress.label}
                  </p>
                  <p className="mt-0.5 text-xs text-brand-slate">
                    Field erection &amp; statutory repair operations registry
                  </p>
                  <p className="mt-1.5 text-brand-slate leading-relaxed">
                    {EBEC_COMPANY.erectionBaseAddress.lines.join(' ')}
                  </p>
                </div>

                <p className="font-mono text-xs text-brand-slate tabular-nums pt-3 border-t border-brand-border/80">
                  GSTIN: <span className="text-brand-navy font-semibold">{EBEC_COMPANY.gstin}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

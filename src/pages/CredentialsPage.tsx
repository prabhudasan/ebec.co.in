import { ArrowRight, Download, ShieldCheck } from 'lucide-react';
import {
  EBEC_COMPANY,
  INDUSTRIES_SERVED,
  OFFICIAL_CERTIFICATES,
  type CertificateItem,
} from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Reveal } from '../components/MotionPrimitives';
import type { RoutePath } from '../utils/router';

interface CredentialsPageProps {
  onNavigate: (route: RoutePath, hash?: string) => void;
  onInspectCertificate: (cert: CertificateItem) => void;
  onStartEnquiry: (requirement?: string) => void;
}

export function CredentialsPage({
  onNavigate,
  onInspectCertificate,
  onStartEnquiry,
}: CredentialsPageProps) {
  return (
    <div className="pt-20 bg-brand-white">
      {/* Header Band */}
      <section className="ambient-white-mesh engineering-grid-light pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-brand-border">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Breadcrumbs route="/credentials" onNavigate={onNavigate} />

          <Reveal className="mt-8 max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                Statutory Compliance &amp; Engineering Credentials
              </p>
            </div>
            <h1 className="mt-4 font-display font-semibold text-4xl sm:text-5xl lg:text-[52px] tracking-tight text-brand-navy leading-[1.06] text-balance">
              Verified IBR registrations and proven field experience.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-brand-slate leading-relaxed">
              Efficient Boiler &amp; Energy Consultants holds active Government of Telangana Boilers
              Department registrations for both Class-I Boiler Erection/Repair and Boiler &amp;
              Component Manufacturing under the Indian Boiler Regulations, 1950, alongside ISO
              9001:2015 Quality Management System certification.
            </p>
          </Reveal>

          {/* Verified Track Record Glass Strip */}
          <Reveal delay={0.06} className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            <div className="glass-panel-subtle rounded-2xl p-5">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-brand-navy tabular-nums">
                7+ Years
              </p>
              <p className="mt-1 text-xs sm:text-sm text-brand-slate">Company Operations</p>
            </div>
            <div className="glass-panel-subtle rounded-2xl p-5">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-brand-navy tabular-nums">
                18+ Years
              </p>
              <p className="mt-1 text-xs sm:text-sm text-brand-slate">
                Leadership Boiler Experience
              </p>
            </div>
            <div className="glass-panel-subtle rounded-2xl p-5">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-brand-navy tabular-nums">
                1 – 60 MW
              </p>
              <p className="mt-1 text-xs sm:text-sm text-brand-slate">
                Erection, Shutdown &amp; EPC Scope
              </p>
            </div>
            <div className="glass-panel-subtle rounded-2xl p-5">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-brand-navy tabular-nums">
                125 kg/cm²
              </p>
              <p className="mt-1 text-xs sm:text-sm text-brand-slate">IBR Class-I Pressure Limit</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Official Statutory & ISO Certificate Folios */}
      <section className="py-20 lg:py-24 ambient-light-mesh border-b border-brand-border">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
                Official Registrations &amp; Certifications
              </p>
            </div>
            <h2 className="mt-3 font-display font-semibold text-3xl sm:text-4xl tracking-tight text-brand-navy">
              Statutory IBR Licences &amp; ISO 9001:2015 Certification
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-7">
            {OFFICIAL_CERTIFICATES.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 0.06}>
                <article className="glass-panel h-full rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/60">
                  <div>
                    {/* Dark Navy Statutory Folio Header */}
                    <div className="ambient-dark-mesh px-6 py-4 text-white flex items-center justify-between gap-3 border-b border-white/10">
                      <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-white tabular-nums">
                        <ShieldCheck className="w-4 h-4 text-brand-orange shrink-0" />
                        <span>Certificate No. {cert.certificateNo}</span>
                      </p>
                      {cert.pressureRating && (
                        <span className="font-mono text-xs font-medium text-brand-blue tabular-nums shrink-0">
                          {cert.pressureRating}
                        </span>
                      )}
                    </div>

                    <div className="p-6 sm:p-7">
                      <h3 className="font-display font-semibold text-xl sm:text-2xl text-brand-navy leading-snug">
                        {cert.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-brand-slate">
                        {cert.authority} · {cert.regulation}
                      </p>

                      <p className="mt-4 text-sm text-brand-navy/90 leading-relaxed">
                        {cert.scope}
                      </p>

                      <dl className="mt-5 pt-5 border-t border-brand-border/70 space-y-3 text-sm">
                        {cert.issueDate && cert.expiryDate ? (
                          <>
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                              <dt className="text-brand-slate">Certification Date</dt>
                              <dd className="font-medium text-brand-navy">{cert.issueDate}</dd>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                              <dt className="text-brand-slate">Expiry Date</dt>
                              <dd className="font-medium text-brand-navy">{cert.expiryDate}</dd>
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                            <dt className="text-brand-slate">Validity Period</dt>
                            <dd className="font-medium text-brand-navy">{cert.validity}</dd>
                          </div>
                        )}
                        <div className="flex flex-col gap-1">
                          <dt className="text-brand-slate">Registered Premises</dt>
                          <dd className="text-brand-slate leading-relaxed">{cert.worksAddress}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="px-6 py-5 sm:px-7 border-t border-brand-border/70 bg-white/50 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onInspectCertificate(cert)}
                      className="glass-btn-primary px-5 py-2.5 rounded-xl text-white text-sm font-semibold transition-all whitespace-nowrap"
                    >
                      View Certificate
                    </button>
                    {cert.pdfHref ? (
                      <a
                        href={cert.pdfHref}
                        download
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-brand-border bg-white text-brand-navy text-sm font-medium hover:border-brand-blue hover:text-brand-blue-hover transition-colors whitespace-nowrap"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download PDF</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onStartEnquiry('Vendor Registration & Facility Visit')}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-brand-border bg-white text-brand-navy text-sm font-medium hover:border-brand-blue hover:text-brand-blue-hover transition-colors whitespace-nowrap"
                      >
                        <span>Request Official Copy</span>
                      </button>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Applicable Design Standards & Industries Served */}
      <section className="py-20 lg:py-24 bg-brand-white border-b border-brand-border">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <Reveal className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
              Codes &amp; Engineering Standards
            </p>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-brand-navy">
              Fabrication and engineering code compliance.
            </h2>
            <p className="text-sm sm:text-base text-brand-slate leading-relaxed">
              Our engineering drawings, pressure vessels, boiler pressure parts, dust extraction,
              and bulk material handling systems conform to Indian and international engineering
              standards.
            </p>
            <div className="glass-panel-subtle rounded-2xl p-6 grid grid-cols-3 gap-x-6 gap-y-3">
              {EBEC_COMPANY.standards.map((std) => (
                <p key={std} className="font-mono text-sm font-medium text-brand-navy">
                  {std}
                </p>
              ))}
            </div>
            <p className="pt-2 font-mono text-xs text-brand-slate tabular-nums">
              Registered GSTIN:{' '}
              <span className="text-brand-navy font-semibold">{EBEC_COMPANY.gstin}</span>
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold text-brand-blue-hover tracking-wide">
              Industries Served
            </p>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-brand-navy">
              Supporting continuous-process and power generation sectors.
            </h2>
            <ul className="glass-panel-subtle rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-8 text-sm text-brand-navy/90">
              {INDUSTRIES_SERVED.map((sector) => (
                <li key={sector} className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0"
                  />
                  <span>{sector}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Vendor Qualification & Brochure Library Cross-Link */}
      <section className="py-20 ambient-light-mesh">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="ambient-dark-mesh rounded-2xl p-8 sm:p-10 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-lg">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-0.5 bg-brand-orange shrink-0" aria-hidden="true" />
                <p className="text-xs font-semibold text-brand-surface tracking-wide">
                  Vendor Qualification &amp; Literature
                </p>
              </div>
              <h2 className="mt-3 font-display font-semibold text-2xl sm:text-3xl tracking-tight text-white">
                Need product catalogues or a pre-qualification dossier?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-brand-surface/80 leading-relaxed">
                All five official product brochures and spares line cards are published in our
                Capabilities Library, or our desk can compile a tender vendor dossier on request.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/capabilities#brochures"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/capabilities', 'brochures');
                }}
                className="glass-btn-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-white text-sm font-semibold transition-all whitespace-nowrap"
              >
                <span>View All 5 Brochures</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => onStartEnquiry('Vendor Registration & Facility Visit')}
                className="glass-nav-dark px-6 py-3.5 rounded-xl text-white text-sm font-medium hover:border-brand-orange transition-colors whitespace-nowrap"
              >
                Request Vendor Dossier
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

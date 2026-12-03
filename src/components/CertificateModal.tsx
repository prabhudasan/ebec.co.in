import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, ExternalLink, ShieldCheck, X } from 'lucide-react';
import { EBEC_COMPANY, type CertificateItem } from '../data/siteData';
import { APPLE_EASE } from './MotionPrimitives';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-brand-navy/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.24, ease: APPLE_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="glass-dropdown w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl text-brand-navy overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-4 sm:py-5 border-b border-brand-border/80 flex items-start justify-between gap-4 bg-white/85 shrink-0">
              <div className="min-w-0">
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-brand-blue-hover tabular-nums">
                  <ShieldCheck className="w-4 h-4 text-brand-blue shrink-0" />
                  <span>Certificate No. {certificate.certificateNo}</span>
                </p>
                <h3
                  id="cert-modal-title"
                  className="mt-1 font-display font-semibold text-lg sm:text-xl text-brand-navy leading-snug"
                >
                  {certificate.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close certificate viewer"
                onClick={onClose}
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl text-brand-slate hover:bg-brand-surface hover:text-brand-navy transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Structured Official Record + Integrated PDF Preview */}
            <div className="p-5 sm:p-7 overflow-y-auto bg-brand-surface/75 space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <div className="lg:col-span-5 rounded-xl bg-white border border-brand-border p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-brand-slate">
                      {certificate.authorityLabel ?? 'Issuing Statutory Authority'}
                    </p>
                    <p className="mt-1 font-display font-semibold text-base text-brand-navy">
                      {certificate.authority}
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm text-brand-slate">
                      {certificate.regulation}
                    </p>

                    <dl className="mt-5 pt-4 border-t border-brand-border/70 space-y-3 text-xs sm:text-sm">
                      <div>
                        <dt className="text-brand-slate">Registered Firm</dt>
                        <dd className="mt-0.5 font-medium text-brand-navy">{EBEC_COMPANY.name}</dd>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <dt className="text-brand-slate">Certificate Number</dt>
                          <dd className="mt-0.5 font-mono font-medium text-brand-blue-hover tabular-nums">
                            {certificate.certificateNo}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-brand-slate">GSTIN</dt>
                          <dd className="mt-0.5 font-mono text-brand-navy tabular-nums">
                            {EBEC_COMPANY.gstin}
                          </dd>
                        </div>
                      </div>

                      {certificate.pressureRating && (
                        <div>
                          <dt className="text-brand-slate">Approved Pressure</dt>
                          <dd className="mt-0.5 font-mono font-medium text-brand-navy tabular-nums">
                            {certificate.pressureRating}
                          </dd>
                        </div>
                      )}

                      {certificate.issueDate && certificate.expiryDate ? (
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <dt className="text-brand-slate">Certification Date</dt>
                            <dd className="mt-0.5 font-medium text-brand-navy">
                              {certificate.issueDate}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-brand-slate">Expiry Date</dt>
                            <dd className="mt-0.5 font-medium text-brand-navy">
                              {certificate.expiryDate}
                            </dd>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <dt className="text-brand-slate">Validity Period</dt>
                          <dd className="mt-0.5 font-medium text-brand-navy">
                            {certificate.validity}
                          </dd>
                        </div>
                      )}

                      <div>
                        <dt className="text-brand-slate">Approved Scope</dt>
                        <dd className="mt-0.5 text-brand-slate leading-relaxed">
                          {certificate.scope}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-brand-slate">Registered Premises</dt>
                        <dd className="mt-0.5 text-brand-slate leading-relaxed">
                          {certificate.worksAddress}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                {/* Live PDF Document Preview Frame */}
                <div className="lg:col-span-7 flex flex-col rounded-xl bg-white border border-brand-border overflow-hidden shadow-xs">
                  <div className="px-4 py-2.5 border-b border-brand-border/80 bg-brand-surface/70 flex items-center justify-between gap-2 text-xs text-brand-slate">
                    <span className="font-mono font-medium text-brand-navy truncate">
                      Official Certificate Document Preview
                    </span>
                    {certificate.pdfHref && (
                      <a
                        href={certificate.pdfHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-brand-blue-hover hover:text-brand-orange-hover shrink-0"
                      >
                        <span>Open in New Tab</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                  {certificate.pdfHref ? (
                    <iframe
                      title={`${certificate.title} PDF preview`}
                      src={`${certificate.pdfHref}#view=FitH`}
                      className="w-full h-[320px] sm:h-[420px] lg:h-full lg:min-h-[430px] bg-white"
                    />
                  ) : (
                    <div className="p-6 flex items-center justify-center flex-1 text-xs text-brand-slate text-center">
                      Digital PDF preview unavailable. Contact our engineering desk for a verified
                      copy.
                    </div>
                  )}
                </div>
              </div>

              {certificate.pdfHref ? (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <p className="text-xs text-brand-slate">
                    Use the preview above or download the official signed document for vendor
                    pre-qualification.
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={certificate.pdfHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold transition-all whitespace-nowrap"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open Official Certificate PDF</span>
                    </a>
                    <a
                      href={certificate.pdfHref}
                      download
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-brand-border bg-white text-brand-navy text-sm font-medium hover:border-brand-blue hover:text-brand-blue-hover transition-colors whitespace-nowrap"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>
              ) : (
                <p className="rounded-xl border border-brand-border bg-white/80 px-4 py-3 text-xs text-brand-slate leading-relaxed">
                  Digital PDF copy pending archive upload. Please contact our engineering desk to
                  obtain a verified copy for vendor qualification.
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { useEffect, useId, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageSquare, RotateCcw } from 'lucide-react';
import { ENQUIRY_REQUIREMENTS } from '../data/siteData';
import {
  buildEnquiryMailto,
  buildEnquiryWhatsAppHref,
  formatEnquiryBody,
  hasEnquiryErrors,
  validateEnquiryForm,
  type EnquiryFormValues,
  type EnquiryValidationErrors,
} from '../utils/enquiry';

interface EnquiryFormProps {
  initialRequirement?: string;
  heading?: string;
  description?: string;
}

const INITIAL_VALUES = (requirement?: string): EnquiryFormValues => ({
  name: '',
  company: '',
  email: '',
  phone: '',
  requirement: requirement || ENQUIRY_REQUIREMENTS[0],
  capacity: '',
  pressure: '',
  timeline: '',
  message: '',
});

export function EnquiryForm({
  initialRequirement,
  heading = 'Technical RFQ & Project Enquiry',
  description = 'Enter your contact and technical details below, then send directly via WhatsApp, Email Draft, or copy the formatted RFQ summary.',
}: EnquiryFormProps) {
  const idPrefix = useId();
  const [values, setValues] = useState<EnquiryFormValues>(() => INITIAL_VALUES(initialRequirement));
  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [copied, setCopied] = useState(false);
  const [dispatchedChannel, setDispatchedChannel] = useState<'whatsapp' | 'email' | null>(null);

  useEffect(() => {
    if (initialRequirement) {
      setValues((prev) => ({ ...prev, requirement: initialRequirement }));
      setDispatchedChannel(null);
    }
  }, [initialRequirement]);

  const validateAndMark = (): boolean => {
    const validationErrors = validateEnquiryForm(values);
    setErrors(validationErrors);
    return !hasEnquiryErrors(validationErrors);
  };

  const handleFieldChange = (field: keyof EnquiryFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (dispatchedChannel) {
      setDispatchedChannel(null);
    }
  };

  const handleDirectLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    channel: 'whatsapp' | 'email'
  ) => {
    if (!validateAndMark()) {
      e.preventDefault();
      return;
    }
    setDispatchedChannel(channel);
  };

  const handleCopy = () => {
    if (!validateAndMark()) return;
    navigator.clipboard?.writeText(formatEnquiryBody(values)).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES(initialRequirement));
    setErrors({});
    setCopied(false);
    setDispatchedChannel(null);
  };

  const currentErrors = validateEnquiryForm(values);
  const isFormReady = !hasEnquiryErrors(currentErrors);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        validateAndMark();
      }}
      noValidate
      className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display font-semibold text-xl sm:text-2xl text-brand-navy">
            {heading}
          </h3>
          <p className="mt-1.5 text-sm text-brand-slate leading-relaxed">{description}</p>
        </div>

        {(values.name || values.company || values.message || values.capacity || values.pressure) && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-slate hover:text-brand-navy transition-colors shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-xs font-medium text-brand-navy mb-1.5"
          >
            Name *
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            value={values.name}
            onChange={(e) => handleFieldChange('name', e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            className="glass-input w-full px-4 py-3 rounded-xl text-sm text-brand-navy placeholder:text-brand-slate/65 focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1.5 text-xs font-medium text-brand-orange-hover">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-company`}
            className="block text-xs font-medium text-brand-navy mb-1.5"
          >
            Company *
          </label>
          <input
            id={`${idPrefix}-company`}
            type="text"
            value={values.company}
            onChange={(e) => handleFieldChange('company', e.target.value)}
            placeholder="Plant or organization name"
            aria-invalid={Boolean(errors.company)}
            className="glass-input w-full px-4 py-3 rounded-xl text-sm text-brand-navy placeholder:text-brand-slate/65 focus:outline-none"
          />
          {errors.company && (
            <p className="mt-1.5 text-xs font-medium text-brand-orange-hover">{errors.company}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-xs font-medium text-brand-navy mb-1.5"
          >
            Email *
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            value={values.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.email)}
            className="glass-input w-full px-4 py-3 rounded-xl text-sm text-brand-navy placeholder:text-brand-slate/65 focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-brand-orange-hover">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block text-xs font-medium text-brand-navy mb-1.5"
          >
            Phone *
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            value={values.phone}
            onChange={(e) => handleFieldChange('phone', e.target.value)}
            placeholder="+91 98XXXXXXXX"
            aria-invalid={Boolean(errors.phone)}
            className="glass-input w-full px-4 py-3 rounded-xl text-sm text-brand-navy placeholder:text-brand-slate/65 focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs font-medium text-brand-orange-hover">{errors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-requirement`}
          className="block text-xs font-medium text-brand-navy mb-1.5"
        >
          Requirement / Product *
        </label>
        <select
          id={`${idPrefix}-requirement`}
          value={values.requirement}
          onChange={(e) => handleFieldChange('requirement', e.target.value)}
          aria-invalid={Boolean(errors.requirement)}
          className="glass-input w-full px-4 py-3 rounded-xl text-sm text-brand-navy focus:outline-none"
        >
          {!ENQUIRY_REQUIREMENTS.includes(
            values.requirement as (typeof ENQUIRY_REQUIREMENTS)[number]
          ) &&
            values.requirement && (
              <option value={values.requirement}>{values.requirement}</option>
            )}
          {ENQUIRY_REQUIREMENTS.map((req) => (
            <option key={req} value={req}>
              {req}
            </option>
          ))}
        </select>
        {errors.requirement && (
          <p className="mt-1.5 text-xs font-medium text-brand-orange-hover">
            {errors.requirement}
          </p>
        )}
      </div>

      {/* Optional Technical RFQ Parameters */}
      <div className="pt-1 border-t border-brand-border/70">
        <p className="text-[11px] font-medium text-brand-slate mb-3">
          Optional Technical Parameters (Helps our engineering team scope faster)
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor={`${idPrefix}-capacity`}
              className="block text-xs font-medium text-brand-navy mb-1.5"
            >
              Plant / Boiler Capacity
            </label>
            <input
              id={`${idPrefix}-capacity`}
              type="text"
              value={values.capacity ?? ''}
              onChange={(e) => handleFieldChange('capacity', e.target.value)}
              placeholder="e.g. 25 TPH / 15 MW"
              className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm text-brand-navy placeholder:text-brand-slate/65 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-pressure`}
              className="block text-xs font-medium text-brand-navy mb-1.5"
            >
              Operating Pressure
            </label>
            <input
              id={`${idPrefix}-pressure`}
              type="text"
              value={values.pressure ?? ''}
              onChange={(e) => handleFieldChange('pressure', e.target.value)}
              placeholder="e.g. 45 kg/cm²"
              className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm text-brand-navy placeholder:text-brand-slate/65 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-timeline`}
              className="block text-xs font-medium text-brand-navy mb-1.5"
            >
              Project Timeline
            </label>
            <input
              id={`${idPrefix}-timeline`}
              type="text"
              value={values.timeline ?? ''}
              onChange={(e) => handleFieldChange('timeline', e.target.value)}
              placeholder="e.g. Shutdown Q3 / Urgent"
              className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm text-brand-navy placeholder:text-brand-slate/65 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="block text-xs font-medium text-brand-navy mb-1.5"
        >
          Message &amp; Scope Details *
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={5}
          value={values.message}
          onChange={(e) => handleFieldChange('message', e.target.value)}
          placeholder="Share fuel type, spares part numbers, scope of supply/erection, or site location..."
          aria-invalid={Boolean(errors.message)}
          className="glass-input w-full px-4 py-3 rounded-xl text-sm text-brand-navy placeholder:text-brand-slate/65 focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs font-medium text-brand-orange-hover">{errors.message}</p>
        )}
      </div>

      {dispatchedChannel && (
        <p
          role="status"
          className="rounded-xl border border-brand-blue/25 bg-brand-blue/[0.06] px-4 py-2.5 text-xs font-medium text-brand-navy"
        >
          {dispatchedChannel === 'whatsapp'
            ? 'WhatsApp enquiry prepared for +91 89775 29777. If your WhatsApp client did not open automatically, use Copy RFQ Summary below.'
            : 'Email draft prepared for efficientenergy@ebec.co.in (CC efficientenviro@ebec.co.in). If no mail client opened, use Copy RFQ Summary below.'}
        </p>
      )}

      {/* Direct One-Click Dispatch Actions */}
      <div className="pt-2 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={isFormReady ? buildEnquiryWhatsAppHref(values) : '#whatsapp-enquiry'}
            target={isFormReady ? '_blank' : undefined}
            rel={isFormReady ? 'noopener noreferrer' : undefined}
            onClick={(e) => handleDirectLinkClick(e, 'whatsapp')}
            className="glass-btn-primary inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white text-sm font-semibold transition-all whitespace-nowrap active:scale-[0.99]"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Send via WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href={isFormReady ? buildEnquiryMailto(values) : '#email-enquiry'}
            onClick={(e) => handleDirectLinkClick(e, 'email')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-navy text-white text-sm font-semibold hover:bg-brand-navy-deep transition-colors whitespace-nowrap active:scale-[0.99]"
          >
            <Mail className="w-4 h-4 text-brand-orange" />
            <span>Open Email Draft</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-brand-border bg-white/90 text-brand-navy text-sm font-medium hover:border-brand-blue hover:text-brand-blue-hover transition-colors whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-brand-blue" />
                <span>RFQ Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy RFQ Summary</span>
              </>
            )}
          </button>
        </div>

        <p className="text-xs text-brand-slate">
          Dispatches directly to{' '}
          <span className="font-mono text-brand-navy">efficientenergy@ebec.co.in</span>,{' '}
          <span className="font-mono text-brand-navy">efficientenviro@ebec.co.in</span> &amp;{' '}
          <span className="font-mono text-brand-navy">+91 89775 29777</span>.
        </p>
      </div>
    </form>
  );
}

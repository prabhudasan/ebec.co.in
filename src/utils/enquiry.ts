export interface EnquiryFormValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  requirement: string;
  capacity?: string;
  pressure?: string;
  timeline?: string;
  message: string;
}

export interface EnquiryValidationErrors {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  requirement?: string;
  message?: string;
}

export type SpareCategory =
  | 'Boiler Pressure Parts'
  | 'Non-Pressure Parts'
  | 'Fuel Handling Components'
  | 'Ash Handling Components'
  | 'Industrial Boiler & Burner Spares';

export interface SpareCatalogItem {
  srNo: string;
  equipment: string;
  makesAndSpecs: string;
  category: SpareCategory;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const PRIMARY_EMAIL = 'efficientenergy@ebec.co.in';
export const SECONDARY_EMAIL = 'efficientenviro@ebec.co.in';
export const WHATSAPP_NUMBER = '918977529777';

export function validateEnquiryForm(values: EnquiryFormValues): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!values.company.trim() || values.company.trim().length < 2) {
    errors.company = 'Please enter your company or plant name.';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address (e.g. name@company.com).';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your telephone number.';
  } else if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid 10 to 15 digit phone number.';
  }

  if (!values.requirement.trim()) {
    errors.requirement = 'Please select a requirement or product vertical.';
  }

  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message = 'Please share brief project details (at least 15 characters).';
  }

  return errors;
}

export function hasEnquiryErrors(errors: EnquiryValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function formatEnquiryBody(values: EnquiryFormValues): string {
  const optionalSpecs = [
    values.capacity?.trim() ? `Plant / Boiler Capacity: ${values.capacity.trim()}` : null,
    values.pressure?.trim() ? `Operating Pressure: ${values.pressure.trim()}` : null,
    values.timeline?.trim() ? `Target Timeline / Shutdown Window: ${values.timeline.trim()}` : null,
  ].filter(Boolean) as string[];

  return [
    'Project / Technical Enquiry — Efficient Boiler & Energy Consultants',
    '-------------------------------------------------------------------',
    `Name: ${values.name.trim()}`,
    `Company / Plant: ${values.company.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Requirement / Product: ${values.requirement.trim()}`,
    ...optionalSpecs,
    '',
    'Message & Technical Details:',
    values.message.trim(),
  ].join('\n');
}

export function buildEnquiryMailto(values: EnquiryFormValues): string {
  const subject = `Project Enquiry: ${values.requirement.trim()} — ${values.company.trim()}`;
  const params = new URLSearchParams({
    cc: SECONDARY_EMAIL,
    subject,
    body: formatEnquiryBody(values),
  });
  return `mailto:${PRIMARY_EMAIL}?${params.toString()}`;
}

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildEnquiryWhatsAppHref(values: EnquiryFormValues): string {
  const lines = [
    `Hello EBEC Team,`,
    `I would like to discuss a requirement for *${values.requirement.trim()}*.`,
    `Name: ${values.name.trim()}`,
    `Company: ${values.company.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim()}`,
  ];

  if (values.capacity?.trim()) {
    lines.push(`Capacity: ${values.capacity.trim()}`);
  }
  if (values.pressure?.trim()) {
    lines.push(`Pressure: ${values.pressure.trim()}`);
  }
  if (values.timeline?.trim()) {
    lines.push(`Timeline: ${values.timeline.trim()}`);
  }

  lines.push(`Details: ${values.message.trim()}`);
  return buildWhatsAppHref(lines.join('\n'));
}

export function filterSparesCatalog(
  items: SpareCatalogItem[],
  query: string,
  category: 'All' | SpareCategory = 'All'
): SpareCatalogItem[] {
  const normalized = query.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalized) {
      return true;
    }
    return (
      item.equipment.toLowerCase().includes(normalized) ||
      item.makesAndSpecs.toLowerCase().includes(normalized) ||
      item.category.toLowerCase().includes(normalized)
    );
  });
}

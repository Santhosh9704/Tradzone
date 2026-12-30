import { siteConfig } from '../config/site.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Accept common Indian mobile formats and return the canonical 10-digit number
 * (or null when invalid): +91 98765 43210, 09876543210, 9876543210.
 */
export function normalizeIndianMobile(value) {
  let digits = String(value ?? '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

/** Client-side validation; the backend validates every field independently too. */
export function validateEnquiry(values) {
  const errors = {};

  const name = values.name.trim().replace(/\s+/g, ' ');
  if (!name || name.length < 2) errors.name = 'Please enter your full name.';
  else if (name.length > 100) errors.name = 'Full name must be under 100 characters.';

  const rawPhone = values.phone.trim();
  if (!rawPhone) errors.phone = 'Please enter your phone number.';
  else if (!normalizeIndianMobile(rawPhone)) errors.phone = 'Enter a valid 10-digit Indian mobile number.';

  const email = values.email.trim();
  if (!email) errors.email = 'Please enter your email address.';
  else if (email.length > 254 || !EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.';

  if (!values.course) errors.course = 'Please select a course of interest.';
  if (!values.mode) errors.mode = 'Please choose Online or Offline.';
  if (values.message.trim().length > 1000) errors.message = 'Please keep your message under 1000 characters.';

  return errors;
}

/** Exact WhatsApp enquiry message (must be encoded with encodeURIComponent). */
export function buildWhatsAppEnquiryMessage({ name, phone, email, course, mode, message }) {
  const messageText = message && message.trim() ? message.trim() : '(No message provided)';
  return [
    'Hello TradZone Team!',
    '',
    'I am interested in your stock market education courses.',
    '',
    'My Details:',
    '',
    `Name: ${name}`,
    `Phone Number: ${phone}`,
    `Email: ${email}`,
    `Course Interest: ${course}`,
    `Preferred Learning Mode: ${mode}`,
    '',
    `Message: ${messageText}`,
    '',
    'I would like to know more about the course details and admission process.',
    '',
    'Thank you!',
  ].join('\n');
}

/** Build the wa.me URL for the TradZone business number with the prefilled message. */
export function buildWhatsAppEnquiryUrl(details, whatsappNumber = siteConfig.whatsappNumber) {
  const number = String(whatsappNumber || '').replace(/\D/g, '');
  const message = buildWhatsAppEnquiryMessage(details);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

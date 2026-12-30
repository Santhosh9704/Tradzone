// Input sanitization + validation for POST /api/enquiries.
// Frontend and backend validate independently; never trust client input.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SUBMISSION_ID_RE = /^[A-Za-z0-9_-]{8,80}$/;

const LIMITS = {
  name: 100,
  email: 254,
  course: 160,
  message: 1000,
};

/** Trim + strip control characters and collapse whitespace (single-line fields). */
export function sanitizeSingleLine(value) {
  return String(value ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Normalize line endings, strip control characters and trim (message body). */
export function sanitizeMultiline(value) {
  return String(value ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Accept common Indian mobile formats and return the canonical 10-digit number
 * (or null when invalid): +91 98765 43210, 09876543210, 9876543210.
 */
export function normalizeIndianMobile(value) {
  if (typeof value !== 'string' && typeof value !== 'number') return null;
  let digits = String(value).replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export function normalizeEmail(value) {
  return sanitizeSingleLine(value).toLowerCase();
}

function readString(payload, key, errors) {
  const raw = payload[key];
  if (raw === undefined || raw === null) return '';
  if (typeof raw !== 'string') {
    errors[key] = 'Invalid value.';
    return '';
  }
  return raw;
}

/**
 * Validate + sanitize an enquiry payload.
 * @returns {{ valid: boolean, isSpam: boolean, errors: Record<string,string>, data: object }}
 */
export function validateEnquiry(payload) {
  const errors = {};

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return {
      valid: false,
      isSpam: false,
      errors: { body: 'Invalid request body.' },
      data: null,
    };
  }

  // Honeypot: hidden "website" field must stay empty. Bots that fill it are dropped.
  const honeypot = typeof payload.website === 'string' ? payload.website.trim() : '';
  if (honeypot) {
    return { valid: false, isSpam: true, errors: {}, data: null };
  }

  const rawName = readString(payload, 'name', errors);
  const name = sanitizeSingleLine(rawName);
  if (!errors.name) {
    if (!name) errors.name = 'Please enter your full name.';
    else if (name.length < 2) errors.name = 'Please enter your full name.';
    else if (name.length > LIMITS.name) errors.name = `Full name must be under ${LIMITS.name} characters.`;
  }

  const rawPhone = payload.phone;
  let phone = null;
  if (rawPhone === undefined || rawPhone === null || rawPhone === '') {
    errors.phone = 'Please enter your phone number.';
  } else if (typeof rawPhone !== 'string' && typeof rawPhone !== 'number') {
    errors.phone = 'Invalid phone number.';
  } else {
    phone = normalizeIndianMobile(rawPhone);
    if (!phone) errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }

  const rawEmail = readString(payload, 'email', errors);
  const email = sanitizeSingleLine(rawEmail);
  if (!errors.email) {
    if (!email) errors.email = 'Please enter your email address.';
    else if (email.length > LIMITS.email || !EMAIL_RE.test(email)) {
      errors.email = 'Enter a valid email address.';
    }
  }

  const rawCourse = readString(payload, 'course', errors);
  const course = sanitizeSingleLine(rawCourse);
  if (!errors.course) {
    if (!course) errors.course = 'Please select a course of interest.';
    else if (course.length > LIMITS.course) errors.course = 'Selected course is not valid.';
  }

  const rawMode = readString(payload, 'mode', errors);
  const modeKey = sanitizeSingleLine(rawMode).toLowerCase();
  let mode = '';
  if (!errors.mode) {
    if (!modeKey) errors.mode = 'Please choose Online or Offline.';
    else if (modeKey === 'online') mode = 'Online';
    else if (modeKey === 'offline') mode = 'Offline';
    else errors.mode = 'Please choose Online or Offline.';
  }

  const rawMessage = readString(payload, 'message', errors);
  const message = sanitizeMultiline(rawMessage);
  if (!errors.message && message.length > LIMITS.message) {
    errors.message = `Please keep your message under ${LIMITS.message} characters.`;
  }

  let submissionId = '';
  if (payload.submissionId !== undefined && payload.submissionId !== null && payload.submissionId !== '') {
    const rawId = typeof payload.submissionId === 'string' ? payload.submissionId.trim() : '';
    if (!SUBMISSION_ID_RE.test(rawId)) errors.submissionId = 'Invalid submission identifier.';
    else submissionId = rawId;
  }

  const valid = Object.keys(errors).length === 0;
  return {
    valid,
    isSpam: false,
    errors,
    data: valid ? { name, phone, email, course, mode, message, submissionId } : null,
  };
}

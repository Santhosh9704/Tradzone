// Enquiry email delivery via Nodemailer + SMTP.
// Credentials come from environment variables only (configured with a verified sender).
import nodemailer from 'nodemailer';
import { config } from '../config.js';

export const ENQUIRY_SUBJECT = 'New Course Enquiry - TradZone';
export const COMPANY_NAME = 'TradZone Trading Institute';

export class EmailConfigError extends Error {
  constructor(message, missing = []) {
    super(message);
    this.name = 'EmailConfigError';
    this.missing = missing;
  }
}

export class EmailDeliveryError extends Error {
  constructor(message, details = {}) {
    super(message);
    this.name = 'EmailDeliveryError';
    this.details = details;
  }
}

/** List required SMTP environment variables that are missing/invalid. */
export function getMissingEmailConfig() {
  const missing = [];
  if (!config.smtp.host) missing.push('SMTP_HOST');
  if (!config.smtp.from) missing.push('EMAIL_FROM');
  if (!config.enquiryReceiverEmail) missing.push('ENQUIRY_RECEIVER_EMAIL');

  const host = config.smtp.host.toLowerCase();
  const isLocalRelay = !host || ['localhost', '127.0.0.1', '::1'].includes(host);
  const needsAuth = !isLocalRelay && Boolean(host);
  if (needsAuth || Boolean(config.smtp.user) || Boolean(config.smtp.pass)) {
    if (!config.smtp.user) missing.push('SMTP_USER');
    if (!config.smtp.pass) missing.push('SMTP_PASS');
  }
  return missing;
}

export function isEmailConfigured() {
  return getMissingEmailConfig().length === 0;
}

let transporter = null;

function getTransporter() {
  const missing = getMissingEmailConfig();
  if (missing.length) {
    throw new EmailConfigError(`Email service is not configured (missing: ${missing.join(', ')})`, missing);
  }
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.secure,
      ...(config.smtp.user ? { auth: { user: config.smtp.user, pass: config.smtp.pass } } : {}),
      connectionTimeout: config.smtp.connectionTimeoutMs,
      greetingTimeout: config.smtp.greetingTimeoutMs,
      socketTimeout: config.smtp.socketTimeoutMs,
    });
  }
  return transporter;
}

/** Human-readable submission timestamp in Indian Standard Time. */
export function formatSubmissionDate(date = new Date()) {
  const datePart = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
  const timePart = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
  return `${datePart}, ${timePart} IST`;
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
}

function displayMessage(message) {
  return message && message.trim() ? message : '(No message provided)';
}

/** Plain-text enquiry email body (exact field layout). */
export function buildEnquiryText(enquiry, submissionDate = formatSubmissionDate()) {
  return [
    'New Customer Enquiry Received',
    '',
    'Customer Details:',
    '',
    `Full Name: ${enquiry.name}`,
    `Phone Number: ${enquiry.phone}`,
    `Email Address: ${enquiry.email}`,
    `Course Interest: ${enquiry.course}`,
    `Preferred Learning Mode: ${enquiry.mode}`,
    `Message: ${displayMessage(enquiry.message)}`,
    '',
    `Submission Date: ${submissionDate}`,
    '',
    `Company: ${COMPANY_NAME}`,
  ].join('\n');
}

/** HTML version of the enquiry email (escaped values, same fields as the text body). */
export function buildEnquiryHtml(enquiry, submissionDate = formatSubmissionDate()) {
  const messageHtml = escapeHtml(displayMessage(enquiry.message)).replace(/\n/g, '<br />');
  const row = (label, valueHtml) => `
        <tr>
          <td style="padding:6px 12px 6px 0;color:#4b5563;font-weight:600;white-space:nowrap;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:6px 0;color:#111827;vertical-align:top;">${valueHtml}</td>
        </tr>`;

  return `<!doctype html>
<html lang="en">
  <head><meta charset="utf-8" /><title>${escapeHtml(ENQUIRY_SUBJECT)}</title></head>
  <body style="margin:0;padding:24px;background-color:#f3ebdd;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#111827;">
    <div style="max-width:640px;margin:0 auto;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e5e7eb;">
      <div style="background-color:#013230;padding:22px 28px;">
        <p style="margin:0;color:#ff6a1f;font-size:12px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;">${escapeHtml(COMPANY_NAME)}</p>
        <h2 style="margin:6px 0 0;color:#f3ebdd;font-size:22px;line-height:1.3;">New Customer Enquiry Received</h2>
      </div>
      <div style="padding:24px 28px;">
        <h3 style="margin:0 0 8px;color:#013230;font-size:16px;">Customer Details:</h3>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;">
          ${row('Full Name:', escapeHtml(enquiry.name))}
          ${row('Phone Number:', escapeHtml(enquiry.phone))}
          ${row('Email Address:', escapeHtml(enquiry.email))}
          ${row('Course Interest:', escapeHtml(enquiry.course))}
          ${row('Preferred Learning Mode:', escapeHtml(enquiry.mode))}
          ${row('Message:', messageHtml)}
        </table>
        <hr style="border:0;border-top:1px solid #e5e7eb;margin:20px 0;" />
        <p style="margin:0 0 6px;color:#4b5563;"><strong style="color:#111827;">Submission Date:</strong> ${escapeHtml(submissionDate)}</p>
        <p style="margin:0;color:#4b5563;"><strong style="color:#111827;">Company:</strong> ${escapeHtml(COMPANY_NAME)}</p>
      </div>
    </div>
  </body>
</html>`;
}

/** Verify SMTP connectivity and credentials without sending a message. */
export async function verifyEmailConnection() {
  const mailer = getTransporter();
  await mailer.verify();
  return { host: config.smtp.host, port: config.smtp.port, secure: config.smtp.secure };
}

/**
 * Send the enquiry email and return provider confirmation.
 * Throws EmailConfigError (503) when SMTP env vars are missing and
 * EmailDeliveryError (502) when the provider rejects or fails the message.
 * Never resolves without the provider accepting the recipient.
 */
export async function sendEnquiryEmail(enquiry, { now = new Date() } = {}) {
  const mailer = getTransporter();
  const receiver = config.enquiryReceiverEmail;
  const submissionDate = formatSubmissionDate(now);
  const text = buildEnquiryText(enquiry, submissionDate);
  const html = buildEnquiryHtml(enquiry, submissionDate);

  let info;
  try {
    info = await mailer.sendMail({
      from: config.smtp.from,
      to: receiver,
      replyTo: enquiry.email,
      subject: ENQUIRY_SUBJECT,
      text,
      html,
    });
  } catch (err) {
    throw new EmailDeliveryError('SMTP provider failed to accept the message.', {
      code: err?.code,
      command: err?.command,
      responseCode: err?.responseCode,
      // Keep provider response for server logs only; never return it to clients.
      response: typeof err?.response === 'string' ? err.response.slice(0, 500) : undefined,
    });
  }

  const accepted = Array.isArray(info?.accepted) ? info.accepted.map(String) : [];
  const rejected = Array.isArray(info?.rejected) ? info.rejected.map(String) : [];
  const receiverLower = receiver.toLowerCase();
  const receiverAccepted = accepted.some((addr) => addr.toLowerCase().includes(receiverLower));

  if (!receiverAccepted || rejected.length > 0) {
    throw new EmailDeliveryError('SMTP provider did not accept the recipient.', {
      accepted,
      rejected,
      response: typeof info?.response === 'string' ? info.response.slice(0, 500) : undefined,
    });
  }

  return {
    messageId: info.messageId,
    accepted,
    rejected,
    response: info.response,
  };
}

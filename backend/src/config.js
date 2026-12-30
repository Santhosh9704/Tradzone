// Backend configuration — values come from environment variables only.
// Copy .env.example to backend/.env and adjust. Never hardcode secrets here.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

// Always load backend/.env (relative to this file), even if the server is
// started from the repository root instead of the backend folder.
const backendDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
dotenv.config({ path: path.join(backendDir, '.env'), quiet: true });

function readInt(value, fallback, { min = 0 } = {}) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed >= min ? parsed : fallback;
}

function readBool(value, fallback) {
  if (value === undefined || value === null || String(value).trim() === '') return fallback;
  return ['1', 'true', 'yes', 'on'].includes(String(value).trim().toLowerCase());
}

function readList(value, fallback) {
  const raw = value === undefined || value === null || String(value).trim() === '' ? fallback : value;
  return String(raw)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

const smtpPort = readInt(process.env.SMTP_PORT, 587, { min: 1 });
const smtpUser = (process.env.SMTP_USER || '').trim();
const rawSmtpPass = (process.env.SMTP_PASS || '').trim();
// Gmail App Passwords are displayed as "abcd efgh ijkl mnop"; SMTP expects no spaces.
const smtpPass = /^(?:[A-Za-z0-9]{4}\s+){3}[A-Za-z0-9]{4}$/.test(rawSmtpPass)
  ? rawSmtpPass.replace(/\s+/g, '')
  : rawSmtpPass;

export const config = {
  port: readInt(process.env.PORT, 5000, { min: 1 }),
  host: (process.env.HOST || '127.0.0.1').trim(),
  env: (process.env.NODE_ENV || 'development').trim(),

  // Comma-separated list of allowed frontend origins (CORS).
  corsOrigins: readList(
    process.env.CORS_ORIGINS,
    'http://localhost:5173,http://127.0.0.1:5173,https://frontend-one-rosy-48.vercel.app'
  ),

  // Set to true only when the API sits behind a trusted reverse proxy
  // (so X-Forwarded-For can be used for rate limiting).
  trustProxy: readBool(process.env.TRUST_PROXY, false),

  smtp: {
    host: (process.env.SMTP_HOST || '').trim(),
    port: smtpPort,
    secure: readBool(process.env.SMTP_SECURE, smtpPort === 465),
    user: smtpUser,
    pass: smtpPass,
    // Verified sender address at the SMTP provider (e.g. tradzone05@gmail.com).
    from: (process.env.EMAIL_FROM || '').trim(),
    connectionTimeoutMs: readInt(process.env.SMTP_CONNECTION_TIMEOUT_MS, 10000, { min: 1000 }),
    greetingTimeoutMs: readInt(process.env.SMTP_GREETING_TIMEOUT_MS, 10000, { min: 1000 }),
    socketTimeoutMs: readInt(process.env.SMTP_SOCKET_TIMEOUT_MS, 20000, { min: 1000 }),
  },

  // Business inbox that receives every customer enquiry.
  enquiryReceiverEmail: (process.env.ENQUIRY_RECEIVER_EMAIL || 'tradzone05@gmail.com').trim(),

  // TradZone business WhatsApp number (country code + number, digits only).
  whatsappNumber: (process.env.WHATSAPP_NUMBER || '919751520108').replace(/\D/g, ''),

  rateLimit: {
    max: readInt(process.env.ENQUIRY_RATE_LIMIT_MAX, 5, { min: 1 }),
    windowMs: readInt(process.env.ENQUIRY_RATE_LIMIT_WINDOW_MS, 10 * 60 * 1000, { min: 1000 }),
  },

  // Identical enquiries (and repeated submission IDs) inside this window are rejected.
  duplicateWindowMs: readInt(process.env.ENQUIRY_DUPLICATE_WINDOW_MS, 2 * 60 * 1000, { min: 1000 }),

  maxBodyBytes: 16 * 1024,
};

// POST /api/enquiries — validate, sanitize, email the enquiry to TradZone and
// only then report success. WhatsApp is opened by the frontend after this succeeds.
import { createHash } from 'node:crypto';
import { config } from '../config.js';
import { validateEnquiry, normalizeEmail } from '../lib/validation.js';
import { consumeRateLimit } from '../lib/rateLimiter.js';
import { acquireSubmission } from '../services/enquiryStore.js';
import {
  sendEnquiryEmail,
  EmailConfigError,
  EmailDeliveryError,
} from '../services/emailService.js';

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

export function sendJson(res, status, body, headers = {}) {
  if (res.writableEnded) return;
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...headers,
  });
  res.end(payload);
}

function clientIp(req) {
  if (config.trustProxy) {
    const forwarded = req.headers['x-forwarded-for'];
    const first = (Array.isArray(forwarded) ? forwarded[0] : forwarded || '').split(',')[0].trim();
    if (first) return first;
  }
  return req.socket?.remoteAddress || 'unknown';
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const contentType = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
    if (contentType !== 'application/json') {
      req.resume();
      reject(new HttpError(415, 'Content-Type must be application/json.'));
      return;
    }

    const declaredLength = Number(req.headers['content-length']);
    if (Number.isFinite(declaredLength) && declaredLength > config.maxBodyBytes) {
      req.resume();
      reject(new HttpError(413, 'Request body is too large.'));
      return;
    }

    // Serverless platforms (e.g. Vercel) may pre-parse the JSON body into req.body.
    if (req.body !== undefined && req.body !== null) {
      if (typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
        const size = Buffer.byteLength(JSON.stringify(req.body));
        if (size > config.maxBodyBytes) {
          reject(new HttpError(413, 'Request body is too large.'));
          return;
        }
        resolve(req.body);
        return;
      }
      const rawBody = Buffer.isBuffer(req.body) ? req.body.toString('utf8') : String(req.body);
      if (Buffer.byteLength(rawBody) > config.maxBodyBytes) {
        reject(new HttpError(413, 'Request body is too large.'));
        return;
      }
      const trimmed = rawBody.trim();
      if (!trimmed) {
        reject(new HttpError(400, 'Request body is required.'));
        return;
      }
      try {
        resolve(JSON.parse(trimmed));
      } catch {
        reject(new HttpError(400, 'Request body must be valid JSON.'));
      }
      return;
    }

    const chunks = [];
    let size = 0;
    let settled = false;

    const fail = (status, message) => {
      if (settled) return;
      settled = true;
      reject(new HttpError(status, message));
    };

    req.on('data', (chunk) => {
      if (settled) return;
      size += chunk.length;
      if (size > config.maxBodyBytes) {
        fail(413, 'Request body is too large.');
        req.resume();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (settled) return;
      settled = true;
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        reject(new HttpError(400, 'Request body is required.'));
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new HttpError(400, 'Request body must be valid JSON.'));
      }
    });

    req.on('error', () => fail(400, 'Unable to read request body.'));
    req.on('aborted', () => fail(400, 'Request was aborted.'));
  });
}

export async function enquiryHandler(req, res) {
  const ip = clientIp(req);
  const limit = consumeRateLimit(ip);
  if (!limit.allowed) {
    return sendJson(
      res,
      429,
      { success: false, error: 'Too many enquiry attempts. Please wait a few minutes and try again.' },
      { 'Retry-After': String(limit.retryAfterSec) }
    );
  }

  let payload;
  try {
    payload = await readJsonBody(req);
  } catch (err) {
    if (err instanceof HttpError) {
      return sendJson(res, err.status, { success: false, error: err.message });
    }
    throw err;
  }

  const result = validateEnquiry(payload);
  if (result.isSpam) {
    // Honeypot field was filled: drop silently without emailing.
    return sendJson(res, 400, { success: false, error: 'Submission rejected.' });
  }
  if (!result.valid) {
    return sendJson(res, 422, {
      success: false,
      error: 'Please check the highlighted fields and try again.',
      errors: result.errors,
    });
  }

  const data = result.data;
  const fingerprint = createHash('sha256')
    .update([
      normalizeEmail(data.email),
      data.phone,
      data.course.toLowerCase(),
      data.mode,
      data.message.toLowerCase(),
    ].join('|'))
    .digest('hex');

  const reservation = acquireSubmission({ fingerprint, submissionId: data.submissionId });
  if (!reservation.ok) {
    return sendJson(res, 409, {
      success: false,
      error: reservation.reason === 'in-progress'
        ? 'This enquiry is already being submitted. Please wait.'
        : 'This enquiry has already been submitted. Please wait a moment before trying again.',
    });
  }

  try {
    const info = await sendEnquiryEmail(data);
    reservation.release(true);
    console.log(`[enquiries] Email accepted by provider for ${config.enquiryReceiverEmail} (messageId: ${info.messageId || 'n/a'})`);
    return sendJson(res, 200, { success: true, message: 'Enquiry email sent successfully' });
  } catch (err) {
    reservation.release(false);

    if (err instanceof EmailConfigError) {
      console.error(`[enquiries] Email service not configured: ${err.message}`);
      return sendJson(res, 503, {
        success: false,
        error: 'Enquiry service is temporarily unavailable. Please try again later.',
      });
    }

    if (err instanceof EmailDeliveryError) {
      console.error('[enquiries] Email delivery failed:', JSON.stringify(err.details));
      return sendJson(res, 502, {
        success: false,
        error: 'Unable to deliver your enquiry email right now. Please try again.',
      });
    }

    console.error('[enquiries] Unexpected error:', err);
    return sendJson(res, 500, {
      success: false,
      error: 'Unable to submit your enquiry. Please try again.',
    });
  }
}

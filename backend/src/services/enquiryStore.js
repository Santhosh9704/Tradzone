// Duplicate-submission guard (in-memory, single API instance).
// A fingerprint (customer + enquiry details) and an optional client submissionId
// are reserved while email delivery is in progress, then remembered for a short window.
import { config } from '../config.js';

const inFlight = new Set();
const completed = new Map(); // key -> completion timestamp
let lastSweep = 0;

function sweep(now, windowMs) {
  for (const [key, at] of completed) {
    if (now - at >= windowMs) completed.delete(key);
  }
  lastSweep = now;
}

/**
 * Reserve a submission so the same enquiry cannot be emailed twice concurrently or repeatedly.
 * @returns {{ ok: true, release: (sent: boolean) => void } | { ok: false, reason: 'in-progress'|'duplicate' }}
 */
export function acquireSubmission({
  fingerprint,
  submissionId = '',
  windowMs = config.duplicateWindowMs,
  now = Date.now(),
}) {
  if (now - lastSweep > Math.min(windowMs, 60_000)) sweep(now, windowMs);

  const keys = [`fp:${fingerprint}`];
  if (submissionId) keys.push(`id:${submissionId}`);

  for (const key of keys) {
    if (inFlight.has(key)) return { ok: false, reason: 'in-progress' };
    const at = completed.get(key);
    if (at && now - at < windowMs) return { ok: false, reason: 'duplicate' };
  }

  for (const key of keys) inFlight.add(key);

  let released = false;
  return {
    ok: true,
    release(sent) {
      if (released) return;
      released = true;
      const finishedAt = Date.now();
      for (const key of keys) {
        inFlight.delete(key);
        if (sent) completed.set(key, finishedAt);
      }
    },
  };
}

export function resetEnquiryStore() {
  inFlight.clear();
  completed.clear();
  lastSweep = 0;
}

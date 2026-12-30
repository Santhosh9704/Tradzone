// In-memory per-client sliding-window rate limiter.
// Fine for a single API instance; use a shared store (e.g. Redis) if scaled horizontally.
import { config } from '../config.js';

const hits = new Map();
let lastSweep = 0;

function sweep(now, windowMs) {
  for (const [key, timestamps] of hits) {
    const fresh = timestamps.filter((t) => t > now - windowMs);
    if (fresh.length) hits.set(key, fresh);
    else hits.delete(key);
  }
  lastSweep = now;
}

/**
 * Record one request for `key`.
 * @returns {{ allowed: boolean, remaining: number, retryAfterSec: number }}
 */
export function consumeRateLimit(key, {
  max = config.rateLimit.max,
  windowMs = config.rateLimit.windowMs,
  now = Date.now(),
} = {}) {
  if (now - lastSweep > Math.min(windowMs, 60_000)) sweep(now, windowMs);

  const cutoff = now - windowMs;
  const timestamps = (hits.get(key) || []).filter((t) => t > cutoff);

  if (timestamps.length >= max) {
    hits.set(key, timestamps);
    const retryAfterMs = Math.max(0, timestamps[0] + windowMs - now);
    return { allowed: false, remaining: 0, retryAfterSec: Math.max(1, Math.ceil(retryAfterMs / 1000)) };
  }

  timestamps.push(now);
  hits.set(key, timestamps);
  return { allowed: true, remaining: Math.max(0, max - timestamps.length), retryAfterSec: 0 };
}

export function resetRateLimit() {
  hits.clear();
  lastSweep = 0;
}

// Backend enquiry API client.
// VITE_API_URL is optional: empty = same-origin `/api` (Vite dev proxies to the local backend).
const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const REQUEST_TIMEOUT_MS = 30_000;

export class EnquiryApiError extends Error {
  constructor(message, { status = 0, fields = null } = {}) {
    super(message);
    this.name = 'EnquiryApiError';
    this.status = status;
    this.fields = fields;
  }
}

/**
 * POST /api/enquiries — resolves only when the backend confirms the email provider
 * accepted the enquiry. Rejects on validation, network, rate-limit or delivery errors.
 */
export async function submitEnquiry(payload) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_BASE}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    let data = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }

    if (!response.ok || !data || data.success !== true) {
      throw new EnquiryApiError(data?.error || 'Unable to submit your enquiry. Please try again.', {
        status: response.status,
        fields: data && typeof data.errors === 'object' ? data.errors : null,
      });
    }

    return data;
  } catch (err) {
    if (err instanceof EnquiryApiError) throw err;
    throw new EnquiryApiError('Unable to submit your enquiry. Please try again.', { status: 0 });
  } finally {
    clearTimeout(timer);
  }
}

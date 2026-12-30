import { createServer } from 'node:http';
import { config } from './config.js';
import { healthHandler } from './routes/health.js';
import { enquiryHandler } from './routes/enquiries.js';

// Route table: add new feature routes here as the API grows.
const routes = [
  { method: 'GET', path: '/api/health', handler: healthHandler },
  { method: 'POST', path: '/api/enquiries', handler: enquiryHandler },
];

function corsHeaders(req) {
  const origin = req.headers.origin || '';
  const allowed = Boolean(origin) && config.corsOrigins.includes(origin);
  const headers = {
    Vary: 'Origin',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    'Access-Control-Max-Age': '86400',
  };
  if (allowed) headers['Access-Control-Allow-Origin'] = origin;
  return { headers, allowed };
}

/** Node request listener used by both the HTTP server and serverless platforms. */
export function requestHandler(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const { headers: cors, allowed: originAllowed } = corsHeaders(req);

  if (req.method === 'OPTIONS') {
    res.writeHead(204, cors);
    return res.end();
  }

  // Reject browser requests from origins not listed in CORS_ORIGINS.
  // Requests without an Origin header (curl, server-to-server, health checks) are allowed.
  if (req.headers.origin && !originAllowed) {
    res.writeHead(403, { ...cors, 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ success: false, error: 'Origin not allowed.' }));
  }

  const matchingPath = routes.filter((r) => r.path === url.pathname);
  const route = matchingPath.find((r) => r.method === req.method);
  if (!route) {
    if (matchingPath.length) {
      res.writeHead(405, {
        ...cors,
        Allow: [...new Set(matchingPath.map((r) => r.method))].join(', '),
        'Content-Type': 'application/json; charset=utf-8',
      });
      return res.end(JSON.stringify({ success: false, error: 'Method not allowed.' }));
    }
    res.writeHead(404, { ...cors, 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ error: 'Not found' }));
  }

  // Merge CORS headers into every response written by the route handler.
  const originalWriteHead = res.writeHead.bind(res);
  res.writeHead = (status, hdrs = {}) => originalWriteHead(status, { ...cors, ...hdrs });

  Promise.resolve()
    .then(() => route.handler(req, res))
    .catch((err) => {
      console.error('[api] Unhandled handler error:', err);
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      }
      if (!res.writableEnded) {
        res.end(JSON.stringify({ success: false, error: 'Internal server error.' }));
      }
    });
}

export function createApp() {
  return createServer(requestHandler);
}

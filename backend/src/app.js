import { createServer } from 'node:http';
import { config } from './config.js';
import { healthHandler } from './routes/health.js';

// Route table: add new feature routes here as the API grows,
// e.g. ['POST', '/api/enquiries', enquiryHandler]
const routes = [
  ['GET', '/api/health', healthHandler],
];

function corsHeaders(req) {
  const origin = req.headers.origin || '';
  const allowed = config.corsOrigins.includes(origin) ? origin : config.corsOrigins[0];
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

export function createApp() {
  return createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const headers = corsHeaders(req);

    if (req.method === 'OPTIONS') {
      res.writeHead(204, headers);
      return res.end();
    }

    const route = routes.find(([method, path]) => method === req.method && path === url.pathname);
    if (!route) {
      res.writeHead(404, { ...headers, 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'Not found' }));
    }

    const [, , handler] = route;
    // Wrap handlers so they always get CORS headers merged into their response.
    const originalWriteHead = res.writeHead.bind(res);
    res.writeHead = (status, hdrs = {}) => originalWriteHead(status, { ...headers, ...hdrs });
    handler(req, res);
  });
}

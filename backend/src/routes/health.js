/** GET /api/health — liveness check for the API service. */
export function healthHandler(req, res) {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ status: 'ok', service: 'tradzone-api', uptime: process.uptime() }));
}

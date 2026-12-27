# Tradzone Backend

Backend API service for Tradzone. **Starter only — not yet wired to the frontend.**
The current website (in `../frontend`) handles enquiries via EmailJS; this service exists
so backend features (e.g. an enquiries API, newsletter) can be added later without
restructuring the project.

## Stack

- Node.js (≥ 18) built-in `http` server — **zero dependencies**, nothing to install.
- ES modules, config via environment variables (see `.env.example`).

## Run

```bash
cd backend
npm start        # http://127.0.0.1:5000
npm run dev      # same, with --watch auto-restart
```

Health check:

```bash
curl http://127.0.0.1:5000/api/health
# {"status":"ok","service":"tradzone-api","uptime":12.3}
```

## Structure

```
backend/
  src/
    config.js      env-based config (PORT, HOST, CORS_ORIGINS)
    app.js         HTTP server + route table + CORS
    server.js      entry point (listen)
    routes/
      health.js    GET /api/health
  .env.example
  package.json
```

## Adding an endpoint

1. Create a handler in `src/routes/` (e.g. `enquiries.js`).
2. Register it in the route table in `src/app.js`.
3. Keep secrets in env vars only — never hardcode credentials.

> Before connecting this API to the frontend or storing enquiries, add input
> validation, rate limiting / spam protection, and decide on a database + hosting.
> Education-only rules still apply: no tips, no guaranteed returns, no personalised advice.

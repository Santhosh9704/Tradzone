# TradZone Backend API

Node.js API service for the TradZone website. It handles course enquiries:
validates and sanitizes input, applies rate limiting / duplicate protection / a honeypot,
emails the enquiry to **`tradzone05@gmail.com`** via Nodemailer SMTP, and reports success
only after the email provider accepts the message. The frontend then opens WhatsApp
(`919751520108`) with the enquiry details pre-filled.

## Stack

- Node.js (≥18) built-in `http` server (no Express framework in this repo)
- Nodemailer (SMTP) for email delivery
- dotenv for loading `backend/.env` in local development
- ES modules, configuration via environment variables only

## Run

```bash
cd backend
npm install
cp .env.example .env    # fill in SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, EMAIL_FROM
npm start               # http://127.0.0.1:5000
npm run dev             # same, with --watch auto-restart
npm run check:email     # verify SMTP config + connection without sending an email
```

Health check:

```bash
curl http://127.0.0.1:5000/api/health
# {"status":"ok","service":"tradzone-api","uptime":12.3}
```

## Email configuration (Gmail example)

Use a verified sender and an app-specific password — never commit real credentials.

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=tradzone05@gmail.com
SMTP_PASS=<16-character Google App Password, no spaces>
EMAIL_FROM=tradzone05@gmail.com
ENQUIRY_RECEIVER_EMAIL=tradzone05@gmail.com
WHATSAPP_NUMBER=919751520108
```

Gmail App Passwords require 2-Step Verification on the Google account. To use another SMTP
provider, set that provider's host/port/credentials and a sender address verified with it.
The service starts even when SMTP variables are missing, logs which variables are missing,
and returns `503` for enquiry attempts until it is configured. Run `npm run check:email` after
editing `backend/.env` to confirm the variables load and the SMTP login works (it never prints
the password). `backend/.env` is loaded relative to the backend folder regardless of the
working directory the server is started from.

## API

### `POST /api/enquiries`

Request (`Content-Type: application/json`):

```json
{
  "name": "Priya Sharma",
  "phone": "+91 98765 43210",
  "email": "priya@example.com",
  "course": "Beginner Level — Foundation of Stock Market",
  "mode": "Online",
  "message": "Please share batch details.",
  "website": "",
  "submissionId": "uuid-from-the-form"
}
```

- `name` 2–100 chars · `phone` Indian 10-digit mobile (starts 6–9; accepts `+91`, `0` prefix)
  · `email` valid address · `course` required · `mode` `Online` or `Offline`
  · `message` optional up to 1000 chars · `website` honeypot (must be empty)
  · `submissionId` optional idempotency key
- Success `200`:

```json
{ "success": true, "message": "Enquiry email sent successfully" }
```

The email subject is **`New Course Enquiry - TradZone`**; the body lists the customer's name,
phone, email, course, mode, message, submission date/time (IST) and
`Company: TradZone Trading Institute`. `Reply-To` is set to the customer's email.

Errors:

| Status | Meaning |
|---|---|
| `400` | invalid JSON / empty body / honeypot rejected |
| `413` | request body larger than 16 KB |
| `415` | `Content-Type` is not `application/json` |
| `422` | validation errors (`errors` object has per-field messages) |
| `409` | duplicate or in-progress submission |
| `429` | rate limit exceeded (`Retry-After` header) |
| `502` | SMTP provider rejected the message or could not be reached |
| `503` | SMTP environment configuration missing |
| `403` | browser `Origin` not listed in `CORS_ORIGINS` |

CORS allows only origins listed in `CORS_ORIGINS`; requests without an `Origin` header
(curl, server-to-server) are allowed.

## Reliability & security

- Backend validation/sanitization mirrors the frontend; control characters stripped and HTML
  escaped in the email template.
- Per-IP sliding-window rate limit (default 5 enquiries / 10 minutes, configurable).
- Duplicate guard: content fingerprint + `submissionId` reserved while sending, remembered for
  a short window (default 2 minutes); failed sends release the reservation so retries work.
- Honeypot field `website`; request body capped at 16 KB.
- SMTP credentials stay in env vars; provider error details are logged server-side only.
- Guards are in-memory for a single instance; use a shared store if you run multiple replicas.

## Deploy to Vercel

The API also deploys as a Vercel serverless project (`tradzone-api`, https://tradzone-api.vercel.app).
`api/health.js` and `api/enquiries.js` wrap the same `requestHandler` used by the local HTTP server.
Set the SMTP/receiver/WhatsApp variables, `CORS_ORIGINS` (frontend origins), `TRUST_PROXY=true`
and `NODE_ENV=production` in the Vercel project, then run `vercel --prod --yes` from `backend/`.
`SMTP_PASS` is stored as a Vercel Secret; `.env*` files are excluded via `.vercelignore` and never
uploaded or committed.

## Structure

```
backend/
  api/                     Vercel serverless entry points (health.js, enquiries.js)
  src/
    config.js              env-based config (server, CORS, SMTP, limits)
    app.js                 HTTP server + route table + CORS + JSON errors
    server.js              entry point (listen)
    routes/
      health.js            GET /api/health
      enquiries.js         POST /api/enquiries
    services/
      emailService.js      Nodemailer transport, validation of provider acceptance, email templates
      enquiryStore.js      duplicate-submission guard
    lib/
      validation.js        sanitization + field validation
      rateLimiter.js       per-IP sliding-window rate limiter
  .env.example
  package.json
```

> Education-only rules still apply: no tips, no guaranteed returns, no personalised advice.

# Tradzone — Stock Market Education Website

Premium marketing website for **Tradzone**, a stock market education company offering structured
online (instructor-led) and offline classroom courses across Beginner, Intermediate and Advanced levels.

> **Education only.** Tradzone does not provide investment advice, tips, or guaranteed returns.
> Markets involve risk — see the Privacy Policy, Terms & Conditions and disclaimers on the site.

## Tech stack

- React 18 + Vite 5 (JavaScript, functional components)
- Tailwind CSS 3 · React Router DOM 6 · Lucide React icons
- Stock-market hero video (`public/videos/stock-market-hero-loop.mp4`, 1920×1080, 16:9, 6.23 s seamless loop) with a JPEG poster fallback
- Framer Motion (page transitions, scroll progress, mobile menu)
- Enquiry API in `backend/` (Node HTTP server + Nodemailer SMTP) — emails each enquiry to `tradzone05@gmail.com`, then the frontend opens WhatsApp with a pre-filled message
- Frontend deploys to Vercel (pre-rendered route HTML, clean URLs and a real 404 page); backend runs as a separate Node service

## Pages

| Route | Page |
|---|---|
| `/` | Home — video hero, about, learning pathway, learning methods, why TradZone, educational approach, contact CTA |
| `/about` | About Us — mission, vision, teaching philosophy |
| `/courses` | Courses — Beginner / Intermediate / Advanced cards + curriculum outline |
| `/learning-methods` | Learning Methods — online vs classroom with illustrations |
| `/why-tradzone` | Why Tradzone |
| `/faqs` | FAQs (searchable, categorized accordion) |
| `/contact` | Contact — enquiry form, WhatsApp, embedded Google Map |
| `/privacy-policy`, `/terms` | Legal pages (+ educational & risk disclaimers) |

## Repository layout

```
Tradzone/
  frontend/   ← the website (React + Vite)
  backend/    ← enquiry API (Node + Nodemailer SMTP) — required by the Contact/Home enquiry forms
```

## Run locally

Start the backend first, then the frontend:

```bash
# Terminal 1 — backend (http://127.0.0.1:5000)
cd backend
npm install                 # first run only
copy .env.example .env      # then fill in SMTP_HOST / SMTP_USER / SMTP_PASS / EMAIL_FROM
npm start                   # GET http://127.0.0.1:5000/api/health

# Terminal 2 — frontend (http://localhost:5173)
cd frontend
npm install                 # first run only
npm run dev                 # /api requests are proxied to http://127.0.0.1:5000
npm run build               # production build → frontend/dist/
npm run preview             # preview the production build
```

## Configure (before launch)

All company-specific values live in **`frontend/src/config/site.js`** — fill in:

- `phoneDisplay` / `phoneHref`, `email`, `addressLines` (contact placeholders)
- `whatsappNumber` — digits with country code, e.g. `9198XXXXXXXX`. Until set, WhatsApp
  buttons route to the contact form instead of a broken `wa.me` link.
- `mapsQuery` — e.g. `"Tradzone, <City>"`. Until set, the Contact page shows a placeholder panel.
- `socials` — Instagram / YouTube / LinkedIn / Facebook / Telegram URLs (empty = hidden).

### Enquiry form (backend email + WhatsApp)

1. Configure SMTP in `backend/.env` (see `backend/.env.example`). For Gmail, use an App Password
   (requires 2-Step Verification) — never the normal account password:
   `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_SECURE=true`,
   `SMTP_USER=tradzone05@gmail.com`, `SMTP_PASS=<16-character app password>`,
   `EMAIL_FROM=tradzone05@gmail.com`, `ENQUIRY_RECEIVER_EMAIL=tradzone05@gmail.com`.
   Run `npm run check:email` in `backend/` to verify the SMTP login before testing the form.
2. Each valid submission goes to `POST /api/enquiries`. The backend validates and sanitizes the
   fields, applies rate limiting, duplicate protection and a honeypot check, then sends the email
   with Nodemailer. Success is returned only after the SMTP provider accepts the message.
3. Only after that confirmation does the frontend navigate a pre-reserved tab to
   `https://wa.me/919751520108?text=<encoded enquiry details>`. If the tab was blocked, the success
   card shows an **Open WhatsApp** button. The customer presses Send manually.
4. Frontend env (optional): `VITE_API_URL` — leave empty for same-origin `/api` (dev proxy),
   or set the full backend origin when the API is hosted separately. `API_PROXY_TARGET` overrides
   the local dev proxy target (default `http://127.0.0.1:5000`).
5. If email delivery fails, the reserved WhatsApp tab is closed, an error is shown and nothing is
   marked as sent. The form resets after a successful submission.

## SEO & performance

All route metadata lives in **`frontend/src/config/seo.js`** (single source of truth for the React
app and the build script). The canonical production origin is `https://www.tradzone.in` (the apex
`tradzone.in` redirects to `www`); override with `VITE_SITE_URL` if it ever changes.

- **Per-route static HTML:** `npm run build` runs `scripts/generate-static-pages.mjs` after
  `vite build`, writing `about.html`, `courses.html`, `faqs.html`, etc. with unique title,
  description, canonical, Open Graph/Twitter tags, JSON-LD and a `<noscript>` content fallback.
  `vercel.json` enables `cleanUrls` so `/about` is served from `about.html`; `404.html` makes
  unknown paths return a real 404 status while still rendering the React NotFound page.
- **AI / answer engines:** `public/llms.txt` summarizes verified business details, courses, modes,
  page URLs and disclaimers for generative/answer engines. Extra FAQ entries cover Tiruvallur,
  Chennai, online classes, beginner suitability and course topics.
- **Structured data (JSON-LD):** `EducationalOrganization` (NAP, geo, social profiles, topics),
  `WebSite`, `WebPage`/`AboutPage`/`CollectionPage`/`ContactPage`/`FAQPage`, `BreadcrumbList`,
  `Course` item list on `/courses`, `FAQPage` on `/faqs`, `ContactPoint`.
- **Runtime updates:** `useSEO()` keeps title, description, canonical, robots, OG/Twitter tags and
  JSON-LD in sync during client-side navigation; the 404 route is `noindex, follow`.
- **Crawlers:** `dist/sitemap.xml` and `dist/robots.txt` are regenerated on every build with the
  canonical origin, absolute sitemap URL and `<lastmod>` dates. `public/` holds dev copies.
- **Images & performance:** hero poster is preloaded (`fetchpriority="high"`), single hero video
  with `preload="metadata"`, poster fallback, font `display=swap`.
- **After deploying:** verify the domain in Google Search Console (DNS or set
  `GOOGLE_SITE_VERIFICATION` at build time and rebuild), submit
  `https://www.tradzone.in/sitemap.xml`, add the site to Bing Webmaster Tools, and create/claim a
  Google Business Profile for the Tiruvallur address with the same name, address and phone number.
  Run Lighthouse/PageSpeed Insights and check Rich Results Test for the JSON-LD.

## Project structure

```
Tradzone/
  frontend/
    public/          favicon.svg, logo.svg, og-image.svg + og-image.png, robots.txt, sitemap.xml,
                     llms.txt, apple-touch-icon.png, images/tradzone-logo-mark.webp,
                     videos/stock-market-hero-loop.mp4 + stock-market-hero-loop-poster.jpg
    src/
      config/site.js   ← contact, WhatsApp, maps, socials
      config/seo.js    ← route metadata, schemas, sitemap source (shared with build script)
      data/            courses.js, faqs.js
      hooks/           useSEO.js
      lib/enquiry.js   validation, Indian mobile normalization, WhatsApp message builder
      services/        enquiryApi.js (POST /api/enquiries client)
      components/      Navbar, Footer, Logo, HeroSection, HeroVisual, CourseCard, LearningMethodCard,
                       MethodIllustration, FeatureCard, EnquiryForm, FAQAccordion, WhatsAppButton,
                       SectionHeading, CallToAction, PageHeader, ScrollProgress, Reveal
      pages/           Home, About, Courses, LearningMethods, WhyTradzone, FAQs, Contact, Legal, NotFound
      App.jsx  main.jsx  index.css
    scripts/         generate-static-pages.mjs (post-build SEO pages, 404, sitemap, robots)
    index.html  package.json  vite.config.js  tailwind.config.js  vercel.json
  backend/
    src/config.js    env-based config (server, CORS, SMTP, rate limits)
    src/app.js       HTTP server + route table + CORS
    src/server.js    entry point
    src/routes/      health.js (GET /api/health), enquiries.js (POST /api/enquiries)
    src/services/    emailService.js (Nodemailer), enquiryStore.js (duplicate guard)
    src/lib/         validation.js, rateLimiter.js
    package.json  .env.example
```

## Design

- Deep Teal `#013230` · Cream `#F3EBDD` · Orange `#FF6A1F` · Metallic Gold `#D9A82E` · Bull Green `#21B889`
- Poppins headings · Inter body · official TradZone logo preserved
- Hero uses the supplied 3D stock-market clip (`tz_video.mp4`, 2560×1440) as a full-bleed background
  covering the entire hero section edge to edge (no card, border or rounded frame), with dark-teal gradient
  overlays for legibility. For the web the clip is mirrored (candles travel right → left, leaving the left
  side calm behind the copy), colour-graded so the candles sit on the brand palette (#21B889 green /
  #FF6A1F orange), cleaned of its corner watermark, stripped of audio and scaled to 1920×1080. It plays
  forward only (candles drift right → left, new candles enter from the right) as a seamless 6.23 s loop —
  the loop point crossfades the tail into the opening frames — encoded with fast-start (~1.9 MB).
- Playback: autoplay, muted, loop, playsInline, preload="metadata", no controls. A 1280×720 JPEG poster is
  painted underneath for an instant first frame and serves as the fallback for reduced motion, load errors
  or blocked autoplay.
- Original SVG market illustrations (no stock photos, no fake testimonials/stats/fake live data)

## Deploy (Vercel)

Two Vercel projects are linked (each directory has its own git-ignored `.vercel/project.json`):

- **Frontend** — project `tradzone`, root `frontend/` → https://frontend-one-rosy-48.vercel.app
  (and https://tradzone-santhosh-kumars-projects-e9ac544f.vercel.app)
  Production env: `VITE_API_URL=https://tradzone-api.vercel.app`
- **Backend API** — project `tradzone-api`, root `backend/` → https://tradzone-api.vercel.app
  Serverless handlers in `backend/api/` call the same `requestHandler` as the local HTTP server.
  Production env (set in Vercel, never committed): `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`,
  `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM`, `ENQUIRY_RECEIVER_EMAIL`, `WHATSAPP_NUMBER`,
  `CORS_ORIGINS`, `TRUST_PROXY=true`, `NODE_ENV=production`. `backend/.vercelignore` excludes `.env*`.

Redeploy (API first, then frontend):

```bash
cd backend
vercel --prod --yes     # https://tradzone-api.vercel.app

cd ../frontend
vercel --prod --yes     # https://frontend-one-rosy-48.vercel.app
```

When adding a new frontend origin, add it to `CORS_ORIGINS` in the `tradzone-api` project and
redeploy the API. Without `VITE_API_URL`, the deployed frontend calls `/api` on its own origin,
which the static frontend deployment does not serve.

## Before publishing — checklist

- [ ] Fill real phone/email/address/WhatsApp/socials in `src/config/site.js`
- [x] Configure SMTP env vars in `backend/.env` and the Vercel API project, set `VITE_API_URL` + `CORS_ORIGINS`
- [x] Test a real enquiry end-to-end (email to `tradzone05@gmail.com` + WhatsApp prefill)
- [ ] Legal review of Privacy Policy / Terms (placeholders) and SEBI marketing-claims compliance
- [x] Update domain in `public/sitemap.xml` and `public/robots.txt`

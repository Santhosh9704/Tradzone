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
- EmailJS for the enquiry form (configured via env vars — no keys in source)
- Deploys to Vercel (SPA rewrites included in `vercel.json`)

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
  frontend/   ← the website (React + Vite) — everything below refers to this folder
  backend/    ← API service starter (Node, zero deps — not yet wired to the frontend)
```

## Run locally

```bash
cd frontend
npm install      # first run only
npm run dev      # http://localhost:5173
npm run build    # production build → frontend/dist/
npm run preview  # preview the production build
```

Backend (optional, standalone starter):

```bash
cd backend
npm start        # http://127.0.0.1:5000/api/health
```

## Configure (before launch)

All company-specific values live in **`frontend/src/config/site.js`** — fill in:

- `phoneDisplay` / `phoneHref`, `email`, `addressLines` (contact placeholders)
- `whatsappNumber` — digits with country code, e.g. `9198XXXXXXXX`. Until set, WhatsApp
  buttons route to the contact form instead of a broken `wa.me` link.
- `mapsQuery` — e.g. `"Tradzone, <City>"`. Until set, the Contact page shows a placeholder panel.
- `socials` — Instagram / YouTube / LinkedIn / Facebook / Telegram URLs (empty = hidden).

### Enquiry form (EmailJS)

1. Create an EmailJS account, email service and template (fields: `from_name`, `from_email`,
   `phone`, `course_interest`, `preferred_mode`, `message`, `reply_to`).
2. Copy `.env.example` to `.env.local` and set `VITE_EMAILJS_SERVICE_ID`,
   `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`.
3. Until EmailJS is configured, submitting the form opens the visitor's email app with a
   pre-filled enquiry addressed to the institute (no simulated success). The form includes
   required/email/phone validation, loading & success states, error handling and a honeypot
   spam trap.

## SEO & performance

- Per-page titles/meta descriptions (see `src/hooks/useSEO.js`), Open Graph + Twitter cards,
  JSON-LD `EducationalOrganization`, semantic HTML, `public/sitemap.xml` + `robots.txt`, SVG favicon/logo.
- Update `sitemap.xml` / canonical domain if the production domain differs from `tradzone.in`.

## Project structure

```
Tradzone/
  frontend/
    public/          favicon.svg, logo.svg, og-image.svg + og-image.png, robots.txt, sitemap.xml,
                     videos/stock-market-hero-loop.mp4 + stock-market-hero-loop-poster.jpg
    src/
      config/site.js   ← placeholders: contact, WhatsApp, maps, socials, EmailJS
      data/            courses.js, faqs.js
      hooks/           useSEO.js
      components/      Navbar, Footer, Logo, HeroSection, HeroVisual, CourseCard, LearningMethodCard,
                       MethodIllustration, FeatureCard, EnquiryForm, FAQAccordion, WhatsAppButton,
                       SectionHeading, CallToAction, PageHeader, ScrollProgress, Reveal
      pages/           Home, About, Courses, LearningMethods, WhyTradzone, FAQs, Contact, Legal, NotFound
      App.jsx  main.jsx  index.css
    index.html  package.json  vite.config.js  tailwind.config.js  vercel.json
  backend/
    src/config.js    env-based config (PORT, HOST, CORS_ORIGINS)
    src/app.js       HTTP server + route table + CORS
    src/server.js    entry point
    src/routes/      health.js (GET /api/health) — add feature routes here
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

Set the Vercel project's **Root Directory to `frontend`** (the `vercel.json` SPA rewrites live there), then:

```bash
cd frontend
vercel --prod   # or import the GitHub repo in the Vercel dashboard
```

Set the `VITE_EMAILJS_*` env vars in Vercel project settings if using EmailJS.

## Before publishing — checklist

- [ ] Fill real phone/email/address/WhatsApp/socials in `src/config/site.js`
- [ ] Configure EmailJS env vars and test a real enquiry end-to-end
- [ ] Legal review of Privacy Policy / Terms (placeholders) and SEBI marketing-claims compliance
- [ ] Update domain in `public/sitemap.xml` and `public/robots.txt`

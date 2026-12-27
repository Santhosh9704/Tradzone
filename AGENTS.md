# Tradzone — agent/project rules

Monorepo layout: `frontend/` (the website) and `backend/` (API starter, not yet wired to the frontend).

## Frontend (`frontend/`)
- Stack: React + Vite + Tailwind CSS (v3) + React Router DOM + Lucide React. JavaScript only, functional components.
- No login, payments, dashboard or e-commerce in v1.
- Never invent: prices, durations, certifications, testimonials, statistics, company history, contact details. Use placeholders in `frontend/src/config/site.js`.
- Never promise profits, passive income or assured returns. Tradzone is education, not investment advice. Keep disclaimers visible (footer + Terms).
- Secrets only via `VITE_EMAILJS_*` env vars (see `frontend/.env.example`); never hardcode keys.
- Course/FAQ content lives in `frontend/src/data/`; site-wide placeholders in `frontend/src/config/site.js`.
- Run/verify from `frontend/`: `npm run dev`, `npm run build` before finishing changes.

## Backend (`backend/`)
- Zero-dependency Node (≥18) `http` server starter. Config via env only (see `backend/.env.example`).
- Not connected to the frontend yet — do not claim features that don't exist. Add routes in `backend/src/routes/` and register them in `backend/src/app.js`.
- Verify from `backend/`: `npm start`, then check `GET /api/health`.

# Meterline

Meterline is an LLM cost intelligence frontend and Express API for analyzing AI workloads, comparing model alternatives and preparing optimization reports. The project preserves a demo mode while requiring backend-supplied verified prices for authoritative calculations.

The interface includes a marketing site, workload calculator, results dashboard, public reports, scenario, forecast, budget, model and optimization modules. Screenshots and demo video are pending; the live deployment URL is pending.

## Installation

```bash
cd frontend
npm install
npm run dev

cd ../backend
npm install
npm start
```

Frontend: `http://127.0.0.1:5173`

Backend: `http://localhost:5000`

Swagger: `http://localhost:5000/docs`

## Environment variables

Frontend:
- `VITE_API_BASE_URL`
- `VITE_USE_MOCK_API`

Backend:
- `PORT`
- `NODE_ENV`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `WORKSPACE_COOKIE_SECRET`
- `CORS_ORIGINS`
- `RESEND_API_KEY`
- `REPORT_FROM_EMAIL`
- `PUBLIC_APP_URL`
- `LLM_API_KEY`
- `LLM_API_URL`
- `LLM_MODEL`

## Deployment

Deploy the frontend to Vercel and the backend to Render. Apply the Supabase migration and seed, then configure HTTPS cross-origin cookies and explicit CORS origins. See [DEPLOYMENT.md](backend/DEPLOYMENT.md).

## Technical decisions
1. React/Vite provides a modular, fast frontend with lazy route growth.
2. Express supplies a small API boundary and centralized validation/error handling.
3. Decimal.js prevents floating-point financial errors.
4. Supabase is prepared for PostgreSQL and RLS, with a local memory fallback only for development.
5. Zod validates both user and optional LLM-generated structured input.

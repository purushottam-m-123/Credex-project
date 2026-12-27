# Meterline Deployment

## Supabase

Run `supabase/migrations/001_meterline_phase1.sql`, then run `supabase/seed.sql`. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` only on the backend.

## Render

Build: `npm install`

Start: `npm start`

Set `NODE_ENV=production`, `WORKSPACE_COOKIE_SECRET`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `CORS_ORIGINS`, `PUBLIC_APP_URL`, and optional Resend/LLM variables.

## Vercel frontend

Set `VITE_API_BASE_URL=https://<render-host>/api` and `VITE_USE_MOCK_API=false`.

## Cross-origin cookies

Use an HTTPS frontend and backend, `SameSite=None`, `Secure=true`, and explicit CORS origins with credentials. The frontend Axios client sets `withCredentials=true`.

## Resend

Set `RESEND_API_KEY` and `REPORT_FROM_EMAIL`. If missing, lead records remain saved and `emailStatus` is `UNCONFIGURED`.

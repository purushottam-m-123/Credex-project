# Meterline Phase 1 Backend

## Scripts

```bash
npm run dev
npm start
npm test
npm run test:unit
npm run test:integration
```

## Local setup

1. Copy `.env.example` to `.env`.
2. Configure Supabase variables when available.
3. Configure `CORS_ORIGINS` for Vite.
4. Start with `npm run dev`.

Without Supabase credentials, the server uses an in-process memory repository. This is suitable for local testing only and is not persistent.

## Security

- HTTP-only signed workspace cookie
- Strict CORS allowlist
- Helmet
- Rate limiting
- Zod request validation
- Workspace-isolated in-memory operations
- Public report allowlist

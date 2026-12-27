# Meterline Architecture

```mermaid
flowchart LR
  Browser[React Frontend] -->|Credentialed API| Express[Express API]
  Express --> Validation[Zod Validation]
  Validation --> Cost[Decimal.js Cost Engine]
  Express --> Repo[Repository Adapter]
  Repo --> Supabase[Supabase PostgreSQL]
  Express --> Pricing[Verified or Demo Catalog]
  Express --> LLM[Optional Server LLM]
  Express --> Resend[Optional Resend Email]
  Express --> Report[Public Report Allowlist]
  Report --> Browser
```

## Data flow

1. The user enters structured workload data or a plain-English description.
2. Structured requests reach Zod validation.
3. Optional LLM parsing returns structured JSON; Zod validates it and inferred fields are labeled.
4. The cost engine retrieves backend pricing metadata and rejects unavailable verified prices.
5. The backend stores the analysis/report under a workspace in Supabase when configured.
6. Public reports return only allowlisted data.

## Stack decisions

React/Vite is used for responsive SPA development. Express is used for a thin API boundary. Supabase PostgreSQL provides relational persistence and RLS. Decimal.js avoids floating-point money errors. Zod protects API and LLM input. Resend is optional for report email.

## LLM cost and latency protection

The parser has a 15-second timeout, 5,000-character input limit, request rate limiting and a server-owned estimated $5 daily usage cap. Invalid or missing credentials return an explicit fallback response. LLM output never enters the cost engine directly.

## Scaling to 10,000 reports/day

Use stateless Express instances behind a load balancer, Supabase connection pooling, indexed report/workspace queries, CDN caching for public report metadata and OG images, and queued email delivery. Cache read-only pricing and public reports with short TTLs.

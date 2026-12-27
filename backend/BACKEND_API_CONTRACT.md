# Meterline Backend API Contract

All API requests use credentialed cross-origin cookies. The server owns workspace identity and never trusts a workspace ID from the request body.

## Authentication
No login is required. `meterline_workspace` is a signed HTTP-only cookie. It is created on the first API request.

## GET /api/health
Response: `{ success, status, supabase, dataMode }`

## GET /api/pricing/providers
Response: `{ success, providers, dataStatus, dataLabel }`

## GET /api/pricing/models
Filters: `provider`, `taskType`, `search`

Response: `{ success, items, providers, dataStatus }`

## GET /api/pricing/models/:modelId
404: `MODEL_NOT_FOUND`

## GET /api/workloads
Filters: `search`, `provider`, `model`, `environment`, `taskType`, `sort`, `page`, `limit`

Response: `{ success, items, total, page, limit }`

## POST /api/workloads
Validated body:
`name`, `provider`, `model`, `requests`, `inputTokens`, `outputTokens`, `taskType`, `quality`, `repeatedPrompt`, `cacheableInput`, `batchPercentage`, optional project/team/environment/tags/description.

## GET/PATCH/DELETE /api/workloads/:id
404: `WORKLOAD_NOT_FOUND`

## POST /api/workloads/:id/duplicate
Creates a workspace-owned copy.

## POST /api/analyze
Body: `{ workloads: [...] }`

Response includes `analysisId`, summary, chart, model comparisons, workload breakdown, opportunities, pricing assumptions, `dataQuality`, and demo/live status.

## POST /api/intake/parse
Body: `{ description }`

Returns `503 LLM_PARSER_UNAVAILABLE` when credentials are missing.

## GET /api/reports
Lists reports in the current workspace.

## POST /api/reports
Body: `{ analysisId?, analysis?, public, expiresAt? }`

Response: `{ success, slug, reportUrl }`

## GET /api/reports/:slug
Public allowlisted response only. 404 for missing, private, or expired reports.

## GET /share/:slug
Server-rendered HTML with Open Graph and Twitter metadata.

## GET /api/reports/:slug/og.png
Public report preview PNG.

## POST /api/leads
Body: `{ email, name?, company?, reportReference?, consent }`

Response: `{ success, leadSaved, emailStatus }`

Validation failures use status 400 and `VALIDATION_ERROR`. Server failures do not expose stack traces.

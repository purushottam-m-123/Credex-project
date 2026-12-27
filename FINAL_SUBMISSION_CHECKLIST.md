# Final Submission Checklist

## Completed
- Frontend MVP and advanced dashboard
- Core backend and API contract
- Workload and analysis APIs
- Public report allowlist
- Lead validation and Resend integration scaffold
- Decimal.js cost engine
- 19 passing backend tests
- Production frontend build
- CI workflow
- Submission audit and engineering files

## Missing
- Supabase credentials
- Verified provider prices and sources
- Resend credential
- LLM credential
- Public GitHub repository
- Deployment URL
- Screenshots and demo video
- Lighthouse measurements
- Live browser console verification

## Exact files changed
- See frontend and backend source trees plus root documentation files.

## Tests executed
- `backend npm test`: 19 passed
- `frontend npm run build`: passed

## Tests failed
- None in the latest run.
- Initial run failed due to an Express 5 wildcard CORS route, later corrected.

## Deployment issues
- Supabase, Resend and LLM credentials are absent.
- Backend currently uses memory fallback and is not persistent.

## Manual actions
- Verify official model prices and benchmark/task evidence.
- Configure environment variables.
- Apply Supabase migration.
- Deploy frontend and backend.
- Record screenshots and demo video.
- Measure Lighthouse.
- Initialize/push a Git repository and provide URLs.

## Git history verification
- The workspace is not currently a Git repository, so no commit history or five-distinct-days requirement can be verified.

## Final URL locations
- Local frontend: `http://127.0.0.1:5173`
- Local backend: `http://localhost:5000`
- Public GitHub/live URLs: pending

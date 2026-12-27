# Meterline – LLM Cost Optimizer

A responsive React frontend for workload cost estimation and LLM optimization reporting.

## Development

```bash
npm install
npm run dev
```

## Mock API mode

Copy `.env.example` to `.env` and keep `VITE_USE_MOCK_API=true` to run with clearly labeled sample catalog and analysis data.

Set `VITE_USE_MOCK_API=false` and configure `VITE_API_BASE_URL` to connect to a future Node.js API.

## Scripts

- `npm run dev` – start Vite
- `npm run build` – create a production build
- `npm run lint` – run oxlint

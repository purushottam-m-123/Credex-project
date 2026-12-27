# Meterline API Documentation

Start the backend:

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Swagger UI: `http://localhost:5000/docs`

Health: `http://localhost:5000/api/health`

The backend is currently in memory-fallback mode until Supabase environment variables are configured. Demo pricing is explicitly labeled `DEMO`. Production database operations require the migration and service-role credentials.

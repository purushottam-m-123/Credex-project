# Meterline Retrospective

**1. What worked?**
The existing React/Vite frontend structure, modular pages and Express service boundaries were reusable and supported incremental fixes.

**2. What did not work?**
Backend sessions were not reliably persistent in the available tool environment, and Supabase/Resend/LLM credentials were not available.

**3. What assumptions required correction?**
Demo numeric pricing was initially not appropriate for verified-cost claims and was removed or marked unavailable.

**4. What would be done differently?**
Start with credential placeholders, database migrations and a verified-pricing-first test fixture before expanding UI features.

**5. What remains incomplete?**
Live deployment, official pricing verification, real Supabase persistence, live email delivery, screenshots, demo video and Lighthouse measurements.

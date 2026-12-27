export const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || 'development',
  supabaseUrl: process.env.SUPABASE_URL || '',
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  workspaceSecret: process.env.WORKSPACE_COOKIE_SECRET || 'development-only-change-this-secret',
  corsOrigins: (process.env.CORS_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173').split(',').map((value) => value.trim()).filter(Boolean),
  resendApiKey: process.env.RESEND_API_KEY || '',
  reportFromEmail: process.env.REPORT_FROM_EMAIL || 'Meterline <reports@example.com>',
  publicAppUrl: process.env.PUBLIC_APP_URL || 'http://localhost:5173',
  llmApiKey: process.env.LLM_API_KEY || '',
  llmApiUrl: process.env.LLM_API_URL || '',
}

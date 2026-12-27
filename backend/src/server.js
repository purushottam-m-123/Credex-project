import { app } from './app.js'
import { env } from './config/env.js'
import { supabaseConfigured } from './config/supabase.js'

app.listen(env.port, () => {
  console.log(JSON.stringify({
    event: 'meterline_backend_started',
    port: env.port,
    mode: env.nodeEnv,
    supabase: supabaseConfigured ? 'configured' : 'memory-fallback',
  }))
})

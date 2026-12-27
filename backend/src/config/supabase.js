import { createClient } from '@supabase/supabase-js'
import { env } from './env.js'

export const supabaseConfigured = Boolean(env.supabaseUrl && env.supabaseServiceRoleKey)
export const supabase = supabaseConfigured
  ? createClient(env.supabaseUrl, env.supabaseServiceRoleKey, { auth: { persistSession: false } })
  : null

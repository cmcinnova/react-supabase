import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://hqqylgytymvndmnppleh.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhxcXlsZ3l0eW12bmRtbnBwbGVoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA1OTQwMDYsImV4cCI6MjA3NjE3MDAwNn0.J714KCqlhV3Xl_f_E4onDTXHkZ2_A9i-PxokrU-hC1U'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
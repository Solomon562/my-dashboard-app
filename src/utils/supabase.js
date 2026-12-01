import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://mknvsyjnibpttqmkaptx.supabase.co'
const supabaseAnonKey = 'sb_publishable_d9qIo-jmmTiUIe38d7H6rQ_EuNsuh2S'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    experimental: { passkey: true },  // REQUIRED for passkey support
  },
})
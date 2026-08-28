import { createClient } from '@supabase/supabase-js';

// ============================================================================
// SUPABASE CONFIGURATION
// Replace the placeholder values below with your Supabase Project details:
// - SUPABASE_URL: Found in your Supabase Dashboard under Project Settings > API
// - SUPABASE_PUBLIC_KEY: Your project 'anon' / 'public' API key
// ============================================================================

// 1. Paste your Supabase Project URL here:
const SUPABASE_URL = "https://onfgpsublkuichipnyxq.supabase.co";

// 2. Paste your Supabase Public Key (anon key) here:
const SUPABASE_PUBLIC_KEY = "sb_publishable_FZyKG8fP0AZE6JTsX7UTEw_tyZMCUKh";

// Initialize and export the Supabase client
export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLIC_KEY);

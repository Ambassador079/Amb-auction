import { createClient } from "@supabase/supabase-js";

// These two values come from your .env file
// NEVER hardcode real keys here — always use environment variables
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

// This creates ONE connection to Supabase that your whole app shares.
// Think of it like opening a phone line — you open it once and everyone uses it.
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

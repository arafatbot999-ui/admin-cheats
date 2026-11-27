// Paste your Supabase Project URL and anon/public key here.
// NEVER put a Supabase service_role key in browser code.
export const SUPABASE_URL = "sb_publishable_NaL30C3V20fF-qoC8gmOmA_JD_sxMYt";
export const SUPABASE_ANON_KEY = "https://mdpfrhoqphzhgqdxqgpo.supabase.co/rest/v1/";
export const isConfigured = () =>
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("YOUR_") &&
  !SUPABASE_ANON_KEY.includes("YOUR_");

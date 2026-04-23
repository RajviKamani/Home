import { createClient } from "@supabase/supabase-js";

// Replace these with your Supabase project values
// Go to https://supabase.com → New Project → Settings → API
const SUPABASE_URL = "https://preutivarhutitaacymz.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InByZXV0aXZhcmh1dGl0YWFjeW16Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5NDExNTksImV4cCI6MjA5MjUxNzE1OX0.KGYBXDM5HMB_lAY-kRn7unBXJFKGNKxeNl6fHKPB3_o";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);



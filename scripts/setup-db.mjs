import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://preutivarhutitaacymz.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InByZXV0aXZhcmh1dGl0YWFjeW16Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5NDExNTksImV4cCI6MjA5MjUxNzE1OX0.KGYBXDM5HMB_lAY-kRn7unBXJFKGNKxeNl6fHKPB3_o";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Try inserting into the tables to check if they exist
async function checkTables() {
  const { error: e1 } = await supabase.from("tiffin_announcements").select("id").limit(1);
  const { error: e2 } = await supabase.from("tiffin_votes").select("id").limit(1);

  if (!e1 && !e2) {
    console.log("✅ Both tables already exist and are accessible!");
    return true;
  }

  if (e1) console.log("❌ tiffin_announcements:", e1.message);
  if (e2) console.log("❌ tiffin_votes:", e2.message);
  return false;
}

console.log("🔍 Checking Supabase tables...\n");
const ok = await checkTables();

if (!ok) {
  console.log(`
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Tables don't exist yet. Here's how to create them:

1. Open: https://supabase.com/dashboard/project/preutivarhutitaacymz/sql/new
2. Paste the contents of supabase_setup.sql
3. Click RUN
4. Come back and run this script again to verify
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`);
} else {
  console.log("\n🚀 Your app is ready to use!");
}

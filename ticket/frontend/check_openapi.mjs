import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://rcfzvzxswrknxqiduict.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJjZnp2enhzd3JrbnhxaWR1aWN0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5NDU4NTEsImV4cCI6MjA5NTUyMTg1MX0.afBammICow6BPFjW_Ct5IkvKYUhJR8QlQyR-8vf5Sb4';

async function checkSchema() {
  const res = await fetch(`${supabaseUrl}/rest/v1/?apikey=${supabaseAnonKey}`);
  const spec = await res.json();
  console.log(Object.keys(spec.definitions || {}));
}

checkSchema();

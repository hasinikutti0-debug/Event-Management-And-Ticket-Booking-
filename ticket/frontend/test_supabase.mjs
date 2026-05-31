import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://nxpljzidtlesnkhcwmku.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im54cGxqemlkdGxlc25raGN3bWt1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5NjM1MzcsImV4cCI6MjA5NTUzOTUzN30.oaCCJpGXpbo87MTB_MaYx6PCGWyXEZjqgW1lvfb91L0';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function run() {
  const email = 'testuser_' + Date.now() + '@example.com';
  const password = 'password123';
  
  console.log('Registering...');
  const { data: regData, error: regError } = await supabase.auth.signUp({
    email,
    password,
  });
  
  if (regError) {
    console.error('Register Error:', regError.message);
    return;
  }
  
  console.log('Registered successfully. Logging in...');
  const { data: loginData, error: loginError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  
  if (loginError) {
    console.error('Login Error:', loginError.message);
  } else {
    console.log('Login successful:', loginData.user.email);
  }
}

run();

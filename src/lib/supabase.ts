import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://fbpdlcfhgtylxrlqcrex.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZicGRsY2ZoZ3R5bHhybHFjcmV4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg1NTQxNTgsImV4cCI6MjA5NDEzMDE1OH0.RzHqnVJ-F_UhlOrFr2XNrgCPA_8v3uJFbPoNAZ9qeNo';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const isSupabaseConfigured = () =>
  SUPABASE_URL.startsWith('https://') &&
  SUPABASE_URL.includes('.supabase.co') &&
  SUPABASE_ANON_KEY.length > 100;

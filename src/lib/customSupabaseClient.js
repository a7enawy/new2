import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://lfiriudrnsiwkkzvbsbg.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxmaXJpdWRybnNpd2trenZic2JnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAzNzk2MzAsImV4cCI6MjA3NTk1NTYzMH0.nLxPkDzlXU1wUPCbWnZJ9aDTXIbZfKyQEdJk-1-KIiw';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
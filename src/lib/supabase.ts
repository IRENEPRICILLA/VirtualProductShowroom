import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!url || !anonKey) {
  throw new Error('Supabase configuration missing');
}

// Data source: hosted Supabase (free tier). All catalogue content is admin-managed
// through the CMS; there are no external product APIs in use.
export const supabase = createClient(url, anonKey);

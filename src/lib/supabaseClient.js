import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://pfhrtjoutvcfzosyncns.supabase.co';
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_M8wkKdZMOl5C5ISs7khncg_tMTdQfU5';

export const supabase = createClient(supabaseUrl, supabaseKey);

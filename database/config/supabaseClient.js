import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure .env is loaded
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../backend/.env') });

let cachedClient = null;

export function getSupabaseClient() {
  if (cachedClient) return cachedClient;

  const supabaseUrl = process.env.SUPABASE_URL || '';
  const supabaseKey =
    process.env.SUPABASE_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    '';

  if (
    supabaseUrl &&
    supabaseKey &&
    supabaseUrl.startsWith('http') &&
    !supabaseUrl.includes('your-project-id')
  ) {
    try {
      cachedClient = createClient(supabaseUrl, supabaseKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      });
      console.log(`⚡ Supabase client initialized for: ${supabaseUrl}`);
      return cachedClient;
    } catch (error) {
      console.warn(`⚠️ Failed to initialize Supabase client: ${error.message}`);
      return null;
    }
  }
  return null;
}

export function isSupabaseConfigured() {
  const client = getSupabaseClient();
  return client !== null;
}

export const supabase = new Proxy(
  {},
  {
    get(target, prop) {
      const client = getSupabaseClient();
      if (!client) {
        throw new Error(
          'Supabase client is not configured. Please provide SUPABASE_URL and SUPABASE_KEY in your .env file.'
        );
      }
      return client[prop];
    },
  }
);

export default supabase;

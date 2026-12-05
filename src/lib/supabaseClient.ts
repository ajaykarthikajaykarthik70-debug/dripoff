import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/**
 * Returns true if both Supabase URL and public anonymous key are set in environment variables.
 * In development / preview prior to user key insertion, this returns false so the applet
 * seamlessly falls back to high-performance local seed data without breaking the user experience.
 */
export const isSupabaseConfigured = (): boolean => {
  return Boolean(
    supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl !== 'https://your-project.supabase.co' &&
    supabaseAnonKey !== 'your-anon-key' &&
    supabaseUrl.startsWith('https://')
  );
};

/**
 * Initialized Supabase client.
 * Connects to the PostgreSQL database for the 17 requested tables:
 * profiles, user_roles, products, product_images, product_variants, inventory,
 * carts, cart_items, addresses, orders, order_items, payments, shipments,
 * coupons, reviews, store_settings, and heroslide.
 */
export const supabase = createClient(
  supabaseUrl || 'https://placeholder-project.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  }
);

/**
 * Helper to get a public URL for an asset in Supabase Storage.
 * Supports the buckets configured in migration: 'product-images', 'hero-slides', 'reviews'.
 */
export const getStoragePublicUrl = (
  bucket: 'product-images' | 'hero-slides' | 'reviews',
  path: string
): string => {
  if (!isSupabaseConfigured()) {
    return path;
  }
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
};

-- ==============================================================================
-- SUPABASE STORAGE CONFIGURATION & INITIAL SEED: THE DRIP OFF
-- Migration: 20261109000003_storage_and_seed.sql
-- Description: Sets up Supabase storage buckets, storage RLS policies, and seed data
-- ==============================================================================

-- 1. CONFIGURE STORAGE BUCKETS (IN STORAGE.BUCKETS)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES 
  ('product-images', 'product-images', true, 10485760, ARRAY['image/png', 'image/jpeg', 'image/webp', 'image/avif']),
  ('hero-slides', 'hero-slides', true, 15728640, ARRAY['image/png', 'image/jpeg', 'image/webp', 'image/avif']),
  ('reviews', 'reviews', true, 5242880, ARRAY['image/png', 'image/jpeg', 'image/webp'])
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- 2. STORAGE RLS POLICIES FOR STORAGE.OBJECTS

-- Public read access for product images
CREATE POLICY "Public can view product images"
ON storage.objects FOR SELECT
USING (bucket_id = 'product-images');

-- Public read access for hero slides
CREATE POLICY "Public can view hero slide images"
ON storage.objects FOR SELECT
USING (bucket_id = 'hero-slides');

-- Public read access for review images
CREATE POLICY "Public can view review images"
ON storage.objects FOR SELECT
USING (bucket_id = 'reviews');

-- Admin write access for product-images
CREATE POLICY "Admins can upload product images"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'product-images'
  AND (EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role IN ('admin', 'super_admin')))
);

CREATE POLICY "Admins can update and delete product images"
ON storage.objects FOR ALL
USING (
  bucket_id = 'product-images'
  AND (EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role IN ('admin', 'super_admin')))
);

-- Admin write access for hero-slides
CREATE POLICY "Admins can manage hero slide images"
ON storage.objects FOR ALL
USING (
  bucket_id = 'hero-slides'
  AND (EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role IN ('admin', 'super_admin')))
);

-- Authenticated customer upload for review images
CREATE POLICY "Authenticated users can upload review images"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'reviews'
  AND auth.role() = 'authenticated'
);

-- ==============================================================================
-- 3. SEED STORE SETTINGS
-- ==============================================================================

INSERT INTO public.store_settings (key, value, description)
VALUES
  ('brand_info', '{
    "name": "THE DRIP OFF",
    "tagline": "Modern, luxury, minimal streetwear architecture",
    "support_email": "concierge@thedripoff.studio",
    "default_currency": "INR",
    "supported_currencies": ["INR", "USD"],
    "inr_usd_rate": 0.012
  }'::jsonb, 'General brand and international currency settings'),

  ('shipping_rules', '{
    "free_shipping_threshold_inr": 2000,
    "free_shipping_threshold_usd": 150,
    "standard_shipping_fee_inr": 150,
    "standard_shipping_fee_usd": 25,
    "cod_available": true,
    "cod_fee_inr": 0,
    "dispatch_time_hours": 24
  }'::jsonb, 'Logistics, courier dispatch, and Cash on Delivery rules')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;

-- ==============================================================================
-- 4. SEED HERO SLIDES (HEROSLIDE)
-- ==============================================================================

INSERT INTO public.heroslide (title, brand_kicker, tag, subtitle, cta_text, cta_link, category_slug, image_url, display_order, is_active)
VALUES
  (
    'GET YOUR FITS',
    'THE DRIP OFF',
    'ARCHIVE 2026 // DROP 08',
    'High-density unbrushed 380–520 GSM textiles engineered with architectural boxy drop lines and industrial silver hardware.',
    'SHOP THE DROP',
    '/category/oversized-t-shirts',
    'oversized-t-shirts',
    '/public/assets/aistudio/Screenshot_2026-11-09_185952_d12ce0b2.png',
    1,
    true
  ),
  (
    'BUILT FOR THE FEW',
    'THE DRIP OFF',
    'DROP 07 // DEEP MONOLITH',
    'Severe minimalist cuts, raw edge hems, and authentic heavyweight garments created for maximum drape and longevity.',
    'SHOP THE DROP',
    '/category/regular-t-shirts',
    'regular-t-shirts',
    '/public/assets/aistudio/Screenshot_2026-11-09_190210_a0e47db4.png',
    2,
    true
  ),
  (
    'ELECTRIC FORM & SILENCE',
    'THE DRIP OFF',
    'CAMPAIGN 08 // CHROMATIC MONOLITH',
    'Weatherproof technical membranes and bonded Japanese cotton twills with aqua-guard sealed hardware.',
    'EXPLORE OUTERWEAR',
    '/category/jackets',
    'jackets',
    '/src/assets/images/hero_streetwear_color_1793805483613.jpg',
    3,
    true
  )
ON CONFLICT DO NOTHING;

-- ==============================================================================
-- 5. SEED PRODUCTS, VARIANTS & INVENTORY
-- ==============================================================================

-- 1. PDF HUNTER TEE (Black)
INSERT INTO public.products (id, sku, name, slug, category_slug, category_name, price, original_price, discount_percentage, fit, fabric, gsm, is_available, is_new_arrival, is_best_seller, is_featured, total_stock, description)
VALUES (
  '11111111-1111-1111-1111-111111111101',
  'TDO-FW26-PDF01',
  'PDF HUNTER TEE',
  'pdf-hunter-tee',
  'oversized-t-shirts',
  'T-Shirts',
  12.00,
  24.00,
  50,
  'Boxy Drop Shoulder',
  '380 GSM Dense Combed Cotton',
  380,
  true,
  true,
  true,
  true,
  14,
  'Archive graphic tee from THE DRIP OFF drop. Constructed on custom 380 GSM unbrushed jersey with high-density screen print and raw contrast edge stitching.'
) ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.product_images (product_id, image_url, display_order, is_primary)
VALUES 
  ('11111111-1111-1111-1111-111111111101', '/assets/products/pdf_hunter_tee_black.png', 0, true)
ON CONFLICT DO NOTHING;

-- Variants for PDF Hunter Tee
INSERT INTO public.product_variants (id, product_id, variant_sku, size, color_name, color_hex, is_available)
VALUES
  ('22222222-2222-2222-2222-222222222101', '11111111-1111-1111-1111-111111111101', 'TDO-FW26-PDF01-S', 'S', 'Obsidian Black', '#050505', true),
  ('22222222-2222-2222-2222-222222222102', '11111111-1111-1111-1111-111111111101', 'TDO-FW26-PDF01-M', 'M', 'Obsidian Black', '#050505', true),
  ('22222222-2222-2222-2222-222222222103', '11111111-1111-1111-1111-111111111101', 'TDO-FW26-PDF01-L', 'L', 'Obsidian Black', '#050505', true),
  ('22222222-2222-2222-2222-222222222104', '11111111-1111-1111-1111-111111111101', 'TDO-FW26-PDF01-XL', 'XL', 'Obsidian Black', '#050505', true)
ON CONFLICT (variant_sku) DO NOTHING;

-- Inventory for PDF Hunter Tee
INSERT INTO public.inventory (variant_id, product_id, quantity_on_hand, quantity_reserved)
VALUES
  ('22222222-2222-2222-2222-222222222101', '11111111-1111-1111-1111-111111111101', 3, 0),
  ('22222222-2222-2222-2222-222222222102', '11111111-1111-1111-1111-111111111101', 5, 0),
  ('22222222-2222-2222-2222-222222222103', '11111111-1111-1111-1111-111111111101', 4, 0),
  ('22222222-2222-2222-2222-222222222104', '11111111-1111-1111-1111-111111111101', 2, 0)
ON CONFLICT (variant_id) DO NOTHING;

-- 2. AC/DC FULL SLEEVE TEE (White)
INSERT INTO public.products (id, sku, name, slug, category_slug, category_name, price, original_price, discount_percentage, fit, fabric, gsm, is_available, is_new_arrival, is_best_seller, is_featured, total_stock, description)
VALUES (
  '11111111-1111-1111-1111-111111111102',
  'TDO-FW26-ACDC02',
  'AC/DC FULL SLEEVE TEE',
  'acdc-full-sleeve-tee',
  'regular-t-shirts',
  'T-Shirts',
  4.50,
  9.00,
  50,
  'Full Sleeve Relaxed Fit',
  '280 GSM Waffle Rib & Combed Jersey',
  280,
  true,
  true,
  true,
  true,
  18,
  'Long-sleeve architectural tee with vintage tour archive collaged print, contrast ribbed cuffs, and exposed chain-stitch seams.'
) ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.product_images (product_id, image_url, display_order, is_primary)
VALUES 
  ('11111111-1111-1111-1111-111111111102', '/assets/products/acdc_full_sleeve_tee.png', 0, true)
ON CONFLICT DO NOTHING;

-- 3. PDF HUNTERS RAW HEM TEE (Cream)
INSERT INTO public.products (id, sku, name, slug, category_slug, category_name, price, original_price, discount_percentage, fit, fabric, gsm, is_available, is_new_arrival, is_best_seller, is_featured, total_stock, description)
VALUES (
  '11111111-1111-1111-1111-111111111103',
  'TDO-FW26-PDF03',
  'PDF HUNTERS RAW HEM TEE',
  'pdf-hunters-cream-tee',
  'oversized-t-shirts',
  'T-Shirts',
  12.00,
  24.00,
  50,
  'Exaggerated Boxy Raw Hem',
  '400 GSM Off-White Heavyweight Cotton',
  400,
  true,
  true,
  false,
  true,
  9,
  'Dense 400 GSM cream oversized tee with contrast black collar ring, PDF HUNTERS graphic artwork, and unfinished raw hem.'
) ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.product_images (product_id, image_url, display_order, is_primary)
VALUES 
  ('11111111-1111-1111-1111-111111111103', '/assets/products/pdf_hunter_tee_cream.png', 0, true)
ON CONFLICT DO NOTHING;

-- 4. ROYAL VIOLET 380GSM OVERSIZED TEE
INSERT INTO public.products (id, sku, name, slug, category_slug, category_name, price, original_price, discount_percentage, fit, fabric, gsm, is_available, is_new_arrival, is_best_seller, is_featured, total_stock, description)
VALUES (
  '11111111-1111-1111-1111-111111111104',
  'TDO-FW26-OTS01',
  'ROYAL VIOLET 380GSM OVERSIZED TEE',
  'royal-violet-oversized-heavy-tee',
  'oversized-t-shirts',
  'Oversized T-shirts',
  165.00,
  195.00,
  15,
  'Exaggerated Boxy Oversize',
  '100% Combed Heavy Cotton Jersey',
  380,
  true,
  true,
  true,
  true,
  8,
  'The defining foundational silhouette of Drop 07 in vivid royal purple. Cut from our heavyweight 380 GSM jersey that refuses to slouch.'
) ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.product_images (product_id, image_url, display_order, is_primary)
VALUES 
  ('11111111-1111-1111-1111-111111111104', '/src/assets/images/product_tshirt_color_1793805484374.jpg', 0, true)
ON CONFLICT DO NOTHING;

-- ==============================================================================
-- 6. SEED SAMPLE COUPONS
-- ==============================================================================

INSERT INTO public.coupons (code, description, discount_percentage, min_order_amount, is_active)
VALUES
  ('DRIP10', '10% off on all streetwear orders', 10, 500, true),
  ('ARCHIVE20', '20% off for verified VIP members', 20, 1500, true),
  ('VIP50', 'Flat 50% discount on Drop 07 and Drop 08 tees', 50, 2000, true)
ON CONFLICT (code) DO NOTHING;

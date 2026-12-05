# THE DRIP OFF // Supabase Database & Backend Architecture

This directory contains the complete PostgreSQL database structure, migrations, Row Level Security (RLS) policies, storage bucket configurations, and seed catalog for **THE DRIP OFF** streetwear store.

---

## 🗄️ Database Architecture (17 Tables)

1. **`profiles`**: Extends `auth.users` with customer tier (`MEMBER`, `VIP`, `ELITE`), sizing preference, and contact details.
2. **`user_roles`**: Granular role-based access control (`customer`, `staff`, `manager`, `admin`, `super_admin`).
3. **`products`**: Streetwear piece details (name, slug, category, GSM weight, fabric, fit, pricing).
4. **`product_images`**: Multi-angle photoshoot image gallery with primary flags and ordering.
5. **`product_variants`**: Size (S, M, L, XL, XXL) and color variants (e.g., Obsidian Black, Vintage Chalk).
6. **`inventory`**: Real-time warehouse inventory levels, safety stock thresholds, and backorder flags.
7. **`carts`**: Active customer or guest session carts with automatic expiration.
8. **`cart_items`**: Bag contents linked to variants and products with quantity limits.
9. **`addresses`**: Customer shipping and billing address book with default indicators.
10. **`orders`**: Customer checkout records with order status, tracking, and totals.
11. **`order_items`**: Line items snapshot in finalized orders.
12. **`payments`**: Payment records (Razorpay, Stripe, COD) with transaction IDs and status.
13. **`shipments`**: Logistics fulfillment tracking, courier carrier, and tracking numbers.
14. **`coupons`**: Discount coupons (`DRIP10`, `FIRSTVIP`, `SILVER20`) with usage limits and expiration.
15. **`reviews`**: Verified customer ratings, photos, and feedback.
16. **`store_settings`**: Key-value JSON storefront configurations and policies.
17. **`heroslide`**: Dynamic homepage hero slideshow slides with display order.

---

## 🚀 How to Execute Migrations & Connect Supabase

### Step 1: Create a Supabase Project
1. Log in to [Supabase](https://supabase.com).
2. Click **New Project** and choose a project name (e.g. `the-drip-off`) and a database password.
3. Select your closest hosting region (e.g. `ap-south-1` for Mumbai / India).

---

### Step 2: Run the SQL Migrations in the SQL Editor
In your Supabase project dashboard, navigate to **SQL Editor** in the left sidebar and run each migration file in sequence:

#### 1. Initial Schema (Tables, Constraints, Indexes)
- Copy all content from:
  `supabase/migrations/20261109000001_initial_schema.sql`
- Paste into the SQL Editor and click **Run**.
- This creates the enums, the 17 tables, foreign key constraints, indexes, and automatic `updated_at` triggers.

#### 2. Row Level Security (RLS) & Access Rules
- Copy all content from:
  `supabase/migrations/20261109000002_rls_and_security.sql`
- Paste into the SQL Editor and click **Run**.
- This enables RLS on all 17 tables, creates the `is_admin()` and `is_staff()` security definer functions, attaches the `on_auth_user_created` trigger for automatic profile generation, and creates granular policies.

#### 3. Storage Buckets & Seed Catalog
- Copy all content from:
  `supabase/migrations/20261109000003_storage_and_seed.sql`
- Paste into the SQL Editor and click **Run**.
- This provisions the `product-images`, `hero-slides`, and `reviews` storage buckets with public read policies and seeds initial products (`PDF HUNTER TEE`, `AC/DC FULL SLEEVE TEE`, `PDF HUNTERS RAW HEM TEE`, `ROYAL VIOLET 380GSM OVERSIZED TEE`), variants, inventory, hero slides, and promo coupons.

---

### Step 3: Configure Frontend Environment Variables
1. In your Supabase dashboard, go to **Project Settings** (gear icon) -> **API**.
2. Find your:
   - **Project URL** (e.g. `https://xyzabcdefghijklmnop.supabase.co`)
   - **Project API Keys** -> `anon` / `public` key (e.g. `eyJhbGciOi...`)
3. In your local or deployment environment, create a `.env` file (or set environment variables):
   ```bash
   VITE_SUPABASE_URL="https://your-project-id.supabase.co"
   VITE_SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   ```

> ⚠️ **SECURITY WARNING**:
> **NEVER** expose the `service_role` key in your `.env` or frontend code. The `anon` key is public-safe because PostgreSQL Row Level Security (RLS) prevents unauthorized reading or writing.

---

### Step 4: Verify the Connection
- When `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are provided, the app will automatically route queries to Supabase.
- If the environment variables are not provided yet, the application gracefully uses its embedded high-fidelity seed catalog so your preview never breaks!

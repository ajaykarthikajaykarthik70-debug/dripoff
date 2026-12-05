-- ==============================================================================
-- SUPABASE POSTGRESQL RLS & SECURITY POLICIES: THE DRIP OFF
-- Migration: 20261109000002_rls_and_security.sql
-- Description: Enables RLS on all 17 tables with customer and admin access rules
-- ==============================================================================

-- 1. ENABLE ROW LEVEL SECURITY ACROSS ALL 17 TABLES
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.store_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.heroslide ENABLE ROW LEVEL SECURITY;

-- 2. HELPER FUNCTIONS FOR ROLE VERIFICATION
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid()
      AND role IN ('admin', 'super_admin')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.is_staff()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid()
      AND role IN ('staff', 'manager', 'admin', 'super_admin')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Automatic profile creation on auth.users sign-up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    NEW.raw_user_meta_data->>'avatar_url'
  )
  ON CONFLICT (id) DO NOTHING;

  -- Default customer role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'customer')
  ON CONFLICT (user_id, role) DO NOTHING;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ==============================================================================
-- 3. POLICIES: PROFILES & USER_ROLES
-- ==============================================================================

-- Profiles: Users can view & edit their own profile; admins can view all
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_staff());

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- User Roles: Only admins can manage roles; users can view their own role
CREATE POLICY "Users can view own roles"
  ON public.user_roles FOR SELECT
  USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Only admins can modify roles"
  ON public.user_roles FOR ALL
  USING (public.is_admin());

-- ==============================================================================
-- 4. POLICIES: CATALOG (PRODUCTS, IMAGES, VARIANTS, INVENTORY)
-- ==============================================================================

-- Products: Public can view active products; staff/admin full access
CREATE POLICY "Public can view available products"
  ON public.products FOR SELECT
  USING (is_available = true OR public.is_staff());

CREATE POLICY "Admins have full access to products"
  ON public.products FOR ALL
  USING (public.is_admin());

-- Product Images: Public can view images; admins can manage
CREATE POLICY "Public can view product images"
  ON public.product_images FOR SELECT
  USING (true);

CREATE POLICY "Admins have full access to product images"
  ON public.product_images FOR ALL
  USING (public.is_admin());

-- Product Variants: Public can view available variants
CREATE POLICY "Public can view product variants"
  ON public.product_variants FOR SELECT
  USING (true);

CREATE POLICY "Admins have full access to product variants"
  ON public.product_variants FOR ALL
  USING (public.is_admin());

-- Inventory: Public can check stock existence; staff/admin can manage
CREATE POLICY "Public can read stock availability"
  ON public.inventory FOR SELECT
  USING (true);

CREATE POLICY "Staff and admins can manage inventory"
  ON public.inventory FOR ALL
  USING (public.is_staff());

-- ==============================================================================
-- 5. POLICIES: CARTS & CART ITEMS
-- ==============================================================================

CREATE POLICY "Users can view own cart"
  ON public.carts FOR SELECT
  USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can insert own cart"
  ON public.carts FOR INSERT
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can update own cart"
  ON public.carts FOR UPDATE
  USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can delete own cart"
  ON public.carts FOR DELETE
  USING (auth.uid() = user_id OR user_id IS NULL);

-- Cart Items
CREATE POLICY "Users can view own cart items"
  ON public.cart_items FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.carts
      WHERE carts.id = cart_items.cart_id
        AND (carts.user_id = auth.uid() OR carts.user_id IS NULL)
    )
  );

CREATE POLICY "Users can insert own cart items"
  ON public.cart_items FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.carts
      WHERE carts.id = cart_items.cart_id
        AND (carts.user_id = auth.uid() OR carts.user_id IS NULL)
    )
  );

CREATE POLICY "Users can update own cart items"
  ON public.cart_items FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.carts
      WHERE carts.id = cart_items.cart_id
        AND (carts.user_id = auth.uid() OR carts.user_id IS NULL)
    )
  );

CREATE POLICY "Users can delete own cart items"
  ON public.cart_items FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.carts
      WHERE carts.id = cart_items.cart_id
        AND (carts.user_id = auth.uid() OR carts.user_id IS NULL)
    )
  );

-- ==============================================================================
-- 6. POLICIES: ADDRESSES, ORDERS, ORDER_ITEMS
-- ==============================================================================

-- Addresses
CREATE POLICY "Users can manage own addresses"
  ON public.addresses FOR ALL
  USING (auth.uid() = user_id OR public.is_admin())
  WITH CHECK (auth.uid() = user_id OR public.is_admin());

-- Orders
CREATE POLICY "Users can view own orders"
  ON public.orders FOR SELECT
  USING (auth.uid() = user_id OR public.is_staff());

CREATE POLICY "Users can create orders"
  ON public.orders FOR INSERT
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Admins can update orders"
  ON public.orders FOR UPDATE
  USING (public.is_staff());

-- Order Items
CREATE POLICY "Users can view own order items"
  ON public.order_items FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.orders
      WHERE orders.id = order_items.order_id
        AND (orders.user_id = auth.uid() OR public.is_staff())
    )
  );

CREATE POLICY "Order items insert with order creation"
  ON public.order_items FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.orders
      WHERE orders.id = order_items.order_id
    )
  );

-- ==============================================================================
-- 7. POLICIES: PAYMENTS & SHIPMENTS
-- ==============================================================================

CREATE POLICY "Users can view payments for own orders"
  ON public.payments FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.orders
      WHERE orders.id = payments.order_id
        AND (orders.user_id = auth.uid() OR public.is_staff())
    )
  );

CREATE POLICY "Admins can manage payments"
  ON public.payments FOR ALL
  USING (public.is_staff());

-- Shipments
CREATE POLICY "Users can track shipments for own orders"
  ON public.shipments FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.orders
      WHERE orders.id = shipments.order_id
        AND (orders.user_id = auth.uid() OR public.is_staff())
    )
  );

CREATE POLICY "Staff can manage shipments"
  ON public.shipments FOR ALL
  USING (public.is_staff());

-- ==============================================================================
-- 8. POLICIES: COUPONS, REVIEWS, STORE_SETTINGS, HEROSLIDE
-- ==============================================================================

-- Coupons: Public can check valid coupons; admins manage
CREATE POLICY "Public can check active coupons"
  ON public.coupons FOR SELECT
  USING (is_active = true AND (expires_at IS NULL OR expires_at > NOW()));

CREATE POLICY "Admins can manage coupons"
  ON public.coupons FOR ALL
  USING (public.is_admin());

-- Reviews: Public can view published reviews; authenticated users write
CREATE POLICY "Public can view published reviews"
  ON public.reviews FOR SELECT
  USING (is_published = true OR public.is_staff());

CREATE POLICY "Authenticated users can submit reviews"
  ON public.reviews FOR INSERT
  WITH CHECK (auth.uid() = user_id OR auth.uid() IS NOT NULL);

CREATE POLICY "Users can update own reviews"
  ON public.reviews FOR UPDATE
  USING (auth.uid() = user_id OR public.is_admin());

-- Store Settings: Public can read settings; admins manage
CREATE POLICY "Public can read store settings"
  ON public.store_settings FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage store settings"
  ON public.store_settings FOR ALL
  USING (public.is_admin());

-- Hero Slide: Public can view active slides; admins manage
CREATE POLICY "Public can view active hero slides"
  ON public.heroslide FOR SELECT
  USING (is_active = true OR public.is_staff());

CREATE POLICY "Admins can manage hero slides"
  ON public.heroslide FOR ALL
  USING (public.is_admin());

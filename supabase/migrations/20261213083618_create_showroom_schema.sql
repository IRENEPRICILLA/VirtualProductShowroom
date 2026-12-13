/*
# Virtual Showroom schema: tables, security policies, and starter content

1. New Tables
- `categories`: product categories (id, name, slug, description, image_url, created_at).
- `products`: catalogue items (id, category_id, name, slug, short_description, full_description,
  price numeric nullable, availability text, specs jsonb array, image_url, gallery jsonb,
  model_kind text, featured bool, published bool, timestamps).
- `enquiries`: customer enquiries (id, product_id, name, email, phone, company, message,
  status, created_at, updated_at). No public read.
- `product_events`: engagement events (id, product_id, kind, session_id, created_at).
- `admin_activity`: admin change log (id, actor email, action, entity, details, created_at).
- `showroom_settings`: single-row site settings (id bool key, hero_title, hero_subtitle,
  hero_image_url, contact_email, contact_phone, contact_address, about_text).

2. Security
- RLS enabled on ALL tables.
- Public (anon + authenticated): SELECT published products, SELECT categories,
  INSERT product_events, INSERT enquiries (no reading others').
- Admins (authenticated with profiles.role='admin'): full CRUD on products/categories/settings,
  SELECT/UPDATE enquiries. Enforced via RLS helper `is_admin` (SECURITY DEFINER, search_path locked).
- `handle_new_user` trigger inserts a `profiles` row (role 'customer') for each new signup.
- Admin promotion is done via SQL update; first-admin SQL provided in README.
- Grants: explicit GRANT statements for exactly the roles/verbs used by the app.

3. Notes
- Prices are nullable so admins can show "Contact us for price".
- `model_kind` selects a built-in parametric 3D model ('chair','lamp','speaker','none'...).
- Enquiries table has NO SELECT policy for anon, so customers can only insert.
*/

-- ============ TABLES ============

CREATE TABLE IF NOT EXISTS public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text DEFAULT '',
  image_url text DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  short_description text DEFAULT '',
  full_description text DEFAULT '',
  price numeric(12,2),
  availability text NOT NULL DEFAULT 'available'
    CHECK (availability IN ('available','made_to_order','enquire')),
  specs jsonb NOT NULL DEFAULT '[]'::jsonb,
  image_url text DEFAULT '',
  gallery jsonb NOT NULL DEFAULT '[]'::jsonb,
  model_kind text NOT NULL DEFAULT 'none',
  featured boolean NOT NULL DEFAULT false,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES public.products(id) ON DELETE SET NULL,
  name text NOT NULL,
  email text NOT NULL,
  phone text DEFAULT '',
  company text DEFAULT '',
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new'
    CHECK (status IN ('new','contacted','in_progress','closed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.product_events (
  id bigint GENERATED ALWAYS AS identity PRIMARY KEY,
  product_id uuid REFERENCES public.products(id) ON DELETE CASCADE,
  kind text NOT NULL CHECK (kind IN ('view','viewer_open','enquiry')),
  session_id text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.admin_activity (
  id bigint GENERATED ALWAYS AS identity PRIMARY KEY,
  actor text NOT NULL DEFAULT '',
  action text NOT NULL,
  entity text NOT NULL DEFAULT '',
  details text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.showroom_settings (
  id boolean PRIMARY KEY DEFAULT true CHECK (id),
  hero_title text NOT NULL DEFAULT '',
  hero_subtitle text NOT NULL DEFAULT '',
  hero_image_url text DEFAULT '',
  contact_email text DEFAULT '',
  contact_phone text DEFAULT '',
  contact_address text DEFAULT '',
  about_text text DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL DEFAULT '',
  role text NOT NULL DEFAULT 'customer' CHECK (role IN ('customer','admin')),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ============ INDEXES ============

CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_published ON public.products(published);
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON public.enquiries(status);
CREATE INDEX IF NOT EXISTS idx_events_product ON public.product_events(product_id);
CREATE INDEX IF NOT EXISTS idx_events_created ON public.product_events(created_at);

-- ============ HELPERS ============

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, role)
  VALUES (NEW.id, COALESCE(NEW.email,''), 'customer')
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============ RLS ============

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_activity ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.showroom_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- categories: public read, admin write
DROP POLICY IF EXISTS "public_read_categories" ON public.categories;
CREATE POLICY "public_read_categories" ON public.categories
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_write_categories" ON public.categories;
CREATE POLICY "admin_write_categories" ON public.categories
FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- products: public read published, admin full
DROP POLICY IF EXISTS "public_read_published_products" ON public.products;
CREATE POLICY "public_read_published_products" ON public.products
FOR SELECT TO anon, authenticated USING (published = true OR public.is_admin());

DROP POLICY IF EXISTS "admin_write_products" ON public.products;
CREATE POLICY "admin_write_products" ON public.products
FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- enquiries: anyone can submit, only admin can read/update
DROP POLICY IF EXISTS "anyone_submit_enquiry" ON public.enquiries;
CREATE POLICY "anyone_submit_enquiry" ON public.enquiries
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_read_enquiries" ON public.enquiries;
CREATE POLICY "admin_read_enquiries" ON public.enquiries
FOR SELECT TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admin_update_enquiries" ON public.enquiries;
CREATE POLICY "admin_update_enquiries" ON public.enquiries
FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_delete_enquiries" ON public.enquiries;
CREATE POLICY "admin_delete_enquiries" ON public.enquiries
FOR DELETE TO authenticated USING (public.is_admin());

-- product_events: anyone can insert, only admin can read
DROP POLICY IF EXISTS "anyone_insert_events" ON public.product_events;
CREATE POLICY "anyone_insert_events" ON public.product_events
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_read_events" ON public.product_events;
CREATE POLICY "admin_read_events" ON public.product_events
FOR SELECT TO authenticated USING (public.is_admin());

-- admin_activity: admin only
DROP POLICY IF EXISTS "admin_read_activity" ON public.admin_activity;
CREATE POLICY "admin_read_activity" ON public.admin_activity
FOR SELECT TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admin_insert_activity" ON public.admin_activity;
CREATE POLICY "admin_insert_activity" ON public.admin_activity
FOR INSERT TO authenticated WITH CHECK (public.is_admin());

-- showroom_settings: public read, admin write
DROP POLICY IF EXISTS "public_read_settings" ON public.showroom_settings;
CREATE POLICY "public_read_settings" ON public.showroom_settings
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_write_settings" ON public.showroom_settings;
CREATE POLICY "admin_write_settings" ON public.showroom_settings
FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- profiles: users see own profile row, admins see all
DROP POLICY IF EXISTS "read_own_profile" ON public.profiles;
CREATE POLICY "read_own_profile" ON public.profiles
FOR SELECT TO authenticated USING (auth.uid() = id OR public.is_admin());

-- ============ GRANTS ============

GRANT SELECT ON public.categories, public.products, public.showroom_settings TO anon, authenticated;
GRANT SELECT ON public.enquiries, public.product_events, public.admin_activity, public.profiles TO authenticated;
GRANT INSERT (product_id, name, email, phone, company, message) ON public.enquiries TO anon, authenticated;
GRANT INSERT (product_id, kind, session_id) ON public.product_events TO anon, authenticated;
GRANT INSERT (actor, action, entity, details) ON public.admin_activity TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.categories, public.products, public.showroom_settings TO authenticated;
GRANT UPDATE (status, updated_at) ON public.enquiries TO authenticated;

-- ============ SETTINGS SEED ============

INSERT INTO public.showroom_settings (id, hero_title, hero_subtitle, contact_email, contact_phone, contact_address, about_text)
VALUES (
  true,
  'Design that surrounds you',
  'An immersive gallery of original furniture, lighting and sound pieces. Walk the collection in 3D, inspect every detail, and enquire directly with the studio.',
  'hello@aurelshowroom.com',
  '+1 (555) 010-2400',
  '18 Foundry Lane, Studio 4, Portland OR',
  'Aurel is an independent design studio and gallery. We create furniture, lighting and audio pieces in small runs, and present every item in an interactive 3D showroom so you can study it from every angle before you enquire.'
)
ON CONFLICT (id) DO NOTHING;

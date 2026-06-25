
-- Admin check function
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT coalesce(auth.jwt() ->> 'email', '') = 'admin@cophycode.com';
$$;

-- updated_at trigger fn
CREATE OR REPLACE FUNCTION public.tg_set_updated_at()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END $$;

-- PROJECTS
CREATE TABLE public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  n text NOT NULL,
  title text NOT NULL,
  client text NOT NULL,
  year text NOT NULL,
  tag text NOT NULL CHECK (tag IN ('Website','Branding','SEO','Graphic')),
  img text NOT NULL,
  description text,
  featured boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.projects TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.projects TO authenticated;
GRANT ALL ON public.projects TO service_role;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "projects_read_all" ON public.projects FOR SELECT USING (true);
CREATE POLICY "projects_admin_write" ON public.projects FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE TRIGGER projects_updated_at BEFORE UPDATE ON public.projects FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- SERVICES
CREATE TABLE public.services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  n text NOT NULL,
  title text NOT NULL,
  text text NOT NULL,
  tags text[] NOT NULL DEFAULT '{}',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.services TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.services TO authenticated;
GRANT ALL ON public.services TO service_role;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "services_read_all" ON public.services FOR SELECT USING (true);
CREATE POLICY "services_admin_write" ON public.services FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE TRIGGER services_updated_at BEFORE UPDATE ON public.services FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- TESTIMONIALS
CREATE TABLE public.testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quote text NOT NULL,
  author text NOT NULL,
  role text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.testimonials TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.testimonials TO authenticated;
GRANT ALL ON public.testimonials TO service_role;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
CREATE POLICY "testimonials_read_all" ON public.testimonials FOR SELECT USING (true);
CREATE POLICY "testimonials_admin_write" ON public.testimonials FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE TRIGGER testimonials_updated_at BEFORE UPDATE ON public.testimonials FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- PACKAGES (pricing)
CREATE TABLE public.packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  n text NOT NULL,
  name text NOT NULL,
  price text NOT NULL,
  tagline text NOT NULL,
  features text[] NOT NULL DEFAULT '{}',
  cta text NOT NULL DEFAULT 'Inquire',
  featured boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.packages TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.packages TO authenticated;
GRANT ALL ON public.packages TO service_role;
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "packages_read_all" ON public.packages FOR SELECT USING (true);
CREATE POLICY "packages_admin_write" ON public.packages FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE TRIGGER packages_updated_at BEFORE UPDATE ON public.packages FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- SEED DATA
INSERT INTO public.projects (n,title,client,year,tag,img,featured,sort_order) VALUES
  ('01','Verra Studio','Verra Co.','2025','Website','/src/assets/work-1.jpg',true,10),
  ('02','Northbean Coffee','Northbean Roasters','2025','Website','/src/assets/work-2.jpg',true,20),
  ('03','Lumen Wellness','Lumen Labs','2024','Branding','/src/assets/work-3.jpg',true,30),
  ('04','Helio Magazine CMS','Helio Press','2024','Website','/src/assets/work-4.jpg',true,40),
  ('05','Field Notes Identity','Field Studio','2024','Branding','/src/assets/work-1.jpg',false,50),
  ('06','Noor Boutique SEO','Noor Hospitality','2025','SEO','/src/assets/work-3.jpg',false,60),
  ('07','Campus Fest Posters','Student Council','2024','Graphic','/src/assets/work-2.jpg',false,70),
  ('08','Atlas Studio Brand','Atlas Studio','2025','Branding','/src/assets/work-4.jpg',false,80);

INSERT INTO public.services (n,title,text,tags,sort_order) VALUES
  ('01','Web Design & Dev','Fast, modern websites that load in a blink and convert visitors into customers. Built on production-grade stacks.',ARRAY['React','Next.js','CMS','Speed'],10),
  ('02','Branding & Identity','Logos, visual systems and brand guidelines that make small teams look like industry leaders.',ARRAY['Logo','System','Guidelines'],20),
  ('03','Graphic Design','Social creatives, pitch decks, packaging and print — the everyday visual layer of your brand.',ARRAY['Social','Print','Decks'],30),
  ('04','SEO — Basic & Technical','On-page, technical and content SEO foundations so people actually find what you built.',ARRAY['On-page','Technical','Audit'],40),
  ('05','Digital Marketing','Lean marketing support — campaigns, copy, ads setup and content systems that compound.',ARRAY['Ads','Content','Email'],50),
  ('06','Maintenance & Growth','Ongoing iteration, A/B tests and performance work to keep your site shipping results month over month.',ARRAY['Care','A/B','Analytics'],60);

INSERT INTO public.testimonials (quote,author,role,sort_order) VALUES
  ('cophycode rebuilt our site in three weeks. Inquiries doubled the month after launch.','Aanya R.','Founder, Verra Studio',10),
  ('Rare to find a team this fast that still cares about the details. Our brand finally feels premium.','Mark D.','Owner, Northbean Coffee',20),
  ('Calm under deadline, honest in the work. They feel like an in-house team, not a vendor.','Ishita P.','Editor, Helio Magazine',30),
  ('From logo to launch to SEO — one studio, one invoice, zero handoff pain.','Jonas V.','Co-founder, Lumen Wellness',40),
  ('Made our small shop look like a national brand. Worth every rupee.','Priya M.','Owner, Local Boutique',50);

INSERT INTO public.packages (n,name,price,tagline,features,cta,featured,sort_order) VALUES
  ('01','Launch Website','₹4,999','Get online, fast.',ARRAY['Up to 3 pages','Mobile-responsive design','Contact form + WhatsApp','Basic on-page SEO','1 round of revisions','Delivery in 7 days'],'Start small',false,10),
  ('02','Business Website','₹9,999','The complete online home.',ARRAY['Up to 7 custom pages','Custom brand-aligned design','Blog or CMS setup','Technical + on-page SEO','Google Analytics + Search Console','2 rounds of revisions','Delivery in 14 days'],'Most popular',true,20),
  ('03','Growth Package','₹14,999+','Website + brand + marketing.',ARRAY['Everything in Business','Logo + brand identity kit','Social media templates','Monthly SEO + content support','Ads setup (Meta / Google)','Priority support','Custom scope on request'],'Scale up',false,30);

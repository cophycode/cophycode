-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  n TEXT NOT NULL,
  title TEXT NOT NULL,
  client TEXT NOT NULL,
  year TEXT NOT NULL,
  tag TEXT NOT NULL CHECK (tag IN ('Website', 'Branding', 'SEO', 'Graphic')),
  img TEXT NOT NULL,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create company_details table
CREATE TABLE IF NOT EXISTS company_details (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  established TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  description TEXT NOT NULL,
  contact JSONB NOT NULL,
  stats JSONB NOT NULL,
  whoWeWorkWith JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create pricing_packages table
CREATE TABLE IF NOT EXISTS pricing_packages (
  id SERIAL PRIMARY KEY,
  n TEXT NOT NULL,
  name TEXT NOT NULL,
  price TEXT NOT NULL,
  tagline TEXT NOT NULL,
  features TEXT[] NOT NULL,
  cta TEXT NOT NULL,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Insert default data
INSERT INTO projects (id, n, title, client, year, tag, img, featured) VALUES
('verra', '01', 'Verra Studio', 'Verra Co.', '2025', 'Website', '/work-1.jpg', true),
('northbean', '02', 'Northbean Coffee', 'Northbean Roasters', '2025', 'Website', '/work-2.jpg', true),
('lumen', '03', 'Lumen Wellness', 'Lumen Labs', '2024', 'Branding', '/work-3.jpg', true),
('helio', '04', 'Helio Magazine CMS', 'Helio Press', '2024', 'Website', '/work-4.jpg', true),
('field', '05', 'Field Notes Identity', 'Field Studio', '2024', 'Branding', '/work-1.jpg', false),
('noor', '06', 'Noor Boutique SEO', 'Noor Hospitality', '2025', 'SEO', '/work-3.jpg', false),
('campus', '07', 'Campus Fest Posters', 'Student Council', '2024', 'Graphic', '/work-2.jpg', false),
('atlas', '08', 'Atlas Studio Brand', 'Atlas Studio', '2025', 'Branding', '/work-4.jpg', false)
ON CONFLICT (id) DO NOTHING;

INSERT INTO company_details (name, tagline, established, subtitle, description, contact, stats, whoWeWorkWith) VALUES
(
  'cophycode',
  'Design. Develop. Grow.',
  '2025',
  'cophycode · Vol. 01',
  'cophycode. is a modern digital agency helping small businesses, creators and startups build a strong online presence — websites, branding, and growth, done right.',
  '{"email": "hello@cophycode.com", "whatsapp": "+91 · on request", "location": "Remote · India", "timezone": "GMT +5:30", "instagram": "#", "linkedin": "#", "dribbble": "#", "github": "#"}'::JSONB,
  '{"websitesShipped": 38, "brandsLaunched": 24, "avgPageSpeed": 96, "deliveryTime": 7}'::JSONB,
  '[{"n": "01", "t": "Small businesses", "d": "Local shops, salons, restaurants, studios — getting online with confidence."}, {"n": "02", "t": "Startups", "d": "Pre-seed to Series A teams that need a landing page, brand or full marketing site."}, {"n": "03", "t": "Creators", "d": "Personal brands, coaches and authors who need a serious online home."}, {"n": "04", "t": "Student-led orgs", "d": "Clubs, fests and campus startups that punch above their weight."}]'::JSONB
) ON CONFLICT (id) DO UPDATE SET updated_at = NOW();

INSERT INTO pricing_packages (n, name, price, tagline, features, cta, featured) VALUES
('01', 'Launch Website', '₹4,999', 'Get online, fast.', ARRAY['Up to 3 pages', 'Mobile-responsive design', 'Contact form + WhatsApp', 'Basic on-page SEO', '1 round of revisions', 'Delivery in 7 days'], 'Start small', false),
('02', 'Business Website', '₹9,999', 'The complete online home.', ARRAY['Up to 7 custom pages', 'Custom brand-aligned design', 'Blog or CMS setup', 'Technical + on-page SEO', 'Google Analytics + Search Console', '2 rounds of revisions', 'Delivery in 14 days'], 'Most popular', true),
('03', 'Growth Package', '₹14,999+', 'Website + brand + marketing.', ARRAY['Everything in Business', 'Logo + brand identity kit', 'Social media templates', 'Monthly SEO + content support', 'Ads setup (Meta / Google)', 'Priority support', 'Custom scope on request'], 'Scale up', false)
ON CONFLICT DO NOTHING;

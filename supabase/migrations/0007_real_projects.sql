-- ============================================================================
-- NMG Engineering Solution Pvt. Ltd. — Phase 17 Verified Company Profile Data
-- Idempotent migration: safe to re-run in the Supabase SQL Editor.
--   1) Syncs official legal name ("NMG Engineering Solution Pvt. Ltd.") &
--      headquarters address ("Lalbandi-07, Sarlahi, Nepal") in site_settings.
--   2) Ensures Services 7 & 8 (Backup Power Systems, Energy Audit Services).
--   3) Inserts the 10 verified real projects from the Company Profile PDF.
-- ============================================================================

INSERT INTO public.site_settings (key, value, description)
VALUES
  (
    'company_name',
    '"NMG Engineering Solution Pvt. Ltd."'::jsonb,
    'Registered legal company name'
  ),
  (
    'location',
    '"Lalbandi-07, Sarlahi, Nepal"'::jsonb,
    'Primary office and service location'
  )
ON CONFLICT (key) DO UPDATE SET
  value = EXCLUDED.value,
  description = EXCLUDED.description;

INSERT INTO public.services (
  slug,
  title,
  short_description,
  description,
  icon,
  icon_name,
  image_url,
  features,
  display_order,
  is_active
)
VALUES
  (
    'backup-power-systems',
    'Backup Power Systems',
    'Reliable home, office, and industrial backup power solutions.',
    'NMG Engineering Solution Pvt. Ltd. designs and installs dependable 5kVA/3kVA home and office backup power packages, industrial-grade UPS systems, lithium and tall tubular battery banks, and seamless automatic transfer switches.',
    'BatteryCharging',
    'BatteryCharging',
    '/images/marketing/electrical-works.webp',
    '{
      "scope_of_work": [
        "5kVA/3kVA home & office backup systems",
        "Industrial-grade UPS systems",
        "High-performance lithium and tubular batteries",
        "Seamless automatic transfer switches"
      ],
      "technical_specifications": [
        {"parameter": "Backup Capacity", "specification": "3 kVA – 5 kVA Residential/Office & Multi-kVA Industrial UPS"},
        {"parameter": "Battery Chemistry", "specification": "52V LiFePO4 Lithium-Ion & Tall Tubular Deep-Cycle Banks"},
        {"parameter": "Switchover Gear", "specification": "Seamless Automatic Transfer Switches (ATS) & SPD Protection"},
        {"parameter": "Service Area", "specification": "Lalbandi-07, Sarlahi & Nationwide across all 77 districts"}
      ]
    }'::jsonb,
    7,
    true
  ),
  (
    'energy-audit-services',
    'Energy Audit & Efficiency Services',
    'Professional energy audits to optimize consumption and reduce costs.',
    'Comprehensive electrical load auditing, power factor correction planning, solar/backup ROI modeling, and efficiency optimization for homes, commercial facilities, hospitals, and industries across Nepal.',
    'Gauge',
    'Gauge',
    '/images/marketing/control-dashboard.webp',
    '{
      "scope_of_work": [
        "Detailed load analysis and power factor correction",
        "Energy-saving planning for homes and industries",
        "ROI calculation on solar and backup upgrades",
        "Comprehensive efficiency reporting"
      ],
      "technical_specifications": [
        {"parameter": "Audit Scope", "specification": "Peak kVA load profiling, phase balance, and power factor study"},
        {"parameter": "Financial Output", "specification": "ROI calculation & payback modeling for solar and backup upgrades"},
        {"parameter": "Target Facilities", "specification": "Residential buildings, hospitals, municipalities, schools & factories"},
        {"parameter": "Deliverable", "specification": "Engineering-first energy efficiency audit report"}
      ]
    }'::jsonb,
    8,
    true
  )
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  description = EXCLUDED.description,
  icon = EXCLUDED.icon,
  icon_name = EXCLUDED.icon_name,
  image_url = EXCLUDED.image_url,
  features = EXCLUDED.features,
  display_order = EXCLUDED.display_order,
  is_active = EXCLUDED.is_active;

ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS scope text,
  ADD COLUMN IF NOT EXISTS outcome text,
  ADD COLUMN IF NOT EXISTS is_verified boolean NOT NULL DEFAULT false;

INSERT INTO public.projects (
  slug,
  title,
  client_name,
  location,
  system_capacity,
  category,
  scope,
  summary,
  description,
  cover_image_url,
  is_featured,
  is_active,
  is_verified
)
VALUES
  (
    '30-kw-hybrid-system-kaudena-hospital',
    '30 KW Hybrid System',
    'Kaudena Samudayak Hospital',
    'Kaudena, Sarlahi',
    '30 KW Hybrid',
    'Solar System Installation',
    '3x 10KW Hybrid Inverter, 49x 615WP Solar Panel, 6x 100AH 52V Lithium Ions Battery.',
    '3x 10KW Hybrid Inverter, 49x 615WP Solar Panel, 6x 100AH 52V Lithium Ions Battery.',
    'Client: Kaudena Samudayak Hospital. Technical configuration: 3x 10KW Hybrid Inverter, 49x 615WP Solar Panel, 6x 100AH 52V Lithium Ions Battery.',
    '/images/marketing/hero-solar-farm.webp',
    true,
    true,
    true
  ),
  (
    '20-kw-hybrid-system-kaudena-municipality',
    '20 KW Hybrid System',
    'Kaudena Municipality Office',
    'Kaudena, Sarlahi',
    '20 KW Hybrid',
    'Solar System Installation',
    '3x 6KW Hybrid Inverter, 24x 200AH Tall Tubular Battery, 46x 440WP Solar Panel.',
    '3x 6KW Hybrid Inverter, 24x 200AH Tall Tubular Battery, 46x 440WP Solar Panel.',
    'Client: Kaudena Municipality Office. Technical configuration: 3x 6KW Hybrid Inverter, 24x 200AH Tall Tubular Battery, 46x 440WP Solar Panel.',
    '/images/marketing/electrical-works.webp',
    true,
    true,
    true
  ),
  (
    '6-kw-hybrid-system-radio-bandhan-godaita',
    '6 KW Hybrid System',
    'Radio Bandhan, Godaita',
    'Godaita, Sarlahi',
    '6 KW Hybrid',
    'Solar System Installation',
    '1x 6KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 6x 440WP Solar Panel.',
    '1x 6KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 6x 440WP Solar Panel.',
    'Client: Radio Bandhan, Godaita. Technical configuration: 1x 6KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 6x 440WP Solar Panel.',
    '/images/marketing/technician-amc.webp',
    true,
    true,
    true
  ),
  (
    '8-kw-hybrid-system-hariwon-media-godaita',
    '8 KW Hybrid System',
    'Hariwon Media, Godaita',
    'Godaita, Sarlahi',
    '8 KW Hybrid',
    'Solar System Installation',
    '1x 8KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 18x 440WP Solar Panel.',
    '1x 8KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 18x 440WP Solar Panel.',
    'Client: Hariwon Media, Godaita. Technical configuration: 1x 8KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 18x 440WP Solar Panel.',
    '/images/marketing/control-dashboard.webp',
    false,
    true,
    true
  ),
  (
    '8-kw-hybrid-system-mathyani-dhanusha',
    '8 KW Hybrid System',
    'Mathyani Rural Municipality, Dhanusha',
    'Mathyani, Dhanusha',
    '8 KW Hybrid',
    'Solar System Installation',
    '1x 8KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 18x 440WP Solar Panel.',
    '1x 8KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 18x 440WP Solar Panel.',
    'Client: Mathyani Rural Municipality, Dhanusha. Technical configuration: 1x 8KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 18x 440WP Solar Panel.',
    '/images/marketing/electrical-works.webp',
    false,
    true,
    true
  ),
  (
    '6-kw-hybrid-system-shree-mahendra-sarlahi',
    '6 KW Hybrid System',
    'Shree Mahendra Ratan Jaggarnath Laxmuniya Namuna Bidhalaya, Sarlahi',
    'Sarlahi',
    '6 KW Hybrid',
    'Solar System Installation',
    '1x 6KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 6x 440WP Solar Panel.',
    '1x 6KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 6x 440WP Solar Panel.',
    'Client: Shree Mahendra Ratan Jaggarnath Laxmuniya Namuna Bidhalaya, Sarlahi. Technical configuration: 1x 6KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 6x 440WP Solar Panel.',
    '/images/marketing/technician-amc.webp',
    false,
    true,
    true
  ),
  (
    '25-kw-on-grid-solar-hotel-lumbini',
    '25 KW On-Grid Solar System',
    'Hotel Lumbini',
    'Lumbini',
    '25 KW On-Grid',
    'Solar System Installation',
    'Installation Only Project.',
    'Installation Only Project.',
    'Client: Hotel Lumbini. Scope: Installation Only Project.',
    '/images/marketing/hero-solar-farm.webp',
    true,
    true,
    true
  ),
  (
    'solar-drinking-water-project',
    'Solar Drinking Water Project',
    NULL,
    'Nepal',
    'Community Solar Pumping',
    'Solar Water Pumping',
    'Community solar-powered drinking water infrastructure.',
    'Community solar-powered drinking water infrastructure.',
    'Scope: Community solar-powered drinking water infrastructure.',
    '/images/marketing/water-pumping.webp',
    false,
    true,
    true
  ),
  (
    'solar-irrigation-project',
    'Solar Irrigation Project',
    NULL,
    'Nepal',
    'Agricultural Solar Pumping',
    'Solar Water Pumping',
    'Agricultural solar water pumping and irrigation system.',
    'Agricultural solar water pumping and irrigation system.',
    'Scope: Agricultural solar water pumping and irrigation system.',
    '/images/marketing/water-pumping.webp',
    false,
    true,
    true
  ),
  (
    'centralized-solar-street-light-malangwa-bishnupur',
    'Centralized Solar Street Light',
    NULL,
    'Malangwa-Bishnupur, Sarlahi',
    'Municipal Street Lighting',
    'Electrical Installation',
    'Municipal solar street lighting infrastructure.',
    'Municipal solar street lighting infrastructure.',
    'Location: Malangwa-Bishnupur, Sarlahi. Scope: Municipal solar street lighting infrastructure.',
    '/images/marketing/electrical-works.webp',
    false,
    true,
    true
  )
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  client_name = EXCLUDED.client_name,
  location = EXCLUDED.location,
  system_capacity = EXCLUDED.system_capacity,
  category = EXCLUDED.category,
  scope = EXCLUDED.scope,
  summary = EXCLUDED.summary,
  description = EXCLUDED.description,
  cover_image_url = EXCLUDED.cover_image_url,
  is_featured = EXCLUDED.is_featured,
  is_active = EXCLUDED.is_active,
  is_verified = EXCLUDED.is_verified;

-- ============================================================================
-- N.M.G Engineering Solutions Pvt. Ltd. — Seed 6 Confirmed Services
-- Idempotent migration: safe to re-run in the Supabase SQL Editor.
-- Excludes "Electrical equipment supply" and "Design/consultancy" per launch scope.
-- Placeholder details are explicitly tagged with [PLACEHOLDER: ...] for human review.
-- ============================================================================

ALTER TABLE public.services
  ADD COLUMN IF NOT EXISTS icon_name text;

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
    'solar-panel-supply',
    'Solar Panel Supply & Delivery',
    'Supply and site delivery of photovoltaic modules and balance-of-system components across Lalbandi, Sarlahi, and surrounding districts. [PLACEHOLDER: confirm module brands and stock capacity]',
    'N.M.G Engineering Solutions Pvt. Ltd. supplies photovoltaic solar modules, mounting hardware, inverters, and DC protection gear for residential, agricultural, and commercial sites in Nepal. [PLACEHOLDER: add exact Tier-1 module manufacturers, wattage range, and warranty terms confirmed by management.]',
    'Sun',
    'Sun',
    '/images/hero-placeholder.png',
    '{
      "scope_of_work": [
        "Requirement assessment and module quantity sizing based on site load [PLACEHOLDER: confirm sizing checklist]",
        "Procurement and pre-dispatch inspection of solar PV modules and mounting rails [PLACEHOLDER: add brand list]",
        "Coordinated transport and unloading delivery to site in Sarlahi and neighboring regions [PLACEHOLDER: confirm delivery coverage areas]",
        "Handover of manufacturer datasheets and serial number records [PLACEHOLDER: confirm warranty documentation process]"
      ],
      "technical_specifications": [
        {"parameter": "Module Technology", "specification": "Monocrystalline / Bifacial PV modules [PLACEHOLDER: confirm stocked cell technology]"},
        {"parameter": "Module Capacity Range", "specification": "[PLACEHOLDER: e.g., 450 Wp – 585 Wp]"},
        {"parameter": "System Voltage Compatibility", "specification": "12 V / 24 V / 48 V DC & Grid-Tie Strings [PLACEHOLDER: verify]"},
        {"parameter": "Delivery Coverage", "specification": "Lalbandi, Sarlahi & surrounding districts [PLACEHOLDER: confirm nationwide logistics]"}
      ]
    }'::jsonb,
    1,
    true
  ),
  (
    'solar-system-installation',
    'Solar System Installation',
    'End-to-end mechanical mounting, DC/AC wiring, inverter commissioning, and safety testing for rooftop and ground-mounted solar PV systems. [PLACEHOLDER: confirm kW capacity tiers]',
    'Complete solar photovoltaic system installation covering structural mounting, array stringing, inverter and battery integration, earthing, lightning protection, and commissioning checks. [PLACEHOLDER: specify supported off-grid, hybrid, and on-grid topologies.]',
    'ShieldCheck',
    'ShieldCheck',
    '/images/hero-placeholder.png',
    '{
      "scope_of_work": [
        "Site survey, roof/ground orientation assessment, and shading check [PLACEHOLDER: confirm survey protocol]",
        "Corrosion-resistant mounting structure fabrication and anchoring [PLACEHOLDER: specify galvanized/aluminum material]",
        "DC string cabling, MC4 termination, SPD/MCB protection, and inverter installation",
        "Dedicated AC/DC earthing, insulation resistance verification, and commissioning handover"
      ],
      "technical_specifications": [
        {"parameter": "System Topologies", "specification": "Off-Grid, Hybrid, and Grid-Tied PV [PLACEHOLDER: confirm NEA net-metering support]"},
        {"parameter": "DC Protection", "specification": "DC SPD, DC Isolator, String Fuses [PLACEHOLDER: confirm standard ratings]"},
        {"parameter": "Earthing & Lightning", "specification": "Dedicated copper/GI earth pit & lightning arrester [PLACEHOLDER: confirm resistance target]"},
        {"parameter": "Installation Standard", "specification": "[PLACEHOLDER: reference applicable Nepal/IEC installation standards]"}
      ]
    }'::jsonb,
    2,
    true
  ),
  (
    'solar-system-maintenance',
    'Solar System Maintenance & Servicing',
    'Preventive inspection, panel cleaning, inverter diagnostics, battery health checks, and fault rectification for existing solar installations. [PLACEHOLDER: confirm AMC plans]',
    'Scheduled preventive maintenance and corrective servicing to keep solar PV arrays, charge controllers, inverters, and battery banks operating safely and reliably. [PLACEHOLDER: add response SLA and annual maintenance contract details.]',
    'Wrench',
    'Wrench',
    '/images/hero-placeholder.png',
    '{
      "scope_of_work": [
        "Visual array inspection, hot-spot/shading check, and module surface cleaning",
        "Open-circuit voltage (Voc), string current, and inverter fault log diagnostics",
        "Battery terminal cleaning, electrolyte/voltage balance check, and BMS review [PLACEHOLDER: confirm supported battery chemistries]",
        "Tightening of DC/AC terminations, SPD status check, and earthing continuity test"
      ],
      "technical_specifications": [
        {"parameter": "Service Modes", "specification": "On-call corrective repair & scheduled preventive servicing [PLACEHOLDER: confirm AMC intervals]"},
        {"parameter": "Diagnostics", "specification": "String Voc/Isc measurement, clamp-meter load test, inverter error audit"},
        {"parameter": "Supported Systems", "specification": "Residential, commercial & agricultural PV [PLACEHOLDER: list supported inverter brands]"},
        {"parameter": "Service Region", "specification": "Lalbandi, Sarlahi & nearby districts [PLACEHOLDER: confirm dispatch radius]"}
      ]
    }'::jsonb,
    3,
    true
  ),
  (
    'electrical-installation',
    'Electrical Installation',
    'Structured low-voltage electrical wiring, distribution board assembly, changeover systems, and earthing installations for buildings and facilities. [PLACEHOLDER: confirm voltage classes]',
    'Electrical installation services encompassing distribution panel wiring, single-phase and three-phase circuits, MCCB/RCCB protection, backup changeover switching, and protective earthing. [PLACEHOLDER: specify residential, commercial, or light-industrial license scope.]',
    'Zap',
    'Zap',
    '/images/hero-placeholder.png',
    '{
      "scope_of_work": [
        "Load scheduling and circuit allocation for lighting, power, and backup lines [PLACEHOLDER: confirm scope]",
        "Conduit routing, armored/insulated cabling, and distribution board dressing",
        "Installation of MCB, RCCB/ELCB, surge protection, and manual/automatic changeover switches",
        "Continuity, polarity, insulation, and earth-pit testing prior to energization"
      ],
      "technical_specifications": [
        {"parameter": "Phase Support", "specification": "Single-phase (230 V AC) & Three-phase (400 V AC) at 50 Hz [PLACEHOLDER: verify]"},
        {"parameter": "Protection Gear", "specification": "MCB, MCCB, RCCB, and Type-2 AC Surge Protection Devices"},
        {"parameter": "Changeover Options", "specification": "Manual / ATS / Inverter-Grid hybrid changeover [PLACEHOLDER: confirm ATS brands]"},
        {"parameter": "Compliance", "specification": "[PLACEHOLDER: add Nepal Electricity Authority / NBC electrical code notes]"}
      ]
    }'::jsonb,
    4,
    true
  ),
  (
    'electrical-maintenance',
    'Electrical Maintenance',
    'Troubleshooting, panel servicing, load balancing, and preventive safety audits for residential and commercial electrical systems. [PLACEHOLDER: confirm emergency callout hours]',
    'Diagnostic testing and maintenance for existing electrical distribution networks, panels, switchgear, and earthing systems to reduce downtime and electrical hazards. [PLACEHOLDER: define standard inspection deliverables.]',
    'Cable',
    'Cable',
    '/images/hero-placeholder.png',
    '{
      "scope_of_work": [
        "Fault tracing for tripping breakers, voltage drops, and phase imbalance",
        "Thermal/visual inspection and torque tightening of distribution board busbars and lugs",
        "Testing and replacement of faulty MCBs, RCCBs, contactors, and relays",
        "Earth-pit impedance measurement and grounding restoration [PLACEHOLDER: confirm testing schedule]"
      ],
      "technical_specifications": [
        {"parameter": "Diagnostic Scope", "specification": "Insulation testing, phase current balancing, voltage/frequency verification"},
        {"parameter": "System Types", "specification": "LV distribution panels, building risers, and backup sub-panels"},
        {"parameter": "Safety Checks", "specification": "RCCB trip verification & earth continuity audit"},
        {"parameter": "Turnaround", "specification": "[PLACEHOLDER: confirm standard response window for Sarlahi area]"}
      ]
    }'::jsonb,
    5,
    true
  ),
  (
    'solar-water-pumping',
    'Solar Water Pumping',
    'Solar-powered surface and submersible water pumping systems for agriculture, irrigation, and rural water supply. [PLACEHOLDER: confirm HP ratings and head depths]',
    'Design-matched solar water pumping packages integrating PV arrays, MPPT pump controllers/VFDs, dry-run protection, and DC/AC submersible or surface pumps for irrigation and water supply. [PLACEHOLDER: add supported pump brands and flow ranges.]',
    'Droplets',
    'Droplets',
    '/images/hero-placeholder.png',
    '{
      "scope_of_work": [
        "Water source head, borehole depth, and daily flow requirement assessment [PLACEHOLDER: confirm survey form]",
        "Matching PV array wattage with MPPT pump controller and submersible/surface pump [PLACEHOLDER: add HP options]",
        "Pump lowering/mounting, riser piping support, dry-run sensor, and float-switch wiring",
        "Surge protection, dedicated earthing, and full discharge flow test at commissioning"
      ],
      "technical_specifications": [
        {"parameter": "Pump Configurations", "specification": "DC Brushless & AC VFD Submersible / Surface Pumps [PLACEHOLDER: confirm]"},
        {"parameter": "Pump Capacity Range", "specification": "[PLACEHOLDER: e.g., 1 HP – 10 HP depending on head & flow]"},
        {"parameter": "Controller Features", "specification": "MPPT tracking, dry-run protection, tank-full float cutoff"},
        {"parameter": "Applications", "specification": "Agricultural irrigation, community water supply, livestock [PLACEHOLDER: confirm]"}
      ]
    }'::jsonb,
    6,
    true
  ),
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

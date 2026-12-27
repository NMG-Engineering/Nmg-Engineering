export interface ServiceSpecification {
  parameter: string;
  specification: string;
}

export interface ServiceDetail {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  description: string;
  icon_name: string;
  image_url: string;
  scope_of_work: string[];
  technical_specifications: ServiceSpecification[];
  display_order: number;
}

/**
 * Typed mirror of supabase/migrations/0002_seed_services.sql (the 6 confirmed
 * launch services). Used strictly as fallback when Supabase env vars are not
 * yet configured in local/CI environments.
 */
export const CONFIRMED_SERVICES: ServiceDetail[] = [
  {
    id: "seed-solar-panel-supply",
    slug: "solar-panel-supply",
    title: "Solar Panel Supply & Delivery",
    short_description:
      "Supply and nationwide site delivery of Tier-1 photovoltaic modules, inverters, and balance-of-system components across all 77 districts.",
    description:
      "N.M.G Engineering Solutions Pvt. Ltd. supplies photovoltaic solar modules, mounting hardware, inverters, and DC protection gear for residential, agricultural, and commercial sites in Nepal. [PLACEHOLDER: add exact Tier-1 module manufacturers, wattage range, and warranty terms confirmed by management.]",
    icon_name: "Sun",
    image_url: "/images/hero-placeholder.png",
    scope_of_work: [
      "Requirement assessment and module quantity sizing based on site load [PLACEHOLDER: confirm sizing checklist]",
      "Procurement and pre-dispatch inspection of solar PV modules and mounting rails [PLACEHOLDER: add brand list]",
      "Coordinated transport and unloading delivery to site in Sarlahi and neighboring regions [PLACEHOLDER: confirm delivery coverage areas]",
      "Handover of manufacturer datasheets and serial number records [PLACEHOLDER: confirm warranty documentation process]",
    ],
    technical_specifications: [
      {
        parameter: "Module Technology",
        specification: "Monocrystalline / Bifacial PV modules [PLACEHOLDER: confirm stocked cell technology]",
      },
      {
        parameter: "Module Capacity Range",
        specification: "[PLACEHOLDER: e.g., 450 Wp – 585 Wp]",
      },
      {
        parameter: "System Voltage Compatibility",
        specification: "12 V / 24 V / 48 V DC & Grid-Tie Strings [PLACEHOLDER: verify]",
      },
      {
        parameter: "Delivery Coverage",
        specification: "Lalbandi, Sarlahi & surrounding districts [PLACEHOLDER: confirm nationwide logistics]",
      },
    ],
    display_order: 1,
  },
  {
    id: "seed-solar-system-installation",
    slug: "solar-system-installation",
    title: "Solar System Installation",
    short_description:
      "End-to-end mechanical mounting, DC/AC wiring, hybrid or grid-tie inverter commissioning, and safety testing for rooftop and ground-mounted PV.",
    description:
      "Complete solar photovoltaic system installation covering structural mounting, array stringing, inverter and battery integration, earthing, lightning protection, and commissioning checks. [PLACEHOLDER: specify supported off-grid, hybrid, and on-grid topologies.]",
    icon_name: "ShieldCheck",
    image_url: "/images/hero-placeholder.png",
    scope_of_work: [
      "Site survey, roof/ground orientation assessment, and shading check [PLACEHOLDER: confirm survey protocol]",
      "Corrosion-resistant mounting structure fabrication and anchoring [PLACEHOLDER: specify galvanized/aluminum material]",
      "DC string cabling, MC4 termination, SPD/MCB protection, and inverter installation",
      "Dedicated AC/DC earthing, insulation resistance verification, and commissioning handover",
    ],
    technical_specifications: [
      {
        parameter: "System Topologies",
        specification: "Off-Grid, Hybrid, and Grid-Tied PV [PLACEHOLDER: confirm NEA net-metering support]",
      },
      {
        parameter: "DC Protection",
        specification: "DC SPD, DC Isolator, String Fuses [PLACEHOLDER: confirm standard ratings]",
      },
      {
        parameter: "Earthing & Lightning",
        specification: "Dedicated copper/GI earth pit & lightning arrester [PLACEHOLDER: confirm resistance target]",
      },
      {
        parameter: "Installation Standard",
        specification: "[PLACEHOLDER: reference applicable Nepal/IEC installation standards]",
      },
    ],
    display_order: 2,
  },
  {
    id: "seed-solar-system-maintenance",
    slug: "solar-system-maintenance",
    title: "Solar System Maintenance & Servicing",
    short_description:
      "Preventive inspection, panel cleaning, inverter diagnostics, battery health checks, and fault rectification backed by lifelong AMC plans.",
    description:
      "Scheduled preventive maintenance and corrective servicing to keep solar PV arrays, charge controllers, inverters, and battery banks operating safely and reliably. [PLACEHOLDER: add response SLA and annual maintenance contract details.]",
    icon_name: "Wrench",
    image_url: "/images/hero-placeholder.png",
    scope_of_work: [
      "Visual array inspection, hot-spot/shading check, and module surface cleaning",
      "Open-circuit voltage (Voc), string current, and inverter fault log diagnostics",
      "Battery terminal cleaning, electrolyte/voltage balance check, and BMS review [PLACEHOLDER: confirm supported battery chemistries]",
      "Tightening of DC/AC terminations, SPD status check, and earthing continuity test",
    ],
    technical_specifications: [
      {
        parameter: "Service Modes",
        specification: "On-call corrective repair & scheduled preventive servicing [PLACEHOLDER: confirm AMC intervals]",
      },
      {
        parameter: "Diagnostics",
        specification: "String Voc/Isc measurement, clamp-meter load test, inverter error audit",
      },
      {
        parameter: "Supported Systems",
        specification: "Residential, commercial & agricultural PV [PLACEHOLDER: list supported inverter brands]",
      },
      {
        parameter: "Service Region",
        specification: "Lalbandi, Sarlahi & nearby districts [PLACEHOLDER: confirm dispatch radius]",
      },
    ],
    display_order: 3,
  },
  {
    id: "seed-electrical-installation",
    slug: "electrical-installation",
    title: "Electrical Installation",
    short_description:
      "Structured low-voltage electrical wiring, three-phase distribution board assembly, changeover systems, and earthing installations.",
    description:
      "Electrical installation services encompassing distribution panel wiring, single-phase and three-phase circuits, MCCB/RCCB protection, backup changeover switching, and protective earthing. [PLACEHOLDER: specify residential, commercial, or light-industrial license scope.]",
    icon_name: "Zap",
    image_url: "/images/hero-placeholder.png",
    scope_of_work: [
      "Load scheduling and circuit allocation for lighting, power, and backup lines [PLACEHOLDER: confirm scope]",
      "Conduit routing, armored/insulated cabling, and distribution board dressing",
      "Installation of MCB, RCCB/ELCB, surge protection, and manual/automatic changeover switches",
      "Continuity, polarity, insulation, and earth-pit testing prior to energization",
    ],
    technical_specifications: [
      {
        parameter: "Phase Support",
        specification: "Single-phase (230 V AC) & Three-phase (400 V AC) at 50 Hz [PLACEHOLDER: verify]",
      },
      {
        parameter: "Protection Gear",
        specification: "MCB, MCCB, RCCB, and Type-2 AC Surge Protection Devices",
      },
      {
        parameter: "Changeover Options",
        specification: "Manual / ATS / Inverter-Grid hybrid changeover [PLACEHOLDER: confirm ATS brands]",
      },
      {
        parameter: "Compliance",
        specification: "[PLACEHOLDER: add Nepal Electricity Authority / NBC electrical code notes]",
      },
    ],
    display_order: 4,
  },
  {
    id: "seed-electrical-maintenance",
    slug: "electrical-maintenance",
    title: "Electrical Maintenance",
    short_description:
      "Diagnostic troubleshooting, panel servicing, load balancing, and preventive safety audits for residential, commercial, and agro facilities.",
    description:
      "Diagnostic testing and maintenance for existing electrical distribution networks, panels, switchgear, and earthing systems to reduce downtime and electrical hazards. [PLACEHOLDER: define standard inspection deliverables.]",
    icon_name: "Cable",
    image_url: "/images/hero-placeholder.png",
    scope_of_work: [
      "Fault tracing for tripping breakers, voltage drops, and phase imbalance",
      "Thermal/visual inspection and torque tightening of distribution board busbars and lugs",
      "Testing and replacement of faulty MCBs, RCCBs, contactors, and relays",
      "Earth-pit impedance measurement and grounding restoration [PLACEHOLDER: confirm testing schedule]",
    ],
    technical_specifications: [
      {
        parameter: "Diagnostic Scope",
        specification: "Insulation testing, phase current balancing, voltage/frequency verification",
      },
      {
        parameter: "System Types",
        specification: "LV distribution panels, building risers, and backup sub-panels",
      },
      {
        parameter: "Safety Checks",
        specification: "RCCB trip verification & earth continuity audit",
      },
      {
        parameter: "Turnaround",
        specification: "[PLACEHOLDER: confirm standard response window for Sarlahi area]",
      },
    ],
    display_order: 5,
  },
  {
    id: "seed-solar-water-pumping",
    slug: "solar-water-pumping",
    title: "Solar Water Pumping",
    short_description:
      "Solar-powered submersible and surface water pumping packages with MPPT/VFD irrigation automation for farms and communities.",
    description:
      "Design-matched solar water pumping packages integrating PV arrays, MPPT pump controllers/VFDs, dry-run protection, and DC/AC submersible or surface pumps for irrigation and water supply. [PLACEHOLDER: add supported pump brands and flow ranges.]",
    icon_name: "Droplets",
    image_url: "/images/hero-placeholder.png",
    scope_of_work: [
      "Water source head, borehole depth, and daily flow requirement assessment [PLACEHOLDER: confirm survey form]",
      "Matching PV array wattage with MPPT pump controller and submersible/surface pump [PLACEHOLDER: add HP options]",
      "Pump lowering/mounting, riser piping support, dry-run sensor, and float-switch wiring",
      "Surge protection, dedicated earthing, and full discharge flow test at commissioning",
    ],
    technical_specifications: [
      {
        parameter: "Pump Configurations",
        specification: "DC Brushless & AC VFD Submersible / Surface Pumps [PLACEHOLDER: confirm]",
      },
      {
        parameter: "Pump Capacity Range",
        specification: "[PLACEHOLDER: e.g., 1 HP – 10 HP depending on head & flow]",
      },
      {
        parameter: "Controller Features",
        specification: "MPPT tracking, dry-run protection, tank-full float cutoff",
      },
      {
        parameter: "Applications",
        specification: "Agricultural irrigation, community water supply, livestock [PLACEHOLDER: confirm]",
      },
    ],
    display_order: 6,
  },
  {
    id: "seed-backup-power-systems",
    slug: "backup-power-systems",
    title: "Backup Power Systems",
    short_description:
      "Reliable home, office, and industrial backup power solutions.",
    description:
      "NMG Engineering Solution Pvt. Ltd. engineers and installs dependable 5kVA/3kVA home and office backup power systems, industrial-grade UPS systems, high-performance lithium and tubular battery banks, and seamless automatic transfer switches.",
    icon_name: "BatteryCharging",
    image_url: "/images/marketing/electrical-works.webp",
    scope_of_work: [
      "5kVA/3kVA home & office backup systems",
      "Industrial-grade UPS systems",
      "High-performance lithium and tubular batteries",
      "Seamless automatic transfer switches",
    ],
    technical_specifications: [
      {
        parameter: "System Capacity",
        specification: "5kVA / 3kVA home & office backup and industrial UPS packages",
      },
      {
        parameter: "Battery Chemistry",
        specification: "52V LiFePO4 Lithium-Ion & Tall Tubular Deep-Cycle Banks",
      },
      {
        parameter: "Transfer Switching",
        specification: "Seamless Automatic Transfer Switches (ATS) & SPD protection",
      },
      {
        parameter: "Service Coverage",
        specification: "Lalbandi-07, Sarlahi & nationwide across Nepal",
      },
    ],
    display_order: 7,
  },
  {
    id: "seed-energy-audit-services",
    slug: "energy-audit-services",
    title: "Energy Audit & Efficiency Services",
    short_description:
      "Professional energy audits to optimize consumption and reduce costs.",
    description:
      "Engineering-led electrical load audits, power factor correction planning, solar and backup upgrade ROI modeling, and detailed energy efficiency reporting for residential, institutional, and industrial facilities.",
    icon_name: "Gauge",
    image_url: "/images/marketing/control-dashboard.webp",
    scope_of_work: [
      "Detailed load analysis and power factor correction",
      "Energy-saving planning for homes and industries",
      "ROI calculation on solar and backup upgrades",
      "Comprehensive efficiency reporting",
    ],
    technical_specifications: [
      {
        parameter: "Load Diagnostics",
        specification: "Peak kVA load profiling, phase balance & power factor analysis",
      },
      {
        parameter: "Financial Modeling",
        specification: "Solar & backup upgrade ROI calculation and payback assessment",
      },
      {
        parameter: "Target Sectors",
        specification: "Homes, hospitals, municipalities, schools & factories",
      },
      {
        parameter: "Deliverable",
        specification: "Comprehensive electrical efficiency audit report",
      },
    ],
    display_order: 8,
  },
];

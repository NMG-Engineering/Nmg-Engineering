import type { VerifiedProjectCard } from "@/lib/supabase/queries";

/**
 * Typed mirror of supabase/migrations/0007_real_projects.sql — the 10 verified
 * projects documented in the official NMG Engineering Solution Pvt. Ltd. Company Profile.
 */
export interface ConfirmedProjectRecord extends VerifiedProjectCard {
  client_name: string | null;
  category: string | null;
  description: string;
}

export const CONFIRMED_PROJECTS: ConfirmedProjectRecord[] = [
  {
    id: "real-30-kw-hybrid-kaudena-hospital",
    slug: "30-kw-hybrid-system-kaudena-hospital",
    title: "30 KW Hybrid System",
    client_name: "Kaudena Samudayak Hospital",
    location: "Kaudena, Sarlahi",
    system_capacity: "30 KW Hybrid",
    category: "Solar System Installation",
    scope:
      "3x 10KW Hybrid Inverter, 49x 615WP Solar Panel, 6x 100AH 52V Lithium Ions Battery.",
    description:
      "Client: Kaudena Samudayak Hospital. Configuration: 3x 10KW Hybrid Inverter, 49x 615WP Solar Panel, 6x 100AH 52V Lithium Ions Battery.",
    cover_image_url: "/images/marketing/hero-solar-farm.webp",
    is_verified: true,
  },
  {
    id: "real-20-kw-hybrid-kaudena-municipality",
    slug: "20-kw-hybrid-system-kaudena-municipality",
    title: "20 KW Hybrid System",
    client_name: "Kaudena Municipality Office",
    location: "Kaudena, Sarlahi",
    system_capacity: "20 KW Hybrid",
    category: "Solar System Installation",
    scope:
      "3x 6KW Hybrid Inverter, 24x 200AH Tall Tubular Battery, 46x 440WP Solar Panel.",
    description:
      "Client: Kaudena Municipality Office. Configuration: 3x 6KW Hybrid Inverter, 24x 200AH Tall Tubular Battery, 46x 440WP Solar Panel.",
    cover_image_url: "/images/marketing/electrical-works.webp",
    is_verified: true,
  },
  {
    id: "real-6-kw-hybrid-radio-bandhan",
    slug: "6-kw-hybrid-system-radio-bandhan-godaita",
    title: "6 KW Hybrid System",
    client_name: "Radio Bandhan, Godaita",
    location: "Godaita, Sarlahi",
    system_capacity: "6 KW Hybrid",
    category: "Solar System Installation",
    scope:
      "1x 6KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 6x 440WP Solar Panel.",
    description:
      "Client: Radio Bandhan, Godaita. Configuration: 1x 6KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 6x 440WP Solar Panel.",
    cover_image_url: "/images/marketing/technician-amc.webp",
    is_verified: true,
  },
  {
    id: "real-8-kw-hybrid-hariwon-media",
    slug: "8-kw-hybrid-system-hariwon-media-godaita",
    title: "8 KW Hybrid System",
    client_name: "Hariwon Media, Godaita",
    location: "Godaita, Sarlahi",
    system_capacity: "8 KW Hybrid",
    category: "Solar System Installation",
    scope:
      "1x 8KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 18x 440WP Solar Panel.",
    description:
      "Client: Hariwon Media, Godaita. Configuration: 1x 8KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 18x 440WP Solar Panel.",
    cover_image_url: "/images/marketing/control-dashboard.webp",
    is_verified: true,
  },
  {
    id: "real-8-kw-hybrid-mathyani-dhanusha",
    slug: "8-kw-hybrid-system-mathyani-dhanusha",
    title: "8 KW Hybrid System",
    client_name: "Mathyani Rural Municipality, Dhanusha",
    location: "Mathyani, Dhanusha",
    system_capacity: "8 KW Hybrid",
    category: "Solar System Installation",
    scope:
      "1x 8KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 18x 440WP Solar Panel.",
    description:
      "Client: Mathyani Rural Municipality, Dhanusha. Configuration: 1x 8KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 18x 440WP Solar Panel.",
    cover_image_url: "/images/marketing/electrical-works.webp",
    is_verified: true,
  },
  {
    id: "real-6-kw-hybrid-shree-mahendra",
    slug: "6-kw-hybrid-system-shree-mahendra-sarlahi",
    title: "6 KW Hybrid System",
    client_name: "Shree Mahendra Ratan Jaggarnath Laxmuniya Namuna Bidhalaya, Sarlahi",
    location: "Sarlahi",
    system_capacity: "6 KW Hybrid",
    category: "Solar System Installation",
    scope:
      "1x 6KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 6x 440WP Solar Panel.",
    description:
      "Client: Shree Mahendra Ratan Jaggarnath Laxmuniya Namuna Bidhalaya, Sarlahi. Configuration: 1x 6KW Hybrid Inverter, 8x 200AH Tall Tubular Battery, 6x 440WP Solar Panel.",
    cover_image_url: "/images/marketing/technician-amc.webp",
    is_verified: true,
  },
  {
    id: "real-25-kw-ongrid-hotel-lumbini",
    slug: "25-kw-on-grid-solar-hotel-lumbini",
    title: "25 KW On-Grid Solar System",
    client_name: "Hotel Lumbini",
    location: "Lumbini",
    system_capacity: "25 KW On-Grid",
    category: "Solar System Installation",
    scope: "Installation Only Project.",
    description: "Client: Hotel Lumbini. Scope: Installation Only Project.",
    cover_image_url: "/images/marketing/hero-solar-farm.webp",
    is_verified: true,
  },
  {
    id: "real-solar-drinking-water",
    slug: "solar-drinking-water-project",
    title: "Solar Drinking Water Project",
    client_name: null,
    location: "Nepal",
    system_capacity: "Community Solar Pumping",
    category: "Solar Water Pumping",
    scope: "Community solar-powered drinking water infrastructure.",
    description:
      "Community solar-powered drinking water infrastructure engineered for reliable daily water supply.",
    cover_image_url: "/images/marketing/water-pumping.webp",
    is_verified: true,
  },
  {
    id: "real-solar-irrigation",
    slug: "solar-irrigation-project",
    title: "Solar Irrigation Project",
    client_name: null,
    location: "Nepal",
    system_capacity: "Agricultural Solar Pumping",
    category: "Solar Water Pumping",
    scope: "Agricultural solar water pumping and irrigation system.",
    description:
      "Agricultural solar water pumping and irrigation system supporting year-round farming operations.",
    cover_image_url: "/images/marketing/water-pumping.webp",
    is_verified: true,
  },
  {
    id: "real-centralized-street-light-malangwa",
    slug: "centralized-solar-street-light-malangwa-bishnupur",
    title: "Centralized Solar Street Light",
    client_name: null,
    location: "Malangwa-Bishnupur, Sarlahi",
    system_capacity: "Municipal Street Lighting",
    category: "Electrical Installation",
    scope: "Municipal solar street lighting infrastructure.",
    description:
      "Location: Malangwa-Bishnupur, Sarlahi. Municipal solar street lighting infrastructure.",
    cover_image_url: "/images/marketing/electrical-works.webp",
    is_verified: true,
  },
];

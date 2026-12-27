/**
 * Authoritative NMG Engineering identity & contact constants.
 * Canonical placeholder URL until nmgsolutions.org.np DNS goes live.
 */
export const SITE_CONFIG = {
  legalName: "NMG Engineering Solution Pvt. Ltd.",
  shortName: "NMG Engineering",
  location: "Lalbandi-07, Sarlahi, Nepal",
  phone: "+977 9844377399",
  whatsapp: "+977 9844377399",
  email: "nmgengineeringsolution@gmail.com",
  canonicalUrl: process.env.NEXT_PUBLIC_APP_URL || "https://nmgsolutions.org.np",
  geo: {
    latitude: 27.0536,
    longitude: 85.6292,
  },
  keywords: [
    "NMG Engineering",
    "NMG Engineering Solution Pvt. Ltd.",
    "Solar Panel Supply Nepal",
    "Solar Installation Lalbandi-07 Sarlahi",
    "Solar Water Pumping Nepal",
    "Backup Power Systems Nepal",
    "Energy Audit Services Nepal",
    "Electrical Works Sarlahi",
    "सोलार प्यानल जडान",
    "सोलार पम्प",
    "सोलार मर्मत सेवा",
  ],
  services: [
    "Solar Panel Supply & Delivery",
    "Solar System Installation",
    "Solar System Maintenance & Servicing",
    "Electrical Installation",
    "Electrical Maintenance",
    "Solar Water Pumping",
    "Backup Power Systems",
    "Energy Audit & Efficiency Services",
  ],
} as const;

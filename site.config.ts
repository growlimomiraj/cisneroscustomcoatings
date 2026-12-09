/**
 * Single source of truth for every client fact and placeholder.
 * Empty strings / nulls hide the related UI (warranty, Google reviews link, images).
 * HARD RULE: never put a city name or street address in this file.
 */

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: string;
} | null;

export const site = {
  // ---------- Business ----------
  businessName: "Cisneros Decorative Concrete", // {{BUSINESS_NAME}}
  serviceArea: "Central California", // {{SERVICE_AREA}}
  phoneDisplay: "(661) 390-0034",
  phoneHref: "tel:+16613900034",
  email: "contact@cisnerosdecorativeconcrete.com",
  license: "CA Lic. #1027106",
  licenseShort: "Lic. #1027106",
  dirNumber: "", // {{DIR_NUMBER}} — MISSING, shows "pending" until set
  yearsInBusiness: "15+",
  projects: "500+",
  googleRating: "4.9",
  commercialWarranty: "", // {{COMMERCIAL_WARRANTY}} — hidden if empty
  googleReviewsUrl: "", // {{GOOGLE_REVIEWS_URL}} — link hidden if empty

  // ---------- Brand ----------
  brandAccent: "#1D4ED8", // {{BRAND_ACCENT}} (buttons only)
  logo: null as ImageAsset, // MISSING — text logo is used until set

  // ---------- Site / SEO ----------
  siteUrl: "https://www.example.com", // MISSING production domain
  noindex: true, // keep true until launch is approved
  route: "/commercial-flooring",
  title:
    "Commercial Epoxy, Concrete Polishing & Coatings | Cisneros Decorative Concrete",
  privacyLastUpdated: "December 9, 2026",

  // ---------- Tracking ----------
  gtmId: "", // {{GTM_ID}} — GTM is not loaded until set (e.g. "GTM-XXXXXXX")

  // ---------- Images (place pre-optimized AVIF/WebP in /public/images/commercial) ----------
  images: {
    hero: null as ImageAsset, // {{HERO_IMAGE}} e.g. { src: "/images/commercial/hero.avif", width: 1920, height: 1080, alt: "Polished concrete warehouse floor" }
    services: {
      polishing: null as ImageAsset,
      epoxy: null as ImageAsset,
      coatings: null as ImageAsset,
    },
    industries: {
      warehouses: null as ImageAsset,
      schools: null as ImageAsset,
      healthcare: null as ImageAsset,
      foodService: null as ImageAsset,
    },
    beforeAfter: [
      { before: null as ImageAsset, after: null as ImageAsset, caption: "[Facility type — system] REPLACE" }, // {{BA_1_BEFORE}} / {{BA_1_AFTER}}
      { before: null as ImageAsset, after: null as ImageAsset, caption: "[Facility type — system] REPLACE" }, // {{BA_2_BEFORE}} / {{BA_2_AFTER}}
      { before: null as ImageAsset, after: null as ImageAsset, caption: "[Facility type — system] REPLACE" }, // {{BA_3_BEFORE}} / {{BA_3_AFTER}}
    ],
  },

  // ---------- Copy ----------
  hero: {
    h1: "Commercial Floors Built for Heavy Traffic — Polished Concrete, Epoxy & Industrial Coatings",
    sub: "Seamless, slip-resistant, easy-to-clean floors for warehouses, schools, healthcare and food service.",
    bullets: [
      "DIR-registered for public works",
      "Food-grade (HACCP) systems",
      "Scheduled around your operations",
      "15+ years, 500+ projects",
    ],
  },

  services: [
    {
      key: "polishing" as const,
      name: "Concrete Polishing",
      line: "Your existing slab, diamond-ground, densified and polished.",
      bullets: [
        "Hardened surface that stops dusting",
        "Finish levels 1–4, matte to high-gloss",
        "Low maintenance, stain-resistant; reflectivity can lower lighting costs",
      ],
    },
    {
      key: "epoxy" as const,
      name: "Epoxy Flooring",
      line: "100% solids epoxy in 2–3 coat systems, clear or colored.",
      bullets: [
        "Seamless, non-porous, resists liquids and stains",
        "Smooth or anti-slip, UV-stable polyurethane or polyaspartic topcoat",
        "Epoxy coving at the wall-floor joint for easy sanitizing",
      ],
    },
    {
      key: "coatings" as const,
      name: "Industrial Coatings",
      line: "Heavy-duty systems for kitchens, freezers and production floors.",
      bullets: [
        "Ucrete PU cement (4–6 mm): food-grade, HACCP, -40°C to 150°C (-40°F to 302°F)",
        "Polyaspartic: fast cure, resists bacteria, fungus and stains",
        "Polyurea: impact, puncture and abrasion resistance",
      ],
    },
  ],

  industries: [
    {
      key: "warehouses" as const,
      name: "Warehouses & Industrial",
      bullets: [
        "Polished concrete or epoxy built for heavy traffic",
        "Dust-free, low-maintenance surface",
        // [confirm] forklift traffic & safety line striping — add here once confirmed
      ],
    },
    {
      key: "schools" as const,
      name: "Schools",
      bullets: [
        "Classrooms, cafeterias, gyms, labs, locker rooms and more",
        "Anti-slip and dust-free — better for students with asthma or allergies",
        "School colors or logo built in, installed around your calendar",
      ],
    },
    {
      key: "healthcare" as const,
      name: "Hospitals & Healthcare", // [confirm] with client — not on current site
      bullets: [
        "Seamless, non-porous floors that are easy to sanitize",
        "Epoxy coving at the wall-floor joint",
        "Low-odor systems",
      ],
    },
    {
      key: "foodService" as const,
      name: "Food Courts & Food Service",
      bullets: [
        "Ucrete PU cement for kitchens, cool rooms and freezers",
        "Epoxy coving for easy sanitizing",
        "Slip-resistant and easy to clean",
      ],
    },
  ],
  alsoServing: "Also: hotels, locker rooms, showrooms.",

  why: [
    "Public-works ready: DIR-registered for prevailing-wage projects", // [confirm certified payroll]
    "Proper diamond-grind prep, so coatings bond and floors last",
    "Food-grade, temperature-resistant systems for kitchens and freezers",
    "Installs scheduled around school calendars and business hours",
  ],

  process: [
    { title: "Free site assessment", text: "We inspect the slab and measure the space." },
    { title: "Detailed quote", text: "A clear scope: system, finish level and price." },
    { title: "Scheduled install", text: "Planned around your operations." },
    { title: "Final walkthrough", text: "We review the finished floor with you." },
  ],

  testimonials: [
    { name: "REPLACE WITH REAL REVIEW", role: "Role", facility: "Facility type", quote: "REPLACE WITH REAL REVIEW — 2–3 line quote from a real client, used with permission." },
    { name: "REPLACE WITH REAL REVIEW", role: "Role", facility: "Facility type", quote: "REPLACE WITH REAL REVIEW — 2–3 line quote from a real client, used with permission." },
    { name: "REPLACE WITH REAL REVIEW", role: "Role", facility: "Facility type", quote: "REPLACE WITH REAL REVIEW — 2–3 line quote from a real client, used with permission." },
  ],

  facilityTypes: ["Warehouse", "School", "Hospital-Healthcare", "Food Service", "Other"],
  serviceOptions: ["Polishing", "Epoxy", "Coatings", "Not sure"],
} as const;

export const dirLabel = site.dirNumber ? `#${site.dirNumber}` : "#[DIR number pending]";

export const faqs: { q: string; a: string }[] = [
  {
    q: "Are you DIR-registered for public school projects?",
    a: `Yes. We're DIR-registered for public works, ${dirLabel}.`,
  },
  {
    q: "Polished concrete vs epoxy: which is right for my facility?",
    a: "Polished concrete reuses your slab and suits warehouses, retail and schools. Epoxy adds a seamless, non-porous surface for wet or sanitary areas.",
  },
  {
    q: "Do you have food-grade flooring for kitchens and food courts?",
    a: "Yes. Ucrete PU cement meets HACCP standards and handles -40°C to 150°C, from freezers to ovens.",
  },
  {
    q: "Are the floors slip-resistant?",
    a: "Yes. Anti-slip textures and quartz broadcast are available.",
  },
  {
    q: "Can you work around our schedule?",
    a: "Yes. Installs are planned around school calendars and business hours.",
  },
  {
    q: "How fast can we reopen?",
    a: "It depends on the system. PU cement is low-odor and non-tainting, and polyaspartic cures fast.",
  },
  {
    q: "How is pricing determined?",
    a: "By square footage, slab condition and system or finish level. The site assessment and quote are free.",
  },
];

export const metaDescription = `Polished concrete, epoxy and industrial floor coatings for warehouses, schools, healthcare and food service across ${site.serviceArea}. Free quotes.`;

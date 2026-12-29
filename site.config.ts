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

/** Client project photos (from the client's own website), resized and stripped of metadata, in /public/images. */
const photo = (file: string, width: number, height: number, alt: string): ImageAsset => ({
  src: `/images/${file}.jpg`,
  width,
  height,
  alt,
});

/**
 * Mount path when the app runs under a path of the main domain (Webflow Cloud), e.g. "/commercial-flooring".
 * Set NEXT_PUBLIC_BASE_PATH in the Webflow Cloud environment to the mount path. Empty locally and on Vercel.
 * Next.js prefixes <Link>, next/image and redirect() by itself; plain <a href>, <form action> and fetch() need this.
 */
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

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
  googleReviewCount: 278,
  commercialWarranty: "", // {{COMMERCIAL_WARRANTY}} — hidden if empty
  googleReviewsUrl: "https://maps.app.goo.gl/i49VZU9kyQJDNoTb6",

  // ---------- Brand ----------
  brandAccent: "#1D4ED8", // {{BRAND_ACCENT}} (buttons only)
  logo: photo("logo", 800, 173, "Cisneros Decorative Concrete"),

  // ---------- Site / SEO ----------
  siteUrl: "https://www.cisneroscustomcoatings.com", // production domain
  noindex: true, // keep true until launch is approved
  route: basePath, // the page is the app root; the mount path supplies "/commercial-flooring"
  title:
    "Commercial Epoxy, Concrete Polishing & Coatings | Cisneros Decorative Concrete",
  privacyLastUpdated: "December 9, 2026",

  // ---------- Tracking ----------
  gtmId: "", // {{GTM_ID}} — GTM is not loaded until set (e.g. "GTM-XXXXXXX")

  // ---------- Images (client project photos in /public/images; alt text never names a city) ----------
  images: {
    hero: photo("hero-industrial", 1600, 1200, "Bright industrial facility with a seamless light grey epoxy floor"),
    services: {
      polishing: photo("svc-polished-carwash", 1600, 1200, "Dark polished concrete floor in a commercial customer area"),
      epoxy: photo("svc-epoxy-warehouse", 800, 1066, "Glossy grey epoxy floor in a warehouse"),
      coatings: photo("svc-coatings-industrial", 800, 1066, "Light grey industrial floor coating in a metal building"),
    },
    industries: {
      warehouses: photo("ind-warehouse", 1024, 768, "Warehouse with a fog grey solid-color epoxy floor"),
      schools: photo("ind-school-auditorium", 1600, 1200, "School auditorium with a new coated concrete floor"),
      healthcare: photo("ind-healthcare-clinic", 1024, 768, "Eye care clinic with a seamless medium grey floor"),
      foodService: photo("ind-food-kitchen", 1200, 1600, "Commercial kitchen with a charcoal food-grade floor and coved walls"),
    },
    // Numbered project grid (real jobs; the client site has no before/after pairs)
    work: [
      { img: photo("work-veterinary", 1600, 1200, "Animal hospital treatment area with an epoxy flake floor"), caption: "Animal hospital — epoxy flake floor" },
      { img: photo("work-laboratory", 1024, 768, "Laboratory with a brown epoxy flake floor"), caption: "Laboratory — epoxy flake floor" },
      { img: photo("work-kitchen-flake", 768, 1024, "Commercial kitchen with a grey epoxy flake floor"), caption: "Commercial kitchen — flake floor" },
      { img: photo("work-polished-industrial", 800, 599, "Large industrial building with a glossy concrete floor"), caption: "Industrial building — concrete coating" },
      { img: photo("work-shop-grey", 900, 1200, "Shop with a whisper grey solid epoxy floor"), caption: "Shop — solid grey epoxy" },
      { img: photo("work-resurfacing", 800, 1066, "Empty commercial space after concrete floor resurfacing"), caption: "Commercial space — resurfacing" },
    ],
    // Photo/text split sections
    operations: photo("split-operations-shop", 800, 1066, "Service workshop with a glossy blue epoxy floor"),
    heavyTraffic: photo("split-heavy-traffic-service", 1024, 768, "Vehicle service shop with a grey epoxy flake floor"),
    publicWorks: photo("split-public-school", 1600, 1200, "School room with a bright white seamless floor"),
  },

  // ---------- Layout sections (structure modeled on the reference page; copy from CLIENT FACTS only) ----------
  quoteBand: {
    heading: "Get a Free Site Assessment & Quote",
    sub: "Tell us about your facility and we'll follow up about your project.",
    closingHeading: "Ready to Price Your Floor?",
    closingSub: "Free site assessment. Pricing based on square footage, slab condition and system.",
  },

  nav: [
    { label: "Services", href: "#services" },
    { label: "Industries", href: "#industries" },
    { label: "Projects", href: "#projects" },
    { label: "Process", href: "#process" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],

  // Stats bar under the hero
  stats: [
    { value: "500+", label: "Commercial & public projects", icon: "building" as const },
    { value: "15+", label: "Years installing floors", icon: "clock" as const },
    { value: "4.9", label: "Google rating", icon: "star" as const },
    { value: "DIR", label: "Registered for public works", icon: "shield" as const },
  ],

  whyChoose: [
    { title: "DIR-Registered for Public Works", text: "Ready for public school and prevailing-wage projects." }, // [confirm certified payroll]
    { title: "Licensed & Insured", text: "CA Lic. #1027106. BBB listed." },
    { title: "Proper Diamond-Grind Prep", text: "Coatings bond to clean, open concrete, so floors last." },
    { title: "Food-Grade Systems", text: "Ucrete PU cement meets HACCP standards and handles -40°C to 150°C." },
    { title: "Scheduled Around You", text: "Installs planned around school calendars and business hours." },
  ],

  ctaBand: {
    heading: "Need a floor that keeps up with your facility?",
    sub: "Free site assessment and a written quote. Concrete polishing, epoxy flooring and industrial coatings.",
  },

  gallery: {
    eyebrow: "More of our work",
    heading: "Floors Built for Real Facilities",
    slides: [
      { img: photo("gal-hangar", 1200, 1600, "Aircraft hangar with a glossy grey epoxy floor"), caption: "Aircraft hangar — epoxy" },
      { img: photo("gal-warehouse-grey", 1200, 900, "Warehouse with racking and a light grey epoxy floor"), caption: "Warehouse — grey epoxy" },
      { img: photo("gal-laundromat-polished", 1200, 1600, "Laundromat with a polished concrete floor"), caption: "Laundromat — polished concrete" },
      { img: photo("gal-auditorium", 1600, 1200, "School auditorium aisle with a new coated floor"), caption: "School auditorium — coating" },
      { img: photo("gal-food-grade", 800, 600, "Food prep room with a food-grade flake floor and cove base"), caption: "Food service — food-grade floor" },
      { img: photo("gal-school-corridor", 800, 600, "Large school room with a stained, sealed concrete floor"), caption: "School — sealed concrete" },
    ],
  },

  areas: {
    heading: "Areas We Serve",
    sub: "Commercial flooring for facilities across Central California",
  },

  problemSolution: {
    eyebrow: "Why commercial floors fail",
    heading: "Common Floor Problems — And What We Install Instead",
    problems: [
      "Bare concrete that dusts and stains",
      "Joints and seams that trap dirt and bacteria",
      "Surfaces that get slippery when wet",
      "Coatings that fail under impact, chemicals or thermal shock",
      "Long shutdowns to install or cure",
    ],
    solutions: [
      "Diamond-ground prep and densified, polished concrete that stops dusting",
      "Seamless, non-porous epoxy with coving at the wall-floor joint",
      "Anti-slip textures and quartz broadcast",
      "Ucrete PU cement rated -40°C to 150°C; polyurea for impact and abrasion",
      "Installs scheduled around your hours; fast-cure and low-odor systems",
    ],
  },

  operationsSplit: {
    eyebrow: "Scheduling",
    heading: "Installed Around Your Operation",
    bullets: [
      "Installs planned around school calendars and business hours",
      "Polyaspartic systems cure fast",
      "Ucrete PU cement is low-odor and non-tainting, so food areas reopen fast",
      "Free site assessment before anything is scheduled",
    ],
  },

  heavyTrafficSplit: {
    eyebrow: "Built to last",
    heading: "Floors Built for Heavy Traffic",
    bullets: [
      "Seamless, non-porous surfaces that resist liquids and stains",
      "Polyurea and Ucrete PU cement for impact, abrasion and chemicals",
      "Anti-slip textures and quartz broadcast for wet areas",
      "Epoxy coving at the wall-floor joint for easy sanitizing",
    ],
  },

  publicWorksSplit: {
    eyebrow: "Schools & public works",
    heading: "Ready for Public School Projects",
    bullets: [
      "DIR-registered for public works", // [confirm certified payroll / prevailing wage]
      "CA Lic. #1027106 · Licensed & insured",
      "Anti-slip, dust-free floors for classrooms, gyms and cafeterias",
      "School colors or logo built into the floor",
      "Work scheduled around the school calendar",
    ],
  },

  processBanner: "Every project starts with a free site assessment and quote.",

  cost: {
    eyebrow: "Pricing",
    heading: "What Does a Commercial Floor Cost?",
    sub: "Every floor is priced from a free site assessment. Three things set the number:",
    factors: [
      { title: "Square footage", text: "The size of the area to be finished." },
      { title: "Slab condition", text: "Cracks, damage and prep needed before the system goes down." },
      { title: "System & finish", text: "Polished level, epoxy build or industrial coating." },
    ],
  },

  // ---------- Copy ----------
  hero: {
    eyebrow: "Commercial & Industrial Flooring · Central California",
    h1: "Commercial Floors Starting from $3 Sqft — Polished Concrete, Epoxy & Industrial Coatings",
    sub: "",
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
  alsoServing: "Also serving hotels, locker rooms and showrooms.",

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

  googleReviews: [
    {
      name: "David Searcy",
      time: "10 months ago",
      quote:
        "If you're looking for a reliable and professional company for your garage project or a larger project like an office, this is the place to go. They handled my office building project with utmost care and attention to detail. Competitive pricing and top-notch quality.",
    },
    {
      name: "Ton Dar",
      time: "4 weeks ago",
      quote:
        "We absolutely love how our garage floor turned out! It looks beautiful, and it completely transformed the space. The team was wonderful to work with and genuinely cared about making sure we were happy. We would definitely recommend them!",
    },
    {
      name: "Marc Obenshain",
      time: "2 months ago",
      quote:
        "The Cisneros crew did an awesome job on my garage floor! It was ground, coated with a polyaspartic material, then sanded and coated with polyurethane. The floor is beautiful, the price was very competitive, and they left the site perfectly clean.",
    },
    {
      name: "Elizabeth Garza",
      time: "2 months ago",
      quote:
        "Thank you Luis and your team for transforming our old pool deck from old and ugly to new and beautiful. You and your team worked a miracle in just 2 days. I highly recommend Cisneros Decorative Concrete.",
    },
    {
      name: "Marcus Escobedo",
      time: "8 months ago",
      quote:
        "Everything and personnel were 100% efficient and customer-based from the start. The owner contacted me right away, worked with my schedule, and the job was done in a day. My floors came out better than I expected.",
    },
    {
      name: "Stacie Haskill",
      time: "4 months ago",
      quote:
        "Luis was very responsive and within 2 days was at our house, on time, and very easy to work with. Ryan and the team were very knowledgeable and worked quickly. I would absolutely recommend them for your cement needs.",
    },
    {
      name: "Johanna Wheeler",
      time: "a year ago",
      quote:
        "I would definitely recommend Cisneros Decorative Concrete for any decorative flooring project! Ryan stood out with his knowledge, prices were reasonable, and the crew turned our ugly stained concrete into a beautiful piece of work!",
    },
    {
      name: "Marybeth Garrison",
      time: "a year ago",
      quote:
        "The team at Cisneros Decorative Concrete were excellent communicators, plus they were on time to both start and finish the project. They were friendly, knowledgeable, skilled and I am so happy with the finished project!",
    },
    {
      name: "Robert Garza",
      time: "2 months ago",
      quote:
        "Excellent service and friendly staff. Luis was exceptional to work with. We love our new pool deck and we are thinking about having more work done to the front entrance of our house.",
    },
    {
      name: "Andrew P.",
      time: "2 years ago",
      quote:
        "Luis was quick and responsive to all of my questions and needs. Very professional and competitive in pricing. They were on time, completed in no time, and it looks amazing! People are already giving big compliments.",
    },
  ],

  testimonials: [
    {
      name: "David Searcy",
      role: "Google Review",
      facility: "Office Building",
      quote:
        "They handled my office building project with utmost care and attention to detail. The pricing was competitive, and the quality of work was top-notch.",
    },
    {
      name: "Marc Obenshain",
      role: "Google Review",
      facility: "Polyaspartic Floor",
      quote:
        "The Cisneros crew did an awesome job! Ground, coated with polyaspartic, sanded and coated with polyurethane. Competitive price and left the site perfectly clean.",
    },
    {
      name: "Marcus Escobedo",
      role: "Google Review",
      facility: "Epoxy Flake Floor",
      quote:
        "100% efficient and customer-based from the start. Worked with my schedule, finished on time, and the floors came out better than I expected.",
    },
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

export type Project = {
  slug: string;
  name: string;
  phase: string;
  status: string;
  availability: "available" | "completed";
  location: string;
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  summary: string;
  description: string;
  features: string[];
  nearby?: string[];
  price?: string;
  pricePerSqFt?: number;
  priceNote?: string;
  plotSizes?: { width: number; depth: number }[];
  layoutPlan?: string;
  video?: { src: string; uploadDate: string; duration: string };
  seoTitle: string;
  seoDescription: string;
};

export const company = {
  name: "Mysore Apt Realty & Infra Projects Pvt Ltd",
  shortName: "Mysore Apt Realty",
  tagline: "Building Tomorrow's Communities, Today.",
  domain: "www.aptrealtyindia.com",
  email: "mailbhashyam@gmail.com",
  phone: "+919845120271",
  phoneDisplay: "+91 98451 20271",
  secondaryPhone: "+919845241555",
  secondaryPhoneDisplay: "+91 98452 41555",
  whatsapp: "919845120271",
  address: "CH16, 4th Main, 5th Cross, Saraswathipuram, Mysuru, Karnataka 570009",
  hours: "Monday–Saturday, 9:00 am–6:00 pm",
  maps: "https://www.google.com/maps/search/?api=1&query=Saraswathipuram+Mysuru+570009",
  social: [
    { name: "Instagram", url: "https://www.instagram.com/mysoreaptrealtyinfraprojects/" },
    { name: "Facebook", url: "https://www.facebook.com/people/Mysore-Apt-Realty-Infra-Projects-Pvt-Ltd/61597270642295/" },
  ],
};

export const mysoreKeywords = [
  // Plot sizes people search for; not a statement of current stock.
  "30x40 sites in Mysore",
  "30*40 sites in Mysore",
  "30x40 site for sale in Mysuru",
  "30x40 plots in Mysore",
  "30x50 sites in Mysore",
  "30x50 plots in Mysuru",
  "40x60 sites in Mysore",
  "40x60 plots in Mysuru",
  "20x30 sites in Mysore",
  "1200 sq ft plots in Mysore",
  "1500 sq ft plots in Mysore",
  "2400 sq ft sites in Mysore",
  // Property type, approvals and location.
  "sites for sale in Mysore",
  "sites for sale in Mysuru",
  "plots for sale in Mysore",
  "plots for sale in Mysuru",
  "residential plots in Mysore",
  "residential plots in Mysuru",
  "residential sites in Mysuru",
  "house sites in Mysore",
  "villa plots in Mysore",
  "villa plots in Mysuru",
  "gated community plots in Mysore",
  "buy a plot in Mysore",
  "buy a site in Mysuru",
  "land for sale in Mysore",
  "open plots in Mysore",
  "premium plots in Mysore",
  "new layouts in Mysore",
  "clear title plots in Mysore",
  "DTCP approved plots in Mysore",
  "DTCP approved layout in Mysuru",
  "GMCC plots in Mysore",
  "Greater Mysuru City Corporation plots",
  "investment plots in Mysore",
  "plot price per sq ft in Mysore",
  "plots near Mysore Airport",
  "plots near Mysuru Airport",
  "plots near Mysore Ring Road",
  "plots in Hebbya Mysore",
  "sites in Kadakola Mysore",
  "plots in south Mysore",
  "real estate in Mysore",
  "real estate in Mysuru",
  "property for sale in Mysore",
  "real estate developers in Mysore",
  "container homes in Mysore",
  "Madhubana Hebbya",
  "Madhubana Phase 3 Serenity",
  "Mysore Apt Realty",
];

export const home = {
  eyebrow: "Madhubana · Hebbya, Mysuru",
  headline: "Own a piece of Mysuru’s future.",
  intro:
    "Residential and villa plots in Mysore, at Hebbya inside the Greater Mysuru boundary. A short drive from Mysuru Airport and the Ring Road, for a home or a clear-title holding.",
};

export const stats = [
  { value: "5 min", label: "from Mysuru Airport" },
  { value: "10 min", label: "from Ring Road" },
  { value: "2025", label: "established in Mysuru" },
];

export const locationFacts = [
  {
    title: "Airport",
    text: "Mysuru Airport is about five minutes from Madhubana.",
  },
  {
    title: "Ring Road",
    text: "The Ring Road is about ten minutes away, towards the city.",
  },
  {
    title: "Education",
    text: "NIE University and Sheshadripuram Engineering College are nearby, with 30+ schools and colleges around Kadakola.",
  },
  {
    title: "Employment",
    text: "Kadakola’s industrial belt includes Autoliv, Indian Oil, ITC, SKF, United Breweries and Container Corporation of India.",
  },
];

export const about = {
  eyebrow: "The company",
  headline: "Good land. A long view.",
  paragraphs: [
    "Mysore Apt Realty & Infra Projects Pvt Ltd develops residential land in Mysuru. A plot here is the start of a house and a street, so the work is layout, title and infrastructure — not a brochure promise.",
    "The company was founded in Mysuru in 2025. The directors bring separate careers of more than 30 years each, across technology, land development and infrastructure.",
  ],
};

export const directors = [
  {
    name: "Srinivas Bhashyam",
    role: "Director",
    experience: "31 years",
    bio: "Sixteen years in information technology and fifteen years in land development and infrastructure. He has sold more than 3,500 sites over his career.",
  },
  {
    name: "Chandrashekar Sharma",
    role: "Director",
    experience: "30+ years",
    bio: "Infrastructure, product solutions and projects across industrial, commercial and residential work.",
  },
];

export const gmcc = {
  eyebrow: "Greater Mysuru",
  headline: "Inside the expanded city.",
  lede: "GMCC — the Greater Mysuru City Corporation — is the widened municipal boundary of Mysuru. Peripheral places such as Kadakola and Hebbya sit inside that boundary.",
  body: "The expansion is meant to bring surrounding areas under city administration: roads, water, sanitation and planned growth, rather than leaving them outside the old municipal line. Madhubana is marketed within these GMCC limits. Confirm the current ward, approvals and civic status for the specific survey numbers before you buy.",
  points: [
    "Hebbya and Kadakola fall in the expanded Mysuru boundary described by the project team.",
    "City-limit location is the practical point: access to planned roads and civic services as the periphery develops.",
    "The airport and Ring Road are the two distances buyers usually check first.",
    "Industry and colleges around Kadakola are why this corridor is drawing residents, not a slogan on a poster.",
  ],
};

export const projects: Project[] = [
  {
    slug: "madhubana-phase-3-serenity",
    name: "Madhubana Phase 3 — Serenity",
    phase: "Phase 3",
    status: "Ongoing",
    availability: "available",
    location: "Hebbya, Mysuru",
    image: "/media/phase-3.jpg",
    imageAlt: "Internal road with young trees and landscaped verges at Madhubana Phase 3",
    summary:
      "A gated community of villa plots at Hebbya, with concrete roads, underground power and a sewage treatment plant.",
    description:
      "Phase 3 is the new Madhubana release: villa plots in a gated layout at Hebbya. The plan pairs a quiet residential setting with the services a plot needs before construction starts — roads, power, water and sewage.",
    features: [
      "Gated community of villa plots",
      "30×40 ft, 30×50 ft and 40×60 ft plot sizes",
      "Concrete internal roads",
      "Underground electrical cabling",
      "Overhead water tanks and UPVC water lines",
      "Sewage treatment plant",
      "Electrical feeder pillar boxes",
    ],
    nearby: [
      "Mysuru Airport · about 5 minutes",
      "Ring Road · about 10 minutes",
      "United Breweries",
      "Autoliv India",
      "Aunde Boshoku",
    ],
    price: "₹2,650 per sq. ft.",
    pricePerSqFt: 2650,
    priceNote:
      "Rate printed in the project brochure. Ask the team for the current price, which plots are available and terms.",
    plotSizes: [
      { width: 30, depth: 40 },
      { width: 30, depth: 50 },
      { width: 40, depth: 60 },
    ],
    video: {
      src: "/media/site-film.mp4",
      // When the film first went live on the site.
      uploadDate: "2026-12-08T17:46:00+05:30",
      duration: "PT55S",
    },
    seoTitle: "Madhubana Phase 3 Serenity | Villa Plots in Hebbya, Mysore",
    seoDescription:
      "Gated 30x40, 30x50 and 40x60 ft villa plots for sale at Madhubana Phase 3, Hebbya, Mysore. Near Mysuru Airport and Ring Road, with concrete roads.",
  },
  {
    slug: "madhubana-phase-2",
    name: "Madhubana Phase 2",
    phase: "Phase 2",
    status: "Sold out",
    availability: "completed",
    location: "Hebbya, Mysuru",
    image: "/media/phase-2.jpg",
    imageAlt: "Aerial view of Madhubana Phase 2 at Hebbya, with paved roads and marked plots",
    summary:
      "Residential plots at Hebbya with a DTCP-approved layout. This phase is sold out.",
    description:
      "Phase 2 at Hebbya is sold out. It was a DTCP-approved layout in the Greater Mysuru City Corporation area, with parks, avenue planting, underground drainage and 30 ft and 40 ft roads. The sanctioned plan is still here if you want to see how the layout was drawn.",
    features: [
      "Clear-title plots",
      "Mostly 30×40 ft and 30×50 ft sites",
      "DTCP-approved layout",
      "Greater Mysuru City Corporation area",
      "Parks and avenue trees",
      "40 ft and 30 ft roads",
      "Underground drainage",
    ],
    nearby: [
      "Mysuru Airport · about 5 minutes",
      "Ring Road · about 10 minutes",
      "NIE University",
      "Sheshadripuram Engineering College",
      "Kadakola industrial area",
    ],
    // From the sanctioned plan: 9.14 × 12.20 m and 9.14 × 15.24 m.
    plotSizes: [
      { width: 30, depth: 40 },
      { width: 30, depth: 50 },
    ],
    layoutPlan: "/media/phase-2-layout.png",
    seoTitle: "Madhubana Phase 2 | Residential Plots in Hebbya, Mysore",
    seoDescription:
      "Madhubana Phase 2 at Hebbya, Mysore is sold out. DTCP-approved residential plots near Mysuru Airport, Ring Road and Kadakola.",
  },
  {
    slug: "madhubana-phase-1",
    name: "Madhubana Phase 1",
    phase: "Phase 1",
    status: "Sold out",
    availability: "completed",
    location: "Hebbya, Mysuru",
    image: "/media/phase-1.jpg",
    imageAlt: "Paved road, fencing and planted verge at the delivered Madhubana Phase 1 layout",
    summary: "The first Madhubana layout at Hebbya. Delivered, and sold out.",
    description:
      "Phase 1 is the completed Madhubana layout at Hebbya. It is the project the later phases follow: a DTCP-approved residential layout that has already been handed to buyers.",
    features: ["Delivered to buyers", "DTCP approved", "Layout amenities in place", "Fully sold"],
    nearby: ["Hebbya, Mysuru", "Greater Mysuru City Corporation area"],
    seoTitle: "Madhubana Phase 1 | Completed Residential Layout in Mysore",
    seoDescription:
      "Madhubana Phase 1 at Hebbya, Mysuru is a completed, sold-out residential layout in Mysore with DTCP approval.",
  },
  {
    slug: "container-homes",
    name: "Container homes",
    phase: "On your plot",
    status: "New offering",
    availability: "available",
    location: "Build on your plot",
    image: "/media/container-home.jpg",
    imageAlt: "Concept rendering of a container home and garden by Mysore Apt Realty",
    summary:
      "A compact home built on a plot you already own. Quick to put up, with water, sewage and Wi-Fi-ready points.",
    description:
      "Container homes are a separate offer from the plots: a small modern house for land you already hold. The picture is a concept of the finished home, not a completed house at Hebbya. Specification, timeline and what the price includes are confirmed with the team.",
    features: [
      "Designed for an existing plot",
      "Shorter construction time than a conventional house",
      "Water and sewage connection",
      "Wi-Fi-ready infrastructure",
    ],
    price: "₹5–8 lakhs",
    priceNote: "Indicative range. Confirm the size, specification and inclusions before you decide.",
    seoTitle: "Container Homes in Mysore | Mysore Apt Realty",
    seoDescription:
      "Container homes for plots in Mysore and Mysuru, from Mysore Apt Realty. Indicative range ₹5–8 lakhs. Water, sewage and Wi-Fi-ready points.",
  },
];

function assertContent() {
  const slugs = new Set<string>();
  for (const project of projects) {
    if (!project.slug || slugs.has(project.slug)) {
      throw new Error(`Bad project slug: ${project.slug}`);
    }
    slugs.add(project.slug);
    if (!project.name || !project.image || !project.summary || !project.seoTitle) {
      throw new Error(`Incomplete project: ${project.slug}`);
    }
  }
  if (!company.phone.startsWith("+") || company.whatsapp.length < 10) {
    throw new Error("Company phone is not dialable");
  }
}

assertContent();

export function projectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

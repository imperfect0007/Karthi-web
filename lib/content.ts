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
  priceNote?: string;
  layoutPlan?: string;
  video?: string;
  seoTitle: string;
  seoDescription: string;
};

export const company = {
  name: "Mysore Apt Realty & Infra Projects Pvt Ltd",
  shortName: "Mysore Apt Realty",
  tagline: "Building Tomorrow's Communities, Today.",
  domain: "aptrealtyindia.com",
  email: "mailbhashyam@gmail.com",
  phone: "+919845120271",
  phoneDisplay: "+91 98451 20271",
  secondaryPhone: "+919845241555",
  secondaryPhoneDisplay: "+91 98452 41555",
  whatsapp: "919845120271",
  address: "CH16, 4th Main, 5th Cross, Saraswathipuram, Mysuru, Karnataka 570009",
  hours: "Monday–Saturday, 9:00 am–6:00 pm",
  maps: "https://www.google.com/maps/search/?api=1&query=Saraswathipuram+Mysuru+570009",
};

export const home = {
  eyebrow: "Madhubana · Hebya, Mysuru",
  headline: "Own a piece of Mysuru’s future.",
  intro:
    "Residential plots at Hebya, inside the Greater Mysuru boundary. A short drive from the airport and Ring Road, planned for people who want to build a home or hold land with a clear title.",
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
    bio: "Sixteen years in information technology and fifteen years in land development and infrastructure.",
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
  lede: "GMCC — the Greater Mysuru City Corporation — is the widened municipal boundary of Mysuru. Peripheral places such as Kadakola and Hebya sit inside that boundary.",
  body: "The expansion is meant to bring surrounding areas under city administration: roads, water, sanitation and planned growth, rather than leaving them outside the old municipal line. Madhubana is marketed within these GMCC limits. Confirm the current ward, approvals and civic status for the specific survey numbers before you buy.",
  points: [
    "Hebya and Kadakola fall in the expanded Mysuru boundary described by the project team.",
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
    status: "Now introducing",
    availability: "available",
    location: "Hebya, Mysuru",
    image: "/media/phase-3.jpg",
    imageAlt: "Internal road with young trees and landscaped verges at Madhubana Phase 3",
    summary:
      "A gated community of villa plots at Hebya, with concrete roads, underground power and a sewage treatment plant.",
    description:
      "Phase 3 is the new Madhubana release: villa plots in a gated layout at Hebya. The plan pairs a quiet residential setting with the services a plot needs before construction starts — roads, power, water and sewage.",
    features: [
      "Gated community of villa plots",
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
    priceNote:
      "Rate printed in the project brochure. Ask the team for the current price, available plot sizes and terms.",
    video: "/media/site-film.mp4",
    seoTitle: "Madhubana Phase 3 Serenity | Villa plots in Hebya",
    seoDescription:
      "Gated villa plots at Madhubana Phase 3, Hebya, Mysuru, with concrete roads, underground power, water lines and a sewage treatment plant.",
  },
  {
    slug: "madhubana-phase-2",
    name: "Madhubana Phase 2",
    phase: "Phase 2",
    status: "Now selling",
    availability: "available",
    location: "Hebya, Mysuru",
    image: "/media/phase-2-layout.png",
    imageAlt: "Sanctioned layout drawing for Madhubana Phase 2 at Hebya",
    imageFit: "contain",
    summary:
      "Residential plots at Hebya with a DTCP-approved layout, clear title, and 30 ft and 40 ft roads.",
    description:
      "Phase 2 is the current plotted development at Hebya. The layout sits in the Greater Mysuru City Corporation area, with parks, avenue planting, underground drainage and a sanctioned plan you can read before you visit.",
    features: [
      "Clear-title plots",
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
    layoutPlan: "/media/phase-2-layout.png",
    seoTitle: "Madhubana Phase 2 | Residential plots in Hebya",
    seoDescription:
      "DTCP-approved residential plots at Madhubana Phase 2, Hebya, Mysuru, near the airport, Ring Road and Kadakola.",
  },
  {
    slug: "madhubana-phase-1",
    name: "Madhubana Phase 1",
    phase: "Phase 1",
    status: "Completed · Sold out",
    availability: "completed",
    location: "Hebya, Mysuru",
    image: "/media/phase-1.jpg",
    imageAlt: "Paved road, fencing and planted verge at the delivered Madhubana Phase 1 layout",
    summary: "The first Madhubana layout at Hebya. Delivered, and sold out.",
    description:
      "Phase 1 is the completed Madhubana layout at Hebya. It is the project the later phases follow: a DTCP-approved residential layout that has already been handed to buyers.",
    features: ["Delivered to buyers", "DTCP approved", "Layout amenities in place", "Fully sold"],
    nearby: ["Hebya, Mysuru", "Greater Mysuru City Corporation area"],
    seoTitle: "Madhubana Phase 1 | Completed layout in Hebya",
    seoDescription:
      "Madhubana Phase 1 at Hebya, Mysuru is a completed, sold-out residential layout with DTCP approval.",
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
      "Container homes are a separate offer from the plots: a small modern house for land you already hold. The picture is a concept of the finished home, not a completed house at Hebya. Specification, timeline and what the price includes are confirmed with the team.",
    features: [
      "Designed for an existing plot",
      "Shorter construction time than a conventional house",
      "Water and sewage connection",
      "Wi-Fi-ready infrastructure",
    ],
    price: "₹5–8 lakhs",
    priceNote: "Indicative range. Confirm the size, specification and inclusions before you decide.",
    seoTitle: "Container homes | Mysore Apt Realty",
    seoDescription:
      "Container homes for your own plot, from Mysore Apt Realty in Mysuru. Indicative range ₹5–8 lakhs.",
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

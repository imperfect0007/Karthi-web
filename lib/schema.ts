import type { Post } from "@/lib/blog";
import { company, directors, mysoreKeywords, projects, type Project } from "@/lib/content";

export const origin = `https://${company.domain}`;
const orgId = `${origin}/#realty`;
const websiteId = `${origin}/#website`;

const address = {
  "@type": "PostalAddress",
  streetAddress: "Ground Floor, Prashanth Plaza, 4th Main Road, Saraswathipuram",
  addressLocality: "Mysuru",
  addressRegion: "Karnataka",
  postalCode: "570009",
  addressCountry: "IN",
};

const areaServed = [
  { "@type": "City", name: "Mysuru", alternateName: "Mysore" },
  { "@type": "AdministrativeArea", name: "Hebbya", alternateName: "Hebya" },
  { "@type": "AdministrativeArea", name: "Kadakola" },
  { "@type": "State", name: "Karnataka" },
];

function abs(path: string) {
  return path.startsWith("http") ? path : `${origin}${path}`;
}

export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["RealEstateAgent", "LocalBusiness"],
        "@id": orgId,
        name: company.name,
        alternateName: ["Mysore Apt Realty", "Mysore APT Realty", "APT Realty"],
        url: origin,
        logo: {
          "@type": "ImageObject",
          url: `${origin}/favicon.png`,
        },
        image: `${origin}/media/phase-3.jpg`,
        telephone: company.phone,
        email: company.email,
        priceRange: "₹₹",
        currenciesAccepted: "INR",
        address,
        hasMap: company.maps,
        sameAs: company.social.map((profile) => profile.url),
        areaServed,
        keywords: mysoreKeywords.join(", "),
        knowsAbout: [
          "Residential plots and house sites in Mysore",
          "30x40 sites in Mysore",
          "30x50 sites in Mysore",
          "40x60 sites in Mysore",
          "Villa plots in Mysuru",
          "Gated community layouts",
          "DTCP approved layouts in Mysore",
          "Greater Mysuru City Corporation plots",
          "Plots in Hebbya and Kadakola",
          "Plots near Mysuru Airport and Ring Road",
          "Container homes in Mysore",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          "@id": `${origin}/#plots`,
          name: "Buy residential and villa plots in Mysore",
          itemListElement: [
            "Buy a plot in Mysore",
            "Buy a plot in Mysuru",
            "Residential plots in Mysore",
            "Villa plots in Mysuru",
            "Plots for sale in Hebbya, Mysore",
            "Plots near Mysuru Airport",
            "Plots near Mysore Ring Road",
            "GMCC plots in Mysore",
            "DTCP approved plots in Mysore",
          ].map((name) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name,
              serviceType: "Residential plot sales",
              areaServed: "Mysuru",
              provider: { "@id": orgId },
            },
            areaServed: "Mysuru",
            seller: { "@id": orgId },
          })),
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:30",
          closes: "19:00",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: company.phone,
            contactType: "sales",
            areaServed: "IN",
            availableLanguage: ["English", "Kannada"],
          },
          {
            "@type": "ContactPoint",
            telephone: company.secondaryPhone,
            contactType: "sales",
            areaServed: "IN",
            availableLanguage: ["English", "Kannada"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: origin,
        name: company.shortName,
        alternateName: "Mysore Apt Realty",
        description: company.tagline,
        keywords: mysoreKeywords.join(", "),
        inLanguage: "en-IN",
        publisher: { "@id": orgId },
        about: { "@id": `${origin}/#madhubana` },
      },
      {
        "@type": "Place",
        "@id": `${origin}/#madhubana`,
        name: "Madhubana, Hebbya",
        description: "Residential and villa plots at Hebbya, Mysuru, near the airport and Ring Road.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hebbya",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        containedInPlace: { "@type": "City", name: "Mysuru", alternateName: "Mysore" },
      },
    ],
  };
}

export function pageGraph({
  path,
  title,
  description,
  image = "/media/phase-3.jpg",
  type = "WebPage",
  crumbs,
  extra = [],
}: {
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: string;
  crumbs: { name: string; path: string }[];
  extra?: object[];
}) {
  const url = abs(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "en-IN",
        isPartOf: { "@id": websiteId },
        about: { "@id": orgId },
        primaryImageOfPage: abs(image),
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: crumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: abs(crumb.path),
        })),
      },
      ...extra,
    ],
  };
}

function offer(project: Project) {
  const seller = { "@id": orgId };
  const url = `${origin}/projects/${project.slug}`;
  if (project.availability === "completed") {
    return { "@type": "Offer", url, availability: "https://schema.org/SoldOut", seller };
  }
  if (project.pricePerSqFt) {
    return {
      "@type": "Offer",
      url,
      availability: "https://schema.org/InStock",
      seller,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: project.pricePerSqFt,
        priceCurrency: "INR",
        unitText: "sq. ft.",
      },
    };
  }
  if (project.price?.includes("5–8") || project.price?.includes("5-8")) {
    return {
      "@type": "Offer",
      url,
      availability: "https://schema.org/InStock",
      seller,
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: 500000,
        maxPrice: 800000,
        priceCurrency: "INR",
      },
    };
  }
  return { "@type": "Offer", url, availability: "https://schema.org/InStock", seller };
}

export function projectListing(project: Project) {
  const place = project.slug === "container-homes" ? "Mysuru" : "Hebbya";
  return {
    "@type": "RealEstateListing",
    "@id": `${origin}/projects/${project.slug}#listing`,
    name: project.name,
    description: project.seoDescription,
    url: `${origin}/projects/${project.slug}`,
    image: abs(project.image),
    // RealEstateListing is a WebPage, so the land's own details sit on the Place it is about.
    about: {
      "@type": "Place",
      name: project.name,
      address: {
        "@type": "PostalAddress",
        addressLocality: place,
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      additionalProperty: [
        ...project.features.map((feature) => ({
          "@type": "PropertyValue",
          name: "Feature",
          value: feature,
        })),
        ...(project.plotSizes ?? []).map(({ width, depth }) => ({
          "@type": "PropertyValue",
          name: "Plot size",
          value: `${width}x${depth} ft (${width * depth} sq ft)`,
        })),
      ],
    },
    offers: {
      ...offer(project),
      category: project.slug === "container-homes" ? "Container home" : "Residential plot in Mysore",
    },
  };
}

export function projectIndex(items: Project[] = projects) {
  return {
    "@type": "ItemList",
    name: "Madhubana projects in Mysore",
    itemListElement: items.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.name,
      url: `${origin}/projects/${project.slug}`,
    })),
  };
}

export function faqGraph(faqs: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function blogPosting(post: Post) {
  const url = `${origin}/blog/${post.slug}`;
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.description,
    image: `${origin}/media/phase-3.jpg`,
    datePublished: post.published,
    dateModified: post.published,
    inLanguage: "en-IN",
    author: { "@type": "Organization", "@id": orgId, name: company.name, url: origin },
    publisher: { "@id": orgId },
    mainEntityOfPage: { "@id": `${url}#webpage` },
  };
}

export function peopleGraph() {
  return directors.map((person) => ({
    "@type": "Person",
    name: person.name,
    jobTitle: person.role,
    description: person.bio,
    worksFor: { "@id": orgId },
  }));
}

export function videoObject(project: Project) {
  if (!project.video) return null;
  return {
    "@type": "VideoObject",
    name: `${project.name} site film`,
    description: project.summary,
    thumbnailUrl: abs(project.image),
    contentUrl: abs(project.video.src),
    uploadDate: project.video.uploadDate,
    duration: project.video.duration,
  };
}

function assertSchema() {
  const site = siteGraph();
  const types = site["@graph"].map((node) => node["@type"]);
  const flat = JSON.stringify(types);
  if (!flat.includes("RealEstateAgent") || !flat.includes("WebSite") || !flat.includes("Place")) {
    throw new Error("Site schema is missing the business, website, or place node");
  }
  const catalog = site["@graph"][0] as { hasOfferCatalog?: { itemListElement?: unknown[] } };
  if ((catalog.hasOfferCatalog?.itemListElement?.length ?? 0) < 9) {
    throw new Error("Plot services are missing from the schema");
  }
  for (const project of projects) {
    const listing = projectListing(project);
    if (listing["@type"] !== "RealEstateListing" || !listing.name || !listing.offers) {
      throw new Error(`Bad listing schema: ${project.slug}`);
    }
  }
}

assertSchema();

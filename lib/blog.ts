export type Post = {
  slug: string;
  title: string;
  subtitle: string;
  seoTitle: string;
  description: string;
  published: string;
  sections: { heading: string; paragraphs?: string[]; points?: string[] }[];
  note?: string;
};

export const blogPage = {
  path: "/blog",
  title: "Plot Buying Guides for Mysore | Mysore Apt Realty",
  description:
    "Plain guides to buying a plot in Mysore from Mysore Apt Realty: layout approvals, documents and the checks to make before you pay.",
};

export const posts: Post[] = [
  {
    slug: "what-is-dtcp",
    title: "What is DTCP?",
    subtitle: "A simple guide to the Directorate of Town and Country Planning",
    seoTitle: "What is DTCP? DTCP Approval for Plots in Mysore Explained",
    description:
      "What DTCP means, what DTCP approval covers, and why plot buyers in Mysore should check the sanctioned layout plan, title and other clearances before buying.",
    published: "2026-12-29",
    sections: [
      {
        heading: "Understanding DTCP",
        paragraphs: [
          "DTCP stands for Directorate of Town and Country Planning. It is a government planning department responsible for guiding and regulating planned development of land, layouts, towns and other areas within its jurisdiction.",
          "In simple terms, town and country planning helps ensure that land development follows applicable planning rules, land-use requirements and development standards.",
        ],
      },
      {
        heading: "Understanding DTCP approval",
        paragraphs: [
          "DTCP approval generally refers to the approval of a proposed layout or development plan by the competent planning authority, where that authority has jurisdiction. The authority examines the proposal against applicable planning regulations and may grant approval subject to specified conditions.",
        ],
      },
      {
        heading: "Why is it important in real estate?",
        paragraphs: [
          "For a prospective plot buyer, checking the relevant layout approval and sanctioned plan is an important part of property due diligence. Buyers should also independently verify title documents, land-use permissions, conversion status where applicable, and other required statutory clearances.",
        ],
      },
      {
        heading: "Key points",
        points: [
          "Helps guide planned land development and land use.",
          "Provides a planning framework for proposed layouts and developments.",
          "Approval is subject to the authority’s jurisdiction and the conditions stated in the sanction.",
        ],
      },
    ],
    note: "DTCP is not the approving authority for every layout in Karnataka. The competent authority depends on the property’s location and jurisdiction. DTCP approval by itself should not be treated as a guarantee of clear title or a substitute for checking all other applicable legal and statutory documents.",
  },
];

export function postBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function postDate(post: Post) {
  return new Date(`${post.published}T00:00:00Z`).toLocaleDateString("en-IN", { dateStyle: "long", timeZone: "UTC" });
}

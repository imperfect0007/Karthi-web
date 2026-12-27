import type { Metadata } from "next";
import { company, mysoreKeywords } from "@/lib/content";

const image = "/media/phase-3.jpg";

export const homeSeo = {
  title: "Residential Plots in Mysore & Mysuru | Mysore Apt Realty",
  description:
    "Buy residential and villa plots in Mysore at Madhubana, Hebbya. Mysore Apt Realty offers DTCP layouts near Mysuru Airport, Ring Road and the Greater Mysuru boundary.",
};

export function pageMeta({
  title,
  description,
  path,
  keywords = [],
  ogImage = image,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    keywords: [...new Set([...keywords, ...mysoreKeywords])].slice(0, 50),
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: company.shortName,
      locale: "en_IN",
      type: "website",
      images: [{ url: ogImage, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
  };
}

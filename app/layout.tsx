import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileDock } from "@/components/MobileDock";
import { company } from "@/lib/content";
import "./globals.css";

const sans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const serif = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
});

const title = "Premium villa plots in Mysuru | Mysore Apt Realty";
const description =
  "Madhubana residential plots at Hebya, Mysuru, by Mysore Apt Realty & Infra Projects Pvt Ltd. Near the airport and Ring Road.";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${company.domain}`),
  title: { default: title, template: "%s | Mysore Apt Realty" },
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: company.shortName,
    images: [{ url: "/media/phase-3.jpg", width: 1200, height: 800, alt: "Madhubana Phase 3 internal road" }],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: company.name,
    url: `https://${company.domain}`,
    telephone: company.phone,
    email: company.email,
    image: `https://${company.domain}/media/phase-3.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "CH16, 4th Main, 5th Cross, Saraswathipuram",
      addressLocality: "Mysuru",
      addressRegion: "Karnataka",
      postalCode: "570009",
      addressCountry: "IN",
    },
    openingHours: "Mo-Sa 09:00-18:00",
  };

  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <MobileDock />
      </body>
    </html>
  );
}

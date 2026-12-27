import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileDock } from "@/components/MobileDock";
import { company } from "@/lib/content";
import { JsonLd } from "@/components/JsonLd";
import { siteGraph } from "@/lib/schema";
import { homeSeo, pageMeta } from "@/lib/seo";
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

export const metadata: Metadata = {
  metadataBase: new URL(`https://${company.domain}`),
  ...pageMeta({ title: homeSeo.title, description: homeSeo.description, path: "/" }),
  applicationName: company.shortName,
  authors: [{ name: company.name, url: `https://${company.domain}` }],
  creator: company.name,
  publisher: company.name,
  category: "Real Estate",
  icons: {
    icon: [{ url: "/favicon.png?v=4", type: "image/png", sizes: "64x64" }],
    apple: [{ url: "/apple-touch-icon.png?v=4", type: "image/png", sizes: "180x180" }],
    shortcut: "/favicon.png?v=4",
  },
  other: {
    "geo.region": "IN-KA",
    "geo.placename": "Mysore, Mysuru, Hebbya, Karnataka",
    "content-language": "en-IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <JsonLd data={siteGraph()} />
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <MobileDock />
      </body>
    </html>
  );
}

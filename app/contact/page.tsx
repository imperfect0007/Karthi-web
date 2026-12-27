import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { EnquiryForm } from "@/components/EnquiryForm";
import { company, projects } from "@/lib/content";
import { pageGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact Mysore Apt Realty | Site Visit in Hebbya, Mysore",
  description:
    "Call, WhatsApp or email Mysore Apt Realty in Saraswathipuram, Mysuru, to visit residential plots at Madhubana, Hebbya. Near Mysore Airport and Ring Road.",
  path: "/contact",
});

type Props = { searchParams: Promise<{ project?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { project } = await searchParams;
  const known = projects.some((item) => item.slug === project) ? project : "";

  return (
    <>
      <JsonLd
        data={pageGraph({
          path: "/contact",
          title: "Contact Mysore Apt Realty | Site Visit in Hebbya, Mysore",
          description:
            "Call, WhatsApp or email Mysore Apt Realty in Saraswathipuram, Mysuru, to visit residential plots at Madhubana, Hebbya. Near Mysore Airport and Ring Road.",
          type: "ContactPage",
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ],
        })}
      />
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h1>Find your place in Mysuru.</h1>
          <p className="lede">Ask about a Madhubana plot, a container home, or a time to walk the site at Hebbya.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">Office</p>
            <h2>Saraswathipuram.</h2>
            <div className="contact-list">
              <div>
                <small>Call</small>
                <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a>
              </div>
              <div>
                <small>Second line</small>
                <a href={`tel:${company.secondaryPhone}`}>{company.secondaryPhoneDisplay}</a>
              </div>
              <div>
                <small>Email</small>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
              <div>
                <small>Visit</small>
                <a href={company.maps} target="_blank" rel="noreferrer">
                  {company.address}
                </a>
              </div>
              <div>
                <small>Hours</small>
                <span>{company.hours}</span>
              </div>
            </div>
            <p className="fine">The office is in the city. The plots are at Hebbya. We will say which one a visit is for.</p>
          </div>
          <EnquiryForm projects={projects.map(({ slug, name }) => ({ slug, name }))} initialProject={known} />
        </div>
      </section>
    </>
  );
}

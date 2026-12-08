import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { company, projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, WhatsApp or email Mysore Apt Realty to plan a visit to Madhubana at Hebya, Mysuru.",
};

type Props = { searchParams: Promise<{ project?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { project } = await searchParams;
  const known = projects.some((item) => item.slug === project) ? project : "";

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h1>Find your place in Mysuru.</h1>
          <p className="lede">Ask about a Madhubana plot, a container home, or a time to walk the site at Hebya.</p>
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
            <p className="fine">The office is in the city. The plots are at Hebya. We will say which one a visit is for.</p>
          </div>
          <EnquiryForm projects={projects.map(({ slug, name }) => ({ slug, name }))} initialProject={known} />
        </div>
      </section>
    </>
  );
}

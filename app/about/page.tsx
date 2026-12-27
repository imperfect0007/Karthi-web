import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { about, directors } from "@/lib/content";
import { pageGraph, peopleGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Mysore Apt Realty | Plot Developers in Mysuru",
  description:
    "Mysore Apt Realty & Infra Projects Pvt Ltd develops residential plots in Mysore. Founded in Mysuru in 2025. Directors Srinivas Bhashyam and Chandrashekar Sharma.",
  path: "/about",
  ogImage: "/media/phase-1.jpg",
});

const principles = [
  {
    title: "Title and approval",
    text: "Phase 1 and Phase 2 are described as clear-title, DTCP-approved layouts. Ask to see the papers for the plot number, not a general claim.",
  },
  {
    title: "Infrastructure with the land",
    text: "Roads, drainage, power and water are part of the layout conversation. Phase 3 adds a gated plan, underground cabling and a sewage treatment plant.",
  },
  {
    title: "A desk in the city",
    text: "The office is in Saraswathipuram, Mysuru. You can call, visit, and then see the site at Hebbya.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={pageGraph({
          path: "/about",
          title: "About Mysore Apt Realty | Plot Developers in Mysuru",
          description:
            "Mysore Apt Realty & Infra Projects Pvt Ltd develops residential plots in Mysore. Founded in Mysuru in 2025. Directors Srinivas Bhashyam and Chandrashekar Sharma.",
          image: "/media/phase-1.jpg",
          type: "AboutPage",
          crumbs: [
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ],
          extra: peopleGraph(),
        })}
      />
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">{about.eyebrow}</p>
          <h1>{about.headline}</h1>
          <p className="lede">Founded in Mysuru in 2025. Land, layouts and the infrastructure that makes a plot buildable.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="frame">
            <Image
              src="/media/phase-1.jpg"
              alt="Delivered Madhubana Phase 1 layout at Hebbya"
              width={1200}
              height={900}
              sizes="(max-width: 880px) 100vw, 50vw"
            />
          </div>
          <div className="prose">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="section muted">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">How we work</p>
              <h2>Three things to check.</h2>
            </div>
          </div>
          <div className="facts">
            {principles.map((item) => (
              <article className="fact" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Leadership</p>
              <h2>Directors.</h2>
            </div>
          </div>
          <div className="people">
            {directors.map((person) => (
              <article className="person" key={person.name}>
                <div className="mono" aria-hidden="true">
                  {person.name.slice(0, 1)}
                </div>
                <div>
                  <p className="eyebrow">
                    {person.role} · {person.experience}
                  </p>
                  <h3>{person.name}</h3>
                  <p>{person.bio}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="actions">
            <Link className="btn" href="/contact">
              Talk to the team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

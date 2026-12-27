import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ProjectCard } from "@/components/ProjectCard";
import { about, directors, home, locationFacts, projects, stats } from "@/lib/content";
import { pageGraph, projectIndex } from "@/lib/schema";
import { homeSeo } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={pageGraph({
          path: "/",
          title: homeSeo.title,
          description: homeSeo.description,
          crumbs: [{ name: "Home", path: "/" }],
          extra: [projectIndex()],
        })}
      />
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow light">{home.eyebrow}</p>
          <h1>{home.headline}</h1>
          <p className="lede light">{home.intro}</p>
          <div className="actions">
            <Link className="btn btn-gold" href="/projects">
              Explore projects
            </Link>
            <Link className="btn btn-ghost" href="/contact">
              Plan a site visit
            </Link>
          </div>
        </div>
        <div className="hero-photo">
          <Image
            src="/media/phase-3.jpg"
            alt="Internal road with young trees and landscaped verges at Madhubana"
            fill
            priority
            sizes="(max-width: 880px) 100vw, 58vw"
          />
          <p className="hero-caption">Hebbya · Mysuru</p>
        </div>
      </section>

      <section className="stats" aria-label="Location facts">
        {stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Projects</p>
              <h2>Madhubana, phase by phase.</h2>
            </div>
            <p className="lede">Phase 1 and Phase 2 are sold out. Phase 3 is the new gated release, and container homes are for land you already own.</p>
          </div>
          <div className="cards two">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">The corridor</p>
              <h2>Why buyers look at Hebbya.</h2>
            </div>
            <Link className="text-link" href="/gmcc">
              What GMCC means
            </Link>
          </div>
          <div className="facts">
            {locationFacts.map((fact) => (
              <article className="fact" key={fact.title}>
                <h3>{fact.title}</h3>
                <p>{fact.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="frame">
            <Image
              src="/media/phase-1.jpg"
              alt="Paved road and planted verge at the delivered Madhubana Phase 1 layout"
              width={1200}
              height={900}
              sizes="(max-width: 880px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="eyebrow">{about.eyebrow}</p>
            <h2>{about.headline}</h2>
            <div className="prose" style={{ marginTop: 16 }}>
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="actions">
              <Link className="btn" href="/about">
                About the company
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Leadership</p>
              <h2>The directors.</h2>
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
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="band">
            <div>
              <p className="eyebrow light">Site visit</p>
              <h2>Walk the layout before you decide.</h2>
              <p>Call the Mysuru office or send a note. We will share what is available and a time to see Hebbya.</p>
            </div>
            <Link className="btn btn-gold" href="/contact">
              Contact the team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

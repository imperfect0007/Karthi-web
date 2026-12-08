import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/ProjectCard";
import { company, projectBySlug, projects } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.seoTitle,
    description: project.seoDescription,
    openGraph: { images: [project.image] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();
  const others = projects.filter((item) => item.slug !== project.slug).slice(0, 2);

  return (
    <article>
      <section className="section" style={{ paddingTop: 28 }}>
        <div className="wrap detail">
          <div className={project.imageFit === "contain" ? "detail-photo is-plan" : "detail-photo"}>
            <img src={project.image} alt={project.imageAlt} />
          </div>
          <div>
            <Link className="back" href="/projects">
              All projects
            </Link>
            <p className="eyebrow">
              {project.phase} · {project.location}
            </p>
            <h1>{project.name}</h1>
            <p className="status">{project.status}</p>
            <p className="lede" style={{ marginTop: 14 }}>
              {project.summary}
            </p>
            {project.price ? (
              <div className="price">
                <span>Guide price</span>
                <strong>{project.price}</strong>
                {project.priceNote ? <small>{project.priceNote}</small> : null}
              </div>
            ) : null}
            <div className="actions">
              <Link className="btn" href={`/contact?project=${project.slug}`}>
                Plan a site visit
              </Link>
              <a className="btn btn-line" href={`tel:${company.phone}`}>
                Call {company.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="wrap detail-grid">
          <div className="panel">
            <h2>The project</h2>
            <p className="lede">{project.description}</p>
            {project.layoutPlan ? (
              <a className="plan-link" href={project.layoutPlan} target="_blank" rel="noreferrer" style={{ marginTop: 18 }}>
                <img src={project.layoutPlan} alt={`Layout plan for ${project.name}`} />
                Open the full layout plan
              </a>
            ) : null}
            {project.video ? (
              <div style={{ marginTop: 22 }}>
                <h2>Walk the site</h2>
                <video className="film" controls playsInline preload="metadata" poster={project.image}>
                  <source src={project.video} type="video/mp4" />
                </video>
              </div>
            ) : null}
          </div>
          <div style={{ display: "grid", gap: 16 }}>
            <div className="panel">
              <h2>On the ground</h2>
              <ul>
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
            {project.nearby?.length ? (
              <div className="panel">
                <h2>Around it</h2>
                <ul>
                  {project.nearby.map((place) => (
                    <li key={place}>{place}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Also from APT</p>
              <h2>Other projects.</h2>
            </div>
          </div>
          <div className="cards two">
            {others.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

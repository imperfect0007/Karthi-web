import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/content";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={project.imageFit === "contain" ? "card is-plan" : "card"}>
      <Link className="card-media" href={`/projects/${project.slug}`}>
        <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 880px) 100vw, 50vw" />
        <span className="status">{project.status}</span>
      </Link>
      <div className="card-body">
        <p className="eyebrow">{project.location}</p>
        <h3>
          <Link href={`/projects/${project.slug}`}>{project.name}</Link>
        </h3>
        <p>{project.summary}</p>
        <Link className="text-link" href={`/projects/${project.slug}`}>
          View project
        </Link>
      </div>
    </article>
  );
}

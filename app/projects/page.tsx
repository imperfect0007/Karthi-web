import type { Metadata } from "next";
import { ProjectBrowser } from "@/components/ProjectBrowser";
import { projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Madhubana Phase 1, Phase 2, Phase 3 Serenity and container homes by Mysore Apt Realty in Hebya, Mysuru.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Madhubana · Hebya</p>
          <h1>Places to put down roots.</h1>
          <p className="lede">The delivered layout, the plots on sale, the new gated phase, and container homes for land you already own.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <ProjectBrowser projects={projects} />
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ProjectBrowser } from "@/components/ProjectBrowser";
import { projects } from "@/lib/content";
import { pageGraph, projectIndex } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Residential & Villa Plots in Mysore | Madhubana, Hebbya",
  description:
    "Madhubana Phase 1, Phase 2 and Phase 3 Serenity: residential plots and villa plots in Mysore at Hebbya, plus container homes. Near Mysuru Airport and Ring Road.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={pageGraph({
          path: "/projects",
          title: "Residential & Villa Plots in Mysore | Madhubana, Hebbya",
          description:
            "Madhubana Phase 1, Phase 2 and Phase 3 Serenity: residential plots and villa plots in Mysore at Hebbya, plus container homes. Near Mysuru Airport and Ring Road.",
          type: "CollectionPage",
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ],
          extra: [projectIndex()],
        })}
      />
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Madhubana · Hebbya</p>
          <h1>Places to put down roots.</h1>
          <p className="lede">Phase 1 and Phase 2 are sold out. Phase 3 is open, and container homes are for land you already own.</p>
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

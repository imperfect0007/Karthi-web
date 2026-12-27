import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { gmcc } from "@/lib/content";
import { pageGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "GMCC Plots in Mysore | Greater Mysuru City Corporation",
  description:
    "What the Greater Mysuru City Corporation means for plot buyers in Mysore. Madhubana at Hebbya sits in the expanded Mysuru boundary, near the airport and Ring Road.",
  path: "/gmcc",
});

export default function GmccPage() {
  return (
    <>
      <JsonLd
        data={pageGraph({
          path: "/gmcc",
          title: "GMCC Plots in Mysore | Greater Mysuru City Corporation",
          description:
            "What the Greater Mysuru City Corporation means for plot buyers in Mysore. Madhubana at Hebbya sits in the expanded Mysuru boundary, near the airport and Ring Road.",
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Greater Mysuru", path: "/gmcc" },
          ],
        })}
      />
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">{gmcc.eyebrow}</p>
          <h1>{gmcc.headline}</h1>
          <p className="lede">{gmcc.lede}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap" style={{ display: "grid", gap: 28, maxWidth: 820 }}>
          <p className="lede">{gmcc.body}</p>
          <div className="points">
            {gmcc.points.map((point) => (
              <div className="point" key={point}>
                <p>{point}</p>
              </div>
            ))}
          </div>
          <div className="actions">
            <Link className="btn" href="/projects/madhubana-phase-3-serenity">
              See Phase 3
            </Link>
            <Link className="btn btn-line" href="/contact">
              Ask about a plot
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

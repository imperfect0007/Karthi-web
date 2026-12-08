import type { Metadata } from "next";
import Link from "next/link";
import { gmcc } from "@/lib/content";

export const metadata: Metadata = {
  title: "Greater Mysuru City Corporation",
  description:
    "What GMCC means for Madhubana at Hebya: the expanded Mysuru municipal boundary, and what to confirm before you buy a plot.",
};

export default function GmccPage() {
  return (
    <>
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
            <Link className="btn" href="/projects/madhubana-phase-2">
              See Phase 2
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

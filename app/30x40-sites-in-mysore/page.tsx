import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { plotFaqs, plotOptions, plotRate, plotSizesPage } from "@/lib/plots";
import { faqGraph, pageGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

const { path, title, description } = plotSizesPage;

export const metadata: Metadata = pageMeta({ title, description, path });

export default function PlotSizesPage() {
  return (
    <>
      <JsonLd
        data={pageGraph({
          path,
          title,
          description,
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Plot sizes", path },
          ],
          extra: [faqGraph(plotFaqs)],
        })}
      />
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Plot sizes · Hebbya, Mysuru</p>
          <h1>30×40, 30×50 and 40×60 sites in Mysore.</h1>
          <p className="lede">
            Madhubana Phase 3 at Hebbya has villa plots in three sizes. Here is what each one measures, and what it
            comes to at the guide rate.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="cards three">
            {plotOptions.map((plot) => (
              <article className="panel" key={plot.name}>
                <h2>{plot.name} ft</h2>
                <p>
                  {plot.sqFt} sq ft · about {plot.sqM} sq m
                </p>
                <div className="price">
                  <span>At the guide rate</span>
                  <strong>{plot.price}</strong>
                  <small>{plot.sqFt} sq ft × {plotRate}</small>
                </div>
              </article>
            ))}
          </div>
          <p className="fine">
            Worked out from the {plotRate} per sq. ft. rate in the project brochure, for the land only. Registration, stamp
            duty and any other charges are extra. Corner and odd-shaped plots can measure differently, so confirm the
            size and current price for the plot number you want.
          </p>
          <div className="actions">
            <Link className="btn" href="/projects/madhubana-phase-3-serenity">
              See Phase 3
            </Link>
            <Link className="btn btn-line" href="/contact?project=madhubana-phase-3-serenity">
              Ask what is available
            </Link>
          </div>
        </div>
      </section>
      <section className="section muted">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <div className="section-head">
            <h2>Questions buyers ask.</h2>
          </div>
          <div className="points">
            {plotFaqs.map((faq) => (
              <div className="point" key={faq.question}>
                <h3>{faq.question}</h3>
                <p style={{ marginTop: 8 }}>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

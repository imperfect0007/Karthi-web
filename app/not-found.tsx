import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1>This page is not on the site.</h1>
        <p className="lede">The address may have changed. The projects are still at Hebbya.</p>
        <div className="actions">
          <Link className="btn" href="/projects">
            Explore projects
          </Link>
          <Link className="btn btn-line" href="/">
            Home
          </Link>
        </div>
      </div>
    </section>
  );
}

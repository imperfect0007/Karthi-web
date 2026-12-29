import Link from "next/link";
import { company } from "@/lib/content";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <strong>{company.name}</strong>
          <p style={{ marginTop: 8 }}>{company.tagline}</p>
          <p style={{ marginTop: 12 }}>{company.address}</p>
          <p>{company.hours}</p>
        </div>
        <div className="footer-links">
          <Link href="/projects">Projects</Link>
          <Link href="/30x40-sites-in-mysore">Plot sizes</Link>
          <Link href="/gmcc">Greater Mysuru</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-links">
          <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a>
          <a href={`tel:${company.secondaryPhone}`}>{company.secondaryPhoneDisplay}</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <a href={company.maps} target="_blank" rel="noreferrer">
            Office on Google Maps
          </a>
          {company.social.map((profile) => (
            <a key={profile.name} href={profile.url} target="_blank" rel="noreferrer">
              {profile.name}
            </a>
          ))}
        </div>
      </div>
      <div className="wrap legal">
        <p>
          © {new Date().getFullYear()} {company.shortName}. Plot availability, approvals and prices change. Confirm
          the current details for the survey number you are considering before you pay.
        </p>
      </div>
    </footer>
  );
}

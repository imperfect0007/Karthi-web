"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { company } from "@/lib/content";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/30x40-sites-in-mysore", label: "Plot sizes" },
  { href: "/gmcc", label: "GMCC" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function current(path: string, href: string) {
  return path === href || path.startsWith(`${href}/`);
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    document.body.classList.toggle("nav-open", open);
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("nav-open");
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="wrap header-inner">
        <Link className="brand" href="/">
          <img className="brand-mark" src="/media/logo.png" alt="" />
          <span>
            <strong>{company.shortName}</strong>
            <small>& Infra Projects Pvt Ltd</small>
          </span>
        </Link>
        <nav className="nav-desktop" aria-label="Primary">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={current(path, link.href) ? "page" : undefined}>
              {link.label}
            </Link>
          ))}
          <a className="btn btn-gold" href={`tel:${company.phone}`}>
            {company.phoneDisplay}
          </a>
        </nav>
        <button
          className={open ? "menu-btn is-open" : "menu-btn"}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="menu-lines" />
        </button>
      </div>
      <nav id="mobile-nav" className={open ? "nav-panel is-open" : "nav-panel"} aria-label="Mobile" hidden={!open}>
        {links.map((link) => (
          <Link key={link.href} href={link.href} aria-current={current(path, link.href) ? "page" : undefined}>
            {link.label}
          </Link>
        ))}
        <a className="btn btn-gold" href={`tel:${company.phone}`}>
          Call {company.phoneDisplay}
        </a>
      </nav>
    </header>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { navItems } from "../data";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link className={`brand ${light ? "brand-light" : ""}`} href="/" aria-label="CEZIK Cleaning Services home">
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
      <span className="brand-words"><strong>CEZIK</strong><small>Cleaning Services</small></span>
    </Link>
  );
}

export default function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className={`site-header ${overlay ? "header-overlay" : "header-solid"}`}>
      <Brand light={overlay} />
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.slice(0, 6).map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
      </nav>
      <div className="header-actions">
        <a className="phone-link" href="tel:+19735248257"><small>Call us</small><strong>(973) 524 8257</strong></a>
        <Link className="nav-cta" href="/#contact">Request a Quote</Link>
        <button className={`menu-button ${open ? "is-open" : ""}`} type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><span /><span /><span /></button>
      </div>
      <div className={`menu-panel ${open ? "is-open" : ""}`} id="mobile-menu">
        <nav aria-label="Mobile navigation">
          {navItems.map(([label, href], index) => <Link href={href} onClick={() => setOpen(false)} key={href}><small>0{index + 1}</small><span>{label}</span><b>↗</b></Link>)}
          <Link className="mobile-quote" href="/#contact" onClick={() => setOpen(false)}><small>08</small><span>Request a Quote</span><b>↗</b></Link>
        </nav>
        <div className="menu-contact"><span>Professional cleaning across selected New Jersey communities</span><a href="tel:+19735248257">(973) 524 8257</a></div>
      </div>
    </header>
  );
}

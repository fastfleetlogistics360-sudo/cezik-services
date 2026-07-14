"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { navItems } from "../data";

export function Brand({ light = false }: { light?: boolean }) {
  return <Link className={`brand ${light ? "brand-light" : ""}`} href="/" aria-label="CEZIK Services home"><span className="brand-mark" aria-hidden="true"><i /><i /><i /></span><span className="brand-words"><strong>CEZIK SERVICES</strong></span></Link>;
}

const aboutLinks = [["About CEZIK", "/about"], ["Meet the Founder", "/about/founder"], ["Mission, Vision & Values", "/about#mission"]];
const serviceLinks = [["All Cleaning Services", "/services"], ["Residential Cleaning", "/services#residential"], ["Commercial Cleaning", "/services#commercial"], ["Specialized Cleaning", "/services#specialized"]];

export default function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  return <header className={`site-header ${overlay ? "header-overlay" : "header-solid"}`}><Brand light={overlay} /><nav className="desktop-nav" aria-label="Primary navigation">{navItems.map(([label, href]) => label === "About" || label === "Services" ? <div className="nav-dropdown" key={href}><Link href={href}>{label}<ChevronDown size={13} /></Link><div className="nav-dropdown-menu">{(label === "About" ? aboutLinks : serviceLinks).map(([subLabel, subHref]) => <Link href={subHref} key={subHref}>{subLabel}</Link>)}</div></div> : <Link href={href} key={href}>{label}</Link>)}</nav><div className="header-actions"><a className="phone-link" href="tel:+19735248257" aria-label="Call CEZIK Services"><Phone size={15} /><strong>(973) 524 8257</strong></a><Link className="nav-cta" href="/contact#booking">Book Cleaning</Link><button className="menu-button" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button></div><div className={`menu-panel ${open ? "is-open" : ""}`} id="mobile-menu"><nav aria-label="Mobile navigation">{navItems.map(([label, href]) => <Link href={href} onClick={() => setOpen(false)} key={href}><span>{label}</span></Link>)}<Link className="mobile-quote" href="/contact#booking" onClick={() => setOpen(false)}><span>Book an Appointment</span></Link></nav><div className="menu-contact"><span>Based in New Jersey, serving clients across the United States.</span><a href="tel:+19735248257"><Phone size={15} />(973) 524 8257</a></div></div></header>;
}

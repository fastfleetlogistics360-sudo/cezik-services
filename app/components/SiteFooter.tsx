import { Brand } from "./SiteHeader";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer>
      <div className="shell footer-main">
        <div className="footer-brand-block"><Brand light /><p>Professional residential, commercial, janitorial, and specialty cleaning for New Jersey homes, businesses, and facilities.</p></div>
        <nav aria-label="Cleaning links"><strong>CEZIK Cleaning</strong><Link href="/cleaning-services#residential">Residential Cleaning</Link><Link href="/cleaning-services#commercial">Commercial Cleaning</Link><Link href="/cleaning-services#specialty">Specialty Cleaning</Link></nav>
        <nav aria-label="Company links"><strong>Company</strong><Link href="/about">About CEZIK</Link><Link href="/#industries">Industries We Serve</Link><Link href="/#service-areas">Service Areas</Link></nav>
        <div className="footer-contact"><strong>Contact</strong><a href="tel:+19735248257">(973) 524 8257</a><p>10 Troy Court<br />Maplewood, NJ 07040</p></div>
      </div>
      <div className="shell footer-bottom"><span>© {new Date().getFullYear()} CEZIK Cleaning Services</span><span>Professional cleaning in New Jersey</span><span><Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span></div>
    </footer>
  );
}

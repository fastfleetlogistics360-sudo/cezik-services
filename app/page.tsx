import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroSlider from "./components/HeroSlider";
import Icon from "./components/Icons";
import JsonLd from "./components/JsonLd";
import QuoteForm from "./components/QuoteForm";
import SiteFooter from "./components/SiteFooter";
import { featuredServices, industries } from "./data";
import { getSiteContent } from "./lib/site-content";
import { FOUNDER_NAME, SITE_NAME, SITE_URL } from "./seo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { alternates: { canonical: "/" } };

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "CEZIK Services LLC",
  alternateName: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.svg`,
  image: `${SITE_URL}/og-v2.png`,
  description: "A New Jersey-based residential and commercial cleaning company serving clients across the United States.",
  slogan: "Spotless is Our Watchword.",
  telephone: "+1-973-524-8257",
  address: {
    "@type": "PostalAddress",
    streetAddress: "10 Troy Court",
    addressLocality: "Maplewood",
    addressRegion: "NJ",
    postalCode: "07040",
    addressCountry: "US",
  },
  areaServed: { "@type": "Country", name: "United States" },
  founder: {
    "@type": "Person",
    "@id": `${SITE_URL}/about/founder#person`,
    name: FOUNDER_NAME,
    jobTitle: "Founder and Chief Executive Officer",
    url: `${SITE_URL}/about/founder`,
  },
};

export default async function Home() {
  const content = await getSiteContent();
  return <main><JsonLd data={organizationSchema} /><HeroSlider slides={content.slides} /><section className="trust-strip"><div className="shell trust-inner"><p>Spotless is<br /><strong>Our Watchword.</strong></p><div className="trust-items"><span><CheckCircle2 size={18} />Detail-focused care</span><span><CheckCircle2 size={18} />Flexible cleaning plans</span><span><CheckCircle2 size={18} />Responsive support</span></div></div></section>

  <section className="section intro"><div className="shell intro-grid"><div><p className="eyebrow"><span />About CEZIK</p><h2>Cleaning with purpose.<br /><em>Service with integrity.</em></h2></div><div className="intro-copy"><p>CEZIK Services LLC is a trusted residential and commercial cleaning company committed to professionalism, integrity, consistency, reliability, and close attention to detail.</p><p>Based in New Jersey, we serve clients across the United States with practical cleaning plans shaped around each space and project.</p><Link className="text-link" href="/about">Discover our story <ArrowRight size={16} /></Link></div></div></section>

  <section className="section services-preview"><div className="shell"><div className="section-heading"><div><p className="eyebrow"><span />Featured services</p><h2>Thoughtful cleaning for<br /><em>every kind of space.</em></h2></div><div><p>From routine home care to facility support, property turnovers, projects, and events, CEZIK shapes each service around the client’s priorities.</p><Link className="text-link" href="/services">Explore all services <ArrowRight size={16} /></Link></div></div><div className="icon-card-grid">{featuredServices.map(([name, text, icon]) => <article className="icon-card" key={name}><div className="icon-disc"><Icon name={icon} /></div><h3>{name}</h3><p>{text}</p><Link href="/services">View service <ArrowRight size={15} /></Link></article>)}</div></div></section>

  <section className="section dark-section"><div className="shell"><div className="section-heading"><div><p className="eyebrow light"><span />Industries we serve</p><h2>Cleaning support for<br /><em>real environments.</em></h2></div><div><p>CEZIK supports homeowners, property professionals, offices, rentals, construction projects, facilities, and event hosts.</p><Link className="text-link light-link" href="/industries">View all industries <ArrowRight size={16} /></Link></div></div><div className="industry-preview-grid">{industries.slice(0, 8).map(([name, icon]) => <div key={name}><Icon name={icon} size={21} /><strong>{name}</strong></div>)}</div></div></section>

  <section className="section founder-preview"><div className="shell founder-preview-grid"><div className="founder-portrait" role="img" aria-label="Professional portrait placeholder for Shulamite Ngozi Ogunbor"><span>Founder portrait</span></div><div><p className="eyebrow"><span />Meet the founder</p><h2>Leadership grounded in<br /><em>service and excellence.</em></h2><p>Shulamite Ngozi Ogunbor, Founder and Chief Executive Officer, brings experience in business management, entrepreneurship, customer service, and operational leadership to CEZIK Services LLC.</p><Link className="text-link" href="/about/founder">Meet Shulamite <ArrowRight size={16} /></Link></div></div></section>

  <section className="section coverage-band"><div className="shell coverage-grid"><div><p className="eyebrow light"><span />Service coverage</p><h2>Based in New Jersey.<br /><em>Serving the United States.</em></h2></div><div><MapPin size={28} /><p>Service availability may vary by location and project requirements. Contact CEZIK Services LLC to discuss your cleaning needs.</p><Link className="button button-white" href="/service-areas">Explore Service Areas <ArrowRight size={17} /></Link></div></div></section>

  <section className="section gallery-preview"><div className="shell"><div className="section-heading"><div><p className="eyebrow"><span />Gallery</p><h2>Clean spaces,<br /><em>carefully presented.</em></h2></div><div><p>Explore the residential, commercial, rental, and property environments CEZIK is prepared to support.</p><Link className="text-link" href="/gallery">View gallery <ArrowRight size={16} /></Link></div></div><div className="gallery-preview-grid">{content.gallery.slice(0, 3).map((item) => <figure key={`${item.title}-${item.image}`}><Image src={item.image} alt={item.alt} width={760} height={600} unoptimized /><figcaption><small>{item.category}</small><strong>{item.title}</strong></figcaption></figure>)}</div></div></section>

  <section className="section contact" id="booking"><div className="shell contact-layout"><div className="contact-intro"><p className="eyebrow"><span />Book cleaning</p><h2>A cleaner space starts<br /><em>with one conversation.</em></h2><p>Tell us about your home, workplace, rental, property, facility, project, or event. Your request will be sent directly to CEZIK Services.</p><div className="contact-details"><a href="tel:+19735248257"><small>Call us</small><strong>(973) 524 8257</strong></a><a href="https://maps.google.com/?q=10+Troy+Court+Maplewood+NJ+07040" target="_blank" rel="noreferrer"><small>New Jersey branch</small><strong>10 Troy Court<br />Maplewood, NJ 07040</strong></a></div></div><QuoteForm /></div></section><SiteFooter /></main>;
}

import type { Metadata } from "next";
import { ArrowRight, BookOpen, BriefcaseBusiness, HeartHandshake, Lightbulb } from "lucide-react";
import Link from "next/link";
import InteriorShell from "../../components/InteriorShell";
import JsonLd from "../../components/JsonLd";
import { FOUNDER_NAME, SITE_URL } from "../../seo";

const founderDescription = "Meet Shulamite Ngozi Ogunbor, Founder and Chief Executive Officer of CEZIK Services LLC, with a background in business management, entrepreneurship, customer service, and operational leadership.";

export const metadata: Metadata = {
  title: { absolute: "Shulamite Ngozi Ogunbor | Founder, CEZIK Services" },
  description: founderDescription,
  alternates: { canonical: "/about/founder" },
  openGraph: {
    title: "Shulamite Ngozi Ogunbor | Founder of CEZIK Services LLC",
    description: founderDescription,
    url: `${SITE_URL}/about/founder`,
    type: "profile",
  },
};

const founderSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/about/founder#profile-page`,
  url: `${SITE_URL}/about/founder`,
  name: `${FOUNDER_NAME}, Founder and CEO of CEZIK Services LLC`,
  description: founderDescription,
  dateModified: "2026-07-15",
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/about/founder#person`,
    name: FOUNDER_NAME,
    jobTitle: "Founder and Chief Executive Officer",
    url: `${SITE_URL}/about/founder`,
    description: "Founder of CEZIK Services LLC with experience in business management, entrepreneurship, customer service, and operational leadership, and an educational background in Business Management and a Master of Healthcare Administration.",
    knowsAbout: ["Business management", "Entrepreneurship", "Customer service", "Operational leadership", "Residential cleaning", "Commercial cleaning"],
    worksFor: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "CEZIK Services LLC",
      url: SITE_URL,
    },
  },
};

export default function FounderPage() {
  return <><JsonLd data={founderSchema} /><InteriorShell eyebrow="Meet the founder" title="Shulamite Ngozi Ogunbor" intro="Founder and Chief Executive Officer of CEZIK Services LLC."><div className="founder-page-grid"><aside className="founder-profile"><div className="founder-profile-image"><span>Founder portrait</span></div><h2>Shulamite Ngozi Ogunbor</h2><p>Founder & Chief Executive Officer</p></aside><div className="prose founder-story"><p className="lead">Shulamite Ngozi Ogunbor founded CEZIK with a vision to raise the standard of professional cleaning through consistency, reliability, excellence, and a customer-first approach.</p><p>She brings a strong background in business management, entrepreneurship, customer service, and operational leadership. Before establishing CEZIK Services LLC in the United States, she gained years of entrepreneurial and business experience in Nigeria, building a reputation for outstanding customer service, operational excellence, and lasting client relationships.</p><blockquote>“At CEZIK, our commitment is to combine strategic leadership with meticulous attention to detail so every client receives dependable, high-quality service tailored to their needs.”</blockquote></div></div><div className="founder-facts"><article><BriefcaseBusiness /><h3>Professional background</h3><p>Experience across business management, entrepreneurship, customer service, and operational leadership.</p></article><article><Lightbulb /><h3>Entrepreneurial journey</h3><p>Business experience in Nigeria laid the foundation for a service company centered on excellence and lasting client relationships.</p></article><article><BookOpen /><h3>Education</h3><p>An educational background in Business Management and a Master of Healthcare Administration.</p></article><article><HeartHandshake /><h3>Leadership philosophy</h3><p>Strategic leadership, careful attention to detail, and a customer-first approach guide CEZIK’s service culture.</p></article></div><div className="founder-message"><h2>A commitment to dependable service.</h2><p>Shulamite’s goal is to ensure that clients receive professional cleaning solutions tailored to their properties, schedules, priorities, and project requirements.</p><Link className="button button-emerald" href="/contact#booking">Book an Appointment <ArrowRight size={17} /></Link></div></InteriorShell></>;
}

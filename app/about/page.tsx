import type { Metadata } from "next";
import InteriorShell from "../components/InteriorShell";

export const metadata: Metadata = { title: "About CEZIK Services | New Jersey", description: "Learn how CEZIK Services connects professional cleaning and dependable medical supply support under one trusted New Jersey service company." };

export default function AboutPage() {
  const values = [["Reliability", "We communicate clearly and follow through on agreed next steps."], ["Professional care", "We approach each space, request, and client relationship with respect."], ["Practical flexibility", "We shape cleaning plans and supply support around real operational needs."], ["Service focus", "We make it easier to coordinate essential services through one responsive partner."]];
  return <InteriorShell eyebrow="About CEZIK Services" title="One company built around two essential needs." intro="CEZIK Services was created to support cleaner environments and better access to essential healthcare supplies across New Jersey."><div className="content-grid"><article className="content-card"><h2>Our mission</h2><p>To provide responsive cleaning services and practical medical supply support that help homes, businesses, healthcare providers, and facilities operate with greater confidence.</p></article><article className="content-card"><h2>Our vision</h2><p>To be a dependable New Jersey service partner recognized for organized support, clear communication, and a consistent standard of care across both divisions.</p></article>{values.map(([name, text]) => <article className="content-card" key={name}><h3>{name}</h3><p>{text}</p></article>)}</div></InteriorShell>;
}

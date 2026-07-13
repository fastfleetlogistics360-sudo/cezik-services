import type { Metadata } from "next";
import InteriorShell from "../components/InteriorShell";

export const metadata: Metadata = { title: "About CEZIK Cleaning Services | New Jersey", description: "Learn about CEZIK's professional, responsive approach to residential and commercial cleaning across New Jersey." };

export default function AboutPage() {
  const values = [["Reliability", "We communicate clearly and follow through on agreed cleaning schedules."], ["Professional care", "We approach every home, workplace, and client relationship with respect."], ["Practical flexibility", "We shape cleaning plans around real spaces, priorities, and schedules."], ["Service focus", "We make professional cleaning easier to arrange through responsive, organized support."]];
  return <InteriorShell eyebrow="About CEZIK Cleaning Services" title="Professional cleaning built around care and consistency." intro="CEZIK helps New Jersey homes, businesses, and facilities maintain cleaner, more welcoming spaces through dependable service and clear communication."><div className="content-grid"><article className="content-card"><h2>Our mission</h2><p>To provide responsive, detail-focused cleaning services that help residential and commercial clients maintain spaces they can feel confident in.</p></article><article className="content-card"><h2>Our vision</h2><p>To be a dependable New Jersey cleaning partner recognized for organized support, flexible plans, and consistent attention to detail.</p></article>{values.map(([name, text]) => <article className="content-card" key={name}><h3>{name}</h3><p>{text}</p></article>)}</div></InteriorShell>;
}

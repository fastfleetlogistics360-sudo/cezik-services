import type { Metadata } from "next";
import InteriorShell from "../components/InteriorShell";
import { cleaningServices } from "../data";

export const metadata: Metadata = { title: "Professional Cleaning Services | CEZIK Cleaning Services", description: "Explore residential, commercial, office, janitorial, deep, move, post-construction, and customized cleaning services in New Jersey." };

export default function CleaningPage() {
  return <InteriorShell eyebrow="CEZIK Cleaning" title="Professional cleaning shaped around your space." intro="Flexible residential, commercial, janitorial, and specialty cleaning support for New Jersey homes, businesses, and facilities."><div className="content-grid" id="residential">{cleaningServices.map(([name, text], i) => <article className="content-card" id={i === 1 ? "commercial" : i === 4 ? "specialty" : undefined} key={name}><span className="eyebrow"><span />Service {String(i + 1).padStart(2, "0")}</span><h3>{name}</h3><p>{text}</p></article>)}</div><div className="faq-list"><p className="eyebrow"><span /> Frequently asked questions</p><details><summary>How does booking begin?</summary><p>Tell us about the property, service type, preferred frequency, and timing. CEZIK will review the details and discuss a clear quote and scheduling options.</p></details><details><summary>Can I request a customized cleaning plan?</summary><p>Yes. Customized plans can reflect the type of space, cleaning priorities, frequency, and operational requirements.</p></details><details><summary>Do you provide service everywhere in New Jersey?</summary><p>CEZIK supports selected New Jersey communities. Contact the team to confirm current availability for your address.</p></details></div></InteriorShell>;
}

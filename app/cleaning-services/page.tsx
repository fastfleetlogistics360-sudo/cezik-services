import type { Metadata } from "next";
import InteriorShell from "../components/InteriorShell";
import { cleaningServices } from "../data";

export const metadata: Metadata = { title: "Professional Cleaning Services | CEZIK SERVICES U.S.A.", description: "Explore residential, commercial, office, janitorial, deep, move, post-construction, and customized cleaning services across the United States." };

export default function CleaningPage() {
  return <InteriorShell eyebrow="CEZIK SERVICES" title="Professional cleaning shaped around your space." intro="Flexible residential, commercial, janitorial, and specialty cleaning support for homes, businesses, and facilities across the U.S.A."><div className="content-grid" id="residential">{cleaningServices.map(([name, text], i) => <article className="content-card" id={i === 1 ? "commercial" : i === 4 ? "specialty" : undefined} key={name}><span className="eyebrow"><span />Service {String(i + 1).padStart(2, "0")}</span><h3>{name}</h3><p>{text}</p></article>)}</div><div className="faq-list"><p className="eyebrow"><span /> Frequently asked questions</p><details><summary>How does booking begin?</summary><p>Tell us about the property, service type, preferred frequency, and timing. CEZIK will review the details and discuss a clear quote and scheduling options.</p></details><details><summary>Can I request a customized cleaning plan?</summary><p>Yes. Customized plans can reflect the type of space, cleaning priorities, frequency, and operational requirements.</p></details><details><summary>Where do you provide cleaning services?</summary><p>CEZIK SERVICES supports clients across the U.S.A. Contact the team to confirm service scheduling and availability for your address.</p></details></div></InteriorShell>;
}

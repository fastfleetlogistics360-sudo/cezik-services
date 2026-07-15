import type { Metadata } from "next";
import Icon from "../components/Icons";
import InteriorShell from "../components/InteriorShell";
import { industries } from "../data";

export const metadata: Metadata = { title: "Industries We Serve | CEZIK Cleaning Services", description: "CEZIK supports homeowners, renters, property professionals, offices, rentals, facilities, construction projects, businesses, and event hosts.", alternates: { canonical: "/industries" } };

export default function IndustriesPage() {
  return <InteriorShell eyebrow="Industries we serve" title="Cleaning support for the spaces people depend on." intro="CEZIK works with residential clients, property professionals, commercial organizations, rental operators, construction teams, and event hosts."><div className="section-heading"><div><p className="eyebrow"><span />Who we support</p><h2>Flexible service for varied environments.</h2></div><p>Every space has different priorities. We begin by understanding the property, expected use, timing, frequency, and desired outcome.</p></div><div className="icon-card-grid industries-page-grid">{industries.map(([name, icon]) => <article className="icon-card" key={name}><div className="icon-disc"><Icon name={icon} /></div><h3>{name}</h3><p>Cleaning support planned around the environment, project requirements, and service availability.</p></article>)}</div></InteriorShell>;
}

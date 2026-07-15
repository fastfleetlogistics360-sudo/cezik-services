import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import Icon from "../components/Icons";
import InteriorShell from "../components/InteriorShell";
import { serviceGroups } from "../data";

export const metadata: Metadata = { title: "Residential & Commercial Cleaning Services | CEZIK", description: "Explore residential, commercial, rental, post-construction, property, facility, and after-party cleaning from CEZIK Services LLC.", alternates: { canonical: "/services" } };

export default function ServicesPage() {
  return <InteriorShell eyebrow="Our services" title="Professional cleaning shaped around your space." intro="Flexible residential, commercial, and specialized cleaning for homes, workplaces, rentals, properties, facilities, projects, and events."><div className="service-group-list">{serviceGroups.map((group) => <section className="service-group" id={group.id} key={group.id}><div className="service-group-intro"><div className="icon-disc large"><Icon name={group.icon} size={30} /></div><h2>{group.title}</h2><p>{group.description}</p><Link className="text-link" href="/contact#booking">Request a Quote <ArrowRight size={16} /></Link></div><div className="service-detail-grid">{group.services.map((service) => <article key={service}><Check size={18} /><h3>{service}</h3><p>{service === "After-Party Cleanup" ? "Thorough post-event cleaning that helps restore homes, venues, and gathering spaces after celebrations and special occasions." : `A practical, detail-focused ${service.toLowerCase()} plan tailored to the property, schedule, and cleaning priorities.`}</p></article>)}</div></section>)}</div></InteriorShell>;
}

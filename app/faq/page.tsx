import type { Metadata } from "next";
import InteriorShell from "../components/InteriorShell";

export const metadata: Metadata = { title: "Cleaning FAQs | CEZIK Services LLC", description: "Answers to common questions about booking, service areas, cleaning plans, preparation, scheduling, and CEZIK cleaning services.", alternates: { canonical: "/faq" } };
const faqs = [
  ["How do I request a cleaning appointment?", "Complete the booking form with your contact information, location, service type, preferred date, and project details. CEZIK will review the request and follow up to discuss availability and scope."],
  ["Does CEZIK serve areas outside New Jersey?", "Yes. CEZIK Services LLC is based in New Jersey and serves clients across the United States. Availability may vary by location and project requirements."],
  ["Can I request a customized cleaning plan?", "Yes. Cleaning plans can reflect the property type, priorities, desired frequency, timing, and operational requirements."],
  ["What residential cleaning is available?", "Residential options include apartment, condominium, house, routine, customized deep, move-in, and move-out cleaning."],
  ["What commercial cleaning is available?", "Commercial options include office, workplace, apartment-complex common-area, property-management support, and facility cleaning."],
  ["Does CEZIK provide After-Party Cleanup?", "Yes. CEZIK offers After-Party Cleanup for homes, venues, and gathering spaces after celebrations and special occasions."],
  ["Can I request Airbnb or vacation-rental cleaning?", "Yes. Airbnb cleaning and vacation-rental turnover cleaning are available as specialized services, subject to location and scheduling."],
  ["Is a preferred date guaranteed when I submit the form?", "No. The preferred date helps CEZIK understand your request. Scheduling and availability are confirmed during follow-up."],
];
export default function FAQPage() { return <InteriorShell eyebrow="Frequently asked questions" title="Clear answers before your cleaning begins." intro="Learn more about services, booking, availability, and what to expect when you contact CEZIK."><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></InteriorShell>; }

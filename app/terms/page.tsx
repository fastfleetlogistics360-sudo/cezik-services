import type { Metadata } from "next";
import InteriorShell from "../components/InteriorShell";

export const metadata: Metadata = { title: "Terms & Conditions", description: "Terms governing use of the CEZIK Services LLC website and cleaning enquiry forms.", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return <InteriorShell eyebrow="Legal" title="Terms & Conditions" intro="Terms governing use of the CEZIK Services LLC website." cta={false}><div className="legal-copy"><p>This website provides general information about CEZIK Services LLC. Website content and form submission do not create a binding service, pricing, scheduling, or availability agreement.</p><h2>Quotes and availability</h2><p>Cleaning services, project scope, frequency, scheduling, service arrangements, and pricing are subject to confirmation by CEZIK. Service availability may vary by location and project requirements.</p><h2>Booking requests</h2><p>A preferred date submitted through the website is a request only. CEZIK will confirm accepted appointments and service details directly with the client.</p><h2>Website use</h2><p>Visitors should provide accurate enquiry information and avoid submitting payment information or other sensitive data through the general booking form.</p></div></InteriorShell>;
}

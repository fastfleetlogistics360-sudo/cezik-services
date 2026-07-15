import type { Metadata } from "next";
import InteriorShell from "../components/InteriorShell";

export const metadata: Metadata = { title: "Privacy Policy", description: "Privacy information for CEZIK Services LLC website visitors and cleaning enquiries.", alternates: { canonical: "/privacy-policy" } };

export default function PrivacyPolicyPage() {
  return <InteriorShell eyebrow="Legal" title="Privacy Policy" intro="How CEZIK Services LLC handles information submitted through this website." cta={false}><div className="legal-copy"><p>CEZIK Services LLC respects the privacy of website visitors. Information entered into the booking form should be limited to details needed to discuss a cleaning service or enquiry.</p><h2>Information you provide</h2><p>This may include your name, email address, phone number, state, city, property or facility type, requested cleaning service, preferred date, desired frequency, and project details.</p><h2>How information is used</h2><p>Submitted information is sent to CEZIK Services for booking follow-up, quote preparation, availability confirmation, and coordination of requested cleaning services. Please do not submit payment-card information or other sensitive data through the booking form.</p><h2>Website administration</h2><p>The private website administration area is restricted to authorized CEZIK personnel. Administrative sessions use secure, HTTP-only browser cookies.</p><h2>Contact</h2><p>For privacy questions, call CEZIK Services LLC at <a href="tel:+19735248257">(973) 524 8257</a>.</p></div></InteriorShell>;
}

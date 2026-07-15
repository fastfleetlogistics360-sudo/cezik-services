import type { Metadata } from "next";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import QuoteForm from "../components/QuoteForm";
import InteriorShell from "../components/InteriorShell";

export const metadata: Metadata = { title: "Contact & Book Cleaning | CEZIK Services LLC", description: "Contact CEZIK Services LLC to request residential, commercial, rental, property, facility, post-construction, or after-party cleaning.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return <InteriorShell eyebrow="Contact us" title="Tell us how we can help clean your space." intro="Share your location, property type, preferred service, timing, and priorities. Your request will be sent directly to CEZIK Services." cta={false}><div className="contact-page-grid" id="booking"><aside><p className="eyebrow"><span />Contact details</p><h2>Start the conversation.</h2><div className="contact-methods"><a href="tel:+19735248257"><Phone /><span><small>Phone</small><strong>(973) 524 8257</strong></span></a><div><Mail /><span><small>Booking enquiries</small><strong>Use the secure form</strong></span></div><a href="https://maps.google.com/?q=10+Troy+Court+Maplewood+NJ+07040" target="_blank" rel="noreferrer"><MapPin /><span><small>New Jersey branch</small><strong>10 Troy Court, Maplewood, NJ 07040</strong></span></a><div><Clock3 /><span><small>Service coverage</small><strong>Based in New Jersey, serving the United States</strong></span></div></div><p className="availability-copy">Service availability may vary by location and project requirements. Contact CEZIK Services LLC to discuss your cleaning needs.</p></aside><QuoteForm /></div></InteriorShell>;
}

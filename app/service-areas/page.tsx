import type { Metadata } from "next";
import { Building2, MapPin, MapPinned, UsersRound } from "lucide-react";
import InteriorShell from "../components/InteriorShell";

export const metadata: Metadata = { title: "Nationwide Cleaning Service Areas | CEZIK", description: "CEZIK Services LLC is based in New Jersey and serves residential and commercial cleaning clients across the United States.", alternates: { canonical: "/service-areas" } };

export default function ServiceAreasPage() {
  return <InteriorShell eyebrow="Service areas" title="Based in New Jersey, serving clients across the United States." intro="Contact CEZIK to discuss availability for your location, property, schedule, and project requirements."><div className="coverage-statement"><MapPinned size={34} /><div><h2>Nationwide service enquiries</h2><p>CEZIK Services LLC welcomes residential, commercial, property, rental, facility, construction, and event-cleaning enquiries from across the United States.</p></div></div><div className="coverage-cards"><article><MapPin /><h3>New Jersey home base</h3><p>Our branch is located at 10 Troy Court, Maplewood, NJ 07040.</p></article><article><UsersRound /><h3>Residential coverage</h3><p>Homeowners, renters, and residents can enquire about routine, deep, move, and customized cleaning.</p></article><article><Building2 /><h3>Commercial & multi-location enquiries</h3><p>Businesses, facilities, property teams, and multi-location clients can discuss ongoing or project-based support.</p></article></div><div className="availability-note"><strong>Availability statement</strong><p>Service availability may vary by location and project requirements. Contact CEZIK Services LLC to discuss your cleaning needs.</p></div></InteriorShell>;
}

import type { Metadata } from "next";
import Image from "next/image";
import InteriorShell from "../components/InteriorShell";
import { getSiteContent } from "../lib/site-content";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Cleaning Gallery | CEZIK Services LLC", description: "Explore residential, commercial, rental, property, and facility cleaning environments supported by CEZIK Services LLC.", alternates: { canonical: "/gallery" } };

export default async function GalleryPage() {
  const content = await getSiteContent();
  return <InteriorShell eyebrow="Gallery" title="Clean spaces, carefully presented." intro="A visual look at the residential, commercial, property, rental, and facility environments CEZIK is prepared to support."><div className="gallery-grid">{content.gallery.map((item) => <figure key={`${item.title}-${item.image}`}><Image src={item.image} alt={item.alt} width={900} height={720} unoptimized /><figcaption><small>{item.category}</small><h2>{item.title}</h2></figcaption></figure>)}</div></InteriorShell>;
}

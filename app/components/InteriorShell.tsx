import { ArrowRight } from "lucide-react";
import Link from "next/link";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

export default function InteriorShell({ eyebrow, title, intro, children, cta = true }: { eyebrow: string; title: string; intro: string; children: React.ReactNode; cta?: boolean }) {
  return <main><SiteHeader /><section className="interior-hero"><div className="shell"><p className="eyebrow light"><span />{eyebrow}</p><h1>{title}</h1><p>{intro}</p></div></section><section className="interior-content"><div className="shell">{children}</div></section>{cta && <section className="interior-cta"><div className="shell"><div><p className="eyebrow light"><span />Let’s talk</p><h2>A cleaner space starts with one conversation.</h2></div><Link className="button button-white" href="/contact#booking">Book an Appointment <ArrowRight size={17} /></Link></div></section>}<SiteFooter /></main>;
}

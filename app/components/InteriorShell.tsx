import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import Link from "next/link";

export default function InteriorShell({ eyebrow, title, intro, children, cta = true }: { eyebrow: string; title: string; intro: string; children: React.ReactNode; cta?: boolean }) {
  return <main><SiteHeader /><section className="interior-hero"><div className="shell"><p className="eyebrow light"><span />{eyebrow}</p><h1>{title}</h1><p>{intro}</p></div></section><section className="interior-content"><div className="shell">{children}</div></section>{cta && <section className="interior-cta"><div className="shell"><h2>Reliable service starts<br />with one conversation.</h2><Link className="button button-white" href="/#contact">Request a Quote <span>↗</span></Link></div></section>}<SiteFooter /></main>;
}

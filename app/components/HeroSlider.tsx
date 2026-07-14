"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { HeroSlide } from "../data";
import SiteHeader from "./SiteHeader";

export default function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  useEffect(() => { const timer = window.setInterval(() => setActive((index) => (index + 1) % slides.length), 6500); return () => window.clearInterval(timer); }, [slides.length]);
  const current = slides[active] ?? slides[0];
  if (!current) return null;
  return <section className="hero" aria-roledescription="carousel" aria-label="CEZIK Services cleaning highlights"><div className="hero-slides" aria-hidden="true">{slides.map((item, index) => <div className={`hero-slide ${index === active ? "is-active" : ""}`} key={`${item.image}-${index}`} style={{ backgroundImage: `url(${item.image})` }} />)}</div><div className="hero-overlay" /><SiteHeader overlay /><div className="hero-content shell" aria-live="polite"><p className="eyebrow light"><span />{current.eyebrow}</p><h1>{current.title}<br /><em>{current.accent}</em></h1><p className="hero-copy">{current.text}</p><div className="hero-cta-row"><Link className="button button-white" href="/services">Explore Our Services <ArrowRight size={17} /></Link><Link className="text-link light-link" href="/contact#booking">Book an Appointment <ArrowRight size={16} /></Link></div></div><div className="hero-bottom shell"><div className="slider-controls"><button type="button" onClick={() => setActive((active + slides.length - 1) % slides.length)} aria-label="Previous slide"><ArrowLeft size={15} /></button><div className="slider-track" aria-hidden="true"><i style={{ width: `${((active + 1) / slides.length) * 100}%` }} /></div><button type="button" onClick={() => setActive((active + 1) % slides.length)} aria-label="Next slide"><ArrowRight size={15} /></button></div><p>Residential <span /> Commercial <span /> Specialized Cleaning</p></div></section>;
}

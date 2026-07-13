"use client";

import { useEffect, useState } from "react";
import QuoteForm from "./components/QuoteForm";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import { cleaningServices, industries } from "./data";

const slides = [
  { image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=2200&q=85", eyebrow: "Professional cleaning across the U.S.A.", title: <>A cleaner space.<br /><em>A lighter day.</em></>, text: "Reliable residential and commercial cleaning tailored to your property, priorities, and schedule.", primary: ["Explore Our Services", "#services"], secondary: ["Request a Quote", "#contact"] },
  { image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=2200&q=85", eyebrow: "Residential cleaning", title: <>Come home to<br /><em>beautifully clean.</em></>, text: "Thoughtful recurring, deep, move-in, and move-out cleaning that gives you more time for what matters.", primary: ["View Home Cleaning", "/cleaning-services#residential"], secondary: ["Get a Home Quote", "#contact"] },
  { image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=85", eyebrow: "Commercial & facility cleaning", title: <>Professional spaces.<br /><em>Consistently cared for.</em></>, text: "Dependable office, janitorial, post-construction, and customized cleaning for businesses and facilities.", primary: ["View Commercial Cleaning", "/cleaning-services#commercial"], secondary: ["Discuss Your Facility", "#contact"] },
];

const reasons = ["Reliable and responsive service", "Professional service personnel", "Flexible cleaning plans", "Detail-focused care", "Residential and commercial coverage", "Clear communication", "Nationwide service coverage", "Customized project support"];

export default function Home() {
  const [slide, setSlide] = useState(0);
  useEffect(() => { const timer = window.setInterval(() => setSlide((i) => (i + 1) % slides.length), 6500); return () => window.clearInterval(timer); }, []);
  const current = slides[slide];

  return <main>
    <section className="hero" id="home" aria-roledescription="carousel" aria-label="CEZIK SERVICES cleaning highlights">
      <div className="hero-slides" aria-hidden="true">{slides.map((item, i) => <div className={`hero-slide ${i === slide ? "is-active" : ""}`} key={item.image} style={{ backgroundImage: `url(${item.image})` }} />)}</div><div className="hero-overlay" />
      <SiteHeader overlay />
      <div className="hero-content shell" aria-live="polite"><p className="eyebrow light"><span />{current.eyebrow}</p><h1>{current.title}</h1><p className="hero-copy">{current.text}</p><div className="hero-cta-row"><a className="button button-white" href={current.primary[1]}>{current.primary[0]}<span>↗</span></a><a className="text-link light-link" href={current.secondary[1]}>{current.secondary[0]}<span>↗</span></a></div></div>
      <div className="hero-bottom shell"><div className="slider-controls"><button type="button" onClick={() => setSlide((slide + slides.length - 1) % slides.length)} aria-label="Previous slide">←</button><span>0{slide + 1}</span><div className="slider-track"><i style={{ width: `${((slide + 1) / slides.length) * 100}%` }} /></div><span>0{slides.length}</span><button type="button" onClick={() => setSlide((slide + 1) % slides.length)} aria-label="Next slide">→</button></div><div className="hero-proof"><span className="division-dot cleaning-dot" /><span>Residential</span><span className="division-dot cleaning-dot" /><span>Commercial</span><span className="division-dot cleaning-dot" /><span>Specialty Cleaning</span></div></div>
    </section>

    <section className="trust-strip"><div className="shell trust-inner"><p>Professional cleaning.<br /><strong>Thoughtfully delivered.</strong></p><div className="trust-items"><span><i>✓</i> Nationwide coverage</span><span><i>✓</i> Responsive support</span><span><i>✓</i> Flexible cleaning plans</span></div></div></section>

    <section className="section intro" id="about"><div className="shell intro-grid"><div><p className="eyebrow"><span /> About CEZIK SERVICES</p><h2>Care you can see.<br /><em>Quality you can feel.</em></h2></div><div className="intro-copy"><p>CEZIK SERVICES provides professional residential, commercial, janitorial, and specialty cleaning for homes, businesses, and facilities across the United States.</p><p>Our goal is simple: make it easier to maintain cleaner, more welcoming spaces through reliable service, thoughtful attention, and clear communication.</p><a className="text-link" href="/about">Discover our approach <span>↗</span></a></div></div></section>

    <section className="section division-section" id="services"><div className="shell"><div className="section-heading"><div><p className="eyebrow"><span /> Cleaning solutions</p><h2>One trusted team.<br /><em>Every kind of space.</em></h2></div><p>From routine home care to ongoing facility support, CEZIK shapes each cleaning plan around the property, priorities, and schedule.</p></div><div className="cleaning-path-grid">
      <article className="cleaning-path residential-path"><span>01 · Residential</span><h3>Home cleaning designed around your life.</h3><p>Recurring, deep, move-in, and move-out cleaning with attentive care for the rooms and details that matter most.</p><a className="text-link" href="/cleaning-services#residential">Explore Residential Cleaning <b>↗</b></a></article>
      <article className="cleaning-path commercial-path"><span>02 · Commercial</span><h3>Consistent care for professional spaces.</h3><p>Office, commercial, and janitorial cleaning that supports orderly, welcoming, and productive environments.</p><a className="text-link" href="/cleaning-services#commercial">Explore Commercial Cleaning <b>↗</b></a></article>
      <article className="cleaning-path specialty-path"><span>03 · Specialty</span><h3>Extra support for projects and transitions.</h3><p>Deep, post-construction, and customized cleaning for spaces that need a more focused approach.</p><a className="text-link" href="/cleaning-services#specialty">Explore Specialty Cleaning <b>↗</b></a></article>
    </div></div></section>

    <section className="section overview cleaning-overview"><div className="shell"><div className="section-heading"><div><p className="eyebrow"><span /> Our services</p><h2>Clean spaces,<br /><em>beautifully cared for.</em></h2></div><a className="text-link" href="/cleaning-services">View all cleaning services <span>↗</span></a></div><div className="service-grid">{cleaningServices.map(([name, text], i) => <article className="service-card" key={name}><span className="service-number">0{i + 1}</span><div className="service-icon" aria-hidden="true">✦</div><h3>{name}</h3><p>{text}</p></article>)}</div></div></section>

    <section className="section industries" id="industries"><div className="shell"><div className="section-heading"><div><p className="eyebrow light"><span /> Industries we serve</p><h2>Cleaning support for<br /><em>real environments.</em></h2></div><p>CEZIK works with residential, commercial, institutional, community, and care-focused properties.</p></div><div className="industry-grid">{industries.map((name, i) => <div key={name}><span>{String(i + 1).padStart(2, "0")}</span><strong>{name}</strong></div>)}</div></div></section>

    <section className="section why"><div className="shell why-grid"><div><p className="eyebrow"><span /> Why choose CEZIK</p><h2>Service built around<br /><em>clarity and care.</em></h2><p className="muted">We focus on the fundamentals clients depend on: responsiveness, professionalism, flexible options, and consistent attention to detail.</p></div><div className="reason-grid">{reasons.map((reason, i) => <div key={reason}><span>0{i + 1}</span><strong>{reason}</strong></div>)}</div></div></section>

    <section className="section process"><div className="shell"><div className="section-heading"><div><p className="eyebrow emerald"><span /> How it works</p><h2>A clear path from<br /><em>request to clean.</em></h2></div><p>A straightforward process makes it easy to plan the right service for your space.</p></div><div className="process-grid">{[["Tell Us About Your Space", "Share the property type, size, priorities, and preferred timing."], ["Receive a Clear Quote", "We review the scope, frequency, timing, and service area."], ["Confirm Your Cleaning", "Approve the cleaning plan and available schedule."], ["CEZIK Handles the Rest", "Our team provides the service and keeps communication clear."]].map(([name, text], i) => <article key={name}><span>0{i + 1}</span><h3>{name}</h3><p>{text}</p></article>)}</div></div></section>

    <section className="section service-areas" id="service-areas"><div className="shell area-grid"><div><p className="eyebrow light"><span /> Nationwide service</p><h2>Professional cleaning<br /><em>across the U.S.A.</em></h2></div><div><p>CEZIK SERVICES supports residential and commercial clients across the United States. Contact our team to confirm scheduling and service availability for your address.</p><p className="address-line">New Jersey branch: 10 Troy Court, Maplewood, NJ 07040</p><a className="button button-white" href="#contact">Confirm Availability <span>↗</span></a></div></div></section>

    <section className="section trust-statement"><div className="shell trust-statement-inner"><p className="eyebrow"><span /> Our service commitment</p><h2>Trust is earned through<br /><em>consistent follow-through.</em></h2><p>This space is reserved for verified client feedback. Until genuine testimonials are provided, CEZIK will let clear communication, professional cleaning, and dependable service speak for the brand.</p></div></section>

    <section className="section contact" id="contact"><div className="shell contact-layout"><div className="contact-intro"><p className="eyebrow"><span /> Request a quote</p><h2>A cleaner space starts<br /><em>with one conversation.</em></h2><p>Tell us about your home, workplace, or facility and we will help shape a cleaning plan around your needs.</p><div className="contact-details"><a href="tel:+19735248257"><small>Call us</small><strong>(973) 524 8257</strong></a><a href="https://maps.google.com/?q=10+Troy+Court+Maplewood+NJ+07040" target="_blank" rel="noreferrer"><small>Visit us</small><strong>10 Troy Court<br />Maplewood, NJ 07040</strong></a></div></div><QuoteForm /></div></section>
    <SiteFooter />
  </main>;
}

"use client";

import { useEffect, useState } from "react";
import QuoteForm from "./components/QuoteForm";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import { cleaningServices, industries, medicalCategories } from "./data";

const slides = [
  { image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=2200&q=85", eyebrow: "One company · Two essential divisions", title: <>Professional Cleaning and<br /><em>Medical Supply Solutions</em></>, text: "Reliable support for homes, businesses, healthcare providers, and facilities across New Jersey.", primary: ["Explore Our Services", "#divisions"], secondary: ["Request a Quote", "#contact"] },
  { image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=2200&q=85", eyebrow: "CEZIK Cleaning", title: <>Cleaning Services<br /><em>You Can Rely On</em></>, text: "Professional residential, commercial, janitorial, deep-cleaning, and facility services tailored to your needs.", primary: ["View Cleaning Services", "/cleaning-services"], secondary: ["Get a Cleaning Quote", "#contact"] },
  { image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=2200&q=85", eyebrow: "CEZIK Medical", title: <>Medical Supplies for<br /><em>Everyday Care</em></>, text: "Dependable medical, safety, and healthcare essentials for clinics, caregivers, facilities, businesses, and families.", primary: ["View Medical Supplies", "/medical-supplies"], secondary: ["Contact Our Team", "#contact"] },
];

const reasons = ["Reliable and responsive service", "Professional service personnel", "Flexible service plans", "Quality-focused cleaning", "Dependable supply support", "Residential and commercial coverage", "Clear communication", "New Jersey-based service"];

export default function Home() {
  const [slide, setSlide] = useState(0);
  useEffect(() => { const timer = window.setInterval(() => setSlide((i) => (i + 1) % slides.length), 6500); return () => window.clearInterval(timer); }, []);
  const current = slides[slide];

  return <main>
    <section className="hero" id="home" aria-roledescription="carousel" aria-label="CEZIK Services highlights">
      <div className="hero-slides" aria-hidden="true">{slides.map((item, i) => <div className={`hero-slide ${i === slide ? "is-active" : ""}`} key={item.image} style={{ backgroundImage: `url(${item.image})` }} />)}</div><div className="hero-overlay" />
      <SiteHeader overlay />
      <div className="hero-content shell" aria-live="polite"><p className="eyebrow light"><span />{current.eyebrow}</p><h1>{current.title}</h1><p className="hero-copy">{current.text}</p><div className="hero-cta-row"><a className="button button-white" href={current.primary[1]}>{current.primary[0]}<span>↗</span></a><a className="text-link light-link" href={current.secondary[1]}>{current.secondary[0]}<span>↗</span></a></div></div>
      <div className="hero-bottom shell"><div className="slider-controls"><button type="button" onClick={() => setSlide((slide + slides.length - 1) % slides.length)} aria-label="Previous slide">←</button><span>0{slide + 1}</span><div className="slider-track"><i style={{ width: `${((slide + 1) / slides.length) * 100}%` }} /></div><span>0{slides.length}</span><button type="button" onClick={() => setSlide((slide + 1) % slides.length)} aria-label="Next slide">→</button></div><div className="hero-proof"><span className="division-dot cleaning-dot" /><span>CEZIK Cleaning</span><span className="division-dot medical-dot" /><span>CEZIK Medical</span></div></div>
    </section>

    <section className="trust-strip"><div className="shell trust-inner"><p>One trusted company.<br /><strong>Two essential service divisions.</strong></p><div className="trust-items"><span><i>✓</i> New Jersey based</span><span><i>✓</i> Responsive support</span><span><i>✓</i> Flexible solutions</span></div></div></section>

    <section className="section intro" id="about"><div className="shell intro-grid"><div><p className="eyebrow"><span /> About CEZIK Services</p><h2>Cleaner spaces.<br /><em>Better access to essentials.</em></h2></div><div className="intro-copy"><p>CEZIK Services provides professional cleaning solutions and dependable medical supplies to individuals, businesses, healthcare providers, and facilities throughout New Jersey.</p><p>Our goal is to make it easier to maintain cleaner environments and source essential healthcare products through one reliable service partner.</p><a className="text-link" href="/about">Discover our approach <span>↗</span></a></div></div></section>

    <section className="section division-section" id="divisions"><div className="shell"><div className="section-heading"><div><p className="eyebrow"><span /> Our divisions</p><h2>Two specialties.<br /><em>One standard of care.</em></h2></div><p>Each CEZIK division has a focused role, connected by responsive service, clear communication, and practical support.</p></div><div className="division-grid">
      <article className="division-card cleaning-division"><div className="division-image" /><div className="division-content"><span className="division-label">01 · CEZIK Cleaning</span><h3>Professional cleaning for the spaces that matter.</h3><p>Services designed for homes, offices, businesses, and facilities.</p><ul>{cleaningServices.slice(0, 6).map(([name]) => <li key={name}>{name}</li>)}</ul><a className="button button-navy" href="/cleaning-services">Explore Cleaning Services <span>↗</span></a></div></article>
      <article className="division-card medical-division"><div className="division-image" /><div className="division-content"><span className="division-label">02 · CEZIK Medical</span><h3>Dependable supplies for everyday care.</h3><p>Healthcare essentials for clinics, facilities, caregivers, businesses, and home use.</p><ul>{medicalCategories.slice(0, 6).map(([name]) => <li key={name}>{name}</li>)}</ul><a className="button button-emerald" href="/medical-supplies">Explore Medical Supplies <span>↗</span></a></div></article>
    </div></div></section>

    <section className="section overview cleaning-overview" id="cleaning"><div className="shell"><div className="section-heading"><div><p className="eyebrow"><span /> CEZIK Cleaning</p><h2>Professional care for<br /><em>every kind of space.</em></h2></div><a className="text-link" href="/cleaning-services">View all cleaning services <span>↗</span></a></div><div className="service-grid">{cleaningServices.map(([name, text], i) => <article className="service-card" key={name}><span className="service-number">0{i + 1}</span><div className="service-icon" aria-hidden="true">✦</div><h3>{name}</h3><p>{text}</p></article>)}</div></div></section>

    <section className="section overview medical-overview" id="medical"><div className="shell"><div className="section-heading"><div><p className="eyebrow emerald"><span /> CEZIK Medical</p><h2>Essential supplies.<br /><em>Responsive support.</em></h2></div><p>Tell us what you need, including category, quantity, and timing. Our team will confirm availability and next steps—without turning a service relationship into an impersonal checkout process.</p></div><div className="medical-grid">{medicalCategories.map(([name, text], i) => <article className="medical-card" key={name}><span>{String(i + 1).padStart(2, "0")}</span><h3>{name}</h3><p>{text}</p></article>)}</div><a className="button button-emerald section-button" href="#contact">Request a Product Quote <span>↗</span></a></div></section>

    <section className="section industries" id="industries"><div className="shell"><div className="section-heading"><div><p className="eyebrow light"><span /> Industries we serve</p><h2>Support shaped around<br /><em>real environments.</em></h2></div><p>CEZIK works with residential, commercial, institutional, community, and care-focused clients.</p></div><div className="industry-grid">{industries.map((name, i) => <div key={name}><span>{String(i + 1).padStart(2, "0")}</span><strong>{name}</strong></div>)}</div></div></section>

    <section className="section why"><div className="shell why-grid"><div><p className="eyebrow"><span /> Why choose CEZIK</p><h2>Service built around<br /><em>clarity and care.</em></h2><p className="muted">We focus on the fundamentals clients depend on: responsiveness, professionalism, practical options, and straightforward communication.</p></div><div className="reason-grid">{reasons.map((reason, i) => <div key={reason}><span>0{i + 1}</span><strong>{reason}</strong></div>)}</div></div></section>

    <section className="section process"><div className="shell"><div className="section-heading"><div><p className="eyebrow emerald"><span /> How it works</p><h2>A clear path from<br /><em>request to result.</em></h2></div><p>The same straightforward process supports both service divisions.</p></div><div className="process-grid">{[["Tell Us What You Need", "Share your cleaning requirements or medical supply categories."], ["Receive a Clear Quote", "We review the scope, quantities, timing, and service area."], ["Confirm Your Request", "Approve the service schedule or product arrangement."], ["CEZIK Handles the Rest", "Our team coordinates the next steps and keeps you informed."]].map(([name, text], i) => <article key={name}><span>0{i + 1}</span><h3>{name}</h3><p>{text}</p></article>)}</div></div></section>

    <section className="section service-areas" id="service-areas"><div className="shell area-grid"><div><p className="eyebrow light"><span /> Service areas</p><h2>Proudly serving<br /><em>New Jersey.</em></h2></div><div><p>CEZIK Services supports clients across selected communities in New Jersey. Contact our team to confirm cleaning or medical supply service availability in your area.</p><p className="address-line">Based at 10 Troy Court, Maplewood, NJ 07040</p><a className="button button-white" href="#contact">Confirm Availability <span>↗</span></a></div></div></section>

    <section className="section trust-statement"><div className="shell trust-statement-inner"><p className="eyebrow"><span /> Our service commitment</p><h2>Trust is earned through<br /><em>consistent follow-through.</em></h2><p>This space is reserved for verified client feedback. Until genuine testimonials are provided, CEZIK will let clear communication, professional service, and dependable support speak for the brand.</p></div></section>

    <section className="section contact" id="contact"><div className="shell contact-layout"><div className="contact-intro"><p className="eyebrow"><span /> Request a quote</p><h2>Reliable service starts<br /><em>with one conversation.</em></h2><p>Whether you need professional cleaning or dependable medical supplies, CEZIK Services is ready to help.</p><div className="contact-details"><a href="tel:+19735248257"><small>Call us</small><strong>(973) 524 8257</strong></a><a href="https://maps.google.com/?q=10+Troy+Court+Maplewood+NJ+07040" target="_blank" rel="noreferrer"><small>Visit us</small><strong>10 Troy Court<br />Maplewood, NJ 07040</strong></a></div></div><QuoteForm /></div></section>
    <SiteFooter />
  </main>;
}

"use client";

import { FormEvent, useEffect, useState } from "react";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=2200&q=85",
    label: "Professional home cleaning",
  },
  {
    image:
      "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=2200&q=85",
    label: "A fresh, spotless home",
  },
  {
    image:
      "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=2200&q=85",
    label: "Detailed care in every room",
  },
];

const services = [
  {
    number: "01",
    title: "Residential Cleaning",
    text: "Reliable recurring care that keeps your home calm, comfortable, and consistently clean.",
    tags: ["Weekly", "Bi-weekly", "Monthly"],
  },
  {
    number: "02",
    title: "Deep Cleaning",
    text: "A meticulous top-to-bottom reset for the spaces and details that need extra attention.",
    tags: ["Kitchen", "Bathrooms", "Hard-to-reach"],
  },
  {
    number: "03",
    title: "Move In / Move Out",
    text: "Leave a beautiful first or final impression with a thorough, stress-free clean.",
    tags: ["Apartments", "Homes", "Rentals"],
  },
  {
    number: "04",
    title: "Office Cleaning",
    text: "Professional cleaning for productive, welcoming workspaces and shared environments.",
    tags: ["Offices", "Studios", "Small business"],
  },
];

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(
      () => setSlide((current) => (current + 1) % slides.length),
      5600,
    );
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <section className="hero" id="home" aria-label="CEZIK cleaning services">
        <div className="hero-slides" aria-hidden="true">
          {slides.map((item, index) => (
            <div
              className={`hero-slide ${index === slide ? "is-active" : ""}`}
              key={item.image}
              style={{ backgroundImage: `url(${item.image})` }}
            />
          ))}
        </div>
        <div className="hero-overlay" />

        <header className="site-header">
          <a className="brand" href="#home" aria-label="CEZIK home">
            <span className="brand-mark"><i /><i /><i /></span>
            <span>CEZIK</span>
          </a>
          <div className="header-actions">
            <a className="header-phone" href="tel:+19735248257">
              <small>Call for a free estimate</small>
              <strong>(973) 524 8257</strong>
            </a>
            <button
              className={`menu-button ${menuOpen ? "is-open" : ""}`}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="main-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </header>

        <div className={`menu-panel ${menuOpen ? "is-open" : ""}`} id="main-menu">
          <nav aria-label="Main navigation">
            {[
              ["01", "Our Services", "#services"],
              ["02", "Testimonials", "#testimonials"],
              ["03", "About the Founder", "#founder"],
              ["04", "Contact Us", "#contact"],
            ].map(([number, label, href]) => (
              <a href={href} onClick={closeMenu} key={href}>
                <small>{number}</small><span>{label}</span><b>↗</b>
              </a>
            ))}
          </nav>
          <div className="menu-contact">
            <span>Serving Maplewood &amp; surrounding New Jersey communities</span>
            <a href="tel:+19735248257">(973) 524 8257</a>
          </div>
        </div>

        <div className="hero-content shell">
          <p className="eyebrow light"><span /> Maplewood&apos;s trusted cleaning team</p>
          <h1>A cleaner home.<br /><em>A lighter life.</em></h1>
          <p className="hero-copy">
            Thoughtful, dependable cleaning for homes and businesses—delivered with care, precision, and pride.
          </p>
          <div className="hero-cta-row">
            <a className="button button-white" href="#contact">Get a free estimate <span>↗</span></a>
            <a className="text-link light-link" href="#services">Explore our services <span>↓</span></a>
          </div>
        </div>

        <div className="hero-bottom shell">
          <div className="slider-controls">
            <span>0{slide + 1}</span>
            <div className="slider-track"><i style={{ width: `${((slide + 1) / slides.length) * 100}%` }} /></div>
            <span>0{slides.length}</span>
            <div className="slider-dots" role="group" aria-label="Hero slides">
              {slides.map((item, index) => (
                <button
                  key={item.label}
                  type="button"
                  className={index === slide ? "active" : ""}
                  onClick={() => setSlide(index)}
                  aria-label={`Show ${item.label}`}
                />
              ))}
            </div>
          </div>
          <div className="hero-proof">
            <span className="stars">★★★★★</span>
            <span><strong>Trusted service</strong><small>Local care. Beautiful results.</small></span>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Our service values">
        <div className="shell trust-inner">
          <p>Care you can see.<br /><strong>Quality you can feel.</strong></p>
          <div className="trust-items">
            <span><i>✓</i> Detail-driven</span>
            <span><i>✓</i> Dependable team</span>
            <span><i>✓</i> Personalized care</span>
          </div>
        </div>
      </section>

      <section className="section services" id="services">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> Our services</p>
              <h2>Clean spaces,<br /><em>beautifully cared for.</em></h2>
            </div>
            <p>Every space is different. CEZIK delivers attentive, flexible cleaning that fits your home, schedule, and standards.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <span className="service-number">{service.number}</span>
                <div className="service-icon" aria-hidden="true">✦</div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section founder" id="founder">
        <div className="founder-image" role="img" aria-label="Cleaning professional preparing a bright room">
          <div className="founder-badge"><strong>100%</strong><span>Care in every clean</span></div>
        </div>
        <div className="founder-copy">
          <p className="eyebrow"><span /> Meet the founder</p>
          <h2>Built on care.<br /><em>Driven by excellence.</em></h2>
          <blockquote>“A truly clean space doesn&apos;t just look different—it changes how you feel in it.”</blockquote>
          <p>
            CEZIK was founded with one clear belief: every client deserves cleaning they can trust and service that feels genuinely personal. What began as a passion for creating calm, healthy spaces has grown into a local company known for thoughtful details and consistent care.
          </p>
          <p>We treat every home and workplace with the same respect we would give our own.</p>
          <a className="text-link" href="#contact">Work with CEZIK <span>↗</span></a>
        </div>
      </section>

      <section className="section testimonials" id="testimonials">
        <div className="shell testimonial-layout">
          <div>
            <p className="eyebrow light"><span /> Client stories</p>
            <h2>The kind of clean<br /><em>people talk about.</em></h2>
            <div className="quote-mark">“</div>
          </div>
          <article className="testimonial-card">
            <div className="stars">★★★★★</div>
            <blockquote>
              CEZIK transformed our home. Every room felt brighter, calmer, and incredibly fresh. The attention to detail was beyond anything we&apos;ve experienced before.
            </blockquote>
            <div className="client">
              <span>JM</span>
              <p><strong>Jennifer M.</strong><small>Maplewood, NJ · Residential client</small></p>
            </div>
          </article>
          <aside>
            <strong>5.0</strong>
            <span className="stars">★★★★★</span>
            <small>Built on local trust</small>
          </aside>
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="shell contact-layout">
          <div className="contact-intro">
            <p className="eyebrow"><span /> Let&apos;s talk</p>
            <h2>Ready for a space<br /><em>that truly shines?</em></h2>
            <p>Tell us what you need and we&apos;ll help create a cleaning plan that feels just right.</p>
            <div className="contact-details">
              <a href="tel:+19735248257"><small>Call us</small><strong>(973) 524 8257</strong></a>
              <a href="https://maps.google.com/?q=10+Troy+Court+Maplewood+NJ+07040" target="_blank" rel="noreferrer"><small>Visit us</small><strong>10 Troy Court<br />Maplewood, NJ 07040</strong></a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            {sent ? (
              <div className="form-success" role="status">
                <span>✓</span>
                <h3>Thank you!</h3>
                <p>Your request is ready. For the quickest response, call us at <a href="tel:+19735248257">(973) 524 8257</a>.</p>
                <button type="button" className="text-link" onClick={() => setSent(false)}>Send another request</button>
              </div>
            ) : (
              <>
                <div className="field-row">
                  <label>Full name<input name="name" placeholder="Your name" required /></label>
                  <label>Phone number<input name="phone" type="tel" placeholder="(000) 000 0000" required /></label>
                </div>
                <label>Email address<input name="email" type="email" placeholder="you@email.com" required /></label>
                <label>Service needed
                  <select name="service" defaultValue="">
                    <option value="" disabled>Select a service</option>
                    {services.map((service) => <option key={service.title}>{service.title}</option>)}
                  </select>
                </label>
                <label>Tell us about your space<textarea name="message" placeholder="Home size, preferred schedule, and anything else we should know…" rows={4} /></label>
                <button className="button button-blue" type="submit">Request my free estimate <span>↗</span></button>
                <small className="form-note">By submitting, you agree to be contacted about your request.</small>
              </>
            )}
          </form>
        </div>
      </section>

      <footer>
        <div className="shell footer-main">
          <div>
            <a className="brand footer-brand" href="#home"><span className="brand-mark"><i /><i /><i /></span><span>CEZIK</span></a>
            <p>Thoughtful cleaning.<br />Beautifully done.</p>
          </div>
          <nav aria-label="Footer navigation">
            <strong>Explore</strong>
            <a href="#services">Our Services</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#founder">About the Founder</a>
            <a href="#contact">Contact Us</a>
          </nav>
          <div className="footer-contact">
            <strong>Get in touch</strong>
            <a href="tel:+19735248257">(973) 524 8257</a>
            <p>10 Troy Court<br />Maplewood, NJ 07040</p>
          </div>
        </div>
        <div className="shell footer-bottom"><span>© {new Date().getFullYear()} CEZIK Cleaning Services</span><span>Serving Maplewood &amp; surrounding communities</span><a href="#home">Back to top ↑</a></div>
      </footer>
    </main>
  );
}

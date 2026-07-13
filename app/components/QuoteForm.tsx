"use client";

import { FormEvent, useState } from "react";

export default function QuoteForm() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    window.setTimeout(() => setState("done"), 500);
  }

  if (state === "done") return <div className="form-success" role="status"><span>✓</span><h3>Your details are ready.</h3><p>Thank you for your interest in CEZIK Cleaning Services. To complete your request now, please call <a href="tel:+19735248257">(973) 524 8257</a>.</p><button className="text-link" type="button" onClick={() => setState("idle")}>Start another enquiry</button></div>;

  return (
    <form className="quote-form" onSubmit={submit}>
      <div className="field-row"><label>Full Name<input name="name" autoComplete="name" required /></label><label>Phone Number<input name="phone" type="tel" autoComplete="tel" required /></label></div>
      <div className="field-row"><label>Email Address<input name="email" type="email" autoComplete="email" required /></label><label>Company or Organization<input name="organization" autoComplete="organization" /></label></div>
      <div className="field-row"><label>Cleaning Service<select name="type" required defaultValue=""><option value="" disabled>Select a service</option><option>Residential Cleaning</option><option>Commercial Cleaning</option><option>Office Cleaning</option><option>Janitorial Services</option><option>Deep Cleaning</option><option>Move-In or Move-Out Cleaning</option><option>Post-Construction Cleaning</option><option>Customized Cleaning Plan</option></select></label><label>Property Type<input name="category" placeholder="Home, office, facility…" required /></label></div>
      <div className="field-row"><label>Address or Service Area<input name="area" autoComplete="street-address" /></label><label>Preferred Date<input name="date" type="date" /></label></div>
      <label>Frequency or project details<textarea name="details" rows={4} placeholder="Tell us about the space, size, preferred schedule, cleaning priorities, or other requirements." required /></label>
      <button className="button button-emerald" type="submit" disabled={state === "sending"}>{state === "sending" ? "Preparing your request…" : "Request a Quote"}<span>↗</span></button>
      <small className="form-note">This form prepares your enquiry for follow-up. For immediate assistance, call our team.</small>
    </form>
  );
}

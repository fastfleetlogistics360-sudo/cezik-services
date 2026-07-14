"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { serviceOptions } from "../data";

type FormState = "idle" | "sending" | "done" | "error";

export default function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setMessage("");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Unable to send your request.");
      form.reset();
      setState("done");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to send your request.");
      setState("error");
    }
  }

  if (state === "done") return <div className="form-success" role="status"><CheckCircle2 size={52} /><h3>Your request has been sent.</h3><p>Thank you for contacting CEZIK Services. Our team will review your cleaning needs and follow up using the details you provided.</p><button className="text-link" type="button" onClick={() => setState("idle")}>Send another enquiry</button></div>;

  return (
    <form className={`quote-form ${compact ? "quote-form-compact" : ""}`} onSubmit={submit}>
      <div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="field-row"><label>Full name <span>*</span><input name="name" autoComplete="name" required /></label><label>Phone number <span>*</span><input name="phone" type="tel" inputMode="tel" autoComplete="tel" required /></label></div>
      <div className="field-row"><label>Email address <span>*</span><input name="email" type="email" inputMode="email" autoComplete="email" required /></label><label>Cleaning service <span>*</span><select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{serviceOptions.map((service) => <option key={service}>{service}</option>)}</select></label></div>
      <div className="field-row"><label>State<input name="state" autoComplete="address-level1" /></label><label>City<input name="city" autoComplete="address-level2" /></label></div>
      <div className="field-row"><label>Property or facility type<input name="property" placeholder="Home, office, rental…" /></label><label>Preferred service date<input name="date" type="date" /></label></div>
      <label>Frequency<select name="frequency" defaultValue=""><option value="">Choose if applicable</option><option>One-time service</option><option>Weekly</option><option>Every two weeks</option><option>Monthly</option><option>Customized schedule</option></select></label>
      <label>Project details <span>*</span><textarea name="details" rows={4} placeholder="Tell us about the space, approximate size, cleaning priorities, timing, and anything else we should know." required /></label>
      {state === "error" && <p className="form-error" role="alert">{message}</p>}
      <button className="button button-emerald" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending your request…" : "Book an Appointment"}<Send size={17} /></button>
      <small className="form-note">Your information is sent securely to CEZIK Services for booking follow-up.</small>
    </form>
  );
}

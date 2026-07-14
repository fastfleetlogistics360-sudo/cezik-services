import type { Metadata } from "next";
import Link from "next/link";
import AdminLoginForm from "../../components/AdminLoginForm";

export const metadata: Metadata = { title: "CEZIK Admin Sign In", robots: { index: false, follow: false } };

export default function AdminLoginPage() {
  return <main className="admin-auth-page"><section className="admin-auth-card"><div className="admin-brand-mark" aria-hidden="true" /><p className="eyebrow"><span />CEZIK Services</p><h1>Content administrator</h1><p>Sign in to manage the website’s hero slider and gallery.</p><AdminLoginForm /><Link className="admin-back-link" href="/">Return to website</Link></section></main>;
}

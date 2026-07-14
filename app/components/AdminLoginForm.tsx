"use client";

import { FormEvent, useState } from "react";
import { LockKeyhole, LogIn, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminLoginForm() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true); setError("");
    const values = Object.fromEntries(new FormData(event.currentTarget).entries());
    const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
    const result = await response.json();
    if (!response.ok) { setError(result.error ?? "Unable to sign in."); setLoading(false); return; }
    router.push("/admin"); router.refresh();
  }
  return <form className="admin-login-form" onSubmit={submit}><label><span><UserRound size={17} />Username</span><input name="username" autoComplete="username" required /></label><label><span><LockKeyhole size={17} />Password</span><input name="password" type="password" autoComplete="current-password" required /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-emerald" disabled={loading}>{loading ? "Signing in…" : "Sign in"}<LogIn size={17} /></button></form>;
}

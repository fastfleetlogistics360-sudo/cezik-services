import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminEditor from "../components/AdminEditor";
import { ADMIN_COOKIE, verifyAdminSession } from "../lib/admin-auth";
import { getSiteContent } from "../lib/site-content";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "CEZIK Website Admin", robots: { index: false, follow: false } };

export default async function AdminPage() {
  const cookieStore = await cookies();
  if (!verifyAdminSession(cookieStore.get(ADMIN_COOKIE)?.value)) redirect("/admin/login");
  return <AdminEditor initialContent={await getSiteContent()} />;
}

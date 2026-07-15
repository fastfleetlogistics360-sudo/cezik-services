import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { headers } from "next/headers";
import { SITE_NAME, SITE_URL } from "./seo";
import "./globals.css";

const manrope = Manrope({ variable: "--font-sans", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const requestOrigin = `${protocol}://${host}`;
  const origin = host.startsWith("localhost") ? requestOrigin : SITE_URL;
  const title = SITE_NAME;
  const description = "Residential, commercial, rental, property, facility, post-construction, and after-party cleaning from a New Jersey-based company serving clients across the United States.";

  return {
    metadataBase: new URL(origin),
    title: { default: title, template: "%s | CEZIK SERVICES" },
    description,
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
    robots: { index: true, follow: true },
    openGraph: { title, description, type: "website", url: origin, siteName: "CEZIK SERVICES", images: [{ url: `${origin}/og-v2.png`, width: 1200, height: 630, alt: "CEZIK SERVICES — Spotless is Our Watchword." }] },
    twitter: { card: "summary_large_image", title, description, images: [`${origin}/og-v2.png`] },
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 5 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${manrope.variable} ${cormorant.variable}`}>{children}</body>
    </html>
  );
}

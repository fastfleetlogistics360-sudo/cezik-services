import type { MetadataRoute } from "next";
import { SITE_URL } from "./seo";

const routes = [
  ["", "2026-07-15"],
  ["/about", "2026-07-14"],
  ["/about/founder", "2026-07-15"],
  ["/services", "2026-07-14"],
  ["/industries", "2026-07-14"],
  ["/service-areas", "2026-07-14"],
  ["/gallery", "2026-07-14"],
  ["/faq", "2026-07-14"],
  ["/contact", "2026-07-14"],
  ["/privacy-policy", "2026-07-14"],
  ["/terms", "2026-07-14"],
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(([path, lastModified]) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(`${lastModified}T00:00:00Z`),
  }));
}

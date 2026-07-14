import { list, put } from "@vercel/blob";
import { defaultSiteContent, type SiteContent } from "../data";

const CONTENT_PATH = "cezik/site-content.json";

function normalizeContent(input: unknown): SiteContent {
  if (!input || typeof input !== "object") return defaultSiteContent;
  const value = input as Partial<SiteContent>;
  const slides = Array.isArray(value.slides)
    ? value.slides.filter((item) => item && typeof item.image === "string" && typeof item.title === "string").slice(0, 6)
    : [];
  const gallery = Array.isArray(value.gallery)
    ? value.gallery.filter((item) => item && typeof item.image === "string" && typeof item.title === "string").slice(0, 24)
    : [];
  return {
    slides: slides.length ? slides : defaultSiteContent.slides,
    gallery: gallery.length ? gallery : defaultSiteContent.gallery,
  } as SiteContent;
}

export async function getSiteContent(): Promise<SiteContent> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return defaultSiteContent;
  try {
    const result = await list({ prefix: CONTENT_PATH, limit: 1 });
    const blob = result.blobs.find((item) => item.pathname === CONTENT_PATH);
    if (!blob) return defaultSiteContent;
    const response = await fetch(`${blob.url}?v=${blob.uploadedAt.getTime()}`, { cache: "no-store" });
    if (!response.ok) return defaultSiteContent;
    return normalizeContent(await response.json());
  } catch {
    return defaultSiteContent;
  }
}

export async function saveSiteContent(content: unknown): Promise<SiteContent> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) throw new Error("Vercel Blob storage is not connected.");
  const normalized = normalizeContent(content);
  await put(CONTENT_PATH, JSON.stringify(normalized), {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 60,
    contentType: "application/json",
  });
  return normalized;
}

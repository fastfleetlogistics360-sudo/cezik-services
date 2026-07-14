"use client";

import { ChangeEvent, useState } from "react";
import { ImagePlus, LogOut, Plus, Save, Trash2, UploadCloud } from "lucide-react";
import type { GalleryItem, HeroSlide, SiteContent } from "../data";

const blankSlide: HeroSlide = { eyebrow: "Professional cleaning", title: "A cleaner space.", accent: "A lighter day.", text: "Describe this cleaning service highlight.", image: "" };
const blankGallery: GalleryItem = { title: "Cleaning project", category: "Cleaning", image: "", alt: "CEZIK Services cleaning project" };

export default function AdminEditor({ initialContent }: { initialContent: SiteContent }) {
  const [content, setContent] = useState(initialContent);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  function updateSlide(index: number, key: keyof HeroSlide, value: string) { setContent((current) => ({ ...current, slides: current.slides.map((item, i) => i === index ? { ...item, [key]: value } : item) })); }
  function updateGallery(index: number, key: keyof GalleryItem, value: string) { setContent((current) => ({ ...current, gallery: current.gallery.map((item, i) => i === index ? { ...item, [key]: value } : item) })); }

  async function upload(event: ChangeEvent<HTMLInputElement>, kind: "slide" | "gallery", index: number) {
    const file = event.target.files?.[0]; if (!file) return;
    setStatus("Uploading image…");
    const body = new FormData(); body.append("file", file);
    const response = await fetch("/api/admin/upload", { method: "POST", body });
    const result = await response.json();
    if (!response.ok) { setStatus(result.error ?? "Upload failed."); return; }
    if (kind === "slide") updateSlide(index, "image", result.url); else updateGallery(index, "image", result.url);
    setStatus("Image uploaded. Save changes to publish it.");
  }

  async function save() {
    setSaving(true); setStatus("");
    const response = await fetch("/api/admin/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(content) });
    const result = await response.json();
    if (!response.ok) { setStatus(result.error ?? "Unable to save changes."); setSaving(false); return; }
    setContent(result); setSaving(false); setStatus("Changes published successfully.");
  }

  async function logout() { await fetch("/api/admin/logout", { method: "POST" }); window.location.href = "/admin/login"; }

  return <main className="admin-page"><header className="admin-header"><div><strong>CEZIK SERVICES</strong><span>Website Content Manager</span></div><div><a href="/" target="_blank" rel="noreferrer">View website</a><button type="button" onClick={logout}><LogOut size={17} />Sign out</button></div></header><div className="admin-shell"><section className="admin-intro"><div><p className="eyebrow"><span />Website editor</p><h1>Manage your visual content.</h1><p>Update the homepage slider and gallery. Save once when you are ready to publish.</p></div><button className="button button-emerald" type="button" onClick={save} disabled={saving}><Save size={17} />{saving ? "Publishing…" : "Save & Publish"}</button></section>{status && <p className="admin-status" role="status">{status}</p>}

  <section className="admin-section"><div className="admin-section-heading"><div><h2>Hero slider</h2><p>Use wide landscape images for the best result.</p></div><button type="button" onClick={() => setContent((current) => ({ ...current, slides: [...current.slides, { ...blankSlide }] }))} disabled={content.slides.length >= 6}><Plus size={17} />Add slide</button></div><div className="admin-card-list">{content.slides.map((item, index) => <article className="admin-edit-card" key={`slide-${index}`}><div className="admin-image-preview" style={{ backgroundImage: item.image ? `url(${item.image})` : undefined }}>{!item.image && <ImagePlus size={32} />}</div><div className="admin-fields"><div className="field-row"><label>Eyebrow<input value={item.eyebrow} onChange={(e) => updateSlide(index, "eyebrow", e.target.value)} /></label><label>Image URL<input value={item.image} onChange={(e) => updateSlide(index, "image", e.target.value)} /></label></div><div className="field-row"><label>Main heading<input value={item.title} onChange={(e) => updateSlide(index, "title", e.target.value)} /></label><label>Accent heading<input value={item.accent} onChange={(e) => updateSlide(index, "accent", e.target.value)} /></label></div><label>Description<textarea rows={3} value={item.text} onChange={(e) => updateSlide(index, "text", e.target.value)} /></label><div className="admin-card-actions"><label className="upload-button"><UploadCloud size={17} />Upload image<input type="file" accept="image/*" onChange={(e) => upload(e, "slide", index)} /></label><button className="delete-button" type="button" onClick={() => setContent((current) => ({ ...current, slides: current.slides.filter((_, i) => i !== index) }))} disabled={content.slides.length <= 1}><Trash2 size={17} />Remove</button></div></div></article>)}</div></section>

  <section className="admin-section"><div className="admin-section-heading"><div><h2>Gallery</h2><p>Add completed cleaning projects and descriptive alternative text.</p></div><button type="button" onClick={() => setContent((current) => ({ ...current, gallery: [...current.gallery, { ...blankGallery }] }))} disabled={content.gallery.length >= 24}><Plus size={17} />Add image</button></div><div className="admin-gallery-editor">{content.gallery.map((item, index) => <article className="admin-gallery-card" key={`gallery-${index}`}><div className="admin-image-preview" style={{ backgroundImage: item.image ? `url(${item.image})` : undefined }}>{!item.image && <ImagePlus size={32} />}</div><div className="admin-fields"><label>Title<input value={item.title} onChange={(e) => updateGallery(index, "title", e.target.value)} /></label><label>Category<input value={item.category} onChange={(e) => updateGallery(index, "category", e.target.value)} /></label><label>Image description<input value={item.alt} onChange={(e) => updateGallery(index, "alt", e.target.value)} /></label><label>Image URL<input value={item.image} onChange={(e) => updateGallery(index, "image", e.target.value)} /></label><div className="admin-card-actions"><label className="upload-button"><UploadCloud size={17} />Upload<input type="file" accept="image/*" onChange={(e) => upload(e, "gallery", index)} /></label><button className="delete-button" type="button" onClick={() => setContent((current) => ({ ...current, gallery: current.gallery.filter((_, i) => i !== index) }))}><Trash2 size={17} />Remove</button></div></div></article>)}</div></section></div></main>;
}

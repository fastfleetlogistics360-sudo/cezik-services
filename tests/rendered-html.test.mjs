import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

test("all primary navigation routes exist", async () => {
  for (const route of ["about", "services", "industries", "service-areas", "gallery", "faq", "contact", "privacy-policy", "terms"]) {
    await access(new URL(`app/${route}/page.tsx`, root));
  }
});

test("the service catalogue is cleaning-only and includes After-Party Cleanup", async () => {
  const data = await read("app/data.ts");
  assert.match(data, /After-Party Cleanup/);
  assert.doesNotMatch(data, /medical supplies|medical services|clinic cleaning|healthcare facilities/i);
});

test("the booking form sends to the secure enquiry route", async () => {
  const [form, route] = await Promise.all([read("app/components/QuoteForm.tsx"), read("app/api/enquiries/route.ts")]);
  assert.match(form, /fetch\("\/api\/enquiries"/);
  assert.match(form, /name="website"/);
  assert.match(route, /RESEND_API_KEY/);
  assert.match(route, /olasunkanmijoshua765@gmail\.com/);
  assert.match(route, /recent\.length >= 5/);
});

test("mobile form controls prevent iPhone focus zoom", async () => {
  const css = await read("app/globals.css");
  assert.match(css, /font-size:16px!important/);
});

test("admin writes remain authenticated and server-side", async () => {
  const [auth, contentRoute, uploadRoute] = await Promise.all([read("app/lib/admin-auth.ts"), read("app/api/admin/content/route.ts"), read("app/api/admin/upload/route.ts")]);
  assert.match(auth, /timingSafeEqual/);
  assert.match(auth, /httpOnly: true/);
  assert.match(contentRoute, /requestIsAdmin/);
  assert.match(uploadRoute, /requestIsAdmin/);
});

test("the XML sitemap lists canonical public pages and the founder profile", async () => {
  const [sitemap, seo] = await Promise.all([read("app/sitemap.ts"), read("app/seo.ts")]);
  assert.match(seo, /https:\/\/www\.cezikservices\.com/);
  assert.match(sitemap, /\/about\/founder/);
  assert.match(sitemap, /\/privacy-policy/);
  assert.doesNotMatch(sitemap, /\/admin|\/api|\/cleaning-services|\["\/privacy"/);
});

test("robots advertises the sitemap and protects private routes", async () => {
  const robots = await read("app/robots.ts");
  assert.match(robots, /\/sitemap\.xml/);
  assert.match(robots, /\/admin\//);
  assert.match(robots, /\/api\//);
});

test("founder and organization structured data are connected", async () => {
  const [home, founder] = await Promise.all([read("app/page.tsx"), read("app/about/founder/page.tsx")]);
  assert.match(home, /"@type": "Organization"/);
  assert.match(home, /founder:/);
  assert.match(founder, /"@type": "ProfilePage"/);
  assert.match(founder, /"@type": "Person"/);
  assert.match(founder, /Shulamite Ngozi Ogunbor/);
  assert.match(founder, /Founder and Chief Executive Officer/);
});

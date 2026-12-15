import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { getTagGroups } from "../lib/tags";

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() ?? "https://nerdgeral.pages.dev").replace(/\/$/, "");

  const staticRoutes = [
    "/",
    "/reviews/",
    "/analises/",
    "/detonados/",
    "/videos/",
    "/sobre/",
    "/contato/",
    "/privacidade/"
  ];

  const [reviews, analises, detonados, videos] = await Promise.all([
    getCollection("reviews", ({ data }) => !data.draft),
    getCollection("analises", ({ data }) => !data.draft),
    getCollection("detonados", ({ data }) => !data.draft),
    getCollection("videos", ({ data }) => !data.draft)
  ]);

  const dynamicRoutes = [
    ...reviews.map((i) => `/reviews/${i.id.replace(/\/index$/, "")}/`),
    ...analises.map((i) => `/analises/${i.id.replace(/\/index$/, "")}/`),
    ...detonados.map((i) => `/detonados/${i.id.replace(/\/index$/, "")}/`),
    ...videos.map((i) => `/videos/${i.id.replace(/\/index$/, "")}/`)
  ];

  const tagRoutes = Array.from((await getTagGroups()).keys(), (slug) => `/tags/${slug}/`);

  const urls = [...staticRoutes, ...dynamicRoutes, ...tagRoutes]
    .map((path) => `  <url><loc>${baseUrl}${path}</loc></url>`)
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" }
  });
};

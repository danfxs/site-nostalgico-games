import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() ?? "https://nerdgeral.pages.dev").replace(/\/$/, "");

  const [reviews, analises, detonados, videos] = await Promise.all([
    getCollection("reviews", ({ data }) => !data.draft),
    getCollection("analises", ({ data }) => !data.draft),
    getCollection("detonados", ({ data }) => !data.draft),
    getCollection("videos", ({ data }) => !data.draft)
  ]);

  const items = [
    ...reviews.map((i) => ({ ...i, prefix: "/reviews" })),
    ...analises.map((i) => ({ ...i, prefix: "/analises" })),
    ...detonados.map((i) => ({ ...i, prefix: "/detonados" })),
    ...videos.map((i) => ({ ...i, prefix: "/videos" }))
  ]
    .sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime())
    .map((item) => {
      const slug = item.id.replace(/\/index$/, "");
      const link = `${baseUrl}${item.prefix}/${slug}/`;
      return `    <item>
      <title>${escapeXml(item.data.title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${item.data.publishedAt.toUTCString()}</pubDate>
      <description>${escapeXml(item.data.description)}</description>
    </item>`;
    })
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>NerdGeral</title>
    <link>${baseUrl}</link>
    <description>Games, nostalgia e diversão em uma revista digital retrô.</description>
    <language>pt-BR</language>
${items}
  </channel>
</rss>
`;

  return new Response(rss, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" }
  });
};

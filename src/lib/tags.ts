import { getCollection } from "astro:content";

export function tagSlug(tag: string) {
  return tag.trim().toLocaleLowerCase("pt-BR").replace(/\s+/g, " ").replace(
    /[^a-z0-9]/gu,
    (character) => character === " " ? "-" : `_${character.codePointAt(0)!.toString(16)}_`
  );
}

export async function getTagGroups() {
  const [reviews, analises, detonados, videos] = await Promise.all([
    getCollection("reviews", ({ data }) => !data.draft),
    getCollection("analises", ({ data }) => !data.draft),
    getCollection("detonados", ({ data }) => !data.draft),
    getCollection("videos", ({ data }) => !data.draft)
  ]);

  const items = [
    ...reviews.map((item) => ({ item, section: "reviews", label: "Review" })),
    ...analises.map((item) => ({ item, section: "analises", label: "Análise" })),
    ...detonados.map((item) => ({ item, section: "detonados", label: "Detonado" })),
    ...videos.map((item) => ({ item, section: "videos", label: "Vídeo" }))
  ].sort((a, b) => b.item.data.publishedAt.getTime() - a.item.data.publishedAt.getTime());

  const groups = new Map<string, { tag: string; items: typeof items }>();
  for (const entry of items) {
    for (const tag of entry.item.data.tags) {
      const slug = tagSlug(tag);
      if (!slug) continue;
      const group = groups.get(slug) ?? { tag: tag.trim(), items: [] };
      if (!group.items.includes(entry)) group.items.push(entry);
      groups.set(slug, group);
    }
  }
  return groups;
}

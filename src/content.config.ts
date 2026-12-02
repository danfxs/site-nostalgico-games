import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const baseEditorial = {
  title: z.string(),
  subtitle: z.string().optional(),
  description: z.string(),
  publishedAt: z.coerce.date(),
  updatedAt: z.coerce.date().optional(),
  author: z.string(),
  cover: z.string(),
  coverAlt: z.string(),
  tags: z.array(z.string()),
  featured: z.boolean().default(false),
  draft: z.boolean().default(true)
};

const reviews = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/reviews" }),
  schema: z.object({
    ...baseEditorial,
    platforms: z.array(z.string()).min(1),
    genres: z.array(z.string()),
    developer: z.string().optional(),
    publisher: z.string().optional(),
    releaseYear: z.number().int().optional(),
    rating: z.number().min(0).max(10),
    positives: z.array(z.string()).min(1),
    negatives: z.array(z.string()).min(1)
  })
});

const analises = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/analises" }),
  schema: z.object({
    ...baseEditorial
  })
});

const detonados = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/detonados" }),
  schema: z.object({
    ...baseEditorial,
    game: z.string(),
    platform: z.string(),
    difficulty: z.string(),
    spoilers: z.boolean().default(true),
    chapters: z.array(z.string()).optional()
  })
});

const videos = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/videos" }),
  schema: z.object({
    ...baseEditorial,
    videoPlatform: z.enum(["youtube", "vimeo", "twitch", "outro"]),
    videoId: z.string(),
    thumbnail: z.string(),
    duration: z.string()
  })
});

export const collections = { reviews, analises, detonados, videos };

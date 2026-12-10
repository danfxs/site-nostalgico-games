import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const createEditorialSchema = (image: any) =>
  z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    author: z.string(),
    cover: z.union([z.string().startsWith("/"), image()]),
    coverAlt: z.string(),
    tags: z.array(z.string()),
    featured: z.boolean().default(false),
    draft: z.boolean().default(true),
  });

const reviews = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/reviews" }),
  schema: ({ image }) =>
    createEditorialSchema(image).extend({
      platforms: z.array(z.string()).min(1),
      genres: z.array(z.string()),
      developer: z.string().optional(),
      publisher: z.string().optional(),
      releaseYear: z.number().int().optional(),
      rating: z.number().min(0).max(10),
      positives: z.array(z.string()).min(1),
      negatives: z.array(z.string()).min(1),
      scores: z
        .object({
          graficos: z.number().min(0).max(10),
          som: z.number().min(0).max(10),
          jogabilidade: z.number().min(0).max(10),
          diversao: z.number().min(0).max(10),
          desafio: z.number().min(0).max(10).optional(),
          replay: z.number().min(0).max(10).optional(),
        })
        .optional(),
    }),
});

const analises = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/analises" }),
  schema: ({ image }) =>
    createEditorialSchema(image).extend({
      scores: z.record(z.string(), z.number().min(0).max(10)).optional(),
    }),
});

const detonados = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/detonados" }),
  schema: ({ image }) =>
    createEditorialSchema(image).extend({
      game: z.string(),
      platform: z.string(),
      difficulty: z.string(),
      spoilers: z.boolean().default(true),
      chapters: z.array(z.string()).optional(),
    }),
});

const videos = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/videos" }),
  schema: ({ image }) =>
    createEditorialSchema(image).extend({
      type: z.enum(["video", "short", "playlist"]),
      youtubeUrl: z.string(),
      coverVideo: z.union([z.string().startsWith("/"), image()]),
    }),
});

export const collections = { reviews, analises, detonados, videos };

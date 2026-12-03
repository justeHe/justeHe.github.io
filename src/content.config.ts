import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blogSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1).max(240),
  date: z.coerce.date(),
  category: z.enum([
    "paper-reading",
    "research-notes",
    "tutorials",
    "experiments",
    "thoughts",
  ]),
  tags: z.array(z.string()).default([]),
  translationKey: z.string().min(1),
  draft: z.boolean().default(false),
  math: z.boolean().default(false),
});

const projectSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1).max(320),
  category: z.enum(["research", "open-source", "course", "competition"]),
  tags: z.array(z.string()).default([]),
  translationKey: z.string().min(1),
  featured: z.boolean().default(false),
  order: z.number().optional(),
  date: z.coerce.date().optional(),
  url: z.string().optional(),
  github: z.string().optional(),
  demo: z.string().optional(),
  paper: z.string().optional(),
  draft: z.boolean().default(false),
});

const publicationSchema = z.object({
  title: z.string().min(1),
  authors: z
    .array(
      z.object({
        name: z.string().min(1),
        me: z.boolean().default(false),
      }),
    )
    .min(1),
  venue: z.string().optional(),
  year: z.number().int().min(1990).max(2100),
  type: z.enum(["conference", "journal", "preprint"]),
  status: z.enum(["published", "accepted", "under-review", "preprint"]),
  summary: z.object({
    en: z.string().min(1),
    zh: z.string().min(1),
  }),
  showSummary: z.boolean().default(false),
  keywords: z.array(z.string()).default([]),
  cover: z.string().optional(),
  coverAlt: z.string().optional(),
  links: z
    .object({
      paper: z.string().optional(),
      pdf: z.string().optional(),
      code: z.string().optional(),
      doi: z.string().optional(),
    })
    .default({}),
});

export const collections = {
  blogEn: defineCollection({
    loader: glob({ base: "./src/content/blog/en", pattern: "**/*.md" }),
    schema: blogSchema,
  }),
  blogZh: defineCollection({
    loader: glob({ base: "./src/content/blog/zh", pattern: "**/*.md" }),
    schema: blogSchema,
  }),
  projectsEn: defineCollection({
    loader: glob({ base: "./src/content/projects/en", pattern: "**/*.md" }),
    schema: projectSchema,
  }),
  projectsZh: defineCollection({
    loader: glob({ base: "./src/content/projects/zh", pattern: "**/*.md" }),
    schema: projectSchema,
  }),
  publications: defineCollection({
    loader: glob({ base: "./src/content/publications", pattern: "**/*.yaml" }),
    schema: publicationSchema,
  }),
};

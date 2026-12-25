import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const collections = {
  articles: defineCollection({
    loader: glob({ pattern: "*.md", base: "./src/content/articles" }),
    // `path` is the address the article has had since 2021; it never changes.
    schema: z.object({ title: z.string(), date: z.coerce.date(), path: z.string() }),
  }),
};

import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Only allow plain https:// links in post frontmatter. This blocks
// `javascript:` / `data:` URLs from ever being rendered into an <a href>.
const httpsUrl = z
  .string()
  .url()
  .refine((value) => value.startsWith("https://"), {
    message: "Links must start with https://",
  });

const posts = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    repo: httpsUrl.optional(),
    link: httpsUrl.optional(),
    ogImage: z
      .string()
      .refine((value) => value.startsWith("/") || value.startsWith("https://"), {
        message: "ogImage must be a root-relative path or https:// URL",
      })
      .optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };

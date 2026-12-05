import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Blog posts, one Markdown file per language per topic under
// src/content/blog/{fi,sv,en}/{slug}.md. Slugs are shared across languages
// (same convention as src/data/services.js) so a post and its translations
// can be found by the same `slug` field, keeping hreflang/language-switch
// logic simple.
const blog = defineCollection({
  // Custom generateId: the default loader keys entries by frontmatter
  // `slug` alone, which collides here because slug is intentionally shared
  // across fi/sv/en translations of the same post (see comment above) — so
  // the id is namespaced by language instead. `slug` itself is still the
  // shared value used for cross-language lookups/URLs.
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/blog',
    generateId: ({ entry, data }) => `${data.language}/${data.slug ?? entry}`,
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    intro: z.string(),
    category: z.enum([
      'kuolinpesa',
      'muutto-ja-myynti',
      'siivous',
      'kierratys-ja-ymparisto',
      'vinkit-ja-oppaat',
    ]),
    publishDate: z.coerce.date(),
    author: z.string(),
    language: z.enum(['fi', 'sv', 'en']),
    relatedService: z.string().optional(),
    relatedTopics: z.array(z.string()).optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { blog };

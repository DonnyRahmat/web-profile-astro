import { z, defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const blogCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.string(), // Diubah menjadi string agar fleksibel membaca format teks tanggal
  }),
});

export const collections = {
  'blog': blogCollection,
};
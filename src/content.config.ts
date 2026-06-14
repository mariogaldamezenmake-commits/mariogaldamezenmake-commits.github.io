import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const recetas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/recetas' }),
  schema: z.object({
    title: z.string(),
    tipo: z.string(),
    dificultad: z.string(),
    adjetivo: z.string(),
    video: z.string().optional(),
    instagram: z.string().optional(),
    spotify: z.string().optional(),
    draft: z.boolean().optional(),
  })
});

export const collections = { recetas };

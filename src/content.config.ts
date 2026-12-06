import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Colección de casos de estudio.
 * Cada archivo .md dentro de src/content/projects/ es un proyecto.
 * Consulta el README («Agregar un caso de estudio») para ver la plantilla.
 */
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      /** Nombre del proyecto. */
      title: z.string(),
      /** Segmento de la URL: /proyectos/<slug>/ (Astro lo toma como id). */
      slug: z.string().optional(),
      /** Etiqueta corta, p. ej. "Fintech", "Servicios", "E-commerce". */
      category: z.string(),
      /** Descripción breve para la tarjeta y los metadatos SEO (≈ 160 caracteres). */
      description: z.string().max(220),
      /** Imagen de portada (ruta relativa al .md). Se optimiza automáticamente. */
      cover: image(),
      coverAlt: z.string(),
      year: z.number().int().min(2000).max(2100),
      role: z.string(),
      tools: z.array(z.string()).default([]),
      duration: z.string().optional(),
      /** Enlaces externos opcionales: solo se muestran si existen. */
      figmaUrl: z.string().url().optional(),
      behanceUrl: z.string().url().optional(),
      /** 'draft' no se publica en producción (sí se ve en local). */
      status: z.enum(['published', 'draft']).default('published'),
      /** Aparece en la sección "Proyectos destacados" de la portada. */
      featured: z.boolean().default(false),
      /** Orden de aparición (menor = primero). */
      order: z.number().default(100),
      /** Marca el proyecto como contenido de demostración. */
      demo: z.boolean().default(false),
    }),
});

export const collections = { projects };

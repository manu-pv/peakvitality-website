// Content Collections: Blogartikel und Stellenanzeigen als Markdown.
// Die Adressen ergeben sich aus Kategorie und Dateiname:
// /blog/<kategorie>/<dateiname>/ und /jobs/<dateiname>/
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      /** H1 und Titel in der Übersicht */
      titel: z.string(),
      /** <title> der Seite */
      seitentitel: z.string(),
      beschreibung: z.string().max(155),
      kategorie: z.enum(['training', 'ernaehrung', 'physiotherapie', 'recovery', 'longevity']),
      autor: z.string(),
      datum: z.coerce.date(),
      aktualisiert: z.coerce.date().optional(),
      bild: image().optional(),
      bildAlt: z.string().optional(),
    }),
});

const jobs = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/jobs' }),
  schema: z.object({
    titel: z.string(),
    seitentitel: z.string(),
    beschreibung: z.string().max(155),
    orte: z.array(z.enum(['mannheim', 'heidelberg'])).min(1),
    umfang: z.string().optional(),
    bewerbungAn: z.email(),
    datum: z.coerce.date(),
  }),
});

export const collections = { blog, jobs };

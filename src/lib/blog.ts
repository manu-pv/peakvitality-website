import { getCollection, type CollectionEntry } from 'astro:content';

export type Artikel = CollectionEntry<'blog'>;

export const kategorien: Record<Artikel['data']['kategorie'], string> = {
  training: 'Training',
  ernaehrung: 'Ernährung',
  physiotherapie: 'Physiotherapie',
  recovery: 'Recovery',
  longevity: 'Longevity',
};

export const artikelPfad = (a: Artikel) => `/blog/${a.data.kategorie}/${a.id}/`;

/** Alle Artikel, neueste zuerst */
export async function alleArtikel(): Promise<Artikel[]> {
  return (await getCollection('blog')).sort((a, b) => b.data.datum.getTime() - a.data.datum.getTime());
}

export const datumText = (d: Date) =>
  d.toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const datumIso = (d: Date) => d.toISOString().slice(0, 10);

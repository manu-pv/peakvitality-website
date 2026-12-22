// llms.txt: Kurzbeschreibung von Peak Vitality für KI-Assistenten (Format nach llmstxt.org).
// Wird beim Build aus den Stammdaten, den Blogartikeln und den Jobs erzeugt,
// damit Adressen, Preise und Bewertungen nie von der Website abweichen.
// Nur Fakten, die auch auf der Website stehen. Keine Preise ohne Freigabe.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import {
  site,
  standorte,
  oeffnungszeiten,
  googleBewertungenGesamt,
  preise,
  physio,
  hauptmenue,
} from '../data/site';
import { leistungsTexte } from '../data/leistungen';
import { alleArtikel, artikelPfad, kategorien } from '../lib/blog';

const url = (pfad: string) => (pfad.startsWith('http') ? pfad : `${site.url}${pfad}`);
const link = (titel: string, pfad: string, text?: string) => `- [${titel}](${url(pfad)})${text ? `: ${text}` : ''}`;

export const GET: APIRoute = async () => {
  const leistungen = hauptmenue.find((m) => m.href === '/leistungen/')?.kinder ?? [];
  const artikel = await alleArtikel();
  const jobs = await getCollection('jobs');
  const [ma, hd] = [standorte.mannheim, standorte.heidelberg];

  const zeilen = [
    `# ${site.name}`,
    '',
    `> ${site.name} (${site.claim}) hat zwei Standorte in Mannheim und Heidelberg. Training, Physiotherapie, Ernährung, Regeneration, Stoffwechselanalyse und Leistungsdiagnostik gibt es an einem Ort. Beide Standorte bieten dieselben Leistungen an.`,
    '',
    'Für den Einstieg gibt es ein kostenloses Beratungsgespräch (30 Minuten) vor Ort. Neue Mitglieder starten mit dem Onramp, einem 8-Wochen-Einstiegsprogramm: Sie lernen in der Fundamental Class mit ihrem Coach die Grundlagen und trainieren parallel in den normalen Kursen mit. Vorerfahrung ist nicht nötig.',
    '',
    '## Standorte',
    '',
    `- ${site.name} ${ma.name}: ${ma.strasse}, ${ma.plz} ${ma.ort} (${ma.stadtteil}). Telefon ${ma.telefon}. ${ma.googleBewertungen} Google-Bewertungen. Seite: ${url(ma.seite)}`,
    `- ${site.name} ${hd.name}: ${hd.strasse}, ${hd.plz} ${hd.ort}. Telefon ${hd.telefon}. ${hd.googleBewertungen} Google-Bewertungen. Seite: ${url(hd.seite)}`,
    `- Öffnungszeiten beider Standorte: ${oeffnungszeiten}.`,
    `- Zusammen ${googleBewertungenGesamt} Google-Bewertungen.`,
    `- E-Mail: ${site.email}`,
    '',
    '## Leistungen',
    '',
    ...leistungen.map((l) =>
      link(l.label, l.href, l.extern ? 'Eigenes Angebot für Frauen auf einer eigenen Website.' : leistungsTexte[l.href]),
    ),
    link('Bambini, Kids, Teens', '/leistungen/bambini-kids-teens/', 'Training für Kinder und Jugendliche.'),
    link('Drop-in', '/leistungen/training-crossfit/drop-in/', `Einzelnes Training für Gäste, ${preise.dropIn} inkl. MwSt. pro Kurs.`),
    '',
    '## CrossFit und Physiotherapie nach Stadt',
    '',
    link('CrossFit Mannheim', '/crossfit-mannheim/'),
    link('CrossFit Heidelberg', '/crossfit-heidelberg/'),
    link('Physiotherapie Mannheim', '/physiotherapie-mannheim/'),
    link('Physiotherapie Heidelberg', '/physiotherapie-heidelberg/'),
    '',
    'Physiotherapie: Rezept vom Arzt nötig, Kassen- und Privatpatienten, keine Mitgliedschaft nötig. ' +
      `Termine über ${url(physio.formular)}, Telefon oder WhatsApp ${physio.telefon}, E-Mail ${physio.email}.`,
    '',
    '## Preise',
    '',
    preise.hinweis,
    '',
    ...preise.liste.map((p, i) =>
      `- ${p.titel}: ${p.preis}${i === 0 ? ` ${preise.zeitraumMitgliedschaft}` : ''}. ${p.text}`,
    ),
    `- Leistungsdiagnostik: ${preise.leistungsdiagnostik}. Stoffwechselanalyse: ${preise.stoffwechselanalyse}.`,
    `- Familienbonus: ${preise.familienbonus}`,
    '- Das Beratungsgespräch ist kostenlos.',
    link('Preisübersicht', '/leistungen/training-crossfit/preise/'),
    '',
    '## Termin und Kontakt',
    '',
    link('Kostenloses Beratungsgespräch', site.cta.href, 'Standort und Interesse wählen, dann Termin buchen.'),
    link('Kursplan', '/leistungen/training-crossfit/stundenplan/', 'Kurszeiten in Mannheim und Heidelberg.'),
    link('Kontakt', '/kontakt/'),
    link('FAQ', '/faq/', 'Häufige Fragen zu Training, Preisen, Physiotherapie und Standorten.'),
    '',
    '## Wissen (Blog)',
    '',
    ...artikel.map((a) => link(a.data.titel, artikelPfad(a), `${kategorien[a.data.kategorie]}. ${a.data.beschreibung}`)),
    '',
    '## Über uns',
    '',
    link('Team', '/team/', 'Coaches, Physiotherapeuten und Gründer.'),
    link('Mission & Core Values', '/mission-core-values/'),
    link('Karriere', '/karriere/'),
    ...jobs.map((j) => link(j.data.titel, `/jobs/${j.id}/`, j.data.beschreibung)),
    '',
    '## Optional',
    '',
    link('Impressum', '/impressum/'),
    link('Datenschutz', '/datenschutz/'),
    ...site.social.filter((s) => s.href).map((s) => link(s.name, s.href as string)),
    '',
  ];

  return new Response(zeilen.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

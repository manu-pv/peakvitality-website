// FAQ-Inhalte zentral (siehe CLAUDE.md, Abschnitt SEO und Technik).
// Seiten-FAQs und die Sammelseite /faq/ nutzen dieselbe Quelle.
// Regel: Die Antwort beginnt im ersten Satz mit der direkten Antwort.
// antwort: null bedeutet, Manuel muss die Antwort noch liefern. Sie erscheint
// dann als sichtbares TODO und fehlt im FAQPage-Schema.
import { physio, standorte } from './site';

export type Faq = { frage: string; antwort: string | null };

const zeitenText = (key: keyof typeof physio.praxen) =>
  physio.praxen[key].zeiten
    .map((z) => `${z.tag} ${z.hinweis ?? `${z.von} bis ${z.bis} Uhr`}`)
    .join(', ');

export const faqPhysiotherapie: Faq[] = [
  {
    frage: 'Wo gibt es Physiotherapie bei Peak Vitality?',
    antwort: `An beiden Standorten: in Mannheim-Sandhofen (${standorte.mannheim.strasse}, ${standorte.mannheim.plz} ${standorte.mannheim.ort}) und in Heidelberg (${standorte.heidelberg.strasse}, ${standorte.heidelberg.plz} ${standorte.heidelberg.ort}). Die Praxen liegen jeweils im selben Gebäude wie unsere Trainingsfläche.`,
  },
  {
    frage: 'Wie bekomme ich einen Termin?',
    antwort: `Am schnellsten über unser Formular für einen Behandlungstermin. Wir melden uns innerhalb von 24 Stunden bei Dir. Du kannst auch anrufen oder per WhatsApp schreiben (${physio.telefon}) oder eine E-Mail an ${physio.email} schicken.`,
  },
  {
    frage: 'Welche Behandlungen gibt es?',
    antwort:
      'Krankengymnastik, manuelle Lymphdrainage, manuelle Therapie, CMD-Therapie und Trainingstherapie an beiden Standorten. Krankengymnastik bei Erkrankungen des zentralen Nervensystems (KG-ZNS PNF) gibt es nur in Mannheim.',
  },
  {
    frage: 'Wann hat die Physiotherapie geöffnet?',
    antwort: `Die Praxen haben eigene Zeiten. Mannheim: ${zeitenText('mannheim')}. Heidelberg: ${zeitenText('heidelberg')}.`,
  },
  { frage: 'Brauche ich ein Rezept vom Arzt?', antwort: null },
  { frage: 'Werden Kassen- und Privatpatienten behandelt?', antwort: null },
  { frage: 'Muss ich Mitglied bei Peak Vitality sein, um zur Physiotherapie zu kommen?', antwort: null },
  {
    frage: 'Kann ich nach der Physiotherapie bei Peak Vitality trainieren?',
    antwort:
      'Ja. Die Trainingstherapie gehört zu unseren Leistungen, und die Trainingsfläche liegt im selben Haus. Für den Einstieg ins Gruppentraining gibt es das Onramp, unser 8-Wochen-Einstiegsprogramm. Wie Du am besten startest, klären wir im kostenlosen Beratungsgespräch.',
  },
];

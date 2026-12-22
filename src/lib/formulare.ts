// Formulare der Website: Empfänger, Danke-Seiten und Prüfung der Felder.
// Wird vom Endpoint src/pages/api/formular.ts genutzt (läuft serverseitig).
import { site, boxTelefon, physio } from '../data/site';

export type FormularTyp = 'kontakt' | 'physio';

export const formulare: Record<FormularTyp, { empfaenger: string; danke: string }> = {
  // Eigene Danke-Seiten: /danke/ und /danke-m/ gehören zur Calendly-Buchung
  kontakt: { empfaenger: site.email, danke: '/danke-kontakt/' },
  physio: { empfaenger: site.emailTherapie, danke: '/danke-physiotherapie/' },
};

export const standortOptionen = { mannheim: 'Mannheim', heidelberg: 'Heidelberg' } as const;

/** Wer schneller absendet, ist sehr wahrscheinlich ein Bot (Millisekunden) */
export const MINDESTZEIT_MS = 3000;

type Mail = { betreff: string; text: string };
type Ergebnis =
  | { ok: true; betreff: string; text: string; antwortAn: string; bestaetigung: Mail }
  | { ok: false; fehler: string };

// Zeilenumbrüche entfernen, damit niemand Header (Betreff, Reply-To) manipulieren kann
const einzeilig = (s: string) => s.replace(/[\r\n]+/g, ' ').trim();
const feld = (d: FormData, name: string) => String(d.get(name) ?? '').trim();
const emailOk = (s: string) => s.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);

export function pruefe(typ: FormularTyp, d: FormData): Ergebnis {
  const name = einzeilig(feld(d, 'name'));
  const email = einzeilig(feld(d, 'email'));
  if (name.length < 2 || name.length > 100) return { ok: false, fehler: 'name' };
  if (!emailOk(email)) return { ok: false, fehler: 'email' };

  if (typ === 'kontakt') {
    const nachricht = feld(d, 'nachricht');
    if (nachricht.length < 5 || nachricht.length > 5000) return { ok: false, fehler: 'nachricht' };
    return {
      ok: true,
      betreff: `Kontaktanfrage über die Website: ${name}`,
      antwortAn: email,
      text: `Neue Kontaktanfrage über peakvitality.de\n\nName: ${name}\nE-Mail: ${email}\n\nNachricht:\n${nachricht}\n`,
      bestaetigung: bestaetigungKontakt(),
    };
  }

  const telefon = einzeilig(feld(d, 'telefon'));
  const geburtsdatum = feld(d, 'geburtsdatum');
  const standort = feld(d, 'standort') as keyof typeof standortOptionen;
  if (!/^[0-9+()\/\-. ]{6,30}$/.test(telefon) || telefon.replace(/\D/g, '').length < 6)
    return { ok: false, fehler: 'telefon' };
  const geb = /^\d{4}-\d{2}-\d{2}$/.test(geburtsdatum) ? new Date(`${geburtsdatum}T00:00:00Z`) : null;
  if (!geb || isNaN(geb.getTime()) || geb > new Date() || geb.getUTCFullYear() < 1900)
    return { ok: false, fehler: 'geburtsdatum' };
  if (!(standort in standortOptionen)) return { ok: false, fehler: 'standort' };
  // Freiwillige Angabe
  const wunschtermine = feld(d, 'wunschtermine');
  if (wunschtermine.length > 500) return { ok: false, fehler: 'wunschtermine' };

  const ort = standortOptionen[standort];
  const gebDe = geburtsdatum.split('-').reverse().join('.');
  return {
    ok: true,
    betreff: `Physiotherapie-Terminanfrage ${ort}: ${name}`,
    antwortAn: email,
    text: `Neue Terminanfrage Physiotherapie über peakvitality.de\n\nStandort: ${ort}\nName: ${name}\nE-Mail: ${email}\nTelefon: ${telefon}\nGeburtsdatum: ${gebDe}\n\nWunschtermine:\n${wunschtermine || 'keine Angabe'}\n`,
    bestaetigung: bestaetigungPhysio(ort),
  };
}

// Eingangsbestätigung an die Person, die das Formular ausgefüllt hat (Manuel, 22.12.2026).
// Bewusst OHNE eingegebene Inhalte, auch ohne Namen: Die E-Mail-Adresse ist nicht geprüft.
// So lässt sich das Formular nicht nutzen, um eigenen Text an fremde Adressen zu schicken,
// und bei einem Tippfehler in der Adresse gehen keine Gesundheitsdaten an Fremde.
// Nur feste Texte und Werte aus festen Listen (Standort) einsetzen.
const fuss = (email: string, telefon: string | null) =>
  `Viele Grüße\nDein Team von Peak Vitality\n\n--\nPeak Vitality GmbH\n${email}${telefon ? ` · ${telefon}` : ''}\n${site.url}\nImpressum: ${site.url}/impressum/\n`;
const fremd =
  'Du hast nichts an uns geschickt? Dann hat jemand Deine E-Mail-Adresse eingetragen. Du kannst diese E-Mail einfach ignorieren.';

function bestaetigungKontakt(): Mail {
  return {
    betreff: 'Deine Nachricht ist bei uns angekommen',
    text:
      `Hallo,\n\ndanke für Deine Nachricht über peakvitality.de. Sie ist bei uns angekommen, ` +
      `und wir melden uns innerhalb von 24 Stunden bei Dir.\n\n` +
      `Willst Du noch etwas ergänzen? Antworte einfach auf diese E-Mail.\n\n${fremd}\n\n` +
      fuss(site.email, boxTelefon),
  };
}

function bestaetigungPhysio(ort: string): Mail {
  return {
    betreff: `Deine Terminanfrage Physiotherapie ${ort} ist angekommen`,
    text:
      `Hallo,\n\ndanke für Deine Terminanfrage für die Physiotherapie in ${ort}. Sie ist bei uns angekommen. ` +
      `Unser Therapie-Team meldet sich innerhalb von 24 Stunden bei Dir, um den Termin abzustimmen.\n\n` +
      `Willst Du noch etwas ergänzen? Antworte einfach auf diese E-Mail oder ruf uns an: ${physio.telefon}.\n\n${fremd}\n\n` +
      fuss(physio.email, physio.telefon),
  };
}

/** Nur interne Pfade als Rücksprungziel zulassen (kein offener Redirect) */
export function sichererPfad(p: string, fallback: string): string {
  return /^\/(?!\/)[a-z0-9\-\/]*$/i.test(p) ? p : fallback;
}

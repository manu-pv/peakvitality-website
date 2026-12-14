// Formulare der Website: Empfänger, Danke-Seiten und Prüfung der Felder.
// Wird vom Endpoint src/pages/api/formular.ts genutzt (läuft serverseitig).
import { site } from '../data/site';

export type FormularTyp = 'kontakt' | 'physio';

export const formulare: Record<FormularTyp, { empfaenger: string; danke: string }> = {
  // Eigene Danke-Seiten: /danke/ und /danke-m/ gehören zur Calendly-Buchung
  kontakt: { empfaenger: site.email, danke: '/danke-kontakt/' },
  physio: { empfaenger: site.emailTherapie, danke: '/danke-physiotherapie/' },
};

export const standortOptionen = { mannheim: 'Mannheim', heidelberg: 'Heidelberg' } as const;

/** Wer schneller absendet, ist sehr wahrscheinlich ein Bot (Millisekunden) */
export const MINDESTZEIT_MS = 3000;

type Ergebnis =
  | { ok: true; betreff: string; text: string; antwortAn: string }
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
  };
}

/** Nur interne Pfade als Rücksprungziel zulassen (kein offener Redirect) */
export function sichererPfad(p: string, fallback: string): string {
  return /^\/(?!\/)[a-z0-9\-\/]*$/i.test(p) ? p : fallback;
}

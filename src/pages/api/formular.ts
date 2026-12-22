// Endpoint für Kontakt- und Physio-Formular. Läuft als Vercel Function,
// alle anderen Seiten bleiben statisch. Versand per SMTP.
// Zugangsdaten kommen nur aus den Vercel-Umgebungsvariablen
// SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM (nie ins Repo).
import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';
import { formulare, pruefe, sichererPfad, MINDESTZEIT_MS, type FormularTyp } from '../../lib/formulare';

export const prerender = false;

const SMTP_VARIABLEN = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'SMTP_FROM'] as const;

function smtpKonfiguration() {
  const env = process.env;
  const fehlend = SMTP_VARIABLEN.filter((n) => !env[n]);
  if (fehlend.length) throw new Error(`SMTP-Umgebungsvariablen fehlen: ${fehlend.join(', ')}`);
  const port = Number(env.SMTP_PORT);
  return {
    transport: {
      host: env.SMTP_HOST,
      port,
      secure: port === 465, // 465: TLS von Anfang an, sonst STARTTLS
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    },
    from: env.SMTP_FROM as string,
  };
}

export const POST: APIRoute = async ({ request, redirect }) => {
  const daten = await request.formData();
  const typ = String(daten.get('formular') ?? '') as FormularTyp;
  const ziel = formulare[typ];
  if (!ziel) return new Response('Unbekanntes Formular', { status: 400 });

  const zurueck = sichererPfad(String(daten.get('zurueck') ?? ''), '/kontakt/');
  const fehler = (grund: string) => redirect(`${zurueck}?fehler=${grund}#formular-${typ}`, 303);

  // Spamschutz: Honeypot muss leer bleiben, Absenden nicht schneller als ein Mensch.
  // Bots bekommen die Danke-Seite, damit sie nicht merken, dass sie aussortiert wurden.
  const start = Number(daten.get('t'));
  if (feldGefuellt(daten.get('website')) || (start > 0 && Date.now() - start < MINDESTZEIT_MS)) {
    return redirect(ziel.danke, 303);
  }

  const ergebnis = pruefe(typ, daten);
  if (!ergebnis.ok) return fehler(ergebnis.fehler);

  try {
    const { transport, from } = smtpKonfiguration();
    await nodemailer.createTransport(transport).sendMail({
      from,
      to: ziel.empfaenger,
      replyTo: ergebnis.antwortAn,
      subject: ergebnis.betreff,
      text: ergebnis.text,
    });
  } catch (e) {
    // Nur die Fehlermeldung loggen, keine Formularinhalte und keine Zugangsdaten
    console.error(`Formular ${typ}: Versand fehlgeschlagen:`, e instanceof Error ? e.message : e);
    return fehler('versand');
  }

  // Eingangsbestätigung an den Absender, nur feste Texte (siehe src/lib/formulare.ts).
  // Die Anfrage ist schon beim Team, deshalb führt ein Fehler hier nicht zur Fehlerseite.
  try {
    const { transport, from } = smtpKonfiguration();
    await nodemailer.createTransport(transport).sendMail({
      from,
      to: ergebnis.antwortAn,
      replyTo: ziel.empfaenger,
      subject: ergebnis.bestaetigung.betreff,
      text: ergebnis.bestaetigung.text,
      headers: { 'Auto-Submitted': 'auto-replied' },
    });
  } catch (e) {
    console.error(`Formular ${typ}: Bestätigung fehlgeschlagen:`, e instanceof Error ? e.message : e);
  }
  return redirect(ziel.danke, 303);
};

function feldGefuellt(v: FormDataEntryValue | null) {
  return typeof v === 'string' && v.trim() !== '';
}

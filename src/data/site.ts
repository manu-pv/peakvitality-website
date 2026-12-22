// Stammdaten von Peak Vitality. Einzige Quelle für Menü, Standorte,
// Bewertungen, Buchungslinks und noindex-Seiten.
// Fehlende Angaben stehen als TODO und werden nicht erfunden.

export const site = {
  name: 'Peak Vitality',
  url: 'https://peakvitality.de',
  claim: 'CrossFit Box & Longevity Center',
  // Offizieller Slogan laut CI (Manuel, 11.12.2026)
  slogan: 'Reach higher | Live stronger',
  email: 'hello@peakvitality.de',
  emailTherapie: 'therapie@peakvitality.de',
  cta: {
    text: 'Lass uns sprechen',
    href: '/beratung-uebersicht/',
    info: 'Kostenloses Beratungsgespräch · 30 Minuten',
  },
  womensClub: 'https://women.peakvitality.de',
  // Wodify Online Sales Page für Mitgliedschaften und Käufe, bleibt extern (Manuel, 22.12.2026)
  wodifySales: 'https://crossfit-peakvitality.wodify.com/OnlineSalesPage/Main',
  // Social-Media-Profile (Links aus der alten Website, 11.12.2026)
  social: [
    { name: 'Instagram', href: 'https://www.instagram.com/peakvitality_official/' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/crossfit-peak-vitality' },
    { name: 'Facebook', href: 'https://www.facebook.com/p/Peak-Vitality-61551896177434/' },
    { name: 'YouTube', href: 'https://www.youtube.com/@PeakVitalityOfficial' },
    { name: 'TikTok', href: 'https://www.tiktok.com/@peakvitality1' },
  ] as { name: string; href: string | null }[],
};

// Tracking und Consent (siehe CLAUDE.md, Abschnitt Tracking und Datenschutz).
// GTM lädt erst nach Einwilligung: CCM19 (eRecht24) gibt die Script-Loader-Gruppe frei.
// In CCM19 muss bei der Einbindung "Google Tag Manager" im Feld
// "Gruppe für den Script-Loader" genau dieser Gruppenname stehen.
export const tracking = {
  ccm19Src:
    'https://cloud.ccm19.de/app.js?apiKey=3a0247c38e7b954e02dd046e9196f61e06d005b6ef214e2c&domain=6b1bee5fc054f860660ee0d5',
  gtmId: 'GTM-WQGNDRG3',
  gtmGruppe: 'google-tag-manager',
  // Ebenso bei der Einbindung "Calendly". Sie darf dort nicht als technisch
  // notwendig eingestuft sein, sonst lädt der Kalender ohne Einwilligung.
  calendlyGruppe: 'calendly',
  // CCM19-Einbindung "Wodify" (Live-Kursplan). Gruppe muss in CCM19 angelegt sein,
  // sonst bleibt es beim Nachladen per Klick.
  wodifyGruppe: 'wodify',
};

// Öffnungszeiten, gleich für beide Standorte (Manuel, 11.12.2026)
export const oeffnungszeiten = 'Mo bis Fr 6 bis 21 Uhr · Sa und So 8 bis 12 Uhr';

// Google-Bewertungen je Standort. Gesamtzahl wird berechnet.
// Stand: 20.11.2026, aus CLAUDE.md.
// Beide Standorte haben dieselbe Telefonnummer (Manuel, 15.12.2026)
export const boxTelefon = '0621 33689476' as string | null;
export const boxTelefonHref = 'tel:+4962133689476';

export const standorte = {
  mannheim: {
    name: 'Mannheim',
    seite: '/leistungen/standort-mannheim/',
    strasse: 'Rebhuhnstr. 17',
    plz: '68307',
    ort: 'Mannheim',
    telefon: boxTelefon,
    oeffnungszeiten,
    googleBewertungen: 132,
    googleSchnitt: 4.9 as number | null, // Manuel, 15.12.2026
    // Google-Maps-Profil (CID aus der Karte auf der alten Website)
    googleMaps: 'https://www.google.com/maps?cid=9912543027534118555',
    stadtteil: 'Mannheim-Sandhofen',
  },
  heidelberg: {
    name: 'Heidelberg',
    seite: '/leistungen/standort-heidelberg/',
    strasse: 'Henkel-Teroson-Strasse 30',
    plz: '69123',
    ort: 'Heidelberg',
    telefon: boxTelefon,
    oeffnungszeiten,
    // Stand 15.12.2026 (Manuel)
    googleBewertungen: 60,
    googleSchnitt: 5.0 as number | null,
    googleMaps: 'https://www.google.com/maps?cid=6548496263146304598',
    stadtteil: 'Heidelberg',
  },
} as const;

export type StandortKey = keyof typeof standorte;

export const googleBewertungenGesamt = Object.values(standorte).reduce(
  (summe, s) => summe + s.googleBewertungen,
  0,
);

// Preise: nur Ab-Preise, alle inkl. MwSt. Von Manuel bestätigt (15.12.2026).
// Der Onramp-Preis steht nicht auf der Website (Entscheidung Manuel, 20.11.2026).
export const preise = {
  hinweis: 'Alle Preise inkl. MwSt.',
  liste: [
    { titel: 'Mitgliedschaften', preis: 'ab 139 €', text: 'Unbegrenzt oder dreimal pro Woche trainieren. Laufzeit 52 Wochen ab Startdatum.' },
    { titel: 'Personal Training', preis: 'ab 65 €', text: 'Training mit Deinem persönlichen Coach, nach Deinem individuellen Plan. 30 Minuten 65 €, 60 Minuten 95 €.' },
    { titel: '10er-Karte', preis: '189 €', text: 'Zehn Trainings in der Gruppe, ohne Mitgliedschaft.' },
  ],
  // Mitgliedsbeiträge werden alle 4 Wochen berechnet (Manuel, 15.12.2026)
  zeitraumMitgliedschaft: 'pro 4 Wochen',
  laufzeit: '52 Wochen ab Startdatum',
  familienbonus: 'Sind beide Eltern Mitglied, trainieren ihre Kinder unter 18 Jahren kostenlos.',
  // Stoffwechselanalyse, einzeln buchbar, in Mannheim und Heidelberg (Manuel, 17.12.2026)
  stoffwechselanalyse: '99 €',
  // Leistungsdiagnostik, in Mannheim und Heidelberg (Manuel, 17.12.2026)
  leistungsdiagnostik: '149 €',
  // Personal Training pro Einheit (Manuel, 17.12.2026)
  personalTraining: [
    { dauer: '30 Minuten', preis: '65 €' },
    { dauer: '60 Minuten', preis: '95 €' },
  ],
  // Drop-in pro Kurs, darf auf die Seite (Manuel, 17.12.2026)
  dropIn: '22 €',
};

// Drop-in-Buchung in der Wodify Online Sales Page, je Standort (Manuel, 17.12.2026)
export const dropInBuchung: Record<StandortKey, string> = {
  mannheim:
    'https://crossfit-peakvitality.wodify.com/OnlineSalesPage/Main?q=Classes%7cLocationId%3d10681%26OnlineMembershipId%3d246060',
  heidelberg:
    'https://crossfit-peakvitality.wodify.com/OnlineSalesPage/Main?q=Classes%7cLocationId%3d11952%26OnlineMembershipId%3d246060',
};

// Probetraining für Bambini, Kids und Teens in Wodify ("Free Trial", Link von der alten Seite).
// Links je Standort von Manuel (21.12.2026).
export const kidsProbetraining: Record<StandortKey, string | null> = {
  mannheim:
    'https://crossfit-peakvitality.wodify.com/OnlineSalesPage/Main?q=Classes%7cLocationId%3d10681%26OnlineMembershipId%3d246061',
  heidelberg: 'https://crossfit-peakvitality.wodify.com/OnlineSalesPage/Main?q=Classes%7cLocationId%3d11952%26OnlineMembershipId%3d246061',
};

// Physiotherapie: eigene Kontaktwege und Öffnungszeiten je Praxis
// (von der alten Seite /leistungen/physiotherapie/, Stand 15.12.2026)
export type Oeffnung = { tag: string; schema?: string; von?: string; bis?: string; hinweis?: string };

export const physio = {
  telefon: '0157 30681114',
  telefonHref: 'tel:+4915730681114',
  whatsapp: 'https://wa.me/4915730681114',
  email: 'therapie@peakvitality.de',
  formular: '/termin-physiotherapie/',
  info: 'Behandlungstermin anfragen · Antwort innerhalb von 24 Stunden',
  praxen: {
    mannheim: {
      name: 'Physiotherapie Mannheim',
      // Google-Profil der Praxis (CID aus der Karte auf der alten Seite)
      googleMaps: 'https://www.google.com/maps?cid=11247192040155817216',
      zeiten: [
        { tag: 'Montag', schema: 'Monday', von: '07:30', bis: '18:00' },
        { tag: 'Dienstag', schema: 'Tuesday', von: '07:30', bis: '17:00' },
        { tag: 'Mittwoch', schema: 'Wednesday', von: '07:30', bis: '18:00' },
        { tag: 'Donnerstag', schema: 'Thursday', von: '07:30', bis: '16:00' },
        { tag: 'Freitag', schema: 'Friday', von: '07:30', bis: '17:30' },
        { tag: 'Samstag', hinweis: 'nach Absprache' },
      ] as Oeffnung[],
    },
    heidelberg: {
      name: 'Physiotherapie Heidelberg',
      googleMaps: 'https://www.google.com/maps?cid=15328968563802107175',
      zeiten: [
        { tag: 'Montag', schema: 'Monday', von: '08:00', bis: '17:30' },
        { tag: 'Dienstag', schema: 'Tuesday', von: '07:30', bis: '16:30' },
        { tag: 'Mittwoch', schema: 'Wednesday', von: '08:00', bis: '17:30' },
        { tag: 'Donnerstag', schema: 'Thursday', von: '07:30', bis: '16:30' },
        { tag: 'Freitag', hinweis: 'geschlossen' },
      ] as Oeffnung[],
    },
  } satisfies Record<StandortKey, unknown>,
};

// Terminweg auf /beratung-uebersicht/ (Stand 20.11.2026)
export const interessen = [
  { key: 'crossfit', label: 'CrossFit & Onramp' },
  { key: 'personal-training', label: 'Personal Training' },
  { key: 'physiotherapie', label: 'Physiotherapie' },
  { key: 'diagnostik', label: 'Diagnostik' },
  { key: 'ernaehrung', label: 'Ernährung' },
] as const;

export type InteresseKey = (typeof interessen)[number]['key'];

export const beratungsKalender: Record<StandortKey, string> = {
  mannheim: 'https://calendly.com/peak-vitality/30min',
  heidelberg: 'https://calendly.com/peak-vitality/unverbindliches-beratungsgesprach-heidelberg',
};

// Nur für die Meta-Ads-Funnelseiten. Nirgends sonst verwenden.
export const metaKalender = {
  mannheim: 'https://calendly.com/peak-vitality/unverbindliches-beratungsgesprach-mannheim-meta',
  heidelberg: 'https://calendly.com/peak-vitality/unverbindliches-beratungsgesprach-heidelberg-klon',
} as const;

// Kostenloser Fitness-Check, nur Mannheim, für Meta Ads (Manuel, 14.12.2026).
// Dauert ca. 45 Minuten, anders als das Beratungsgespräch.
export const fitnessCheck = {
  kalender: 'https://calendly.com/peak-vitality/fitness-check-mannheim',
  info: 'Kostenloser Fitness-Check · ca. 45 Minuten',
} as const;

/** Ziel nach der Auswahl im Terminweg. Physiotherapie geht ins Formular. */
export function terminZiel(standort: StandortKey, interesse: InteresseKey): string {
  if (interesse === 'physiotherapie') {
    return `/termin-physiotherapie/?standort=${standort}`;
  }
  return beratungsKalender[standort];
}

// Hauptmenü. Leistungen in der Reihenfolge laut docs/AVATAR.md (3.12.2026).
export type MenuLink = { label: string; href: string; extern?: boolean };
export type MenuPunkt = MenuLink & { kinder?: MenuLink[] };

export const hauptmenue: MenuPunkt[] = [
  {
    label: 'Leistungen',
    href: '/leistungen/',
    kinder: [
      { label: 'Training / CrossFit', href: '/leistungen/training-crossfit/' },
      { label: 'Physiotherapie', href: '/leistungen/physiotherapie/' },
      { label: 'Personal Training', href: '/leistungen/personal-training/' },
      { label: 'Leistungsdiagnostik', href: '/leistungen/leistungsdiagnostik/' },
      { label: 'Stoffwechselanalyse', href: '/leistungen/stoffwechselanalyse/' },
      { label: 'Ernährungsberatung', href: '/leistungen/ernaehrungsberatung/' },
      { label: 'Regeneration', href: '/leistungen/regeneration/' },
      { label: "Women's Club", href: 'https://women.peakvitality.de', extern: true },
    ],
  },
  { label: 'Kursplan', href: '/leistungen/training-crossfit/stundenplan/' },
  { label: 'Preise', href: '/leistungen/training-crossfit/preise/' },
  {
    label: 'Standorte',
    href: '/leistungen/standort-mannheim/',
    kinder: [
      { label: 'Mannheim', href: '/leistungen/standort-mannheim/' },
      { label: 'Heidelberg', href: '/leistungen/standort-heidelberg/' },
    ],
  },
  { label: 'Wissen', href: '/wissen/' },
  { label: 'Team', href: '/team/' },
];

export const footerLinks: MenuLink[] = [
  { label: 'Drop-in', href: '/leistungen/training-crossfit/drop-in/' },
  { label: 'Bambini, Kids, Teens', href: '/leistungen/bambini-kids-teens/' },
  { label: 'Mission & Core Values', href: '/mission-core-values/' },
  { label: 'Karriere', href: '/karriere/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'Kontakt', href: '/kontakt/' },
];

export const rechtLinks: MenuLink[] = [
  { label: 'Impressum', href: '/impressum/' },
  { label: 'Datenschutz', href: '/datenschutz/' },
];

// Seiten mit noindex, die auch nicht in die Sitemap gehören (siehe CLAUDE.md).
export const noindexPfade = [
  '/beratung-uebersicht/',
  '/beratungsgespraech-fitness/',
  '/beratungsgespraech-fitness-heidelberg/',
  '/beratungsgespraech-heidelberg/',
  '/fitness-check-mannheim/',
  '/empfehlung/',
  '/empfehlung-heidelberg/',
  '/empfehlung-standort/',
  '/termin-physiotherapie/',
  // Landingpage für Anzeigen (Manuel, 22.12.2026)
  '/wechselaktion/',
  '/danke/',
  '/danke-m/',
  '/danke-empfehlung/',
  '/danke-kontakt/',
  '/danke-physiotherapie/',
  '/bestaetigung/',
];

export function istNoindex(pfad: string): boolean {
  return noindexPfade.includes(pfad);
}

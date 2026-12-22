// FAQ-Inhalte zentral (siehe CLAUDE.md, Abschnitt SEO und Technik).
// Seiten-FAQs und die Sammelseite /faq/ nutzen dieselbe Quelle.
// Regel: Die Antwort beginnt im ersten Satz mit der direkten Antwort.
// antwort: null bedeutet, Manuel muss die Antwort noch liefern. Sie erscheint
// dann als sichtbares TODO und fehlt im FAQPage-Schema.
import { oeffnungszeiten, physio, preise, standorte, type StandortKey } from './site';
import { behandlungenIn, therapeutenIn } from './physio';
import { personalTrainingCoaches } from './coaches';
import { weitereKurse } from './kurszeiten';

export type Faq = { frage: string; antwort: string | null };

const zeitenText = (key: StandortKey) =>
  physio.praxen[key].zeiten.map((z) => `${z.tag} ${z.hinweis ?? `${z.von} bis ${z.bis} Uhr`}`).join(', ');

const aufzaehlung = (teile: string[]) =>
  teile.length > 1 ? `${teile.slice(0, -1).join(', ')} und ${teile.at(-1)}` : (teile[0] ?? '');

// Antworten von Manuel, 15.12.2026
const physioAllgemein: Faq[] = [
  {
    frage: 'Brauche ich ein Rezept vom Arzt?',
    antwort: 'Ja, für die Physiotherapie brauchst Du ein Rezept von Deiner Ärztin oder Deinem Arzt.',
  },
  {
    frage: 'Werden Kassen- und Privatpatienten behandelt?',
    antwort: 'Ja, wir behandeln Kassen- und Privatpatienten.',
  },
  {
    frage: 'Muss ich Mitglied bei Peak Vitality sein, um zur Physiotherapie zu kommen?',
    antwort: 'Nein, für die Physiotherapie brauchst Du keine Mitgliedschaft bei Peak Vitality.',
  },
];

const physioTraining: Faq = {
  frage: 'Kann ich nach der Physiotherapie bei Peak Vitality trainieren?',
  antwort:
    'Ja. Die Trainingstherapie gehört zu unseren Leistungen, und die Trainingsfläche liegt im selben Haus. Für den Einstieg ins Gruppentraining gibt es das Onramp, unser 8-Wochen-Einstiegsprogramm. Wie Du am besten startest, klären wir im kostenlosen Beratungsgespräch.',
};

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
  ...physioAllgemein,
  physioTraining,
];

/** FAQ der Stadtseiten /physiotherapie-mannheim/ und /physiotherapie-heidelberg/ */
export function faqPhysioStadt(key: StandortKey): Faq[] {
  const s = standorte[key];
  const team = therapeutenIn(key);
  const behandlungen = behandlungenIn(key).map((b) => b.titel);
  const ohne = key === 'heidelberg' ? ' Krankengymnastik bei Erkrankungen des zentralen Nervensystems (KG-ZNS PNF) gibt es nur in unserer Praxis in Mannheim.' : '';
  return [
    {
      frage: `Wo ist die Physiotherapie in ${s.name}?`,
      antwort: `In der ${s.strasse}, ${s.plz} ${s.ort}${key === 'mannheim' ? ' (Sandhofen)' : ''}. Die Praxis liegt im selben Gebäude wie unsere Trainingsfläche.`,
    },
    {
      frage: `Wann hat die Praxis in ${s.name} geöffnet?`,
      antwort: `${zeitenText(key)}.`,
    },
    {
      frage: `Wer behandelt mich in ${s.name}?`,
      antwort: `${aufzaehlung(team.map((t) => `${t.name} (${t.rolle})`))}.`,
    },
    {
      frage: `Welche Behandlungen gibt es in ${s.name}?`,
      antwort: `${aufzaehlung(behandlungen)}.${ohne}`,
    },
    {
      frage: 'Wie bekomme ich einen Termin?',
      antwort: `Am schnellsten über unser Formular für einen Behandlungstermin in ${s.name}. Wir melden uns innerhalb von 24 Stunden bei Dir. Du kannst auch anrufen oder per WhatsApp schreiben (${physio.telefon}) oder eine E-Mail an ${physio.email} schicken.`,
    },
    ...physioAllgemein,
  ];
}

const preis = (titel: string) => preise.liste.find((p) => p.titel === titel)!.preis;

export const faqPreise: Faq[] = [
  {
    frage: 'Was kostet CrossFit bei Peak Vitality?',
    antwort: `Mitgliedschaften gibt es ${preis('Mitgliedschaften')} ${preise.zeitraumMitgliedschaft}, die 10er-Karte kostet ${preis('10er-Karte')}. Alle Preise verstehen sich inkl. MwSt. Welche Mitgliedschaft zu Dir passt, klären wir im kostenlosen Beratungsgespräch.`,
  },
  {
    frage: 'Wie lange läuft der Vertrag?',
    antwort: `Unsere Mitgliedschaften laufen ${preise.laufzeit}.`,
  },
  {
    frage: 'Wie oft kann ich trainieren?',
    antwort:
      'Je nach Mitgliedschaft unbegrenzt oder dreimal pro Woche. Unser Konzept ist darauf ausgelegt, dass Du mindestens zwei- bis dreimal pro Woche trainierst.',
  },
  {
    frage: 'Was kostet Personal Training?',
    antwort: `Personal Training gibt es ${preis('Personal Training')} inkl. MwSt.`,
  },
  {
    frage: 'Was kostet das Onramp?',
    antwort:
      'Den Preis für das Onramp, unser 8-Wochen-Einstiegsprogramm, besprechen wir mit Dir im kostenlosen Beratungsgespräch.',
  },
  {
    frage: 'Gibt es einen Rabatt für Familien?',
    antwort: `Ja, den Familienbonus: ${preise.familienbonus}`,
  },
  {
    frage: 'Gelten die Preise in Mannheim und Heidelberg?',
    antwort: 'Ja, die Preise gelten an beiden Standorten.',
  },
  {
    frage: 'Ist das Beratungsgespräch kostenlos?',
    antwort:
      'Ja, das Beratungsgespräch ist kostenlos und dauert 30 Minuten. Wir sprechen über Deine Ziele und darüber, welche Mitgliedschaft zu Dir passt.',
  },
];

/** FAQ der Standortseiten. parken null = Antwort fehlt noch (TODO Manuel) */
function faqStandort(key: StandortKey, parken: string | null): Faq[] {
  const s = standorte[key];
  const andere = key === 'mannheim' ? 'Heidelberg' : 'Mannheim';
  return [
    {
      frage: `Wo ist Peak Vitality in ${s.name}?`,
      antwort: `In der ${s.strasse}, ${s.plz} ${s.ort}${key === 'mannheim' ? ' (Sandhofen)' : ''}. Trainingsfläche, Sauna, Eisbad, Community-Bereich und die Praxis für Physiotherapie liegen dort unter einem Dach.`,
    },
    {
      frage: `Wann hat Peak Vitality ${s.name} geöffnet?`,
      antwort: `${s.oeffnungszeiten.replace(' · ', ', ')}. Wann welche Kurse stattfinden, siehst Du im Kursplan.`,
    },
    {
      frage: `Muss ich fit sein, um in ${s.name} mit CrossFit anzufangen?`,
      antwort:
        'Nein. Die meisten unserer Mitglieder starten ohne Erfahrung. Du beginnst mit dem Onramp, unserem 8-Wochen-Einstiegsprogramm, und lernst dort mit Deinem Coach die Grundlagen, parallel zum normalen Gruppentraining.',
    },
    {
      frage: `Welche Leistungen gibt es in ${s.name}?`,
      antwort: `Dieselben wie in ${andere}: CrossFit mit Onramp als Einstieg, Personal Training, Physiotherapie, Leistungsdiagnostik, Stoffwechselanalyse, Ernährungsberatung und Regeneration mit Sauna und Eisbad.`,
    },
    {
      frage: `Gelten in ${s.name} dieselben Preise wie in ${andere}?`,
      antwort: `Ja. Mitgliedschaften gibt es ${preise.liste[0].preis} ${preise.zeitraumMitgliedschaft} inkl. MwSt., an beiden Standorten.`,
    },
    { frage: `Wo kann ich in ${s.name} parken?`, antwort: parken },
    {
      frage: `Wie starte ich in ${s.name}?`,
      antwort:
        'Mit einem kostenlosen Beratungsgespräch, 30 Minuten. Wir sprechen über Deine Ziele, zeigen Dir die Box und klären, wie Du am besten einsteigst.',
    },
  ];
}

// Anfahrt Heidelberg: Manuel, 15.12.2026
export const faqStandortHeidelberg = faqStandort(
  'heidelberg',
  'Direkt bei uns: Vor und neben der Halle gibt es viele Parkplätze. Du kannst auch gut mit dem Fahrrad kommen, und eine Bahn- und eine Bushaltestelle sind in der Nähe.',
);

// Anfahrt Mannheim: Manuel, 16.12.2026
export const faqStandortMannheim = faqStandort(
  'mannheim',
  'Direkt bei uns: Parkplätze gibt es auf dem Gelände. Mit Bus und Bahn fährst Du mit der Straßenbahn-Linie 3 bis zur Endhaltestelle und steigst dort in den Bus um.',
);

export const faqCrossfit: Faq[] = [
  {
    frage: 'Muss ich fit sein, um mit CrossFit anzufangen?',
    antwort:
      'Nein. Die meisten unserer Mitglieder starten ohne Erfahrung. Jede Übung lässt sich an Dein Niveau anpassen, und im Onramp lernst Du die Grundlagen mit Deinem Coach.',
  },
  {
    frage: 'Was ist das Onramp?',
    antwort:
      'Das Onramp ist unser 8-Wochen-Einstiegsprogramm. In dieser Zeit besuchst Du die Fundamental Class, in der Du mit Deinem Coach die Grundlagen der Bewegungen lernst, und trainierst parallel in den normalen Kursen mit. Dazu kommen die Live Calls, online donnerstags um 19:30 Uhr: Patrick spricht dort über Training, Ernährung, Mindset, Regeneration, Schlaf und alles, was Gesundheit und Longevity betrifft.',
  },
  {
    frage: 'Wie läuft eine CrossFit-Stunde ab?',
    antwort:
      'Jede Stunde hat drei Teile: Warm-up, Skill- oder Kraftteil und das Workout of the Day (WOD). Ein Coach ist immer dabei und passt die Übungen an Dein Niveau an.',
  },
  {
    frage: 'Wie oft sollte ich trainieren?',
    antwort:
      'Zwei- bis dreimal pro Woche. Darauf ist unser Konzept ausgelegt. Je nach Mitgliedschaft kannst Du dreimal pro Woche oder unbegrenzt trainieren.',
  },
  {
    frage: 'Was kostet CrossFit bei Peak Vitality?',
    antwort: `Mitgliedschaften gibt es ${preise.liste[0].preis} ${preise.zeitraumMitgliedschaft} inkl. MwSt. Den Preis für das Onramp besprechen wir mit Dir im kostenlosen Beratungsgespräch.`,
  },
  {
    frage: 'Wer sind die Coaches?',
    antwort:
      'Alle unsere Coaches haben mindestens das CrossFit-Level-2-Zertifikat. Dazu bekommst Du einen Mentor-Coach, der sich persönlich um Deinen Fortschritt kümmert und Deine Ansprechperson ist.',
  },
  {
    frage: 'Ich habe Beschwerden oder eine alte Verletzung. Kann ich trotzdem trainieren?',
    antwort:
      'Sprich es im Beratungsgespräch an, dann klären wir das gemeinsam. Die Übungen lassen sich anpassen, und mit der Physiotherapie im selben Haus denken wir Training und Gesundheit zusammen.',
  },
  {
    frage: 'Wo kann ich CrossFit bei Peak Vitality machen?',
    antwort: `In Mannheim-Sandhofen (${standorte.mannheim.strasse}) und in Heidelberg (${standorte.heidelberg.strasse}). Beide Standorte bieten dasselbe Training.`,
  },
];

// CrossFit-Stadtseiten: eigene Fragen und Antworten je Stadt (CLAUDE.md, Lokales SEO)
export const faqCrossfitMannheim: Faq[] = [
  {
    frage: 'Wo ist die CrossFit Box in Mannheim?',
    antwort: `In Mannheim-Sandhofen, ${standorte.mannheim.strasse}. Parkplätze gibt es direkt auf dem Gelände.`,
  },
  {
    frage: 'Wann finden die CrossFit-Kurse in Mannheim statt?',
    antwort:
      'Montag bis Freitag gibt es Kurse ab 6:00 Uhr morgens, am Vormittag und am Nachmittag bis 19:30 Uhr, samstags um 8:00, 9:00 und 10:00 Uhr. Jeder Kurs dauert 60 Minuten. Den tagesaktuellen Plan findest Du im Kursplan.',
  },
  {
    frage: 'Kann ich in Mannheim ohne Erfahrung mit CrossFit anfangen?',
    antwort:
      'Ja. Die meisten starten bei uns ohne Vorerfahrung. Im Onramp, unserem 8-Wochen-Einstiegsprogramm, lernst Du in der Fundamental Class die Grundlagen und trainierst parallel schon in den normalen Kursen mit. Die Fundamental Class läuft in Mannheim montags und mittwochs um 16:30 Uhr und freitags um 17:30 Uhr.',
  },
  {
    frage: 'Wer sind die Coaches in Mannheim?',
    antwort:
      'Filo und Brian coachen die meisten Kurse. Dazu kommen Patrick, Manuel und Matze, alle fünf fest angestellt. Torsten und Patrick Schweidler helfen als Aushilfen aus.',
  },
  {
    frage: 'Was kostet CrossFit in Mannheim?',
    antwort: `Mitgliedschaften gibt es ${preise.liste[0].preis} ${preise.zeitraumMitgliedschaft} inkl. MwSt. Alle Details und das Onramp besprechen wir im kostenlosen Beratungsgespräch.`,
  },
  {
    frage: 'Wie komme ich ohne Auto nach Sandhofen?',
    antwort:
      'Mit der Straßenbahn-Linie 3 bis zur Endhaltestelle, dort steigst Du in den Bus um. Mit dem Fahrrad geht es auch gut, Sandhofen liegt allerdings am Stadtrand.',
  },
];

export const faqCrossfitHeidelberg: Faq[] = [
  {
    frage: 'Wo ist die CrossFit Box in Heidelberg?',
    antwort: `In der ${standorte.heidelberg.strasse}, ${standorte.heidelberg.plz} Heidelberg. Vor und neben der Halle gibt es viele Parkplätze.`,
  },
  {
    frage: 'Wann kann ich in Heidelberg CrossFit trainieren?',
    antwort:
      'Unter der Woche beginnen die Kurse um 6:00, 7:00 und 9:00 Uhr und am späten Nachmittag ab 16:30 Uhr, der letzte startet je nach Tag um 18:30 oder 19:30 Uhr. Samstags trainierst Du um 9:00 oder 10:00 Uhr. Ein Kurs dauert 60 Minuten.',
  },
  {
    frage: 'Ich habe noch nie CrossFit gemacht. Geht das in Heidelberg?',
    antwort:
      'Ja, genau dafür gibt es das Onramp. 8 Wochen lang besuchst Du die Fundamental Class, in Heidelberg montags um 16:00 Uhr und donnerstags um 17:30 Uhr. Dort lernst Du mit Deinem Coach die Grundlagen, und vom ersten Tag an trainierst Du zusätzlich in den normalen Kursen.',
  },
  {
    frage: 'Wer coacht in Heidelberg?',
    antwort:
      'Hauptsächlich Fee und Chris, beide fest angestellt. Manuel coacht ebenfalls in Heidelberg, Patrick ab und zu. Dazu kommen Tanita, Sven, Klaus, Vivi, Luana und Vivien als Aushilfen.',
  },
  {
    frage: 'Was kostet eine CrossFit-Mitgliedschaft in Heidelberg?',
    antwort: `${preise.liste[0].preis.replace(/^ab/, 'Ab')} ${preise.zeitraumMitgliedschaft} inkl. MwSt. Welche Mitgliedschaft zu Dir passt, klären wir im kostenlosen Beratungsgespräch.`,
  },
  {
    frage: 'Komme ich mit Bus und Bahn zur Box?',
    antwort: 'Ja. Eine Bahn- und eine Bushaltestelle sind in der Nähe, und mit dem Fahrrad kommst Du ebenfalls gut hin.',
  },
];

export const faqPersonalTraining: Faq[] = [
  {
    frage: 'Was kostet Personal Training bei Peak Vitality?',
    antwort: `Eine Einheit Personal Training kostet ${preise.personalTraining.map((e) => `${e.preis} für ${e.dauer}`).join(' und ')}, jeweils inkl. MwSt. Wie oft und wie lange Du trainierst, besprechen wir im kostenlosen Beratungsgespräch.`,
  },
  {
    frage: 'Wo findet das Personal Training statt?',
    antwort: `In unseren beiden Boxen: in Mannheim-Sandhofen (${standorte.mannheim.strasse}) und in Heidelberg (${standorte.heidelberg.strasse}). Du trainierst an dem Standort, der für Dich besser liegt.`,
  },
  {
    frage: 'Wer sind die Coaches im Personal Training?',
    antwort: `In Mannheim ${aufzaehlung(personalTrainingCoaches.mannheim)}, in Heidelberg ${aufzaehlung(personalTrainingCoaches.heidelberg)}. Wer am besten zu Deinen Zielen passt, klären wir im Beratungsgespräch.`,
  },
  {
    frage: 'Brauche ich Erfahrung für Personal Training?',
    antwort:
      'Nein. Dein Trainingsplan wird auf Dein aktuelles Fitnesslevel abgestimmt, und Dein Coach begleitet jede Einheit. So lernst Du die Übungen von Anfang an sauber.',
  },
  {
    frage: 'Wie flexibel sind die Termine?',
    antwort: 'Die Trainingszeiten richten sich nach Deinem Kalender. Du bestimmst, wann und wie oft Du trainierst.',
  },
  {
    frage: 'Wie läuft der Start ab?',
    antwort:
      'Zuerst kommst Du zum kostenlosen Beratungsgespräch, 30 Minuten. Danach legen wir gemeinsam Deine Ziele fest, erstellen Deinen Trainingsplan und starten mit dem Training. In regelmäßigen Fortschritts-Checks passen wir den Plan an.',
  },
  {
    frage: 'Was ist der Unterschied zum CrossFit-Gruppentraining?',
    antwort:
      'Im Personal Training kümmert sich Dein Coach nur um Dich, mit einem Plan nur für Dich und Terminen nach Deinem Kalender. Im Gruppentraining trainierst Du in Kleingruppen zu den Zeiten im Kursplan, ebenfalls immer mit Coach.',
  },
];

// Leistungsdiagnostik: Fakten aus der alten Seite und dem Blogartikel /blog/training/leistungsdiagnostik/
export const faqLeistungsdiagnostik: Faq[] = [
  {
    frage: 'Was kostet eine Leistungsdiagnostik?',
    antwort: `Eine Leistungsdiagnostik kostet ${preise.leistungsdiagnostik} inkl. MwSt. Darin enthalten sind der Test, die Ergebnisse in der uVida App und als PDF sowie die Besprechung mit Chris.`,
  },
  {
    frage: 'Wo kann ich eine Leistungsdiagnostik machen?',
    antwort: `In beiden Boxen: in Mannheim-Sandhofen (${standorte.mannheim.strasse}) und in Heidelberg (${standorte.heidelberg.strasse}).`,
  },
  {
    frage: 'Wer führt die Leistungsdiagnostik durch?',
    antwort: 'Chris, unser Headcoach. Er betreut Dich während des Tests und bespricht danach die Ergebnisse mit Dir.',
  },
  {
    frage: 'Was wird bei der Leistungsdiagnostik gemessen?',
    antwort:
      'Wir messen Deine VO2max, Deine Pulsbereiche, Deine individuelle anaerobe Schwelle (IAAS), Deinen maximalen Fettstoffwechsel (FATmax), die ventilatorischen Schwellen VT1 und VT2, Deine maximale Leistung und wie schnell Du Dich nach der Belastung erholst.',
  },
  {
    frage: 'Wie lange dauert die Leistungsdiagnostik?',
    antwort:
      'Insgesamt etwa 45 Minuten, mit Vorbereitung und Besprechung der Ergebnisse. Der Belastungstest selbst dauert 10 bis 30 Minuten, je nachdem, wie lange Du durchhältst.',
  },
  {
    frage: 'Wird dafür Blut abgenommen?',
    antwort:
      'Nein. Wir bestimmen alle Werte über eine Atemgasanalyse mit dem uVida-System. Du atmest während des Tests durch eine Maske, die Sauerstoff und Kohlendioxid misst.',
  },
  {
    frage: 'Muss ich für die Leistungsdiagnostik fit sein?',
    antwort:
      'Nein. Der Test steigert die Belastung in Stufen und endet, wenn Du die Leistung nicht mehr halten kannst. Er misst also genau Dein aktuelles Niveau, egal wo Du gerade stehst.',
  },
  {
    frage: 'Was ist der Unterschied zur Stoffwechselanalyse?',
    antwort:
      'Die Leistungsdiagnostik misst unter Belastung, wie Dein Körper arbeitet, und liefert Pulsbereiche und Schwellen für Dein Training. Die Stoffwechselanalyse misst in fünf Minuten in Ruhe Deinen Grundumsatz und ist die Grundlage für Deine Ernährung.',
  },
];

// Stoffwechselanalyse: Fakten aus dem Blogartikel /blog/ernaehrung/stoffwechselanalyse/ und von Manuel (17.12.2026)
export const faqStoffwechselanalyse: Faq[] = [
  {
    frage: 'Was kostet eine Stoffwechselanalyse?',
    antwort: `Eine Stoffwechselanalyse kostet ${preise.stoffwechselanalyse} inkl. MwSt. Du kannst sie einzeln buchen, unabhängig von der Ernährungsberatung.`,
  },
  {
    frage: 'Wo kann ich eine Stoffwechselanalyse machen?',
    antwort: `In beiden Boxen: in Mannheim-Sandhofen (${standorte.mannheim.strasse}) und in Heidelberg (${standorte.heidelberg.strasse}).`,
  },
  {
    frage: 'Wer führt die Stoffwechselanalyse durch?',
    antwort: 'Unser Headcoach Chris, in Mannheim und in Heidelberg. In Mannheim macht sie auch Filo.',
  },
  {
    frage: 'Wie lange dauert die Messung?',
    antwort:
      'Die Messung selbst dauert fünf Minuten. Du sitzt entspannt und atmest durch ein Mundstück, das mit dem uVida-Gerät verbunden ist.',
  },
  {
    frage: 'Was misst die Stoffwechselanalyse?',
    antwort:
      'Deinen Grundumsatz, Deinen Leistungsumsatz und Deinen gesamten Kalorienbedarf. Dazu, zu welchem Anteil Dein Körper gerade Fett und Kohlenhydrate verbrennt, und wie flexibel Dein Stoffwechsel zwischen beiden wechselt.',
  },
  {
    frage: 'Wie bereite ich mich auf die Stoffwechselanalyse vor?',
    antwort: 'Iss mindestens zwei Stunden vorher nichts und trink keine süßen Getränke. Sonst stimmen die Werte nicht.',
  },
  {
    frage: 'Brauche ich dazu eine Ernährungsberatung?',
    antwort:
      'Nein. Die Stoffwechselanalyse ist unabhängig von der Ernährungsberatung. Wenn Du danach Deine Ernährung umstellen willst, sind Deine Werte aber eine gute Grundlage dafür.',
  },
  {
    frage: 'Was ist der Unterschied zur Leistungsdiagnostik?',
    antwort:
      'Die Stoffwechselanalyse misst in fünf Minuten in Ruhe, wie viel Energie Dein Körper verbraucht. Die Leistungsdiagnostik misst unter Belastung auf Bike oder Rower und liefert Pulsbereiche und Schwellen für Dein Training.',
  },
];

// Ernährungsberatung: Ablauf aus den internen Prozess-Dokumenten, ohne Preise (Manuel, 17.12.2026)
export const faqErnaehrungsberatung: Faq[] = [
  {
    frage: 'Was kostet die Ernährungsberatung?',
    antwort:
      'Das hängt davon ab, wie lange wir Dich begleiten. Welche Laufzeit zu Deinem Ziel passt und was sie kostet, besprechen wir im kostenlosen Beratungsgespräch.',
  },
  {
    frage: 'Wie lange dauert die Ernährungsberatung?',
    antwort:
      'Du wählst eine Laufzeit von 3, 6 oder 12 Monaten. In 3 Monaten legst Du die Grundlagen, mit 6 oder 12 Monaten gehst Du tiefer und machst die neuen Gewohnheiten zu Deinem Alltag.',
  },
  {
    frage: 'Wo findet die Ernährungsberatung statt?',
    antwort: `Das Erstgespräch findet in einer unserer Boxen statt, in Mannheim-Sandhofen (${standorte.mannheim.strasse}) oder in Heidelberg (${standorte.heidelberg.strasse}). Die Feedback-Gespräche danach führst Du vor Ort oder per Zoom.`,
  },
  {
    frage: 'Wer sind die Ernährungscoaches?',
    antwort: 'Filo und Fee, unsere beiden Ernährungscoaches. Sie beraten Dich in Mannheim und in Heidelberg.',
  },
  {
    frage: 'Ist die Stoffwechselanalyse enthalten?',
    antwort:
      'Ja. Zum Start messen wir Deinen Grundumsatz mit der Stoffwechselanalyse. So arbeiten wir mit Deinen echten Werten statt mit Schätzungen.',
  },
  {
    frage: 'Muss ich jede Kalorie zählen?',
    antwort:
      'Nein, nicht dauerhaft. Zu Beginn führst Du eine Woche lang ein Ernährungsprotokoll in der App Nutrilize, per Foto oder Sprachnachricht geht das schnell. Danach stimmt Dein Coach das Tracking auf Dein Ziel ab.',
  },
  {
    frage: 'Bekomme ich eine Diät oder einen festen Ernährungsplan?',
    antwort:
      'Keine Diät und keine Dogmen. Wir legen Deine Makroverteilung fest und arbeiten mit Rezeptideen, die zu Deinem Alltag passen. Schritt für Schritt baust Du Gewohnheiten auf, die bleiben.',
  },
  {
    frage: 'Wie läuft der Start ab?',
    antwort:
      'Nach dem kostenlosen Beratungsgespräch kommst Du zum Erstgespräch, etwa 60 Minuten. Dort klären wir Dein Ziel, machen Messungen, Fotos und die Stoffwechselanalyse und richten die App ein. Nach einer Woche Ernährungsprotokoll besprechen wir die Ergebnisse und legen los.',
  },
];

// Regeneration: Zugang für alle Mitglieder während der Öffnungszeiten, außer einige ältere Verträge.
// Keine Atemkurse mehr. Vorsichtig formuliert, keine Heilversprechen (Manuel, 17.12.2026)
export const faqRegeneration: Faq[] = [
  {
    frage: 'Wer darf Sauna und Eisbad nutzen?',
    antwort:
      'Alle Mitglieder, Sauna und Eisbad sind in der Mitgliedschaft enthalten. Nur bei einigen älteren Verträgen ist der Zugang nicht inklusive. Wenn Du unsicher bist, frag uns einfach.',
  },
  {
    frage: 'Wann kann ich Sauna und Eisbad nutzen?',
    antwort: `Während unserer Öffnungszeiten: ${oeffnungszeiten}. Einen Termin musst Du dafür nicht buchen.`,
  },
  {
    frage: 'Gibt es Sauna und Eisbad an beiden Standorten?',
    antwort:
      'Ja, in Mannheim-Sandhofen und in Heidelberg. In Heidelberg schaust Du aus der Sauna durch ein Fenster in die Trainingshalle.',
  },
  {
    frage: 'Kostet die Sauna extra?',
    antwort: 'Nein. Für Mitglieder sind Sauna und Eisbad inklusive, ohne Aufpreis.',
  },
  {
    frage: 'Was bringt mir die Sauna nach dem Training?',
    antwort:
      'Viele Mitglieder nutzen sie, um nach dem Training und einem langen Arbeitstag runterzukommen. Die Wärme fördert die Durchblutung. Was Studien zur Wirkung auf Herz, Kreislauf und Erholung zeigen, erklärt Patrick in unserem Blogartikel über die Sauna.',
  },
];

// Kursplan: Zeiten aus src/data/kurszeiten.ts (Wodify, 16.12.2026), Open Gym laut alter Seite
export const faqKursplan: Faq[] = [
  {
    frage: 'Wann finden die CrossFit-Kurse statt?',
    antwort:
      'Montag bis Freitag ab 6:00 Uhr morgens, am Vormittag und am Nachmittag bis 19:30 Uhr, samstags am Vormittag. Das gilt für Mannheim und Heidelberg, die genauen Zeiten je Standort zeigt Dir der Live-Kursplan.',
  },
  {
    frage: 'Wie lange dauert ein Kurs?',
    antwort: 'Jeder CrossFit-Kurs dauert 60 Minuten.',
  },
  {
    frage: 'Was ist Open Gym?',
    antwort: `Open Gym heißt: Du trainierst selbstständig auf der Trainingsfläche, ohne festen Kurs. Das geht an beiden Standorten jeden Tag während der Öffnungszeiten (${oeffnungszeiten}).`,
  },
  {
    frage: 'Welche Kurse gibt es außer CrossFit?',
    antwort: `In Mannheim ${aufzaehlung(weitereKurse.mannheim)}. In Heidelberg ${aufzaehlung(weitereKurse.heidelberg)}.`,
  },
  {
    frage: 'Ich habe keine Erfahrung. Welchen Kurs besuche ich zuerst?',
    antwort:
      'Du startest mit dem Onramp, unserem 8-Wochen-Einstiegsprogramm. Dort lernst Du in der Fundamental Class die Grundlagen und trainierst parallel in den normalen Kursen mit. Welche Kurse für Dich passen, klären wir im kostenlosen Beratungsgespräch.',
  },
];

// Drop-in: Regeln von der alten Seite, Preis und Links von Manuel (17.12.2026)
export const faqDropIn: Faq[] = [
  {
    frage: 'Was kostet ein Drop-in?',
    antwort: `Ein Drop-in kostet ${preise.dropIn} inkl. MwSt. pro Kurs. Du buchst und bezahlst direkt online in Wodify.`,
  },
  {
    frage: 'Wer kann einen Drop-in buchen?',
    antwort:
      'Erfahrene CrossFitter. Du solltest mindestens 6 Monate in einer offiziellen CrossFit Box trainiert haben, Workouts skalieren können und die gängigen CrossFit-Übungen kennen.',
  },
  {
    frage: 'Geht ein Drop-in in Mannheim und in Heidelberg?',
    antwort:
      'Ja, an beiden Standorten. Für jeden Standort gibt es einen eigenen Buchungslink auf dieser Seite. Welche Kurse wann stattfinden, siehst Du im Kursplan.',
  },
  {
    frage: 'Ich habe noch keine CrossFit-Erfahrung. Kann ich trotzdem vorbeikommen?',
    antwort:
      'Als Drop-in leider nicht. Für den Einstieg gibt es unser Onramp, ein 8-Wochen-Programm, in dem Du die Grundlagen lernst und parallel in den normalen Kursen mittrainierst. Was zu Dir passt, klären wir im kostenlosen Beratungsgespräch.',
  },
];

// Bambini, Kids, Teens. Gruppen und Wochentage laut Wodify (Stand 21.12.2026),
// Standorte von Manuel (21.12.2026): Bambini nur Mannheim, Kids und Teens an beiden Standorten.
export const faqKids: Faq[] = [
  {
    frage: 'Ab welchem Alter kann mein Kind mittrainieren?',
    antwort:
      'Ab 3 Jahren. Die Bambini (3 bis 5 Jahre) trainieren in Mannheim, die Kids (6 bis 9 Jahre) und die Teens (ab 10 Jahren) in Mannheim und Heidelberg.',
  },
  {
    frage: 'Braucht mein Kind Vorerfahrung?',
    antwort:
      'Nein. Die Coaches passen jede Übung an Alter und Tempo Deines Kindes an. Bei den Kleinen steht das spielerische Bewegen im Vordergrund, bei den Teens der gezielte Aufbau von Kraft, Ausdauer und Technik.',
  },
  {
    frage: 'Wann finden die Kurse statt?',
    antwort:
      'Vor allem samstags am Vormittag, in Mannheim zusätzlich mittwochs (Teens) und donnerstags (Kids) am frühen Abend. In Heidelberg starten Kids und Teens ab Januar 2027 wieder. Die genauen Zeiten siehst Du tagesaktuell im Kursplan.',
  },
  {
    frage: 'Gibt es einen Familienbonus?',
    antwort: `Ja. ${preise.familienbonus}`,
  },
];

// Fragen der alten FAQ-Seite (peakvitality.de/faq/), überarbeitet am 21.12.2026.
// Fakten wie auf der alten Seite. Abweichend davon gelten die neueren Angaben von Manuel:
// Laufzeit 52 Wochen statt 12 Monate, Trainingsempfehlung zwei- bis dreimal pro Woche statt 3 bis 5.
// Weggelassen: Aussagen zum Verletzungsrisiko (Gesundheitsversprechen) und die Präventivmedizin (aktuell kein Angebot).
export const faqAllgemein: Faq[] = [
  {
    frage: 'Welche Ausrüstung brauche ich für CrossFit?',
    antwort: 'Keine eigene. Gewichte, Racks und alle anderen Geräte sind in der Box vorhanden.',
  },
  {
    frage: 'Wie bereite ich mich auf mein erstes Training vor?',
    antwort:
      'Gar nicht speziell. Du kannst direkt anfangen, egal wie alt oder wie fit Du bist. Gut schlafen und vernünftig essen hilft Dir natürlich trotzdem.',
  },
  {
    frage: 'Ist CrossFit nur etwas für junge, sportliche Menschen?',
    antwort:
      'Nein. Jedes Workout lässt sich an Dein Alter und Dein Fitnessniveau anpassen, auch die Intensität. Das übernimmt Dein Coach mit Dir.',
  },
  {
    frage: 'Was bringt mir CrossFit?',
    antwort:
      'Mehr Kraft, Ausdauer, Beweglichkeit und Koordination. Du trainierst Deine Fitness als Ganzes und nicht nur einzelne Muskeln. Das hilft auch beim Muskelaufbau und beim Abbau von Körperfett.',
  },
  {
    frage: 'Wie unterscheidet sich CrossFit von herkömmlichem Fitnesstraining?',
    antwort:
      'Du trainierst in kleinen Gruppen mit einem ausgebildeten Coach statt allein an Geräten. Die Workouts verbinden funktionelle Bewegungen und Elemente aus verschiedenen Sportarten und sind jeden Tag anders.',
  },
  {
    frage: 'Was unterscheidet Peak Vitality von einem Fitnessstudio?',
    antwort:
      'Bei uns gehören Training, Physiotherapie, Ernährung, Regeneration und Diagnostik zusammen, an einem Ort. Coaches, Physiotherapeuten und Ernährungscoaches arbeiten unter einem Dach, und Sauna und Eisbad nutzt Du direkt nach dem Training.',
  },
];

export const faqMitgliedschaft: Faq[] = [
  {
    frage: 'Welche Mitgliedschaften gibt es?',
    antwort:
      'Du trainierst entweder unbegrenzt oder dreimal pro Woche. Dazu gibt es Add-ons, die Du flexibel dazubuchen kannst. Die Übersicht findest Du auf unserer Preisseite.',
  },
  {
    frage: 'Wie melde ich mich an und wie wird abgerechnet?',
    antwort: `Die Anmeldung machst Du bei uns vor Ort in der Box. Der Beitrag wird ${preise.zeitraumMitgliedschaft.replace('pro', 'alle')} per Lastschrift eingezogen.`,
  },
  {
    frage: 'Wie kann ich bezahlen?',
    antwort: 'Mitgliedschaften per Lastschrift. Vor Ort, zum Beispiel im Boxshop, zahlst Du mit Karte oder bar.',
  },
  {
    frage: 'Kann ich meine Mitgliedschaft pausieren?',
    antwort:
      'Ja, unter bestimmten Voraussetzungen. In der Pause zahlst Du keine Beiträge. Sprich uns einfach an.',
  },
  {
    frage: 'Kann ich meine Mitgliedschaft ändern?',
    antwort:
      'Ja. Du kannst auf eine größere oder kleinere Mitgliedschaft wechseln oder Optionen dazubuchen. Sag uns Bescheid, wir stellen es für Dich um.',
  },
  {
    frage: 'Gibt es versteckte Kosten?',
    antwort:
      'Nein. Extra kosten nur Leistungen, die Du zusätzlich buchst, zum Beispiel Personal Training oder Workshops. Den Preis erfährst Du immer vorher.',
  },
];

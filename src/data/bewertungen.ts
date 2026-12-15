// Auszüge aus echten Google-Rezensionen, Wortlaut unverändert,
// Kürzungen mit […] markiert. Quellen: Mannheim aus dem Bewertungs-Widget der alten Website,
// Heidelberg von Manuel geliefert (11.12.2026).
// Zitieren freigegeben von Manuel (11.12.2026). Nachnamen abgekürzt.

export type Bewertung = { name: string; standort?: 'Mannheim' | 'Heidelberg'; text: string };

export const bewertungen: Bewertung[] = [
  {
    name: 'Vanessa S.',
    standort: 'Mannheim',
    text: 'Ich bin vom normalen Fitnessstudio in die Box gewechselt und schaffe es seitdem regelmäßig 3 mal pro Woche hinzugehen, die Trainer sind alle super und finden auch immer Skalierungen die für einen passen.',
  },
  {
    name: 'Chiara T.',
    standort: 'Heidelberg',
    text: 'Die beste CrossFit Box in Heidelberg! Professionelle, extrem gut ausgebildete Coaches mit Herz und viel Humor. […] Hier ist jede/r willkommen und schnell Teil der Community.',
  },
  {
    name: 'Thorsten G.',
    standort: 'Mannheim',
    text: 'Für mich ohne zu übertreiben eines der besten Gyms in Deutschland. […] der größte Pluspunkt ist das Personal inkl. der Inhaber.',
  },
  {
    name: 'Sebastian D.',
    standort: 'Heidelberg',
    text: 'Top moderne und sehr saubere (alles neu) Einrichtung. Trainer sehr kompetent, tolles Gruppengefühl und viel Engagement bei der Gestaltung der Classes. Außerdem Eisbad und Sauna. Nur zu empfehlen […]',
  },
  {
    name: 'Aime N.',
    standort: 'Mannheim',
    text: 'Als CrossFit-Neuling fühlte ich mich vom ersten Tag an willkommen und gut aufgehoben. Die Coaches sind hervorragend ausgebildet und achten darauf, dass jede Übung korrekt und sicher ausgeführt wird.',
  },
  {
    name: 'Ahmed R.',
    standort: 'Mannheim',
    text: 'Ich bin jetzt seit zwei Monaten dabei und ich bereue es nicht. […] Die Trainingszeiten finde ich ebenfalls super, da ich ein Frühaufsteher bin, gehe ich schon um 6 Uhr ins Training.',
  },
];

// Bewertungen zum Preis-Leistungs-Verhältnis für die Preisseite (Manuel, 15.12.2026).
// Je zwei aus Mannheim und Heidelberg (Manuel, 15.12.2026)
export const bewertungenPreis: Bewertung[] = [
  {
    name: 'Hasan Z.',
    standort: 'Mannheim',
    text: 'Unfassbar schöne CrossFit Box mit Mega guten Coaches und einer sehr herzlichen Community!! […] Preis/Leistung ist einfach top […] Bin seit 6 Monaten hier und fühle mich einfach nur wohl !!',
  },
  {
    name: 'Anna Maria K.-W.',
    standort: 'Mannheim',
    text: 'Die Coaches sind absolut kundenorientiert, gehen auf die individuellen Bedürfnisse ein […]. Die vielen Möglichkeiten die diese Crossfit Box bietet, sticht total raus und ist jeden einzelnen Cent wert. […] Absolute Herzensempfehlung!',
  },
  {
    name: 'Naim S.',
    standort: 'Heidelberg',
    text: 'Preis-Leistungs-Verhältnis top! Tolle Coaches, die Kurse finden zu 100 % statt, Eisbad, Sauna, Open Gym, Klimaanlage und die beste Community – alles, was man sich wünschen kann!',
  },
  {
    name: 'Diana G.',
    standort: 'Heidelberg',
    text: 'Eine hochqualitative CrossFit-Box wo man für Geld richtig etwas bekommt. Preis-Leistungs-Verhältnis ist hier bisher unschlagbar in Heidelberg. […] Alle Coaches sind äußerst kompetent und passen gut auf, dass die Bewegungen ordentlich ausgeführt werden.',
  },
];

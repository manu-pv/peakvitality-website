// Auszüge aus echten Google-Rezensionen (Standort Mannheim), Wortlaut unverändert,
// Kürzungen mit […] markiert. Quelle: Bewertungs-Widget der alten Website, 11.12.2026.
// Zitieren freigegeben von Manuel (11.12.2026). Nachnamen abgekürzt.

export type Bewertung = { name: string; standort: 'Mannheim' | 'Heidelberg'; text: string };

export const bewertungen: Bewertung[] = [
  {
    name: 'Vanessa S.',
    standort: 'Mannheim',
    text: 'Ich bin vom normalen Fitnessstudio in die Box gewechselt und schaffe es seitdem regelmäßig 3 mal pro Woche hinzugehen, die Trainer sind alle super und finden auch immer Skalierungen die für einen passen.',
  },
  {
    name: 'Thorsten G.',
    standort: 'Mannheim',
    text: 'Für mich ohne zu übertreiben eines der besten Gyms in Deutschland. […] der größte Pluspunkt ist das Personal inkl. der Inhaber.',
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
  {
    name: 'Laura M.',
    standort: 'Mannheim',
    text: 'Bei den Trainingseinheiten kann man sich richtig auspowern und es macht sehr viel Spaß. Alle Coaches sind mit Herzblut dabei und unterstützen mich individuell.',
  },
  {
    name: 'Björn R.',
    standort: 'Mannheim',
    text: 'Sehr gepflegte Box - super aufmerksame Coaches - top Community.',
  },
];

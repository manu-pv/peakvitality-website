// Startzeiten der CrossFit-Kurse je Standort, 60 Minuten pro Kurs.
// Quelle: Wodify, regelmäßige Kurse vom 25.11. bis 29.12.2026 (abgefragt am 16.12.2026).
// Verbindlich ist der Kursplan in Wodify, die Seiten verlinken darauf.
// Ändert sich der Plan, hier nachziehen.
import type { StandortKey } from './site';

export type Tag = 'Mo' | 'Di' | 'Mi' | 'Do' | 'Fr' | 'Sa' | 'So';

export const crossfitKurse: Record<StandortKey, Record<Tag, string[]>> = {
  mannheim: {
    Mo: ['6:00', '7:00', '9:00', '16:30', '17:30', '19:30'],
    Di: ['6:00', '7:00', '9:00', '16:30', '17:30', '18:30', '19:30'],
    Mi: ['6:00', '7:00', '9:00', '16:30', '17:30', '18:30'],
    Do: ['6:00', '7:00', '9:00', '16:30', '17:30', '18:30'],
    Fr: ['6:00', '7:00', '8:00', '9:00', '15:30', '16:30', '18:30'],
    Sa: ['8:00', '9:00', '10:00'],
    So: [],
  },
  heidelberg: {
    Mo: ['6:00', '7:00', '9:00', '16:30', '17:30', '18:30'],
    Di: ['6:00', '7:00', '9:00', '16:30', '17:30', '18:30', '19:30'],
    Mi: ['6:00', '7:00', '9:00', '16:30', '17:30', '18:30'],
    Do: ['6:00', '7:00', '9:00', '16:30', '18:30', '19:30'],
    Fr: ['6:00', '7:00', '9:00', '16:30', '17:30', '18:30'],
    Sa: ['9:00', '10:00'],
    So: [],
  },
};

/**
 * Fundamental Class: Teil des Onramps. In den ersten 8 Wochen besuchen neue Mitglieder
 * sie begleitend zu den normalen Kursen (Manuel, 16.12.2026). Zeiten aus Wodify.
 */
export const fundamentalKurse: Record<StandortKey, { tag: Tag; zeit: string }[]> = {
  mannheim: [
    { tag: 'Mo', zeit: '16:30' },
    { tag: 'Mi', zeit: '16:30' },
    { tag: 'Fr', zeit: '17:30' },
  ],
  heidelberg: [
    { tag: 'Mo', zeit: '16:00' },
    { tag: 'Do', zeit: '17:30' },
  ],
};

/**
 * Live Calls: Teil des Onramps. Patrick spricht über Training, Fitness, Ernährung, Mindset,
 * Regeneration, Schlaf, Gesundheit und Longevity. Finden online statt (Manuel, 17.12.2026). Zeit aus Wodify.
 */
export const liveCalls = { tag: 'Do' as Tag, zeit: '19:30', leitung: 'Patrick' };

/** Weitere regelmäßige Kurse laut Wodify, ohne Kinderkurse */
export const weitereKurse: Record<StandortKey, string[]> = {
  mannheim: ['Endurance (Zone 2) am Sonntag', 'Olympic Weightlifting', 'Hybrid Training', 'Mobility'],
  heidelberg: ['Endurance (Zone 2) am Sonntag', 'Olympic Weightlifting', 'Gymnastics', 'Mobility'],
};

export const tagName: Record<Tag, string> = {
  Mo: 'Montag', Di: 'Dienstag', Mi: 'Mittwoch', Do: 'Donnerstag', Fr: 'Freitag', Sa: 'Samstag', So: 'Sonntag',
};

/**
 * Live-Kursplan in Wodify, Einbettungs-Links von der alten Seite (Stand 17.12.2026).
 * Lädt erst nach Klick, weil dabei Daten an Wodify gehen.
 */
export const wodifyKursplan: Record<StandortKey, string> = {
  mannheim: 'https://prd.wodify.com/WodifyCalendar/ClassSchedule?Token=ADADB8918AC8A102782DED55A59E65E15ADFEA17A2475909FEDF97F93FDBC6D1D80D3A3DC7F879C2F1CFE7379BB58A26FE9D5FEC3E276FC5AFD5D14FB42FA4D2E767A864F484A9585F45958692C6B97BB01B5AFFAD600E4829777D9AC1C43AAC19B406371C380629BFA123A7E0258B48B2414359458FC837575617B932608624B61843ED21C08A8A61F99E29ABDDA12052D20514030EB9217CE1A766172CD0B3F87A41B538557797',
  heidelberg: 'https://prd.wodify.com/WodifyCalendar/ClassSchedule?Token=ADADB8918AC8A102782DED55A59E65E15ADFEA17A2475909FEDF97F93FDBC6D131F4CE3988BD161BFCD793E85053E3F1FE9D5FEC3E276FC5AFD5D14FB42FA4D2E767A864F484A9585F45958692C6B97BB01B5AFFAD600E4829777D9AC1C43AAC19B406371C380629BFA123A7E0258B48B2414359458FC837575617B932608624B61843ED21C08A8A61F99E29ABDDA12052D20514030EB9217CE1A766172CD0B3F87A41B538557797',
};

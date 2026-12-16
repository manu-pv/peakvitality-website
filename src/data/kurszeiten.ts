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

/** Weitere regelmäßige Kurse laut Wodify, ohne Kinderkurse */
export const weitereKurse: Record<StandortKey, string[]> = {
  mannheim: ['Endurance (Zone 2) am Sonntag', 'Olympic Weightlifting', 'Hybrid Training', 'Mobility'],
  heidelberg: ['Endurance (Zone 2) am Sonntag', 'Olympic Weightlifting', 'Gymnastics', 'Mobility'],
};

export const tagName: Record<Tag, string> = {
  Mo: 'Montag', Di: 'Dienstag', Mi: 'Mittwoch', Do: 'Donnerstag', Fr: 'Freitag', Sa: 'Samstag', So: 'Sonntag',
};

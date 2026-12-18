// Physiotherapie: Behandlungen und Therapeuten je Standort.
// Kontaktwege und Öffnungszeiten der Praxen stehen in site.ts (physio).
// Zuordnung der Therapeuten: Manuel, 15.12.2026.
import type { ImageMetadata } from 'astro';
import type { StandortKey } from './site';
import lars from '../assets/images/team/physio/lars.jpg';
import daniel from '../assets/images/team/physio/daniel.jpg';
import nico from '../assets/images/team/physio/nico.jpg';

export type Therapeut = { name: string; rolle: string; bild: ImageMetadata; standort: StandortKey };

export const therapeuten: Therapeut[] = [
  { name: 'Daniel', rolle: 'Leiter Physiotherapie, Manualtherapeut, MLD, CMD', bild: daniel, standort: 'mannheim' },
  { name: 'Nico', rolle: 'Physiotherapeut, Manualtherapeut', bild: nico, standort: 'mannheim' },
  { name: 'Lars', rolle: 'Physiotherapeut, Sportphysiotherapeut', bild: lars, standort: 'heidelberg' },
];

export type Behandlung = { titel: string; text: string; nur?: StandortKey };

// Leistungen der alten Seite. Die Kurzbeschreibungen erklären die Begriffe.
export const behandlungen: Behandlung[] = [
  { titel: 'Krankengymnastik', text: 'Aktive Übungen und Behandlung für mehr Kraft, Beweglichkeit und Koordination.' },
  {
    titel: 'Manuelle Lymphdrainage',
    text: 'Sanfte Grifftechnik, die den Abfluss der Lymphe fördert, zum Beispiel bei Schwellungen nach Verletzungen oder Operationen.',
  },
  { titel: 'Manuelle Therapie', text: 'Gezielte Handgriffe an Gelenken, Muskeln und Nerven bei Bewegungseinschränkungen und Schmerzen.' },
  { titel: 'CMD-Therapie', text: 'Behandlung von Beschwerden im Kiefergelenk und in der Kaumuskulatur.' },
  { titel: 'Trainingstherapie', text: 'Training unter Anleitung, damit Du nach der Behandlung belastbar bleibst.' },
  {
    titel: 'KG-ZNS PNF',
    nur: 'mannheim',
    text: 'Krankengymnastik bei Erkrankungen des zentralen Nervensystems nach dem PNF-Konzept.',
  },
];

export const behandlungenIn = (s: StandortKey) => behandlungen.filter((b) => !b.nur || b.nur === s);
export const therapeutenIn = (s: StandortKey) => therapeuten.filter((t) => t.standort === s);

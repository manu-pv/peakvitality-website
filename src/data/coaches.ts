// Coaches je Standort (Manuel, 15.12. und 16.12.2026). Genutzt auf den Standortseiten
// und den CrossFit-Stadtseiten, damit beide immer dasselbe Team zeigen.
import type { ImageMetadata } from 'astro';
import type { StandortKey } from './site';
import fee from '../assets/images/heidelberg/team/fee.jpg';
import chris from '../assets/images/heidelberg/team/chris.jpg';
import filo from '../assets/images/mannheim/team/filo.jpg';
import brian from '../assets/images/mannheim/team/brian.jpg';
import patrick from '../assets/images/mannheim/team/patrick.jpg';
import manu from '../assets/images/mannheim/team/manu.jpg';
import matze from '../assets/images/mannheim/team/matze.jpg';

// Wer Personal Training gibt (Manuel, 17.12.2026). Namen wie in der Liste oben.
export const personalTrainingCoaches: Record<StandortKey, string[]> = {
  mannheim: ['Brian', 'Filo', 'Patrick', 'Matze', 'Manuel'],
  heidelberg: ['Chris', 'Fee', 'Patrick', 'Manuel'],
};

export type Coach = { name: string; rolle: string; bild: ImageMetadata };

export const coaches: Record<StandortKey, { fest: Coach[]; aushilfen: string[] }> = {
  mannheim: {
    fest: [
      { name: 'Filo', rolle: 'Coach', bild: filo },
      { name: 'Brian', rolle: 'Headcoach', bild: brian },
      { name: 'Patrick', rolle: 'Coach', bild: patrick },
      { name: 'Manuel', rolle: 'Coach und Gesellschafter', bild: manu },
      { name: 'Matze', rolle: 'Coach', bild: matze },
    ],
    aushilfen: ['Torsten', 'Patrick Schweidler'],
  },
  heidelberg: {
    fest: [
      { name: 'Fee', rolle: 'Coach', bild: fee },
      { name: 'Chris', rolle: 'Headcoach', bild: chris },
      { name: 'Manuel', rolle: 'Coach und Gesellschafter', bild: manu },
      { name: 'Patrick', rolle: 'Coach, ab und zu in Heidelberg', bild: patrick },
    ],
    aushilfen: ['Tanita', 'Sven', 'Vivi', 'Luana', 'Martin', 'Klaus'], // Manuel, 18.12.2026
  },
};

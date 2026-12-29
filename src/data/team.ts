// Teamseite /team/. Profiltexte von der alten Seite (Stand Ende 2024), ohne Alter.
// Wer drauf steht, Rollen und Änderungen: Manuel, 18.12.2026. Luana, Martin, Patrick Schweidler, Chris und Vivi:
// Antworten aus dem Formular "Vorstellung neuer Teammitglieder" (Stand 18.12.2026), ohne Alter.
// Raus sind nur Thommy und Moritz. Fehlende Angaben (Nico, Chris ohne Fragen, Aushilfen ohne Profil) bitte bei Manuel nachfragen, nicht erfinden.
import type { ImageMetadata } from 'astro';
import type { StandortKey } from './site';
import patrick from '../assets/images/mannheim/team/patrick.jpg';
import matze from '../assets/images/mannheim/team/matze.jpg';
import manu from '../assets/images/mannheim/team/manu.jpg';
import brian from '../assets/images/mannheim/team/brian.jpg';
import filo from '../assets/images/mannheim/team/filo.jpg';
import torsten from '../assets/images/mannheim/team/torsten.jpg';
import patrickSchweidler from '../assets/images/mannheim/team/patrick-schweidler.jpg';
import chris from '../assets/images/heidelberg/team/chris.jpg';
import fee from '../assets/images/heidelberg/team/fee.jpg';
import tanita from '../assets/images/heidelberg/team/tanita.jpg';
import luana from '../assets/images/heidelberg/team/luana.jpg';
import martin from '../assets/images/heidelberg/team/martin.jpg';
import daniel from '../assets/images/team/physio/daniel.jpg';
import nico from '../assets/images/team/physio/nico.jpg';
import lars from '../assets/images/team/physio/lars.jpg';

export type Profil = {
  name: string;
  rolle: string;
  standorte: StandortKey[];
  bild: ImageMetadata | null;
  dreiDinge?: string;
  hobbys?: string;
  aufgaben?: string;
  mit80?: string;
  zertifikate?: string[];
};

export type Teamgruppe = { titel: string; text: string; profile: Profil[] };

export const team: Teamgruppe[] = [
  {
    titel: 'Gründer',
    text: 'Patrick, Matze und Manu haben Peak Vitality gegründet. Alle drei stehen selbst als Coach auf der Fläche.',
    profile: [
      {
        name: 'Patrick',
        rolle: 'Co-Founder & Coach',
        standorte: ['mannheim', 'heidelberg'],
        bild: patrick,
        dreiDinge:
          'Fitnessroutinen, die mich zentrieren, gesund halten und herausfordern, meine Frau Tina, die meine ständige Stütze und Inspiration ist, und meine Freunde und Familie, die mich immer ermutigen, ständig neue Dinge auszuprobieren und zu lernen.',
        aufgaben:
          'Ich bin für die Gesamtstrategie und die Vision des Unternehmens verantwortlich. Ich sorge dafür, dass unser Angebot ständig optimiert und erweitert wird, damit unsere Mitglieder das bestmögliche Erlebnis haben. Selbstverständlich bin ich auch direkt für unsere Mitglieder da, als Coach, Trainingspartner und Entertainer.',
        hobbys:
          'Ich bin ein leidenschaftlicher Fan von „One Piece“ und „Herr der Ringe“. Für mich sind sie mehr als Unterhaltung, sie stehen für Mut, Freundschaft und Führung. Ich lese sehr gern Sachbücher, zu meinen Favoriten gehören „Extreme Ownership“, „Can’t Hurt Me“ und „Outlive“.',
        mit80:
          'Für mich gibt es keine feste Zahl, an der ich mich orientiere. Mein Ziel ist es, bis zu meinem Lebensende die Dinge tun zu können, die mich glücklich machen. Ich will nie das Gefühl haben, dass mein Körper ein Gefängnis ist und mich im Alltag einschränkt.',
        zertifikate: ['Bachelor Sport & Gesundheit', 'CrossFit L-2', 'Übungsleiter B Prävention', 'Z-Health Zertifikat'],
      },
      {
        name: 'Matze',
        rolle: 'Co-Founder & Coach',
        standorte: ['mannheim'],
        bild: matze,
        dreiDinge: 'Sport, Handy und meine Freundin.',
        hobbys: 'Seit 25 Jahren schaue ich One Piece und lese jeden Freitag das neueste Kapitel.',
        aufgaben:
          'Zu meinem Aufgabengebiet gehört alles rund um das Gebäude, die Zufriedenheit von Kunden und Mitarbeitern, Events und natürlich Coaching.',
        mit80:
          'Ich möchte mit 80 Jahren unabhängig sein, mit meinen Enkeln auf dem Spielplatz spielen, ohne danach Schmerzen zu haben, meinen Einkauf selbst tragen, zum Sport gehen, reisen, wenn ich Bock habe, und noch handwerken können.',
        zertifikate: ['CrossFit L-2', 'Gewichtheben C-Lizenz'],
      },
      {
        name: 'Manu',
        rolle: 'Co-Founder & Coach',
        standorte: ['mannheim', 'heidelberg'],
        bild: manu,
        dreiDinge: 'Kaffee, Mittagsschlaf und meine Freundin Insa.',
        hobbys: 'Lesen, Warhammer-40K-Miniaturen und Computerspiele.',
        aufgaben: 'Coaching, Marketing & Branding, Finanzen & Controlling, IT.',
        mit80:
          'Ich möchte mit 80 Jahren noch 80 kg Deadlift und 8 Pull-ups machen können. Diese Übungen stehen für mich für Leistungsfähigkeit im Alter und damit für ein selbstbestimmtes Leben.',
        zertifikate: ['CrossFit L-2', 'Fitness C-Lizenz', 'Gewichtheben C-Lizenz'],
      },
    ],
  },
  {
    titel: 'Coaches',
    text: 'Unsere Coaches leiten die Kurse, betreuen Dich im Onramp und im Personal Training und merken, wenn Du mal einen schlechten Tag hast.',
    profile: [
      {
        name: 'Brian',
        rolle: 'Headcoach',
        standorte: ['mannheim'],
        bild: brian,
        dreiDinge: 'Meine Familie (einschließlich meines Hundes), Musik, dunkle Schokolade.',
        hobbys: 'Tanzen, Reisen, Wandern, Sudoku & Spiele.',
        aufgaben: 'Coaching, Programming.',
        mit80:
          'Immer noch der Letzte auf der Tanzfläche sein, hoch springen, mein eigenes Gepäck tragen, rennen und mit meinem Hund spielen, vom Boden aufstehen, Muscle-ups, Kniebeugen in voller Tiefe und so weiter.',
        zertifikate: ['CrossFit L-3', 'Gymnastics L-1', 'CrossFit Judges Course'],
      },
      {
        name: 'Chris',
        rolle: 'Headcoach',
        standorte: ['heidelberg'],
        bild: chris,
        dreiDinge:
          'Freunde und Familie, Schokosnacks und mein treuer Gefährte für seelische Unterstützung und kalte Jahreszeiten: mein Heizöfchen „Heiztn“.',
        aufgaben: 'Coaching, Programming, Personal Training und Administratives (Wodify-Experte).',
        mit80:
          'Ich möchte weiterhin in der Lage sein, das tägliche Leben fit und munter zu bestreiten, ohne auf die Hilfe anderer angewiesen zu sein.',
        zertifikate: [
          'CrossFit L-3',
          'CrossFit Lesson Planning',
          'Bachelor of Arts Fitnessökonomie',
          'Burgener Strength L-1 Weightlifting',
        ],
      },
      {
        name: 'Filo',
        rolle: 'Coach & Ernährungsberaterin',
        standorte: ['mannheim'],
        bild: filo,
        dreiDinge:
          'Meine Familie, die mich immer unterstützt, inklusive Mops Chicco, der sich morgens gut gelaunt zu mir ins Bett kuschelt und mir sofort ein Lächeln ins Gesicht zaubert. Musik laut aufdrehen, den Beat spüren und darauf abdancen. Bewegung und mich immer wieder neuen Herausforderungen stellen.',
        hobbys:
          'Zeit mit tollen Menschen verbringen und mich mit ihnen austauschen. Mich mit Mindset, Persönlichkeitsentwicklung, Körper und Seele beschäftigen. Abenteuer und Neues ausprobieren. Die Natur genießen, Tiere beobachten und Zeit mit ihnen verbringen, vor allem mit Hunden. Musik und Tanz, im Sommer am liebsten auf Festivals.',
        aufgaben: 'Coaching, Kids, Teens und Bambini, Personal Training, Ernährungsberatung.',
        mit80:
          'Mit genauso viel positiver Energie und Leidenschaft für Bewegung das Leben genießen. Körperlich und geistig so fit sein, dass ich mit den Kleinsten in der Familie die Spielplätze unsicher machen kann.',
        zertifikate: [
          'Bachelor of Arts Fitnessökonomie',
          'CrossFit L-1',
          'Athletiktrainer A-Lizenz',
          'Indoor-Cycling-Instruktorin',
          'Group-Fitness-Trainerin',
        ],
      },
      {
        name: 'Fee',
        rolle: 'Standortleiterin Heidelberg, Coach & Ernährungsberaterin',
        standorte: ['heidelberg'],
        bild: fee,
        dreiDinge: 'Kaffee, Haferflocken und Bücher.',
        hobbys:
          'Lesen, Podcasts und Musik hören, mich mit Aktien und Immobilien beschäftigen, auf der Welle des Lebens reiten.',
        aufgaben:
          'Standortleitung in Heidelberg (Mitgliederverwaltung, Aufbau interner Prozesse, Eventmanagement), Coaching, Ernährungsberatung.',
        mit80:
          'Ich möchte mich auch mit 80 Jahren noch schmerzfrei und ohne Beschwerden bewegen, weiter Kraftsport machen und als Vorbild zeigen, was langfristige Gesundheit bedeutet, um so eine Veränderung in der Gesellschaft anzustoßen.',
        zertifikate: [
          'CrossFit L-1',
          'Ernährungsberaterin',
          'Fitnesstrainerin B-Lizenz',
          'Group Fitness B-Lizenz',
          'DOSB-Trainerin C Leistungssport Gewichtheben',
        ],
      },
    ],
  },
  {
    titel: 'Physiotherapie',
    text: 'Unsere Physiotherapeuten arbeiten Tür an Tür mit den Coaches. So greifen Behandlung und Training ineinander.',
    profile: [
      {
        name: 'Daniel',
        rolle: 'Leiter Physiotherapie',
        standorte: ['mannheim'],
        bild: daniel,
        dreiDinge: 'Die Menschen, die mir wichtig sind, meine Hunde und meine Siebträgermaschine.',
        hobbys: 'Meine Hunde, die Jagd, alles, was draußen stattfindet.',
        aufgaben: 'Leitung der Physiotherapie, Physiotherapie, Chaos bewältigen.',
        mit80:
          'Fit sein (am besten noch CrossFit machen können), ein selbstbestimmtes Leben führen und am besten all das, was ich jetzt auch kann.',
        zertifikate: ['Physiotherapeut', 'Manualtherapeut', 'Manuelle Lymphdrainage', 'CMD', 'KG-Gerät'],
      },
      {
        name: 'Nico',
        rolle: 'Physiotherapeut',
        standorte: ['mannheim'],
        bild: nico,
      },
      {
        name: 'Lars',
        rolle: 'Physiotherapeut',
        standorte: ['heidelberg'],
        bild: lars,
        dreiDinge: 'Rennrad, Paulaner Spezi, mein Wohnmobil.',
        hobbys: 'Rennrad fahren, Kajak fahren, generell viel Zeit an der frischen Luft verbringen.',
        aufgaben: 'Physiotherapie.',
        mit80: 'Ein aktives, selbstständiges Leben führen und im Idealfall noch auf dem Rennrad sitzen.',
        zertifikate: ['Manuelle Therapie', 'Sportphysiotherapie', 'Manuelle Lymphdrainage'],
      },
    ],
  },
  {
    titel: 'Weitere Coaches',
    text: 'Sie unterstützen das Team regelmäßig in den Kursen.',
    profile: [
      {
        name: 'Torsten',
        rolle: 'Coach Endurance',
        standorte: ['mannheim'],
        bild: torsten,
        dreiDinge: 'Laufschuhe, Kaffee, iPod zum Musikstreamen.',
        hobbys:
          'Musik, Sport generell, Lesen, zum Beispiel Bücher über Trainingslehre und Werke von Clausewitz, Donnelly und Che Guevara.',
        aufgaben: 'Coaching (Endurance).',
        mit80: 'Mit 80 möchte ich noch klar denken können und Herr meiner Sinne sein, getreu dem Motto „mens sana in corpore sano“.',
        zertifikate: [
          'C-Lizenz Breitensport (Übungsleiter)',
          'Level 1 Coach Triathlon (USA)',
          'Lauftrainer (NordicFit Academy)',
          'Functional Fitness Coach (NordicFit Academy)',
        ],
      },
      {
        name: 'Patrick Schweidler',
        rolle: 'Coach',
        standorte: ['mannheim'],
        bild: patrickSchweidler,
        dreiDinge: 'Familie, Fahrrad, Gummibärchen.',
        hobbys: 'Wenn ich nicht in der Box bin, arbeite ich als Berufsfeuerwehrmann und bin Handballtrainer.',
        aufgaben: 'Coaching und selbst trainieren.',
        mit80: 'Mit 80 Jahren möchte ich noch Fahrrad fahren können.',
        zertifikate: [
          'Fitnesstrainer B-Lizenz (A-Lizenz in Ausbildung)',
          'Athletiktrainer',
          'Medizinischer Fitnesstrainer',
          'Ernährungsberater',
          'Personal Trainer',
        ],
      },
      {
        name: 'Tanita',
        rolle: 'Coach',
        standorte: ['heidelberg'],
        bild: tanita,
        dreiDinge: 'Sport und Bewegung, Gemüse und Menschen um mich herum, am liebsten meine Familie und Freunde.',
        hobbys:
          'Sportlich: Radfahren, Wandern und Snowboarden. Ich feiere auch gern, gehe auf Stadt- und Dorffeste und bin gern unterwegs. Zeit mit Freunden verbringen. Kreativ sein, auch wenn ich es viel zu selten tue.',
        aufgaben: 'Coaching.',
        mit80: 'Mit 80 möchte ich noch strict weighted Pull-ups und Burpees können.',
        zertifikate: ['Bachelor Sportwissenschaft', 'Fitnesstrainerin B- und A-Lizenz', 'Ernährungsberaterin B-Lizenz', 'CrossFit L-1'],
      },
      {
        name: 'Sven',
        rolle: 'Coach',
        standorte: ['heidelberg'],
        bild: null,
        dreiDinge: 'CrossFit, Hunde (leider bisher kein eigener) und, last but not least, die Menschen, die mir im Leben wichtig sind.',
        hobbys:
          'Schwierige Frage. CrossFit, aktiv und als Coach, würde ich schon als mein größtes Hobby bezeichnen. Ansonsten reise ich gern und bilde mich tatsächlich auch gern sportmedizinisch weiter. #nerd',
        aufgaben: 'Coaching.',
        mit80:
          'Mit 80 Jahren wäre ich gern noch körperlich und geistig so fit, dass ich mein Leben selbstständig bewältigen kann, ohne auf fremde Hilfe angewiesen zu sein. Also quasi meine Präventivmedizin aktiv vorleben und weiter Vollgas geben in der Masters Class.',
        zertifikate: [
          'CrossFit L-3 Trainer',
          'Gymnastics L-1',
          'Advanced Judge Certificate',
          'Facharzt Anästhesie & Intensivmedizin',
          'Sportmediziner',
          'Präventivmediziner (DAPM)',
          'Notarzt',
        ],
      },
      {
        name: 'Luana',
        rolle: 'Coach',
        standorte: ['heidelberg'],
        bild: luana,
        dreiDinge: 'Die Menschen, die mir am nächsten stehen, Musik und CrossFit.',
        hobbys:
          'Ich studiere Psychologie und verbringe sonst gern Zeit mit Freunden und Familie oder bin draußen in der Natur unterwegs. Neben meinem CrossFit-Training gehe ich auch gern schwimmen oder joggen.',
        aufgaben: 'CrossFit-Kurse coachen.',
        mit80:
          'Ich wäre mit 80 Jahren gern noch körperlich und geistig fit, sodass ich mein Leben und meinen Alltag selbstständig meistern kann und einen so gesunden Körper habe, dass ich weiter aktiv und in Bewegung sein kann.',
        zertifikate: ['CrossFit L-1', 'CrossFit L-2'],
      },
      {
        name: 'Martin',
        rolle: 'Coach',
        standorte: ['heidelberg'],
        bild: martin,
        dreiDinge: 'Familie, Freunde, Bewegung.',
        hobbys:
          'Ich bin Polizeibeamter und arbeite bei der Spurensicherung. Wenn es die Zeit zulässt, spiele ich Gitarre und Schlagzeug, ansonsten liebe ich alles, was mit Sport und Bewegung zu tun hat.',
        aufgaben: 'Ich bin Gründungsmitglied der Box in Heidelberg, trainiere selbst und coache CrossFit, eventuell bald auch Kids und Teens.',
        mit80:
          'Mit 80 möchte ich vor allem noch hungrig und neugierig aufs Leben sein, mich weiterentwickeln und alles machen, worauf ich Lust habe, ohne auf fremde Hilfe angewiesen zu sein.',
        zertifikate: ['CrossFit L-1', 'Fitnesstrainer B-Lizenz', 'Functional Trainer Kids (Blue Pit Academy)'],
      },
      {
        name: 'Vivi',
        rolle: 'Coach',
        standorte: ['heidelberg'],
        bild: null,
        dreiDinge: 'Sport, Lieblingsmenschen und spontane Coffee Dates.',
        hobbys: 'Neue Dinge ausprobieren, Freunde treffen, gut essen und ein Aperölchen in der Sonne.',
        aufgaben: 'Kids- und Teens-Training in Heidelberg. Ich mache die nächste Generation fit.',
        mit80: 'Schmerzfrei bewegen und mit meinen Enkeln Sport machen.',
        zertifikate: ['CrossFit L-1', 'B.A. Bildung im Sekundarbereich (Sport und Biologie)'],
      },
      { name: 'Klaus', rolle: 'Coach', standorte: ['heidelberg'], bild: null },
    ],
  },
];

import { rooms } from "./rooms.js";
import { guidedTours } from "./guidedTours.js";

export const exhibitions = [
  {
    id: "exp-smartphone",
    title: "L'ère du smartphone",
    year: 2007,
    roomId: "salle-numerique",
    description:
      "L'objet qui a transformé nos poches en fenêtres sur le monde. Un souvenir fondateur de la connectivité de masse.",
    tags: ["technologie", "communication"],
    restoredMemory:
      "Le premier écran tactile tenu dans une main : le monde entier devenu accessible d'un glissement de doigt.",
  },
  {
    id: "exp-ia-collective",
    title: "Les intelligences collectives",
    year: 2031,
    roomId: "salle-numerique",
    description:
      "Quand les modèles apprirent à collaborer avec les humains plutôt qu'à les remplacer.",
    tags: ["IA", "collaboration"],
    restoredMemory:
      "Des ateliers où chercheurs et systèmes apprenaient ensemble, dans un respect mutuel des limites.",
  },
  {
    id: "exp-accord-paris",
    title: "L'Accord de Paris",
    year: 2015,
    roomId: "salle-climat",
    description:
      "Un engagement mondial pour limiter le réchauffement, point de départ de décennies d'efforts.",
    tags: ["climat", "diplomatie"],
    restoredMemory:
      "La salle comble, les mains levées, l'espoir palpable d'un monde qui décide enfin de coopérer.",
  },
  {
    id: "exp-renouvelables",
    title: "Le grand basculement énergétique",
    year: 2038,
    roomId: "salle-climat",
    description:
      "Le jour où plus de la moitié de l'électricité mondiale vint du soleil et du vent.",
    tags: ["énergie", "transition"],
    restoredMemory:
      "Des toits solaires à perte de vue et l'air des villes enfin respirable.",
  },
  {
    id: "exp-retour-lune",
    title: "Le retour sur la Lune",
    year: 2026,
    roomId: "salle-espace",
    description:
      "Une nouvelle génération d'explorateurs foulant le sol lunaire, cette fois pour y rester.",
    tags: ["espace", "exploration"],
    restoredMemory:
      "Le silence du régolithe sous les bottes, et la Terre bleue suspendue dans le noir.",
  },
  {
    id: "exp-mars",
    title: "Premiers pas sur Mars",
    year: 2041,
    roomId: "salle-espace",
    description:
      "L'humanité devient multi-planétaire. Un rêve ancien devenu réalité fragile.",
    tags: ["espace", "Mars"],
    restoredMemory:
      "La poussière ocre soulevée par le premier pas, et les voix qui tremblent dans les haut-parleurs.",
  },
  {
    id: "exp-droits",
    title: "L'extension des droits",
    year: 2022,
    roomId: "salle-societe",
    description:
      "Des luttes locales aux reconnaissances mondiales : les droits humains continuent de s'écrire.",
    tags: ["droits", "société"],
    restoredMemory:
      "Des places publiques remplies de voix diverses, chantant la même dignité.",
  },
  {
    id: "exp-culture-partagee",
    title: "La culture partagée",
    year: 2035,
    roomId: "salle-societe",
    description:
      "Les archives ouvertes et les récits croisés font de la mémoire un bien commun.",
    tags: ["culture", "mémoire"],
    restoredMemory:
      "Une bibliothèque sans murs où chaque histoire enrichit toutes les autres.",
  },
];

export { rooms, guidedTours };

export function getExhibitionById(id) {
  return exhibitions.find((e) => e.id === id) || null;
}

export function getRoomById(id) {
  return rooms.find((r) => r.id === id) || null;
}
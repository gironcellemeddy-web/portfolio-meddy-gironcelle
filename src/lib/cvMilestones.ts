// Étapes du parcours, tirées du CV de Meddy, collectées dans le jeu Pac-CV.
// L'ordre suit la progression : Bac → Licence → Master 2.

export type Milestone = {
  id: string;
  years: string;
  title: string;
  detail: string;
  place: string;
};

// Qualités (collectibles jaunes du jeu), telles qu'écrites sur le CV.
// Chaque description s'appuie sur un fait du CV, sans formule.
export type Quality = { title: string; detail: string };
export const qualities: Quality[] = [
  {
    title: "Curiosité",
    detail: "Des reportages de RTL Réunion à l'audit des écrans d'EDF, j'ai exploré plusieurs métiers de la communication.",
  },
  {
    title: "Ponctualité",
    detail: "Je respecte les délais et les horaires fixés.",
  },
  {
    title: "Rigueur",
    detail: "J'ai obtenu ma licence et mon master avec la mention Bien.",
  },
];

// Expériences professionnelles (collectibles rouges du jeu), tirées du CV.
export type Experience = { title: string; years: string; detail: string; place: string };
export const experiences: Experience[] = [
  {
    title: "RTL Réunion",
    years: "Déc. 2024 à janv. 2025 · Rédaction",
    detail: "Reportages terrain et interviews, montage audio (Audacity), rédaction de brèves et interventions en direct à l'antenne.",
    place: "Saint-Denis · 6 semaines",
  },
  {
    title: "Chambre de Métiers et de l'Artisanat de La Réunion",
    years: "Avril à mai 2026 · Communication",
    detail: "Stratégie éditoriale présentée devant la Commission Communication, carrousels et affiches (Canva), liste d'influenceurs et calendrier de tournage.",
    place: "Saint-Denis · 6 semaines",
  },
  {
    title: "EDF Réunion",
    years: "Mai à juin 2026 · Communication",
    detail: "Audit du réseau d'écrans d'affichage dynamique, pilotage d'un projet de stèle à la centrale de Takamaka, contribution au plan de communication sur la mobilité électrique.",
    place: "Saint-Denis · 6 semaines",
  },
];

export const milestones: Milestone[] = [
  {
    id: "bac",
    years: "2021",
    title: "Baccalauréat Général",
    detail: "Spécialités Sciences économiques & sociales · Géopolitique",
    place: "Lycée Jean Joly, La Rivière Saint-Louis",
  },
  {
    id: "licence",
    years: "2021 à 2024",
    title: "Licence Information-Communication",
    detail: "Mention Bien",
    place: "Université de La Réunion, Saint-Denis",
  },
  {
    id: "master",
    years: "2025 à 2026",
    title: "Master 2 Sciences de l'Information et de la Communication",
    detail: "Parcours Communication, Culture & Médias · Mention Bien",
    place: "Université de La Réunion, Saint-Denis",
  },
];

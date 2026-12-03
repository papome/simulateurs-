import type { FeatureStatus } from "./types";

export interface ModuleInfo { id: string; name: string; step: number; status: FeatureStatus }

/** Les 9 modules du cahier des charges et leur état réel. À mettre à jour à chaque étape validée. */
export const MODULES: ModuleInfo[] = [
  { id: "ui", name: "Interface graphique", step: 2, status: "not-implemented" },
  { id: "components", name: "Bibliothèque de composants", step: 3, status: "not-implemented" },
  { id: "netlist", name: "Moteur de connexion électrique", step: 4, status: "not-implemented" },
  { id: "simulation", name: "Moteur de simulation", step: 6, status: "not-implemented" },
  { id: "toolchain", name: "Compilation et exécution du code", step: 5, status: "not-implemented" },
  { id: "boards", name: "Gestion des cartes électroniques", step: 3, status: "not-implemented" },
  { id: "project", name: "Gestion des projets", step: 8, status: "not-implemented" },
  { id: "storage", name: "Système de sauvegarde", step: 8, status: "not-implemented" },
  { id: "instruments", name: "Instruments de mesure", step: 7, status: "not-implemented" },
];

/** Niveau d'implémentation d'une fonctionnalité : affiché tel quel dans l'interface (aucune fausse promesse). */
export type FeatureStatus = "implemented" | "partial" | "not-implemented";

export type PinKind = "digital" | "analog" | "power" | "ground" | "bus";

export interface PinDef {
  id: string;
  label: string;
  kind: PinKind;
  /** ex. ["gpio","pwm","adc","i2c-sda"] */
  capabilities: string[];
  /** Tension nominale en volts, si applicable. */
  voltage?: number;
}

export type BoardFamily = "arduino" | "esp32" | "rpi" | "pico";

/** Profil matériel d'une carte : ajouter une carte = enregistrer un profil. */
export interface BoardProfile {
  id: string;
  name: string;
  family: BoardFamily;
  /** "microcontroller" (Arduino, ESP32, Pico) ou "sbc" (Raspberry Pi sous Linux). */
  kind: "microcontroller" | "sbc";
  logicVoltage: number;
  pins: PinDef[];
  languages: string[];
  /** Identifiant du moteur de simulation qui exécute cette carte. */
  engineId: string;
  features: Record<string, FeatureStatus>;
}

export interface PropertyDef {
  id: string;
  label: string;
  type: "number" | "string" | "boolean" | "enum";
  unit?: string;
  default: number | string | boolean;
  options?: string[];
}

/** Définition d'un composant : symbole, broches, propriétés, modèle de simulation. */
export interface ComponentDefinition {
  id: string;
  name: string;
  category: string;
  pins: PinDef[];
  properties: PropertyDef[];
  model: { type: "spice" | "behavioral" | "none"; spice?: string };
  status: FeatureStatus;
}

export type PinLevel = 0 | 1;

export interface PinChange { pin: string; level: PinLevel; timeNs: number }

/** Contrat commun à tous les moteurs (avr8js, rp2040js, QEMU, Python simulé…). L'UI ne parle qu'à cette interface. */
export interface SimulationEngine {
  readonly id: string;
  supports(board: BoardProfile): boolean;
  load(program: Uint8Array | string): Promise<void>;
  /** Fait avancer la simulation de `ns` nanosecondes simulées. */
  step(ns: number): void;
  onPinChange(cb: (c: PinChange) => void): () => void;
  setPin(pin: string, level: PinLevel): void;
  dispose(): void;
}

# Architecture (étape 1)
- `packages/core` : types et contrats (BoardProfile, ComponentDefinition, SimulationEngine), registre générique, liste des modules et de leur état.
- `apps/web` : interface React/Vite. Fonctionne en site et dans Electron (base relative).
- `apps/desktop` : enveloppe Electron qui charge le build web.
- À venir : packages `components`, `boards`, `netlist`, `sim-*`, `toolchain`, `instruments`, `project` (voir plan d'étapes).
Principe : l'UI ne dépend que des interfaces de `core`; chaque carte/composant/moteur s'enregistre dans un Registry.

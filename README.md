# CircuitLab — étape 1 (architecture)

Alternative à Tinkercad Circuits. État actuel : squelette d'architecture (aucune conception ni simulation encore).

## Obtenir un installateur (le plus simple, aucun outil à installer chez les utilisateurs)
1. Crée un dépôt GitHub et envoie-y ce dossier.
2. Onglet **Actions** > **Installateurs** > **Run workflow** (ou pousse un tag `v0.1.0`).
3. Au bout de quelques minutes, télécharge les installateurs dans les artefacts (ou dans **Releases** si tu as utilisé un tag) :
   - Windows : `CircuitLab Setup 0.1.0.exe`
   - macOS : `.dmg`
   - Linux : `.AppImage`

Les utilisateurs n'ont qu'à double-cliquer ; Node.js n'est pas nécessaire pour eux.

## Lancer en développement (Node.js 20+)
    npm install
    npm run dev          # site : http://localhost:5173
    npm run verify       # typecheck + tests + build

## Application PC en local
    npm install && npm run build
    cd apps/desktop && npm install
    npm start            # fenêtre Electron
    npm run dist         # installateur pour TON système uniquement

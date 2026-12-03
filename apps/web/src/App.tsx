import { MODULES, type FeatureStatus } from "@circuitlab/core";

const LABEL: Record<FeatureStatus, string> = {
  implemented: "Opérationnel", partial: "Partiel", "not-implemented": "Non implémenté",
};

export function App() {
  return (
    <main>
      <h1>CircuitLab</h1>
      <p className="sub">Étape 1 — Architecture. Aucune fonctionnalité de conception ou de simulation n'existe encore ; l'état réel de chaque module est affiché ci-dessous.</p>
      <ul>
        {MODULES.map((m) => (
          <li key={m.id}>
            <span>{m.name} <small>(étape {m.step})</small></span>
            <b className={m.status}>{LABEL[m.status]}</b>
          </li>
        ))}
      </ul>
    </main>
  );
}

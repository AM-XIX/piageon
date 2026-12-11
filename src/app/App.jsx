import { useState, useEffect } from "react";
import { SceneCanvas } from "../features/world/components/SceneCanvas";
import { PigeonHud } from "../features/pigeons/components/PigeonHud.jsx";
import { PigeonCard } from "../features/pigeons/components/PigeonCard.jsx";
import { LoadingScreen } from "./Loading/LoadingScreen.jsx";

export default function App() {
  const [isReady, setIsReady] = useState(false);

  return (
    <div className="app-root">
      {!isReady && <LoadingScreen onFinished={() => setIsReady(true)} />}

      <header className="ui-header">
        <h1>Piageon – Île aux Pigeons</h1>
      </header>

      <main className="scene-wrapper">
        <SceneCanvas />
        <PigeonHud />
        <PigeonCard />
        <div className="controls-hint" aria-label="Contrôles de navigation">
          <span className="controls-key">ZQSD</span>
          <span>ou</span>
          <span className="controls-key">↑ ↓ ← →</span>
          <span>pour explorer · Espace monter · Shift descendre</span>
        </div>
      </main>

    </div>
  );
}
// =============================================================
// App.tsx - Composant principal de l'application
// =============================================================
// Ce fichier importe et utilise les deux composants convertis
// en TypeScript : Greeting (fonctionnel) et Counter (classe).
// =============================================================

import "./App.css";

// Import des composants TypeScript depuis le dossier components
import Greeting from "./components/Greeting";
import Counter from "./components/Counter";

// Composant App : point d'entrée de l'application React
// → Pas besoin de typer les props car App n'en reçoit pas
function App() {
  return (
    <>
      <div className="container">
        {/* Utilisation du composant Greeting avec la prop 'name' typée string */}
        <Greeting name={"sofiane"} />
        {/* Utilisation du composant Counter (pas de props requises) */}
        <Counter />
      </div>
    </>
  );
}

export default App;

// =============================================================
// Counter.tsx - Composant classe converti en TypeScript
// =============================================================
//
// ÉTAPES DE CONVERSION JavaScript → TypeScript :
//
// Étape 1 : Renommer le fichier de .jsx/.js en .tsx
//   → L'extension .tsx est nécessaire pour les fichiers TypeScript
//     contenant du JSX.
//
// Étape 2 : Définir une interface pour le State (état) du composant
//   → En TypeScript, l'état d'un composant classe doit être typé.
//   → Nous créons une interface 'CounterState' qui décrit la
//     structure de l'état avec la propriété 'count' de type number.
//
// Étape 3 : Définir une interface pour les Props du composant
//   → Même si ce composant n'utilise pas de props, nous définissons
//     une interface vide 'CounterProps' pour respecter les bonnes
//     pratiques TypeScript. On peut aussi utiliser {} directement.
//
// Étape 4 : Typer la classe avec Component<Props, State>
//   → La classe extends Component<CounterProps, CounterState>
//   → Le premier paramètre générique = type des Props
//   → Le second paramètre générique = type du State
//
// Étape 5 : Typer les méthodes du composant
//   → La méthode 'increment' est typée avec ': void' car elle
//     ne retourne rien (elle modifie juste l'état).
//   → La méthode 'render' est typée avec ': JSX.Element' car
//     elle retourne un élément JSX.
//
// Étape 6 : Corriger les erreurs de syntaxe du code original
//   → Le code original avait plusieurs erreurs :
//     a) Point-virgule erroné après la flèche : increment = () => ; {
//     b) Point-virgule mal placé dans le return du render : </div> ; );
//     c) "exporter le compteur par défaut" au lieu de "export default Counter"
//
// =============================================================

import { Component } from "react";
// → Note : En React 17+, l'import de React n'est plus obligatoire
//   pour le JSX grâce au nouveau transform JSX automatique.
//   Cependant, nous importons Component car nous l'utilisons directement.

// Étape 2 : Interface pour l'état (State) du composant
// → Définit la structure de l'état interne du compteur
interface CounterState {
  count: number; // La valeur actuelle du compteur (nombre entier)
}

// Étape 3 : Interface pour les propriétés (Props) du composant
// → Interface vide car ce composant n'accepte pas de props
// → On pourrait ajouter des props optionnelles ici si nécessaire
//   Exemple : initialCount?: number (valeur initiale optionnelle)
interface CounterProps {}

// Étape 4 : Déclaration de la classe avec les types génériques
// → Component<CounterProps, CounterState> spécifie :
//   - CounterProps : le type des propriétés reçues par le composant
//   - CounterState : le type de l'état interne du composant
class Counter extends Component<CounterProps, CounterState> {
  // Initialisation de l'état avec le type CounterState
  // → TypeScript vérifie que l'objet respecte l'interface CounterState
  state: CounterState = {
    count: 0, // Valeur initiale du compteur
  };

  // Étape 5 : Méthode increment typée
  // → (): void signifie que la méthode ne prend aucun paramètre
  //   et ne retourne rien (void)
  // → Utilisation d'une arrow function (=>) pour conserver
  //   le contexte 'this' automatiquement (pas besoin de .bind())
  //
  // Étape 6a : Correction de la syntaxe
  // → Code original erroné : increment = () => ; {
  // → Code corrigé :         increment = (): void => {
  increment = (): void => {
    // this.setState met à jour l'état du composant
    // → TypeScript vérifie que l'objet passé à setState
    //   est conforme à l'interface CounterState
    this.setState({ count: this.state.count + 1 });
  };

  // Étape 5 : Méthode render typée avec JSX.Element
  // → Cette méthode est appelée automatiquement par React
  //   à chaque mise à jour de l'état ou des props
  //
  // Étape 6b : Correction de la syntaxe du return
  // → Code original erroné : </div> ; );
  // → Code corrigé :         </div> );
  render(): JSX.Element {
    return (
      <div>
        {/* Affichage de la valeur actuelle du compteur */}
        <p>Nombre : {this.state.count}</p>
        {/* Bouton qui appelle la méthode increment au clic */}
        <button onClick={this.increment}>Incrémenter</button>
      </div>
    );
  }
}

// Étape 6c : Correction de l'export
// → Code original erroné : "exporter le compteur par défaut" (en français)
// → Code corrigé : export default Counter (syntaxe JavaScript/TypeScript)
export default Counter;

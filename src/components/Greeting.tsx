// =============================================================
// Greeting.tsx - Composant fonctionnel converti en TypeScript
// =============================================================
//
// ÉTAPES DE CONVERSION JavaScript → TypeScript :
//
// Étape 1 : Renommer le fichier de .jsx/.js en .tsx
//   → L'extension .tsx indique à TypeScript que ce fichier
//     contient du JSX (syntaxe React pour le rendu HTML).
//
// Étape 2 : Définir une interface pour les props du composant
//   → En TypeScript, nous devons déclarer les types des propriétés
//     que le composant attend. Cela garantit la sécurité des types
//     et permet l'auto-complétion dans l'éditeur.
//
// Étape 3 : Typer le composant fonctionnel avec React.FC<Props>
//   → React.FC (FunctionComponent) est un type générique qui
//     accepte l'interface des props et assure le typage correct
//     du composant, y compris le type de retour (JSX.Element).
//
// Étape 4 : Corriger les erreurs de syntaxe du code original
//   → Le code original contenait un point-virgule erroné après
//     la flèche de la fonction : ({ name }) => ; {
//     Ce point-virgule terminait la fonction prématurément.
//
// =============================================================

import React from "react";

// Étape 2 : Définition de l'interface GreetingProps
// → Cette interface décrit la structure des propriétés attendues.
// → 'name' est de type 'string' car il s'agit du nom à afficher.
interface GreetingProps {
  name: string; // Le nom de la personne à saluer (obligatoire)
}

// Étape 3 : Déclaration du composant avec typage React.FC<GreetingProps>
// → React.FC<GreetingProps> indique que ce composant :
//   - Est un composant fonctionnel React
//   - Accepte des props conformes à l'interface GreetingProps
//   - Retourne un élément JSX (ou null)
//
// Étape 4 : Correction de la syntaxe
// → Suppression du point-virgule erroné après la flèche =>
// → Code original erroné : const Greeting = ({ name }) => ; {
// → Code corrigé :         const Greeting = ({ name }) => {
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // Le composant retourne un élément <div> contenant un message de salutation
  return <div>Hello, {name} !</div>;
};

// Export par défaut du composant pour pouvoir l'importer dans d'autres fichiers
export default Greeting;

**SITE**
https://guileless-bienenstitch-7eebbd.netlify.app/
# Calculatrice React

![Calculator preview](src/assets/Capture%20d%E2%80%99%C3%A9cran%20du%202025-10-08%2001-53-08.png)

## Présentation (FR)

Ce projet est une calculatrice réalisée avec React.  
Elle permet d’effectuer des opérations arithmétiques de base : addition, soustraction, multiplication, division et pourcentage.  
L’interface est moderne et responsive grâce à Tailwind CSS.  
Les boutons sont organisés en grille et chaque action (calcul, reset, mise à jour de l’input) est gérée par des contrôleurs séparés pour une meilleure modularité.

**Fonctionnalités :**
- Affichage du résultat et de l’expression en cours
- Boutons pour les chiffres et les opérateurs
- Bouton égal pour calculer le résultat
- Boutons pour réinitialiser le résultat ou l’input

**Structure du projet :**
- `src/pages/Calculate.jsx` : composant principal de la calculatrice
- `src/pages/components/Btn.jsx` : grille des boutons
- `src/controllers/Calcul.js` : logique de calcul
- `src/controllers/Update.js` : gestion de l’input
- `src/controllers/Resetresul.js` et `Restinput.js` : réinitialisation

---

## Overview (EN)


This project is a calculator built with React.  
It allows you to perform basic arithmetic operations: addition, subtraction, multiplication, division, and percentage.  
The interface is modern and responsive thanks to Tailwind CSS.  
Buttons are organized in a grid, and each action (calculation, reset, input update) is handled by separate controllers for better modularity.

**Features:**
- Displays the result and current expression
- Buttons for digits and operators
- Equal button to compute the result
- Buttons to reset the result or input

**Project structure:**
- `src/pages/Calculate.jsx`: main calculator component
- `src/pages/components/Btn.jsx`: button grid
- `src/controllers/Calcul.js`: calculation logic
- `src/controllers/Update.js`: input management
- `src/controllers/Resetresul.js` and `Restinput.js`: reset functions

# Recipe Tracker — Gestionnaire de Recettes en JavaScript

## Description du projet

**Recipe Tracker** est une application simple en JavaScript permettant de gérer des recettes culinaires à l’aide d’objets.
Chaque recette contient plusieurs informations : son nom, ses ingrédients, son temps de cuisson, les notes attribuées, ainsi que des valeurs calculées comme le niveau de difficulté basé sur le temps de cuisson ou la note moyenne.

Ce projet est idéal pour apprendre :

- la manipulation d’objets JavaScript,
- l'utilisation d’un tableau pour stocker plusieurs objets structurés,
- la création de fonctions pour transformer ou enrichir des données,
- la logique conditionnelle,
- l’affichage formaté dans la console.

---

## Fonctionnalités principales

Le projet permet de :

- Créer plusieurs objets de recettes (3 dans l'exemple)
- Stocker toutes les recettes dans un tableau `recipes`
- Accéder dynamiquement aux propriétés d’une recette
- Calculer :
  - la **note moyenne** d’une recette
  - le **nombre total d’ingrédients**
- le **niveau de difficulté** basé sur le temps de cuisson
    - easy : ≤ 30 min
    - medium : ≤ 60 min
    - hard : > 60 min
- Mettre à jour automatiquement chaque recette avec ces valeurs calculées
- Afficher les résultats dans la console


---

## Structure d’une recette

Chaque recette possède les propriétés suivantes :

| Propriété | Type | Description |
|--------------|-------------|-------|
| `name`  | string | Nom de la recette |
| `ingredients` | array | Liste des ingrédients |
| `ratings` | array | Notes attribuées (de 1 à 5) |
| `cookingTime` | number | Durée de cuisson en minutes |
| `totalIngredients` | number/null | Nombre total d'ingrédients |
| `difficultyLevel` | string | Niveau de difficulté |
| `averageRating` | number/null | Note moyenne |


---

## Fonctions principales

1. **getAverageRating(ratings)** : Calcule la moyenne des notes d’une recette.
2. **getTotalIngredients(ingredients)** : Retourne le nombre d’ingrédients nécessaires.
3. **getDifficultyLevel(cookingTime)** : Détermine la difficulté d’une recette selon le temps de cuisson.

Chaque fonction est utilisée pour enrichir les objets recettes.


## Exemple de sortie console

```text

========= Average Rating =================
4.5
========= Total Ingredients =================
4
========= Difficulty Level =================
easy
========= Update recipes data =================
[ { name: 'Spaghetti Carbonara', ... }]

```

---

## Aperçu du résultat

Voici un aperçu du résultat visible dans la console :
![Aperçu du projet](demo.PNG)


---

## Compétences développées
  
- Manipulation d’objets JavaScript
- Création et gestion de tableaux d’objets
- Calculs dynamiques basés sur les données
- Conception de fonctions utilitaires
- Logique conditionnelle et algorithmes simples

---

## Technologies utilisées

| Technologie | Description |
|--------------|-------------|
| **JavaScript (ES6+)** | Langage utilisé pour le script |
| **Node.js** | Environnement d’exécution |
| **VS Code** | Éditeur de code utilisé |

---

##  Lancer le projet

1. **Cloner le dépôt GitHub :**
   ```bash
   git clone https://github.com/idriss-enone/recipe-tracker.git 

2. **Ouvrir le projet :**

  - Ouvrir le dossier dans **VS Code**.
  - Ouvrir le fichier `script.js`.

3. **Exécuter le code :**
    - Via la console du navigateur dans une page HTML liée au script ;
    - Ou via Node.js :
      ```bash
      node script.js

---






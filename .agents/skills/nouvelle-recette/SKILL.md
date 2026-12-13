---
name: nouvelle-recette
description: >-
  Crée ou met à jour une fiche de recette imprimable, la page d'accueil et la
  liste d'épicerie du carnet Mon Chef Maison selon les conventions du projet
  (français, Letter paysage recto-verso, couleurs web + N&B à l'impression,
  grille 3+2). Utiliser dès que l'utilisateur demande une nouvelle recette, une
  analyse de circulaire Maxi ou l'ajout d'un plat au carnet.
---

# Nouvelle recette — Mon Chef Maison

Procédure standard pour ajouter une recette économique au carnet `Mon Chef Maison` et garder l'accueil et la liste d'épicerie synchronisés.

## Étapes

1. **Lire le contexte du projet**
   - Lire `README.md` pour les préférences (épicerie Maxi, 4 portions par défaut, restrictions éventuelles).
   - Lire `listes/liste-epicerie.html` et lister `recettes/` pour repérer les ingrédients déjà prévus et les restes à rentabiliser.

2. **Créer la fiche recette `recettes/recette-<slug>.html`**
   - Utiliser **strictement** la feuille de style partagée via `<link rel="stylesheet" href="../styles/recette.css" />` dans `<head>` — ne jamais dupliquer le bloc `<style>` en ligne.
   - Rédiger en **français**, sans prix ni mentions de circulaire sur la fiche recette (la fiche doit rester générique et réutilisable).
   - **Recto (Page 1, `<section class="sheet sheet-recto">`) :**
     - `<header>` avec `.eyebrow`, `<h1>` et `.meta` (Portions, Prép., Cuisson, Four/Total).
     - `.recto-grid` : à gauche la photo `<img class="hero-img" src="<slug>.jpg" ... />` et l'encadré `.tip` (astuce / conservation / congélation) ; à droite la liste d'ingrédients (`<ul class="ingredients">`, éventuellement groupée par `<h3 class="subhead">`) et `.verso-hint`.
   - **Verso (Page 2, `<section class="sheet sheet-verso">`) :**
     - `.verso-header` avec le titre et `.verso-sub`.
     - `.steps-grid` contenant **exactement 5 `.step-card`** (disposées automatiquement 3 en haut + 2 en bas).
     - Chaque `.step-card` contient `.step-head` (`.step-num` + `<h3>`), `.step-illus` et `<p class="step-text">`.

3. **Images et illustrations**
   - Photo principale : `recettes/<slug>.jpg` (photographie culinaire appétissante en couleurs ; passée automatiquement en niveaux de gris à l'impression via `styles/recette.css`).
   - Illustrations d'étapes : `recettes/<slug>-etape-1.jpg` à `<slug>-etape-5.jpg` (gravures à l'encre noir et blanc 1:1 sur fond blanc pur, haut contraste, sans texte ni chiffres).
   - Si la génération d'images est indisponible ou limitée par un quota, utiliser temporairement des `<svg viewBox="0 0 100 72">` simples en noir et blanc dans `.step-illus` plutôt que de laisser des balises `<img>` cassées.

4. **Mettre à jour `index.html` et `listes/liste-epicerie.html`**
   - Ajouter la carte `<a class="card" href="recettes/recette-<slug>.html">` dans `index.html`.
   - Mettre à jour le résumé de `.list-card` dans `index.html` (nombre de portions et fourchette de coût).
   - Mettre à jour `listes/liste-epicerie.html` : ajouter les nouveaux ingrédients et prix (base circulaire Maxi), actualiser le garde-manger et recalculer le coût total et par portion dans `.summary-box`. Conserver les classes et l'ID `#progress-badge` / `#btn-reset` ainsi que le script de cases à cocher interactives.

5. **Vérification finale**
   - Vérifier que `recettes/recette-<slug>.html` référence `../styles/recette.css`, qu'aucun fichier `.jpg` référencé ne manque dans `recettes/`, et que tous les liens depuis `index.html` pointent vers les bons fichiers.

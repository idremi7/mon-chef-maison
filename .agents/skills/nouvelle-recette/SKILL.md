---
name: nouvelle-recette
description: >-
  Crée ou met à jour une fiche de recette imprimable, la page d'accueil et la
  liste d'épicerie du carnet Mon Chef Maison selon les conventions du projet
  (français, Letter paysage recto-verso, couleurs web + N&B à l'impression,
  grille 3+2). Utiliser dès que l'utilisateur demande une nouvelle recette, une
  analyse de circulaire Maxi, l'ajout d'un plat au carnet ou la clôture d'une
  épicerie terminée.
---

# Nouvelle recette & cycle d'épicerie — Mon Chef Maison

Procédure standard pour ajouter une recette économique au carnet `Mon Chef Maison`, maintenir `data/inventaire.json` et archiver les listes d'épicerie terminées.

## Ajouter une nouvelle recette

1. **Lire le contexte du projet**
   - Lire `README.md` pour les préférences (Maxi Sherbrooke, 4 portions par défaut, formats de viande ~1 kg coupés en 2 moitiés).
   - Lire `data/inventaire.json` pour repérer ce qui est déjà au congélateur, au frigo ou dans le garde-manger.
   - Lire `listes/liste-epicerie.html` et lister `recettes/`.

2. **Créer la fiche recette `recettes/recette-<slug>.html`**
   - Utiliser **strictement** la feuille de style partagée via `<link rel="stylesheet" href="../styles/recette.css" />` suivie de `<link rel="stylesheet" href="../styles/app.css" />` dans `<head>` — ne jamais dupliquer le bloc `<style>` en ligne.
   - Inclure les balises PWA (`viewport-fit=cover`, `theme-color`, `manifest.json`, `apple-touch-icon`) dans `<head>` et les scripts `../scripts/recettes-catalogue.js`, `../scripts/pwa.js` (`data-base="../" data-active="recettes"`) et `../scripts/recette-app.js` avant `</body>` (barre d'app + **Mode cuisine optionnel** sans altérer l'impression N&B).
   - Rédiger en **français**, sans prix ni mentions de circulaire sur la fiche recette (la fiche doit rester générique et réutilisable).
   - **Herbes et épices :** Toujours privilégier les herbes et épices qui donnent le meilleur goût pour le plat (ne pas inclure d'options non recommandées dans la fiche). Si une alternative est proposée d'après `data/inventaire.json`, indiquer explicitement qu'elle est **juste pour dépanner**.
   - **Source / Inspiration :** Lorsqu'une recette s'inspire d'une source précise (site web, livre, chef ou recette familiale), indiquer discrètement la mention **Source / Inspiration** sur la fiche (ex. dans l'encadré `.tip` ou `.eyebrow`).
   - **Recto (Page 1, `<section class="sheet sheet-recto">`) :**
     - `<header>` avec `.eyebrow`, `<h1>` et `.meta` (Portions, Prép., Cuisson, Four/Total).
     - `.recto-grid` : à gauche la photo `<img class="hero-img" src="<slug>.jpg" ... />` et l'encadré `.tip` (astuce / conservation / congélation) ; à droite la liste d'ingrédients (`<ul class="ingredients">`, éventuellement groupée par `<h3 class="subhead">`) et `.verso-hint`.
   - **Verso (Page 2, `<section class="sheet sheet-verso">`) :**
     - `.verso-header` avec le titre et `.verso-sub`.
     - `.steps-grid` contenant **5 ou 6 `.step-card`** (disposées automatiquement 3+2 pour 5 étapes, ou 3+3 pour 6 étapes via `.steps-grid.steps-6`). Toujours inclure une étape explicite de découpe / préparation des légumes au début des étapes.
     - Chaque `.step-card` contient `.step-head` (`.step-num` + `<h3>`), `.step-illus` et `<p class="step-text">`.

3. **Images et illustrations**
   - Photo principale : `recettes/<slug>.jpg` (photographie culinaire appétissante en couleurs ; passée automatiquement en niveaux de gris à l'impression via `styles/recette.css`).
   - Illustrations d'étapes : `recettes/<slug>-etape-1.jpg` à `<slug>-etape-6.jpg` (illustrations encre et aquarelle en couleurs chaudes 1:1 sur fond blanc pur, contours nets à haut contraste, sans texte ni chiffres — converties automatiquement en N&B à l'impression via `styles/recette.css`).
   - *Note (à faire plus tard sur demande)* : régénérer en couleurs (encre + aquarelle) les anciennes illustrations d'étapes N&B des 4 premières recettes (`poulet-roti`, `soupe-porc-legumes` étapes 2–6, `pate-chinois`, `chili-vegetarien`).
   - Si la génération d'images est indisponible ou limitée par un quota, utiliser temporairement des `<svg viewBox="0 0 100 72">` simples en noir et blanc dans `.step-illus` plutôt que de laisser des balises `<img>` cassées.

4. **Mettre à jour `scripts/recettes-catalogue.js`, `index.html` et `listes/liste-epicerie.html`**
   - Ajouter la nouvelle recette dans `scripts/recettes-catalogue.js` (avec `slug`, `titre`, `url`, `image`, `tag`, `meta`, `filtres`, `motsCles`, `menuParDefaut` et `imagesEtapes`) : cela met automatiquement à jour le carrousel **Menu de la semaine** de `index.html` et la grille filtrable de `recettes.html`.
   - Mettre à jour la carte `Épicerie` dans `index.html` (retirer la classe `.done` si la liste passe d'un état en attente à une liste active, indiquer portions et coût estimé).
   - Mettre à jour `listes/liste-epicerie.html` : inclure `../styles/app.css`, `../scripts/pwa.js` (`data-base="../" data-active="epicerie"`) et `body data-nav-primary="true"`, les nouveaux ingrédients, leurs prix (en tenant compte des barquettes ~1 kg pour la viande hachée) et un **lien direct vers chaque produit trouvé sur `superc.ca`, `maxi.ca`, `iga.net` ou `walmart.ca`** (succursales : Super C 3050 Boul. de Portland, Maxi 3025 Boul. de Portland J1L 2Y7, IGA 900 Bd Lionel-Groulx J1L 0H5, Walmart 4050 Bd Josaphat-Rancourt J1L 3C6), les cases à cocher interactives (`localStorage`), le compteur `#progress-badge`, le bouton `#btn-reset` et un lien vers `plan-prep.html`.

5. **Vérification finale**
   - Vérifier que `recettes/recette-<slug>.html` référence `../styles/recette.css`, qu'aucun fichier `.jpg` référencé ne manque dans `recettes/`, et que tous les liens relatifs résolvent.

## Clôturer une épicerie terminée

Dès que l'utilisateur indique que son épicerie est terminée (ou fournit la photo de son reçu) :

1. **Archiver dans `listes/archives/AAAA-MM-JJ.html`**
   - Reporter les prix réels des articles prévus sur la liste (en **excluant** du total de la liste les ajouts non prévus comme lait, beurre, margarine, huile, collations).
   - Distinguer clairement le **total réel de la liste** vs la **part consommée cette semaine** (en soustrayant la part mise au congélateur, ex. ~500 g d'une barquette d'1 kg).
2. **Mettre à jour `data/inventaire.json`**
   - Ajouter les nouveaux surplus au `congelateur`, `frigo` et `garde_manger` avec `quantite`, `date_achat` et `cout_estime` pour le congélateur.
3. **Réinitialiser `listes/liste-epicerie.html`**
   - Remplacer la liste active par l'état propre « Aucune liste d'épicerie en attente » avec liens vers `plan-prep.html` et la dernière archive `archives/AAAA-MM-JJ.html`.
4. **Mettre à jour `index.html`**
   - Passer la carte Épicerie en `.list-card.done` (« ✓ Aucune épicerie en attente ») pointant vers l'archive récente avec le résumé des coûts.

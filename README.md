# Mon Chef Maison

Carnet de recettes personnelles et planificateur d'épicerie économique basé sur les spéciaux de la semaine.

## Structure du projet
- `index.html` — Page d'accueil regroupant les recettes et la liste d'épicerie.
- `styles/recette.css` — Feuille de style partagée pour toutes les fiches recettes (couleurs sur le web, noir & blanc strict à l'impression).
- `recettes/` — Fiches de recettes HTML imprimables et leurs illustrations.
- `listes/liste-epicerie.html` — Liste d'épicerie active (ou état « Aucune liste en attente »), interactive et imprimable en N&B.
- `listes/archives/` — Historique des listes d'épicerie complétées avec leurs coûts réels (hors ajouts non prévus).
- `listes/plan-prep.html` — Guide de préparation (options 2 soirs / meal prep), congélation des viandes et durées de conservation.
- `listes/banque-recettes.html` & `data/banque-recettes.json` — Banque d'idées de recettes économiques et congelables sauvegardées pour de prochaines épiceries.
- `data/inventaire.json` — Inventaire structuré du congélateur, réfrigérateur et garde-manger (source unique de vérité).
- `PLAN-APP.md` — Feuille de route de l'évolution en application PWA (façon Chefs Plate) et de l'éventuelle Édition Famille 2.0.
- `SPEC-EXIGENCES.md` — Spécification complète des exigences (format SEG en Markdown : cas d'utilisation, modèle de données, architecture et estimation des coûts de déploiement complet).
- `pitch-noel.html` — Présentation interactive (6 diapositives) pour présenter le concept à la famille.
- `AGENTS.md` & `.agents/skills/nouvelle-recette/SKILL.md` — Règles et procédure standard du projet pour générer de nouvelles fiches.

## Conventions pour les prochaines recettes
- **Langue :** Français.
- **Thème visuel :** Couleurs chaudes à l'écran (`styles/recette.css`) et conversion automatique en **noir et blanc strict** à l'impression (`@media print`).
- **Format d'impression :** Papier **Letter (paysage)**, optimisé **noir et blanc** (haut contraste, sans gros aplats sombres).
- **Recto-verso :**
  - **Recto (Page 1) :** Titre, portions, temps, photo en haut/gauche, liste d'ingrédients avec cases à cocher (`☐`), astuce/conservation.
  - **Verso (Page 2) :** Étapes détaillées et numérotées avec illustrations encre et aquarelle en couleurs sur fond blanc (converties automatiquement en noir et blanc à l'impression ; grille 3+2 pour 5 étapes ou 3+3 pour 6 étapes, incluant toujours la découpe des légumes), en sélectionnant *« Retourner sur le bord court »* à l'impression.
- **À faire plus tard :** Passer en couleurs (encre + aquarelle sur fond blanc, comme `recettes/soupe-decoupe.jpg`) les illustrations d'étapes encore en N&B des 4 recettes existantes (`poulet-roti`, `soupe-porc-legumes`, `pate-chinois`, `chili-vegetarien`).
- **Contenu des recettes :** Fiches génériques et réutilisables (sans prix ni mentions de circulaire sur la fiche recette; les prix vont dans `listes/`).

## Préférences (à personnaliser au besoin)
- **Épiceries favorites :** Maxi (`https://www.maxi.ca/fr`) et Super C (`https://www.superc.ca/fr`) en comparatif hebdomadaire (+ IGA `https://www.iga.net/fr` et Walmart `https://www.walmart.ca/fr` au besoin)
- **Succursales exactes :**
  - **Super C Portland (#26127)** : `3050 Boulevard de Portland, Sherbrooke, QC`
  - **Maxi Portland** : `3025 Boulevard de Portland, Sherbrooke, QC J1L 2Y7` *(juste en face du Super C)*
  - **IGA Sherbrooke (Lionel-Groulx)** : `900 Boulevard Lionel-Groulx, Sherbrooke, QC J1L 0H5`
  - **Walmart Sherbrooke** : `4050 Boulevard Josaphat-Rancourt, Sherbrooke, QC J1L 3C6`
- **Vérification des prix & circulaires (hybride) :**
  - **Optionnel (fiabilité 100 %) :** glisser les PDF officiels des circulaires dans `data/circulaires/` (non envoyés sur GitHub) ou dans le chat — ils sont lus en priorité s'ils sont présents.
  - **Par défaut (sans effort) :** si aucun PDF n'est présent, recherche web automatique avec vérification du **format exact** (bloc, râpé, tranches, collations) et **lien direct vers la fiche produit sur `superc.ca`, `maxi.ca`, `iga.net` ou `walmart.ca`**.
- **Portions habituelles :** 4 portions
- **Régime / Préférence alimentaire :** **Flexitarien** — objectif de réduire la consommation de viande (privilégier les plats végétariens à base de légumineuses, tofu, quinoa, œufs, fromages ou les plats hybrides réduits en viande ; écouler d'abord la viande déjà au congélateur avant d'en racheter).
- **Exclusions / Allergies :** **Pas d'agneau** (exclure des analyses de circulaires et des propositions de recettes).
- **Formats de viande :** Au Maxi Sherbrooke, les viandes hachées s'achètent généralement en barquettes d'environ 1 kg (~2,2 lb) — à diviser en 2 portions d'environ 500 g (~1,1 lb) dont 1 au congélateur. Indiquer le coût réel estimé de la barquette à la caisse et préciser les portions à congeler dans `listes/liste-epicerie.html`.
- **Consigne temporaire (17 au 31 déc. 2026) :** Temps des Fêtes avec soupers de famille — lors des analyses du jeudi, cibler uniquement les spéciaux longue conservation / à congeler pour préparer des repas prêts pour janvier (voir `consigne_planification` dans `data/inventaire.json`, expiration auto le `2027-01-01`).
- **Validation du stock (ménage en cours) :** Plusieurs articles du frigo, congélateur et garde-manger nécessitent du ménage — toujours faire confirmer par l'utilisateur que les ingrédients supposés « en stock » sont bel et bien disponibles et encore bons avant de finaliser une recette ou une liste d'épicerie.

## Inventaire actuel (congélateur & réserves)
L'inventaire du congélateur, du réfrigérateur et du garde-manger est stocké de façon structurée dans [`data/inventaire.json`](data/inventaire.json) *(mis à jour après chaque épicerie ou recette cuisinée)*.

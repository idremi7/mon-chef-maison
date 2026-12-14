# Mon Chef Maison

Carnet de recettes personnelles et planificateur d'épicerie économique basé sur les spéciaux de la semaine.

## Structure du projet
- `index.html` — Page d'accueil regroupant les recettes et la liste d'épicerie.
- `styles/recette.css` — Feuille de style partagée pour toutes les fiches recettes (couleurs sur le web, noir & blanc strict à l'impression).
- `recettes/` — Fiches de recettes HTML imprimables et leurs illustrations.
- `listes/liste-epicerie.html` — Liste d'épicerie active (ou état « Aucune liste en attente »), interactive et imprimable en N&B.
- `listes/archives/` — Historique des listes d'épicerie complétées avec leurs coûts réels (hors ajouts non prévus).
- `listes/plan-prep.html` — Guide de préparation (options 2 soirs / meal prep), congélation des viandes et durées de conservation.
- `data/inventaire.json` — Inventaire structuré du congélateur, réfrigérateur et garde-manger (source unique de vérité).
- `AGENTS.md` & `.agents/skills/nouvelle-recette/SKILL.md` — Règles et procédure standard du projet pour générer de nouvelles fiches.

## Conventions pour les prochaines recettes
- **Langue :** Français.
- **Thème visuel :** Couleurs chaudes à l'écran (`styles/recette.css`) et conversion automatique en **noir et blanc strict** à l'impression (`@media print`).
- **Format d'impression :** Papier **Letter (paysage)**, optimisé **noir et blanc** (haut contraste, sans gros aplats sombres).
- **Recto-verso :**
  - **Recto (Page 1) :** Titre, portions, temps, photo en haut/gauche, liste d'ingrédients avec cases à cocher (`☐`), astuce/conservation.
  - **Verso (Page 2) :** Étapes détaillées et numérotées avec illustrations en noir et blanc (grille 3 en haut + 2 en bas pour remplir la page paysage), en sélectionnant *« Retourner sur le bord court »* à l'impression.
- **Contenu des recettes :** Fiches génériques et réutilisables (sans prix ni mentions de circulaire sur la fiche recette; les prix vont dans `listes/`).

## Préférences (à personnaliser au besoin)
- **Épicerie favorite :** Maxi (`https://www.maxi.ca/fr`)
- **Code postal / Succursale :** Maxi Sherbrooke (secteur J1J, Québec)
- **Portions habituelles :** 4 portions
- **Restrictions / Allergies :** *(aucune précisée)*
- **Formats de viande :** Au Maxi Sherbrooke, les viandes hachées s'achètent généralement en barquettes d'environ 1 kg (~2,2 lb) — à diviser en 2 portions d'environ 500 g (~1,1 lb) dont 1 au congélateur. Indiquer le coût réel estimé de la barquette à la caisse et préciser les portions à congeler dans `listes/liste-epicerie.html`.

## Inventaire actuel (congélateur & réserves)
L'inventaire du congélateur, du réfrigérateur et du garde-manger est stocké de façon structurée dans [`data/inventaire.json`](data/inventaire.json) *(mis à jour après chaque épicerie ou recette cuisinée)*.

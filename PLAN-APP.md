# Plan de l'application « Mon Chef Maison » (façon Chefs Plate)

## Origine & vision
Recréer l'expérience simple, visuelle et clé en main des boîtes repas (*HelloFresh, Chefs Plate, Fresh Prep*) — fiches illustrées étape par étape, zéro casse-tête — mais branchée sur les **vrais spéciaux d'épicerie (Maxi, Super C, IGA)** et notre **propre inventaire**, pour cuisiner à **~2 $ à 3 $/portion** au lieu de 10–13 $+.

---

## Phases de construction (Site statique / PWA — 0 $ sur GitHub Pages)

### Phase 1 — Fondation PWA & barre d'app 4 onglets
- Créer `manifest.json` et une icône dédiée **Mon Chef Maison** (installable sur l'écran d'accueil téléphone/tablette).
- Ajouter un service worker léger (`sw.js`) pour la consultation **hors-ligne** (fiches recettes, liste d'épicerie, inventaire).
- Créer `styles/app.css` intégrant une barre de navigation mobile **4 onglets** (*Recettes • Épicerie • Inventaire • Prep*), totalement masquée dans `@media print`.

### Phase 2 — Page « Mon inventaire » dynamique (`listes/inventaire.html`)
- Lecture automatique de `data/inventaire.json` par section (**Congélateur • Frigo • Garde-manger**).
- Champ de recherche rapide et filtres par emplacement.
- Affichage clair des consignes et alertes actives (ex. `consigne_planification` des Fêtes, note de ménage/vérification du stock).

### Phase 3 — Accueil « Menu de la semaine » + filtres (`index.html`)
- Filtres en 1 clic sur la grille de recettes : **Tout • 🌱 Végétarien • Poulet • Porc • Bœuf • Congelable**.
- Badges visuels clairs sur les cartes recettes.
- Suivi local du menu (**À cuisiner / Cuisiné ✓**) sauvegardé dans `localStorage`.
- Conserver l'accès à la **Banque d'idées de recettes** (`listes/banque-recettes.html`) et à la **pub cachée (Easter Egg)** vers `pitch-noel.html`.

### Phase 4 — Mode « Cuisine étape par étape » (`scripts/recette-app.js`)
- Ajouté sur toutes les fiches dans `recettes/` (et **totalement invisible** dans `@media print` pour garder l'impression N&B intacte).
- Boutons **`👨‍🍳 Mode cuisine`** et **`← Retour au carnet`**.
- Affichage d'une étape en grand à la fois avec son illustration.
- **Minuteurs cliquables intégrés** détectant les durées dans les étapes, avec bip sonore (*Web Audio API*).
- Cases d'ingrédients cochables en direct et maintien de l'écran allumé (*Screen Wake Lock API*).

### Phase 5 — Règles, visuels & automatisation
- **Déjà en place (18 déc. 2026) :**
  - Profil **flexitarien** (au moins 2 idées végétariennes/flexitariennes sur 3, **sans agneau**) dans `README.md`, `AGENTS.md` et le **Planificateur hebdomadaire Maxi & Super C**.
  - Comparateur hebdomadaire **Maxi vs Super C** + section **Coups de cœur économiques / réserves** + intégration de `data/banque-recettes.json`.
  - Étape dédiée à la **découpe des légumes** obligatoire (grille 3+3 jusqu'à 6 étapes dans `styles/recette.css`).
  - Nouveau style d'illustrations d'étapes **encre et aquarelle en couleurs** sur fond blanc (converti en N&B à l'impression, prototype validé sur `recettes/soupe-decoupe.jpg`).
- **À compléter dans la conversation dédiée :**
  - Intégrer les conventions App (`styles/app.css`, `scripts/recette-app.js`, attributs de filtres) dans `.agents/skills/nouvelle-recette/SKILL.md` pour toutes les futures fiches.
  - *(Quand le quota le permet)* Régénérer en couleurs (encre + aquarelle) les anciennes illustrations d'étapes encore en N&B des 4 premières recettes.

---

## Phase 6 *(Optionnelle — après sondage de Noël via `pitch-noel.html`)* — Édition Famille 2.0

À déclencher uniquement si la famille confirme vouloir utiliser ses propres profils chaque semaine :
- **Profils utilisateurs familiaux :** chaque foyer/membre configure ses préférences (flexitarien, végétarien, classique), allergies/exclusions, épiceries favorites et son propre inventaire (ou inventaire partagé).
- **Synchronisation temps réel :** liste d'épicerie et banque de recettes familiale partagée synchronisées entre téléphones (ex. Supabase ou Firebase sur palier gratuit).
- **Comparateur de circulaires dans le nuage (Option 6A) :** automatisation hebdomadaire du jeudi hébergée (ex. GitHub Actions / Edge Function + Gemini API, ~1,50 à 3 $ CAD/mois) afin de ne plus dépendre du PC allumé.
- **Plan alternatif BYOA / MCP (Option 6B — 0 $ d'API centrale) :** exposer une petite API REST / serveur MCP sécurisée par jeton personnel afin que **chaque membre de la famille branche son propre agent IA** (Antigravity, Claude, ChatGPT, etc.) directement sur son profil et son inventaire dans l'app!

---

## Contraintes à toujours respecter
- **Langue :** Français partout.
- **CSS centralisé :** Toutes les fiches dans `recettes/` utilisent `../styles/recette.css` (jamais de CSS dupliqué en ligne).
- **Impression N&B intacte :** Tout élément d'interface App (barre d'onglets, boutons Mode cuisine, filtres, Easter Egg) doit être masqué dans `@media print` afin de préserver le format **Letter paysage recto-verso N&B** des fiches et **Letter portrait 1 page N&B** de `listes/liste-epicerie.html`.
- **Déploiement :** Compatible 100 % GitHub Pages (chemins relatifs propres, fonctionne aussi en local).

# Plan de l'application « Mon Chef Maison » (façon Chefs Plate)

## Origine & vision
Recréer l'expérience simple, visuelle et clé en main des boîtes repas (*HelloFresh, Chefs Plate, Fresh Prep*) — fiches illustrées étape par étape, zéro casse-tête — mais branchée sur les **vrais spéciaux d'épicerie (Maxi Portland, Super C Portland, IGA Lionel-Groulx, Walmart Sherbrooke)** et notre **propre inventaire**, pour cuisiner à **~2 $ à 3 $/portion** au lieu de 10–13 $+.

---

## Phases de construction (Site statique / PWA — 0 $ sur GitHub Pages)

### Phase 1 — Fondation PWA & navigation adaptative 4 onglets *(Réalisée — 19 déc. 2026)*
- `manifest.json` (chemins relatifs `./` compatibles GitHub Pages) et icônes PWA dédiées (`assets/icon-180.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`).
- Service worker léger (`sw.js`) : App Shell pré-caché, HTML *network-first* (timeout 2,5 s), CSS/JS *stale-while-revalidate*, images `.jpg` en cache runtime (*cache-first*) + préchargement complet optionnel ; exclusion explicite de `data/circulaires/*`.
- `styles/app.css` & `scripts/pwa.js` : barre mobile fixe en bas (`< 860 px`, icônes SVG monochromes, `safe-area-inset`) et barre supérieure collante sur bureau (`≥ 860 px`) à **4 onglets** (*Accueil • Recettes • Épicerie • Prep*), totalement masquée dans `@media print`.

### Phase 2 — Accueil « Menu de la semaine » en carrousel + Catalogue filtrable *(Réalisée — 19 déc. 2026)*
- Catalogue centralisé compatible `file://` (`scripts/recettes-catalogue.js`).
- **Accueil (`index.html`) :** carrousel « Menu de la semaine » façon HelloFresh avec compteur *X / Y cuisinées*, suivi local *Cuisinée ✓*, état vide avec *Reprendre la semaine passée* et synchronisation `bfcache`.
- **Catalogue (`recettes.html`) :** toutes les recettes en grille verticale + filtres 1 clic (**Tout • 🌱 Végétarien • Poulet • Porc • Bœuf • Congelable**), recherche normalisée (accents & `œ→oe`) et bouton `+ Menu semaine` / `✓ Au menu`.
- Conservation de la **Banque d'idées** (`listes/banque-recettes.html`) et de la **pub cachée (Easter Egg)** vers `pitch-noel.html`.

### Phase 3 — Mode cuisine étape par étape *en option* (`scripts/recette-app.js`) *(Réalisée — 19 déc. 2026)*
- **Par défaut :** chaque fiche dans `recettes/` s'ouvre en **fiche classique illustrée façon HelloFresh sans chrono**, avec ingrédients cochables à l'écran (cases `☐` vierges à l'impression).
- **En option (`👨‍🍳 Mode cuisine`) :** vue plein écran `<dialog>` natif (`100dvh`, portrait & paysage), une étape en grand à la fois, tiroir rapide *Ingrédients*, bouton `✓ Terminé — Marquer cuisinée` et maintien d'écran actif (*Screen Wake Lock API*), sans chronomètre.
- Totalement invisible dans `@media print` pour garder intacte l'impression N&B Letter paysage recto-verso.

### Phase 4 *(Réalisée — version simplifiée, sans scan caméra)* — Mini gestionnaire d'inventaire (`listes/inventaire.html`)
- Ajout du **5e onglet** (*Stock*) dans la barre de navigation.
- Gestion par zone (**Congélateur • Frigo • Garde-manger**) : boutons `+ / −`, ajout/suppression, détection des recettes faisables et export `inventaire.json` avec prix.
- **Décision :** le scan de code-barres caméra (*Open Food Facts* / `html5-qrcode`) est **abandonné** afin de garder l'application simple et légère.
- En Palier 1 statique : persistance `localStorage` + export `inventaire.json` ; en Palier 2 cloud : synchro temps réel Supabase.

### Phase 5 — Règles, visuels & automatisation
- **Déjà en place (18–19 déc. 2026) :**
  - Profil **flexitarien** (au moins 2 idées végétariennes/flexitariennes sur 3, **sans agneau**) dans `README.md`, `AGENTS.md` et le planificateur.
  - 4 succursales exactes enregistrées (**Super C Portland #26127**, **Maxi Portland**, **IGA Lionel-Groulx**, **Walmart Sherbrooke**) + mode hybride `data/circulaires/` (PDF prioritaires si présents, sinon recherche web avec format exact et liens produits directs).
  - Étape dédiée à la **découpe des légumes** obligatoire (grille 3+3 jusqu'à 6 étapes dans `styles/recette.css`) et conventions PWA intégrées dans `.agents/skills/nouvelle-recette/SKILL.md`.
  - Nouveau style d'illustrations d'étapes **encre et aquarelle en couleurs** sur fond blanc (converti en N&B à l'impression, prototype validé sur `recettes/soupe-decoupe.jpg`).
- **À compléter plus tard :**
  - *(Quand le quota le permet)* Régénérer en couleurs (encre + aquarelle) les anciennes illustrations d'étapes encore en N&B des 4 premières recettes.

---

## Phase 6 *(Optionnelle — après sondage de Noël via `pitch-noel.html`)* — Édition Famille 2.0

À déclencher uniquement si la famille confirme vouloir utiliser ses propres profils chaque semaine :
- **Architecture retenue (1 seul serveur pour tous, sans IA côté famille) :**
  - **1 seul site / serveur** partagé par toute la famille (fini les dépôts/serveurs dupliqués).
  - **Mode éditeur (Rémi + Antigravity) :** une fois par semaine, analyse des circulaires et publication des spéciaux et nouvelles recettes à un seul endroit (ex. `data/speciaux.json` structuré par ville).
  - **Mode utilisateur (famille, zéro IA) :** les autres membres ouvrent simplement l'app sur leur téléphone, choisissent leur ville une fois et profitent des spéciaux, recettes, menu et liste d'épicerie — sans compte IA ni jeton à configurer.
- **3 villes à couvrir (6 foyers/membres) :**
  - **Sherbrooke** *(Rémi + 2 frères)*
  - **Magog** *(parents — même circulaire régionale Estrie que Sherbrooke dans la plupart des chaînes)*
  - **Québec** *(1 frère)*
- **Évolution progressive au besoin :**
  - *Palier 0 $ (statique) :* chaque membre garde son propre menu, ses cases cochées et son stock localement dans son téléphone (`localStorage`), tout en recevant les spéciaux/recettes communs.
  - *Palier sync (1 seul Supabase Free) :* ajout de profils familiaux avec synchronisation temps réel (liste d'épicerie / inventaire partagés entre 2 téléphones) si nécessaire.
  - *Automatisations cloud (Option 6A — Gemini API) ou BYOA / MCP (Option 6B)* : conservées uniquement en options futures si un jour le besoin dépasse la curation hebdomadaire avec Antigravity.

---

## Contraintes à toujours respecter
- **Langue :** Français partout.
- **CSS centralisé :** Toutes les fiches dans `recettes/` utilisent `../styles/recette.css` (jamais de CSS dupliqué en ligne).
- **Impression N&B intacte :** Tout élément d'interface App (barre d'onglets, boutons Mode cuisine, filtres, Easter Egg) doit être masqué dans `@media print` afin de préserver le format **Letter paysage recto-verso N&B** des fiches et **Letter portrait 1 page N&B** de `listes/liste-epicerie.html`.
- **Déploiement :** Compatible 100 % GitHub Pages (chemins relatifs propres, fonctionne aussi en local).

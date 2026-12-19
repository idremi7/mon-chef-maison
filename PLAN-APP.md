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

### Phase 4 *(Reportée — prochaine étape dédiée)* — Vrai gestionnaire d'inventaire & scan de code-barres (`listes/inventaire.html`)
- Ajout du **5e onglet** (*Inventaire / Stock*) dans la barre de navigation.
- Gestion complète par zone (**Congélateur • Frigo • Garde-manger**) : boutons `+ / −`, déplacement *Congélateur → Frigo*, alertes de fraîcheur et pont avec la liste d'épicerie.
- **Scan de code-barres caméra** (`html5-qrcode` / `@zxing/browser` + API gratuite *Open Food Facts* pour les produits québécois) + saisie manuelle rapide pour les viandes/plats maison.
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

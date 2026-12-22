# Spécification des exigences de Mon Chef Maison

**Auteur :** Rémi  
**Projet :** Mon Chef Maison  
**Produit :** Application web / PWA familiale « Mon Chef Maison »  
**Date :** 2026-12-18  
**Version :** 1.0  

---

## Table des matières
1. [Introduction](#1-introduction)
2. [Présentation du problème](#2-présentation-du-problème)
3. [Présentation de la solution](#3-présentation-de-la-solution)
   - [Estimation des coûts de déploiement complet (Full déploiement)](#37-estimation-des-coûts-de-déploiement-complet-full-déploiement)
4. [Présentation des exigences](#4-présentation-des-exigences)
5. [Annexe — Glossaire](#5-annexe--glossaire)

---

## 1. Introduction

### 1.1 Objet et portée du document
Le présent document décrit le produit **Mon Chef Maison** développé dans le cadre du projet **Mon Chef Maison**. Ses principaux objectifs sont de :

- présenter le contexte dans lequel s'inscrivent le but du projet, les objectifs du développement du produit et les besoins qu'il doit satisfaire ;
- présenter et motiver la modélisation nécessaire et suffisante du domaine d'application ;
- définir le problème sur la base du modèle du domaine d'application ;
- définir les solutions envisagées et estimer leurs coûts réels de déploiement (serveur, nom de domaine, API IA) ;
- définir les exigences applicables à la solution retenue ;
- démontrer la rencontre des besoins à l'origine du produit.

Le présent document, une fois complété et approuvé, constitue la référence fonctionnelle et budgétaire sur laquelle l'architecture et la conception de l'application (phases PWA et Édition Famille 2.0) pourront être établies.

### 1.2 Évolution du document
La rédaction du document a commencé en décembre 2026. Les principales versions et leur contenu sont décrits ci-après :

- **Version 1.0 (2026-12-18) :** Rédaction initiale complète basée sur le prototype statique existant, le plan PWA en 5 phases (`PLAN-APP.md`), l'évolution envisagée vers des profils familiaux synchronisés (Phase 6) et l'analyse détaillée des coûts de déploiement cloud (serveur, domaine, Gemini API vs OpenRouter API).

---

## 2. Présentation du problème

### 2.1 Mise en contexte

#### 2.1.1 Domaine d'application
Le produit **Mon Chef Maison** se situe dans le domaine de la **planification culinaire personnelle et familiale assistée par IA**, facilitant la création de menus économiques à partir des spéciaux hebdomadaires des épiceries québécoises, la gestion de l'inventaire domestique et l'exécution de recettes illustrées (à l'écran comme à l'impression).

#### 2.1.2 Domaine d'affaires
Le domaine d'affaires concerné est celui de l'**économie domestique et de l'alimentation quotidienne au Québec** (succursales Maxi, Super C, IGA, secteur Sherbrooke / J1J 1L3). Le produit vise à offrir l'ergonomie clé en main des services de boîtes repas commerciales, tout en ramenant le coût par portion au niveau des meilleurs rabais d'épicerie (~2 $ à 3 $/portion).

### 2.2 Problématique et objectifs

#### 2.2.1 Problématique
Les boîtes repas livrées à domicile (*HelloFresh, Chefs Plate, Fresh Prep*) proposent une expérience utilisateur très appréciée (fiches claires, étapes illustrées, zéro casse-tête de planification), mais leur coût réel une fois les rabais d'introduction terminés devient rapidement prohibitif (souvent **10 $ à 13 $+ par portion**).

À l'inverse, planifier soi-même ses repas à l'épicerie demande de comparer chaque jeudi plusieurs circulaires (Maxi, Super C, IGA), de vérifier son frigo, son congélateur et son garde-manger pour éviter le gaspillage, et de rassembler ses recettes familiales souvent éparpillées. De plus, la solution actuelle en mode prototype dépend d'un PC allumé localement (Antigravity) pour l'analyse des circulaires.

#### 2.2.2 Objectifs du projet Mon Chef Maison
Le projet **Mon Chef Maison** vise à développer une application web / PWA évolutive permettant de :
1. Réduire significativement la facture d'épicerie grâce à la comparaison automatique des circulaires et à la priorisation des stocks existants.
2. Reproduire l'expérience guidée et illustrée des boîtes repas (*Mode cuisine*, fiches imprimables recto-verso N&B).
3. Accompagner les préférences alimentaires individuelles et familiales (ex. profil flexitarien, réduction de la viande, exclusions comme l'agneau, allergies).
4. Permettre une évolution sans friction vers une application familiale multi-profils hébergée dans le nuage, indépendante d'un poste local.

### 2.3 Demandeur et contexte organisationnel

#### 2.3.1 Organisation demandeuse
Le demandeur est **Rémi** (concepteur et utilisateur principal à Sherbrooke, Québec), dans le cadre d'un projet personnel à vocation familiale. Un sondage informel auprès de la famille durant le temps des Fêtes (`pitch-noel.html`) permettra de valider l'intérêt pour le déploiement multi-profils.

### 2.4 Définition du problème

#### 2.4.1 Besoins
- **BE.01 — Comparaison des circulaires :** Comparer chaque semaine les spéciaux des épiceries locales favorites (Maxi, Super C, IGA) et repérer les meilleurs « coups de cœur économiques » longue conservation / congelables.
- **BE.02 — Priorisation de l'inventaire :** Proposer des recettes qui écoulent d'abord les aliments déjà présents dans le congélateur, le réfrigérateur et le garde-manger.
- **BE.03 — Fiches recettes illustrées et imprimables :** Produire des fiches réutilisables (sans prix ni date de circulaire), avec étape explicite de découpe des légumes, couleurs chaudes à l'écran et conversion stricte en noir et blanc (Letter paysage recto-verso) à l'impression.
- **BE.04 — Liste d'épicerie interactive et archivage :** Cocher ses achats sur mobile, calculer le coût réel (en distinguant la part consommée vs la part congelée, ex. barquettes club ~1 kg) et archiver l'historique.
- **BE.05 — Banque d'idées de recettes :** Sauvegarder des idées économiques à essayer plus tard sans encombrer le carnet actif.
- **BE.06 — Expérience mobile « façon Chefs Plate » (PWA) :** Naviguer par onglets, filtrer les recettes, consulter son inventaire et utiliser un *Mode cuisine* étape par étape avec minuteurs et écran maintenu allumé.
- **BE.07 — Respect des préférences alimentaires :** Adapter les suggestions selon le profil (ex. flexitarien avec minimum 2 idées végétariennes/flexitariennes sur 3, exclusion stricte de l'agneau, consignes temporaires comme le temps des Fêtes).
- **BE.08 — Profils familiaux (v2.0) :** Permettre à plusieurs membres ou foyers de partager une banque de recettes tout en gérant chacun leurs préférences, leur inventaire et leur liste synchronisée.

#### 2.4.2 Contraintes
- **CO.01 — Langue :** L'ensemble du produit (interface, fiches, documentation, prompts IA) doit être en **français**.
- **CO.02 — Budget minimal :** Le coût d'exploitation doit rester nul (0 $) en version statique et très faible (< 5 $ CAD/mois) en version familiale cloud.
- **CO.03 — Qualité d'impression :** L'ajout de fonctionnalités d'application (onglets, boutons, Easter Egg, filtres) ne doit jamais altérer l'impression noir et blanc des fiches recettes ni de la liste d'épicerie.
- **CO.04 — Architecture CSS centralisée :** Toutes les fiches recettes partagent `styles/recette.css`.
- **CO.05 — Simplicité d'utilisation :** Aucun jargon technique dans l'interface destinée à la famille.
- **CO.06 — Formats d'achat réels :** Les estimations de viandes hachées et formats club doivent refléter le poids réel en caisse (~1 kg / 2,2 lb).

#### 2.4.3 Hypothèses
- **HY.01 — Disponibilité des circulaires :** Les spéciaux hebdomadaires de Maxi, Super C et IGA demeurent accessibles en ligne chaque jeudi (via recherche web ou flux de circulaires).
- **HY.02 — Utilisation mobile :** Les membres de la famille disposent d'un téléphone intelligent ou d'une tablette moderne supportant les PWA (Chrome, Safari, Edge).
- **HY.03 — Validation humaine du stock :** L'utilisateur confirme l'état réel de ses aliments périssables avant de finaliser une liste d'épicerie.
- **HY.04 — Paliers gratuits cloud :** Les paliers gratuits d'hébergement statique et de base de données (ex. Cloudflare Pages / Vercel + Supabase Free) suffisent largement pour un trafic familial (1 à 15 utilisateurs).

#### 2.4.4 Prolongements
- **PR.01 — Partage de recettes familiales :** Permettre aux proches d'importer ou dicter des recettes familiales existantes (photo d'une vieille fiche manuscrite convertie automatiquement en fiche illustrée).
- **PR.02 — Lecture automatique de reçus :** Photo du reçu d'épicerie pour archiver automatiquement les prix réels et mettre à jour l'inventaire.
- **PR.03 — Intégration des offres de fidélité :** Prise en compte des coupons personnalisés (*Programme Moi*, *PC Optimum*, *Scène+*).
- **PR.04 — Automatisation 100 % nuage :** Déclenchement automatique du comparateur chaque jeudi matin sans dépendre d'un PC local allumé.

### 2.5 Modélisation du problème
L'environnement du système repose sur trois types d'acteurs :
- **Utilisateur principal (Rémi) :** Gère son inventaire, déclenche ou consulte l'analyse hebdomadaire, choisit les recettes, fait l'épicerie et archive les reçus.
- **Membre de la famille (v2.0) :** Consulte les recettes partagées, gère son propre profil/inventaire/liste d'épicerie sur téléphone et propose des recettes familiales.
- **Systèmes externes :** Sites/agrégateurs de circulaires québécoises (Maxi, Super C, IGA) et fournisseurs d'API d'intelligence artificielle (Gemini API ou OpenRouter API).

### 2.6 Diagramme des cas d'utilisation

```mermaid
flowchart LR
    U1(["Utilisateur principal (Rémi)"])
    U2(["Membre de la famille (v2.0)"])
    EXT1["Circulaires Maxi / Super C / IGA"]
    EXT2["API IA (Gemini / OpenRouter)"]

    subgraph MCM ["Système Mon Chef Maison"]
        CU1["CU.01 Analyser circulaires & proposer recettes"]
        CU2["CU.02 Consulter, cuisiner (Mode cuisine) & imprimer"]
        CU3["CU.03 Gérer inventaire, liste d'épicerie & archives"]
        CU4["CU.04 Gérer profils famille & banque d'idées"]
    end

    U1 --> CU1
    U1 --> CU2
    U1 --> CU3
    U1 --> CU4
    U2 --> CU2
    U2 --> CU3
    U2 --> CU4
    CU1 --> EXT1
    CU1 --> EXT2
```

### 2.7 Description des cas d'utilisation

#### CU.01 — Analyser les circulaires et proposer des recettes
| Champ | Détail |
| :--- | :--- |
| **Nom du cas d'utilisation** | Analyser les circulaires hebdomadaires et proposer 3 recettes + coups de cœur |
| **Acteurs** | Utilisateur principal, Systèmes externes (Circulaires + API IA) |
| **Objectif** | Comparer Maxi, Super C (et IGA) en tenant compte de l'inventaire, des consignes actives et du profil alimentaire |
| **Date / Version** | 2026-12-18 / v1.0 |
| **Préconditions** | L'inventaire (`inventaire.json` ou BD) et les préférences du profil sont accessibles |
| **Scénario principal** | 1. Vérifier les consignes temporaires actives (ex. Fêtes).<br>2. Collecter les spéciaux de la semaine.<br>3. Produire un tableau comparatif + 3 à 5 coups de cœur longue conservation.<br>4. Générer 3 idées économiques (dont ≥ 2 végé/flexitariennes, 0 agneau) avec coûts réels et potentiel de congélation.<br>5. Demander validation du stock et choix des recettes à générer ou mettre en banque. |
| **Postcondition** | Fiches recettes générées, banque d'idées enrichie et/ou liste d'épicerie active mise à jour |

#### CU.02 — Cuisiner une recette (Mode cuisine ou impression)
| Champ | Détail |
| :--- | :--- |
| **Nom du cas d'utilisation** | Consulter, cuisiner en mode guidé ou imprimer une fiche recette |
| **Acteurs** | Utilisateur principal, Membre de la famille |
| **Objectif** | Suivre facilement les étapes (découpe incluse) sans manipuler constamment l'écran ni perdre la mise en page imprimée |
| **Date / Version** | 2026-12-18 / v1.0 |
| **Préconditions** | La fiche recette existe dans le carnet |
| **Scénario principal** | 1. Filtrer et ouvrir la recette depuis l'accueil.<br>2. Option A (Mobile) : activer le Mode cuisine (1 étape en grand, minuteurs sonores, cases cochables, écran allumé).<br>3. Option B (Papier) : imprimer en Letter paysage recto-verso N&B.<br>4. Marquer la recette comme *Cuisinée ✓*. |
| **Postcondition** | Repas préparé ; statut de la recette mis à jour |

#### CU.03 — Gérer l'inventaire et clôturer une épicerie
| Champ | Détail |
| :--- | :--- |
| **Nom du cas d'utilisation** | Faire l'épicerie avec la liste interactive, archiver et mettre à jour l'inventaire |
| **Acteurs** | Utilisateur principal, Membre de la famille |
| **Objectif** | Suivre les achats en magasin, calculer le coût réel (consommé vs congelé) et tenir le stock à jour |
| **Date / Version** | 2026-12-18 / v1.0 |
| **Préconditions** | Une liste d'épicerie active existe |
| **Scénario principal** | 1. Cocher les articles en magasin (sauvegarde locale ou cloud).<br>2. Saisir les prix réels du reçu (hors ajouts hors-liste).<br>3. Archiver la liste dans l'historique.<br>4. Ajouter les surplus (viandes, beurre, fromage, garde-manger) dans l'inventaire.<br>5. Réinitialiser la liste à « Aucune épicerie en attente ». |
| **Postcondition** | Archive créée, inventaire à jour, liste active réinitialisée |

#### CU.04 — Gérer un profil familial et partager des recettes (v2.0)
| Champ | Détail |
| :--- | :--- |
| **Nom du cas d'utilisation** | Configurer un profil personnel et partager des recettes avec la famille |
| **Acteurs** | Utilisateur principal, Membre de la famille |
| **Objectif** | Personnaliser les suggestions selon chaque foyer tout en mutualisant le carnet de recettes |
| **Date / Version** | 2026-12-18 / v1.0 |
| **Préconditions** | L'utilisateur est authentifié sur l'application v2.0 |
| **Scénario principal** | 1. Créer ou modifier son profil (régime, exclusions, portions, épiceries favorites).<br>2. Associer le profil à un foyer (inventaire et liste propres ou partagés).<br>3. Ajouter une recette au carnet familial ou à la banque d'idées. |
| **Postcondition** | Préférences sauvegardées et recettes visibles par la famille |

### 2.8 Modèle de données

```mermaid
erDiagram
    FOYER ||--o{ PROFIL_UTILISATEUR : regroupe
    FOYER ||--o{ ARTICLE_INVENTAIRE : possede
    FOYER ||--o{ LISTE_EPICERIE : planifie
    FOYER ||--o{ ARCHIVE_EPICERIE : conserve
    PROFIL_UTILISATEUR ||--o{ RECETTE : cree_ou_favorise
    LISTE_EPICERIE ||--o{ ARTICLE_LISTE : contient
    RECETTE ||--o{ ARTICLE_LISTE : alimente

    FOYER {
        uuid id PK
        string nom
        string code_postal
        json consigne_planification
    }
    PROFIL_UTILISATEUR {
        uuid id PK
        uuid foyer_id FK
        string prenom
        string regime_alimentaire
        string[] exclusions
        string[] epiceries_favorites
        int portions_defaut
    }
    RECETTE {
        uuid id PK
        string slug
        string titre
        string statut "active | banque_idees"
        string categorie
        boolean vegetarien
        boolean congelable
        json ingredients
        json etapes
        string image_url
    }
    ARTICLE_INVENTAIRE {
        uuid id PK
        uuid foyer_id FK
        string emplacement "congelateur | frigo | garde_manger"
        string item
        string quantite
        date date_achat
        float cout_estime
        string note
    }
    LISTE_EPICERIE {
        uuid id PK
        uuid foyer_id FK
        string magasin
        date date_creation
        string statut "active | archivee"
        float total_estime
    }
    ARTICLE_LISTE {
        uuid id PK
        uuid liste_id FK
        string nom
        string quantite
        float prix_estime
        float prix_reel
        boolean coche
        boolean pour_congelateur
    }
    ARCHIVE_EPICERIE {
        uuid id PK
        uuid foyer_id FK
        date date_epicerie
        float total_reel
        float part_consommee
        float part_congelee
    }
```

---

## 3. Présentation de la solution

### 3.1 Caractérisation de la solution
La solution retenue adopte une approche **incrémentale en deux paliers** afin de valider l'adhésion familiale avant d'introduire la complexité d'un backend cloud :

1. **Palier 1 — Application PWA statique (Phases 1 à 5, 0 $/mois) :** Un carnet web installable sur téléphone (hors-ligne, 4 onglets, filtres, inventaire consultable, *Mode cuisine* avec minuteurs) hébergé gratuitement sur GitHub Pages / Cloudflare Pages.
2. **Palier 2A — Application familiale cloud centralisée (Phase 6A, « Full déploiement ») :** Ajout de l'authentification multi-profils, d'une base de données temps réel (Supabase) et d'une tâche planifiée cloud appelant une API d'IA centrale (Gemini/OpenRouter) chaque jeudi matin.
3. **Palier 2B *(Plan alternatif)* — Architecture « Bring Your Own Agent » (BYOA / MCP) :** L'application hébergée (PWA + Supabase) expose une **API sécurisée / serveur MCP** auquel **chaque membre de la famille branche son propre agent IA** (Antigravity, Claude, ChatGPT, Gemini, etc.) via un jeton personnel scopé à son profil. L'application gère les données (recettes, inventaire, listes), tandis que chaque agent personnel s'occupe de la recherche de circulaires et de la génération de recettes — ramenant la facture d'API IA de l'application à **0 $/mois**!

### 3.2 Présentation des fonctionnalités
- **Navigation PWA 4 onglets** (*Recettes • Épicerie • Inventaire • Prep*) + support hors-ligne.
- **Accueil filtrable** (*Tout • 🌱 Végétarien • Poulet • Porc • Bœuf • Congelable*) avec suivi *À cuisiner / Cuisiné ✓*.
- **Mode cuisine étape par étape** : 1 étape plein écran, illustrations encre & aquarelle (auto-converties en N&B à l'impression), minuteurs sonores cliquables et *Screen Wake Lock*.
- **Mon inventaire** : consultation rapide par section (*Congélateur, Frigo, Garde-manger*) avec recherche et alertes actives.
- **Liste d'épicerie & coups de cœur économiques** : cases cochables persistées, séparation *consommé vs congelé* et archivage.
- **Banque d'idées de recettes** : réserve d'idées réutilisables prêtes à être promues en fiches complètes.
- **Comparateur automatisé Maxi / Super C / IGA (v2.0 cloud)** : analyse hebdomadaire autonome selon les préférences de chaque profil.

### 3.3 Architecture technique & flux de données (DFD)

```mermaid
flowchart TD
    subgraph Client ["Client Mobile / Desktop (PWA)"]
        UI["Interface Web (HTML/CSS/JS ou React)"]
        SW["Service Worker (Cache hors-ligne)"]
    end

    subgraph Cloud ["Infrastructure Cloud (Full Déploiement)"]
        CDN["Hébergement Front-end (Cloudflare Pages / Vercel)"]
        DB[("Supabase Postgres + Auth + Realtime")]
        CRON["Tâche planifiée Jeudi 8 h (Edge Function / GitHub Actions)"]
    end

    subgraph Externes ["Services Externes"]
        IA["API IA (Gemini API ou OpenRouter)"]
        WEB["Circulaires Web (Maxi, Super C, IGA)"]
    end

    UI <--> SW
    UI <--> CDN
    UI <--> DB
    CRON --> DB
    CRON --> IA
    IA <--> WEB
    CRON -- "Sauvegarde spéciaux & suggestions" --> DB
```

### 3.4 Solutions existantes

- **Solution 1 — Boîtes repas livrées (*HelloFresh, Chefs Plate, Fresh Prep*) :**
  - *Description :* Livraison hebdomadaire d'ingrédients portionnés et de fiches recettes illustrées.
  - *Justification de l'écart :* Excellente ergonomie en cuisine, mais coût récurrent beaucoup trop élevé après les rabais initiaux (~10 à 13 $+ / portion) et ne vide pas le garde-manger existant.
- **Solution 2 — Applications de circulaires (*Flipp, Reebee*) :**
  - *Description :* Consultation et recherche de rabais dans les circulaires locales.
  - *Justification de l'écart :* Utile pour repérer un prix, mais ne génère pas de recettes adaptées à l'inventaire ni de fiches imprimables/guidées.
- **Solution 3 — Applications de gestion de recettes (*Paprika, Planepicerie, Marmiton*) :**
  - *Description :* Stockage de recettes et listes d'épicerie manuelles ou semi-automatisées.
  - *Justification de l'écart :* Peu ou pas adaptées au suivi fin du congélateur (barquettes club coupées en deux), aux coupons locaux (*Moi / PC Optimum*) ou à l'impression recto-verso N&B personnalisée.

### 3.5 Comparaison des solutions

| Solution | Couverture des besoins | Avantages | Limitations |
| :--- | :--- | :--- | :--- |
| **Boîtes repas (HelloFresh / Chefs Plate / Fresh Prep)** | Partielle | Fiches super claires, zéro planification | Très cher après rabais (~10–13 $+ / portion), suremballage, ignore le stock maison |
| **Applis de circulaires (Flipp / Reebee)** | Limitée | Tous les rabais locaux au même endroit | Aucune recette, aucun suivi d'inventaire, comparaison manuelle |
| **Applis de recettes (Paprika / autres)** | Partielle | Bon carnet numérique, synchro mobile | Pas de comparaison automatique Maxi/Super C/IGA ni de profil flexitarien automatisé |
| **Mon Chef Maison (solution retenue)** | **Complète** | **~2 à 3 $/portion**, inventaire + circulaires + fiches illustrées + Mode cuisine + impression N&B | Demande un court développement initial (et une petite clé API pour la v2.0 cloud) |

### 3.6 Limites
- **LI.01 — Exactitude locale des prix :** Les prix de circulaires peuvent varier légèrement selon la succursale ou exiger une carte de fidélité (*Moi, PC Optimum, Scène+*) ; une validation rapide en magasin reste nécessaire.
- **LI.02 — Saisie de l'inventaire :** Sans lecture automatique de reçu ou code-barres, la mise à jour du frigo/congélateur après cuisson reste déclarative.
- **LI.03 — Mise en pause Supabase Free :** Sur le palier gratuit de Supabase, une base de données inactive pendant 7 jours consécutifs est mise en pause automatiquement (contournable facilement grâce au déclenchement hebdomadaire du jeudi).
- **LI.04 — Stabilité des sources web de circulaires :** Les sites de circulaires changent occasionnellement de mise en page, ce qui peut nécessiter d'ajuster le prompt de recherche IA.

---

### 3.7 Estimation des coûts de déploiement complet (Full déploiement)

Les estimations ci-dessous s'appuient sur les tarifs publics 2026 (conversion indicative **1 $ USD ≈ 1,40 $ CAD**) pour un usage familial de **1 à 10 utilisateurs** (~4 comparatifs de circulaires par mois + ~10 générations/adaptations de recettes + ~12 illustrations aquarelle par mois).

#### A. Nom de domaine et hébergement / serveur

| Composante | Option économique (Recommandée famille) | Option « Pro / Zéro limite » | Notes |
| :--- | :--- | :--- | :--- |
| **Nom de domaine** (ex. `monchefmaison.ca`) | **~13 $ à 16 $ CAD / an** *(ou **0 $** avec sous-domaine `.pages.dev` / `.github.io`)* | **~16 $ CAD / an** | Cloudflare Registrar vend au prix coûtant (`.com` ~11,17 $ USD/an ; `.ca` au tarif coûtant CIRA, confidentialité WHOIS incluse). |
| **Hébergement Front-end (PWA)** | **0 $ / mois** *(Cloudflare Pages, Vercel Hobby ou GitHub Pages)* | **0 $ / mois** *(Cloudflare Pages reste gratuit et illimité en bande passante)* | HTTPS automatique, déploiement continu depuis GitHub. |
| **Serveur / Base de données / Comptes** | **0 $ / mois** *(Supabase Free : 500 Mo BD, 50 000 MAU, 1 Go fichiers, Realtime, 500 000 Edge Functions)* | **~7 $ à 14 $ CAD / mois** *(petit VPS Hetzner/Railway)* **ou ~35 $ CAD / mois** *(Supabase Pro — 25 $ USD)* | Le palier gratuit Supabase suffit amplement pour une famille ; le cron du jeudi empêche la mise en pause après 7 jours. |
| **Tâche planifiée (Jeudi 8 h)** | **0 $ / mois** *(GitHub Actions cron ou Supabase pg_cron)* | **0 $ / mois** | Remplace la dépendance au PC allumé. |

#### B. Coût de l'IA : Gemini API (direct) vs OpenRouter API

Pour un foyer / une famille, la consommation mensuelle réelle est très faible : environ **225 000 tokens en entrée + 60 000 tokens en sortie** (texte) et **~12 images** (2 nouvelles fiches illustrées de 6 étapes).

| Critère | **Gemini API (direct Google AI Studio)** | **OpenRouter API** |
| :--- | :--- | :--- |
| **Tarif texte (modèles rapides type Flash)** | ~0,75 $ à 1,50 $ USD / 1M entrée • ~3,75 $ à 7,50 $ USD / 1M sortie *(Flash-Lite : ~0,25–0,30 $ / ~1,50–2,50 $)* | Mêmes tarifs exacts des fournisseurs (aucune majoration sur les tokens) |
| **Frais de plateforme** | **0 %** | **5,5 %** à l'achat de crédits *(minimum 0,80 $ USD par recharge)* |
| **Recherche web (circulaires en direct)** | **5 000 requêtes gratuites / mois** via *Google Search Grounding* (puis 14 $ USD / 1 000) → **0 $ / mois** pour une famille! | Pas de quota gratuit Search Grounding intégré (option `:online` / recherche facturée en supplément par requête) |
| **Génération d'images (aquarelle 1:1)** | *Gemini Flash Image* : **~0,045 $ à 0,10 $ USD / image** (~0,55 $ à 1,20 $ USD pour 12 images/mois) | Variable selon le modèle d'image sélectionné |
| **Coût mensuel estimé (usage familial)** | **~1,00 $ à 2,00 $ USD / mois** *(**~1,50 $ à 3,00 $ CAD / mois**)* | **~1,50 $ à 3,50 $ USD / mois** *(**~2,10 $ à 5,00 $ CAD / mois** avec frais de recharge + recherche web)* |
| **Avantage principal** | **Le moins cher** grâce aux 5 000 recherches Google gratuites/mois et la génération d'images native | **Flexibilité multi-modèles** (Gemini, Claude, GPT, DeepSeek, Llama) avec une seule clé API |

> **Recommandation :** Pour **Mon Chef Maison**, **Gemini API en direct** est la solution la plus économique et la plus simple (texte + recherche web des circulaires gratuite jusqu'à 5 000 requêtes/mois + illustrations aquarelle au même endroit). **OpenRouter** devient intéressant surtout si l'on souhaite tester ou alterner plusieurs modèles (ex. Claude ou DeepSeek) sans changer de code.

#### C. Synthèse des 3 budgets possibles (CAD)

| Scénario de déploiement | Coût mensuel estimé | Coût annuel estimé | Idéal pour… |
| :--- | :--- | :--- | :--- |
| **1. Carnet PWA statique (Phases 1–5)** *(GitHub Pages + Antigravity local)* | **0 $** | **0 $** *(ou ~15 $ CAD/an avec un `.ca`)* | Tester le concept avec la famille sans aucun frais |
| **2. Full déploiement familial économique (Recommandé v2.0A)** *(Domaine `.ca` + Cloudflare Pages + Supabase Free + Gemini API)* | **~2,50 $ à 4,50 $ CAD** | **~30 $ à 55 $ CAD / an** | Vraie app familiale autonome 24/7 avec IA intégrée pour toute la famille |
| **2B. Plan alternatif BYOA / MCP (v2.0B — sans facture d'API centrale)** *(Domaine `.ca` + Cloudflare Pages + Supabase Free + API/MCP pour les agents de chaque membre)* | **~1,25 $ CAD** *(domaine seul)* | **~15 $ CAD / an** *(ou **0 $** sans domaine)* | Si chaque membre utilise déjà son propre agent IA (Antigravity, Claude, ChatGPT…) |
| **3. Full déploiement « Pro / Sans pause »** *(Domaine `.ca` + VPS 7–10 $ ou Supabase Pro + Gemini/OpenRouter)* | **~10 $ à 40 $ CAD** | **~120 $ à 480 $ CAD / an** | Plusieurs familles / projet public à fort trafic |

---

## 4. Présentation des exigences

### 4.1 Logiciel
- **EX.01 — Installation PWA et mode hors-ligne :** L'application doit fournir un `manifest.json` valide et un Service Worker permettant d'ouvrir les fiches recettes et la liste d'épicerie sans connexion réseau.
- **EX.02 — Menu de la semaine & Catalogue filtrable :** L'accueil (`index.html`) affiche le *Menu de la semaine* en carrousel façon HelloFresh avec suivi *Cuisinée ✓*, tandis que le catalogue (`recettes.html`) affiche toutes les recettes en grille verticale avec recherche normalisée (`œ → oe`, sans accents) et filtres en 1 clic (*Tout, Végétarien, Poulet, Porc, Bœuf, Congelable*) en moins de 100 ms côté client.
- **EX.03 — Gestion de l'inventaire :** Le système affiche l'inventaire structuré par emplacement (*Congélateur, Frigo, Garde-manger*) dans l'onglet *Stock* (`listes/inventaire.html`) avec actions `+ / −`, ajout/suppression, détection des recettes faisables et export `inventaire.json` (sans scan de code-barres caméra, volontairement écarté pour garder l'application simple).
- **EX.04 — Découpe des légumes obligatoire :** Chaque fiche recette doit inclure une étape dédiée à la découpe/préparation des légumes (grille 3+2 ou 3+3 jusqu'à 6 étapes).
- **EX.05 — Mode cuisine interactif *(en option)* :** Par défaut, chaque fiche recette s'ouvre en vue classique illustrée façon HelloFresh **sans chronomètre**. Un bouton optionnel *Mode cuisine* ouvre une vue étape par étape plein écran (`<dialog>`) épurée avec tiroir Ingrédients et maintien de l'écran actif (*Screen Wake Lock API*).
- **EX.06 — Préférences alimentaires strictes :** Le moteur de suggestion doit respecter les exclusions configurées (ex. 0 proposition d'agneau) et les quotas de régime (ex. ≥ 2 recettes végétariennes/flexitariennes sur 3).
- **EX.07 — Calcul réaliste des coûts :** Les estimations doivent distinguer le *montant déboursé en caisse* (format club ~1 kg) du *coût consommé* et du *coût par portion*.
- **EX.08 — Archivage et cycle de vie :** La clôture d'une épicerie doit générer une archive datée, exclure les achats hors-liste du coût recettes, mettre à jour l'inventaire et remettre la liste active à l'état « Aucune épicerie en attente ».
- **EX.09 — Isolation des profils (v2.0) :** Chaque foyer/utilisateur authentifié ne peut modifier que ses propres préférences, inventaires et listes (politiques *Row Level Security* dans Supabase), tout en pouvant lire les recettes partagées.
- **EX.10 — Sécurité des clés API (v2.0) :** Les clés Gemini API ou OpenRouter API ne doivent jamais être exposées dans le code client ; elles doivent résider exclusivement côté serveur (*Edge Functions* / secrets GitHub Actions).

### 4.2 Interface machine-machine
- **IMM.01 — API IA (Gemini / OpenRouter) :** Appels HTTPS REST/JSON authentifiés par clé serveur, avec gestion des délais d'attente (*timeout*), réessais limités et validation stricte du format JSON retourné.
- **IMM.01b — API / Serveur MCP personnel *(Plan alternatif BYOA)* :** Exposition d'outils structurés (`lire_inventaire`, `maj_inventaire`, `ajouter_recette`, `maj_liste_epicerie`, `lire_profil`) protégés par jeton personnel (Bearer / OAuth) scopé au foyer/profil de l'utilisateur, permettant à n'importe quel agent IA externe (Antigravity, Claude, ChatGPT) de se brancher directement sur l'application.
- **IMM.02 — Base de données / Persistance :** En v1.0, lecture de fichiers JSON statiques (`data/inventaire.json`, `data/banque-recettes.json`) + `localStorage`. En v2.0, API REST/Realtime HTTPS vers Supabase Postgres.
- **IMM.03 — Service Worker :** Cache sélectif des assets statiques (HTML, CSS, JS, images `.jpg`) avec stratégie *stale-while-revalidate* ou *network-first* pour les listes et l'inventaire.

### 4.3 Interface personne-machine
- **IPM.01 — Charte visuelle cohérente :** Palette chaude et lisible à l'écran (`#f6f1e7` crème, `#fffdf9` papier, `#b84a27` terracotta, `#3b6e4c` herbe) et conversion automatique en **noir et blanc haut contraste** dans `@media print`.
- **IPM.02 — Impression irréprochable :** Fiches recettes en **Letter paysage recto-verso** (*Retourner sur le bord court*) ; liste d'épicerie en **Letter portrait 1 page**. Aucun contrôle d'application ne doit apparaître sur papier.
- **IPM.03 — Ergonomie tactile :** Boutons et cases à cocher d'une taille minimale confortable (≥ 40 px de zone tactile) pour une utilisation d'une main à l'épicerie ou en cuisine.
- **IPM.04 — Rétroaction immédiate :** Compteur de progression sur la liste d'épicerie, état visuel barré des articles cochés et feedback sonore/visuel clair à la fin d'un minuteur.
- **IPM.05 — Langue et accessibilité :** Textes clairs en français québécois soigné, attributs `alt` descriptifs sur toutes les images et contraste de texte respectant les bonnes pratiques WCAG.

---

## 5. Annexe — Glossaire

- **Flexitarien :** Régime alimentaire souple visant à réduire la consommation de viande en privilégiant les protéines végétales (tofu, légumineuses, quinoa) et les œufs/produits laitiers, sans exclure complètement la viande.
- **Format club :** Barquette économique de viande vendue en grand format (~1 kg / 2,2 lb ou plus) au Québec, généralement divisée en portions de ~500 g avant congélation.
- **Google Search Grounding :** Fonctionnalité de l'API Gemini permettant au modèle d'interroger Google Search en temps réel pour fonder ses réponses sur des données à jour (ex. circulaires de la semaine).
- **OpenRouter :** Passerelle API unifiée permettant d'appeler des centaines de modèles d'IA (Google, Anthropic, OpenAI, Meta, DeepSeek) via une seule interface et un seul compte de crédits.
- **PWA (Progressive Web App) :** Application web installable sur l'écran d'accueil d'un téléphone ou ordinateur, capable de fonctionner hors-ligne grâce à un Service Worker.
- **RLS (Row Level Security) :** Mécanisme de sécurité PostgreSQL/Supabase garantissant que chaque utilisateur n'accède qu'aux lignes de données autorisées pour son profil ou son foyer.
- **Screen Wake Lock API :** Interface navigateur empêchant la mise en veille automatique de l'écran pendant l'utilisation du *Mode cuisine*.

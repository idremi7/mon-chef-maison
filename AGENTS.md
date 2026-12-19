# Règles du projet Mon Chef Maison

- **Langue :** Toujours rédiger en français (fiches recettes, listes d'épicerie, accueil et documentation).
- **CSS centralisé :** Toutes les fiches dans `recettes/` doivent inclure `../styles/recette.css` et ne jamais dupliquer le CSS en ligne.
- **Couleurs web vs impression :** Conserver les couleurs chaudes à l'écran et le passage strict en noir et blanc dans `@media print` (format Letter paysage recto-verso sur les fiches recettes, Letter portrait 1 page sur `listes/liste-epicerie.html`).
- **Contenu des recettes :** Garder les fiches dans `recettes/` génériques et réutilisables (aucun prix ni date de circulaire dans une fiche recette ; ces détails vont uniquement dans `listes/liste-epicerie.html`). Toujours inclure explicitement une étape dédiée à la découpe / préparation des légumes au début des étapes (grille 3+3 jusqu'à 6 étapes sur le verso).
- **Herbes et épices :** Toujours choisir les herbes et épices qui donnent le meilleur résultat culinaire en priorité (sans y mettre d'alternatives médiocres). Si une épice de remplacement est proposée à partir de l'inventaire, préciser explicitement qu'elle sert uniquement à dépanner.
- **Inventaire structuré :** Stocker et mettre à jour l'inventaire (congélateur, frigo, garde-manger) uniquement dans `data/inventaire.json`.
- **Cycle de vie des listes :** Archiver toute épicerie terminée dans `listes/archives/AAAA-MM-JJ.html` (en calculant le total réel des articles prévus hors ajouts garde-manger/déjeuners, et en distinguant la part mise au congélateur), puis passer `listes/liste-epicerie.html` en état « Aucune épicerie en attente ».
- **Préférences alimentaires :** Profil **flexitarien** visant à réduire la consommation de viande — inclure systématiquement des options végétariennes (tofu, légumineuses, œufs, quinoa) ou réduites en viande dans les propositions, et **ne jamais proposer d'agneau**.
- **Workflow nouvelle recette :** Consulter `.agents/skills/nouvelle-recette/SKILL.md` et `README.md` avant de créer ou modifier une recette.

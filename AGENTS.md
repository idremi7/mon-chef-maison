# Règles du projet Mon Chef Maison

- **Langue :** Toujours rédiger en français (fiches recettes, listes d'épicerie, accueil et documentation).
- **CSS centralisé :** Toutes les fiches dans `recettes/` doivent inclure `../styles/recette.css` et ne jamais dupliquer le CSS en ligne.
- **Couleurs web vs impression :** Conserver les couleurs chaudes à l'écran et le passage strict en noir et blanc dans `@media print` (format Letter paysage recto-verso sur les fiches recettes, Letter portrait 1 page sur `listes/liste-epicerie.html`).
- **Contenu des recettes :** Garder les fiches dans `recettes/` génériques et réutilisables (aucun prix ni date de circulaire dans une fiche recette ; ces détails vont uniquement dans `listes/liste-epicerie.html`).
- **Workflow nouvelle recette :** Consulter `.agents/skills/nouvelle-recette/SKILL.md` et `README.md` avant de créer ou modifier une recette.

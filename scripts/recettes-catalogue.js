/* Mon Chef Maison — Catalogue centralisé des recettes & état du Menu de la semaine (compatible file:// et GitHub Pages) */
(function () {
  const MENU_KEY = 'mcm_menu_semaine_slugs';
  const PREV_MENU_KEY = 'mcm_menu_semaine_precedente';
  const COOKED_KEY = 'mcm_recettes_cuisinees';

  const RECETTES = [
    {
      slug: 'poulet-roti',
      titre: "Pilons de poulet rôtis à l'ail et légumes",
      titreCourt: 'Pilons de poulet rôtis',
      url: 'recettes/recette-poulet-roti.html',
      image: 'recettes/poulet-roti.jpg',
      alt: "Pilons de poulet rôtis à l'ail et légumes",
      tag: '1 plaque • 4 portions',
      meta: 'Prép. 10 min • Cuisson 40–45 min • 400 °F',
      filtres: ['poulet'],
      motsCles: 'poulet pilons ail legumes pommes de terre carottes plaque four roti',
      menuParDefaut: true,
      ingredientsCles: [
        { nom: 'Pilons de poulet', cles: ['pilon', 'pilons de poulet', 'haut de cuisse', 'hauts de cuisses', 'poitrine de poulet', 'poitrines de poulet', 'poulet entier'] },
        { nom: 'Pommes de terre', cles: ['pommes de terre', 'pomme de terre', 'russet'] },
        { nom: 'Carottes', cles: ['carotte'] },
        { nom: 'Oignon jaune', cles: ['oignon'] },
        { nom: 'Brocoli', cles: ['brocoli'] },
        { nom: 'Ail', cles: ['ail'] },
        { nom: 'Huile', cles: ['huile'] },
        { nom: 'Thym & paprika', cles: ['thym', 'herbes', 'paprika'] }
      ],
      imagesEtapes: [
        'recettes/poulet-etape-1.jpg',
        'recettes/poulet-etape-2.jpg',
        'recettes/poulet-etape-3.jpg',
        'recettes/poulet-etape-4.jpg',
        'recettes/poulet-etape-5.jpg'
      ]
    },
    {
      slug: 'soupe-porc-legumes',
      titre: 'Soupe-repas rustique au porc haché et légumes',
      titreCourt: 'Soupe-repas rustique au porc',
      url: 'recettes/recette-soupe-porc-legumes.html',
      image: 'recettes/soupe-porc-legumes.jpg',
      alt: 'Soupe-repas rustique au porc haché et légumes',
      tag: '1 chaudron • 4 à 6 portions • Congelable',
      meta: 'Prép. 10 min • Cuisson 25 min • Étapes illustrées',
      filtres: ['porc', 'congelable'],
      motsCles: 'soupe porc hache legumes tomates carottes pommes de terre chaudron congelable',
      menuParDefaut: true,
      ingredientsCles: [
        { nom: 'Porc haché', cles: ['porc hache'] },
        { nom: 'Pommes de terre', cles: ['pommes de terre', 'pomme de terre', 'russet'] },
        { nom: 'Carottes', cles: ['carotte'] },
        { nom: 'Oignon jaune', cles: ['oignon'] },
        { nom: 'Ail', cles: ['ail'] },
        { nom: 'Tomates en dés', cles: ['tomates en des', 'tomates italiennes'] },
        { nom: 'Bouillon (poulet ou bœuf)', cles: ['bouillon'] },
        { nom: 'Huile & herbes', cles: ['huile', 'herbes', 'thym', 'origan'] }
      ],
      imagesEtapes: [
        'recettes/soupe-decoupe.jpg',
        'recettes/soupe-etape-1.jpg',
        'recettes/soupe-etape-2.jpg',
        'recettes/soupe-etape-3.jpg',
        'recettes/soupe-etape-4.jpg',
        'recettes/soupe-etape-5.jpg'
      ]
    },
    {
      slug: 'pate-chinois',
      titre: 'Pâté chinois maison (version rustique aux légumes)',
      titreCourt: 'Pâté chinois maison',
      url: 'recettes/recette-pate-chinois.html',
      image: 'recettes/pate-chinois.jpg',
      alt: 'Pâté chinois maison (version rustique aux légumes)',
      tag: 'Plat au four • 4 à 6 portions • Congelable',
      meta: 'Prép. 20 min • Cuisson 25 min • 375 °F',
      filtres: ['boeuf', 'congelable'],
      motsCles: 'pate chinois boeuf hache mais creme grains pommes de terre puree four congelable',
      menuParDefaut: true,
      ingredientsCles: [
        { nom: 'Bœuf haché', cles: ['boeuf hache'] },
        { nom: 'Pommes de terre', cles: ['pommes de terre', 'pomme de terre', 'russet'] },
        { nom: 'Beurre ou margarine', cles: ['beurre', 'margarine'] },
        { nom: 'Lait', cles: ['lait 2', 'lait evapore', 'lait'] },
        { nom: 'Carottes', cles: ['carotte'] },
        { nom: 'Oignon jaune', cles: ['oignon'] },
        { nom: 'Ail', cles: ['ail'] },
        { nom: 'Maïs en crème', cles: ['mais en creme'] },
        { nom: 'Maïs en grains', cles: ['mais en grains'] }
      ],
      imagesEtapes: [
        'recettes/pate-chinois-decoupe.jpg',
        'recettes/pate-chinois-etape-1.jpg',
        'recettes/pate-chinois-etape-2.jpg',
        'recettes/pate-chinois-etape-3.jpg',
        'recettes/pate-chinois-etape-4.jpg',
        'recettes/pate-chinois-etape-5.jpg'
      ]
    },
    {
      slug: 'chili-vegetarien',
      titre: 'Chili végétarien aux deux haricots, maïs et quinoa',
      titreCourt: 'Chili végétarien',
      url: 'recettes/recette-chili-vegetarien.html',
      image: 'recettes/chili-vegetarien.jpg',
      alt: 'Chili végétarien aux deux haricots, maïs et quinoa',
      tag: '🌱 Végétarien • 1 chaudron • Congelable',
      meta: 'Prép. 10 min • Cuisson 30 min • 4 à 6 portions',
      filtres: ['vegetarien', 'congelable'],
      motsCles: 'chili vegetarien vege haricots rouges noirs mais quinoa poivron lime congelable flexitarien',
      menuParDefaut: true,
      ingredientsCles: [
        { nom: 'Haricots rouges', cles: ['haricots rouges', 'haricot rouge'] },
        { nom: 'Haricots noirs', cles: ['haricots noirs', 'haricot noir'] },
        { nom: 'Tomates en dés', cles: ['tomates en des', 'tomates italiennes'] },
        { nom: 'Maïs en grains', cles: ['mais en grains'] },
        { nom: 'Quinoa', cles: ['quinoa'] },
        { nom: 'Oignon jaune', cles: ['oignon'] },
        { nom: 'Carottes', cles: ['carotte'] },
        { nom: 'Poivron rouge', cles: ['poivron'] },
        { nom: 'Ail', cles: ['ail'] },
        { nom: 'Jus de lime', cles: ['lime'] },
        { nom: 'Poudre de chili', cles: ['poudre de chili', 'chili'] },
        { nom: 'Cumin moulu', cles: ['cumin'] }
      ],
      imagesEtapes: [
        'recettes/chili-vegetarien-decoupe.jpg',
        'recettes/chili-vegetarien-etape-1.jpg',
        'recettes/chili-vegetarien-etape-2.jpg',
        'recettes/chili-vegetarien-etape-3.jpg',
        'recettes/chili-vegetarien-etape-4.jpg',
        'recettes/chili-vegetarien-etape-5.jpg'
      ]
    },
    {
      slug: 'gratin-fusilli-boeuf',
      titre: 'Gratin de fusilli au bœuf haché, sauce tomate et fromage',
      titreCourt: 'Gratin de fusilli au bœuf',
      url: 'recettes/recette-gratin-fusilli-boeuf.html',
      image: 'recettes/gratin-fusilli-boeuf.jpg',
      alt: 'Gratin de fusilli au bœuf haché, sauce tomate et fromage',
      tag: 'Plat au four • 6 portions • Congelable',
      meta: 'Prép. 15 min • Cuisson 35 min • 375 °F',
      filtres: ['boeuf', 'congelable'],
      motsCles: 'gratin fusilli pates boeuf hache sauce tomate fromage mozzarella cheddar poivron creme four congelable',
      menuParDefaut: false,
      ingredientsCles: [
        { nom: 'Bœuf haché', cles: ['boeuf hache'] },
        { nom: 'Pâtes courtes', cles: ['pates', 'fusilli', 'penne', 'rigatoni'] },
        { nom: 'Tomates en dés', cles: ['tomates en des', 'tomates italiennes'] },
        { nom: 'Pâte de tomates', cles: ['pate de tomates', 'pate de tomate'] },
        { nom: 'Fromage râpé', cles: ['fromage', 'cheddar', 'mozzarella'] },
        { nom: 'Oignon jaune', cles: ['oignon'] },
        { nom: 'Carottes', cles: ['carotte'] },
        { nom: 'Ail', cles: ['ail'] },
        { nom: 'Herbes & huile', cles: ['herbes', 'origan', 'huile'] }
      ],
      imagesEtapes: [
        'recettes/gratin-fusilli-boeuf-etape-1.jpg',
        'recettes/gratin-fusilli-boeuf-etape-2.jpg',
        'recettes/gratin-fusilli-boeuf-etape-3.jpg',
        'recettes/gratin-fusilli-boeuf-etape-4.jpg',
        'recettes/gratin-fusilli-boeuf-etape-5.jpg',
        'recettes/gratin-fusilli-boeuf-etape-6.jpg'
      ]
    },
    {
      slug: 'poulet-mijote-ail-tomates',
      titre: "Poulet mijoté à l'ail, tomates et légumes d'hiver sur pâtes",
      titreCourt: 'Poulet mijoté ail & tomates',
      url: 'recettes/recette-poulet-mijote-ail-tomates.html',
      image: 'recettes/poulet-mijote-ail-tomates.jpg',
      alt: "Poulet mijoté à l'ail, tomates et légumes d'hiver sur pâtes",
      tag: '1 chaudron • 5 à 6 portions • Congelable',
      meta: 'Prép. 15 min • Cuisson 30 min • Mijoté',
      filtres: ['poulet', 'congelable'],
      motsCles: 'poulet poitrines mijote ail tomates pates carottes cacciatore chaudron congelable',
      menuParDefaut: false,
      ingredientsCles: [
        { nom: 'Poitrines de poulet', cles: ['poitrine de poulet', 'poitrines de poulet', 'haut de cuisse', 'hauts de cuisses', 'poulet entier'] },
        { nom: 'Pâtes', cles: ['pates', 'fusilli', 'penne', 'spaghetti'] },
        { nom: 'Tomates en dés', cles: ['tomates en des', 'tomates italiennes'] },
        { nom: 'Pâte de tomates', cles: ['pate de tomates', 'pate de tomate'] },
        { nom: 'Bouillon de poulet', cles: ['bouillon'] },
        { nom: 'Carottes', cles: ['carotte'] },
        { nom: 'Oignon jaune', cles: ['oignon'] },
        { nom: 'Ail', cles: ['ail'] },
        { nom: 'Thym, origan & paprika', cles: ['thym', 'origan', 'herbes', 'paprika'] }
      ],
      imagesEtapes: []
    },
    {
      slug: 'gratin-pdt-jambon',
      titre: 'Gratin de pommes de terre crémeux au jambon fumé et fromage',
      titreCourt: 'Gratin de patates au jambon',
      url: 'recettes/recette-gratin-pdt-jambon.html',
      image: 'recettes/gratin-pdt-jambon.jpg',
      alt: 'Gratin de pommes de terre crémeux au jambon fumé et fromage',
      tag: 'Plat au four • 4 à 6 portions • Congelable',
      meta: 'Prép. 20 min • Cuisson 55 min • 375 °F',
      filtres: ['porc', 'congelable'],
      motsCles: 'gratin pommes de terre patates jambon fume fromage bechamel lait beurre four congelable',
      menuParDefaut: false,
      ingredientsCles: [
        { nom: 'Jambon fumé', cles: ['jambon'] },
        { nom: 'Pommes de terre', cles: ['pommes de terre', 'pomme de terre', 'russet'] },
        { nom: 'Fromage râpé', cles: ['fromage', 'cheddar', 'mozzarella'] },
        { nom: 'Oignon jaune', cles: ['oignon'] },
        { nom: 'Ail', cles: ['ail'] },
        { nom: 'Beurre', cles: ['beurre', 'margarine'] },
        { nom: 'Farine', cles: ['farine'] },
        { nom: 'Lait (ou lait évaporé)', cles: ['lait 2', 'lait evapore', 'lait'] },
        { nom: 'Moutarde', cles: ['moutarde'] }
      ],
      imagesEtapes: []
    }
  ];

  const DEFAULT_MENU = RECETTES.filter((r) => r.menuParDefaut).map((r) => r.slug);
  const VALID_SLUGS = new Set(RECETTES.map((r) => r.slug));

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  function normalizeText(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/œ/gi, 'oe')
      .replace(/æ/gi, 'ae')
      .toLowerCase()
      .trim();
  }

  function getMenuSlugs() {
    const saved = readJSON(MENU_KEY, null);
    if (!Array.isArray(saved)) return DEFAULT_MENU.slice();
    return saved.filter((s) => VALID_SLUGS.has(s));
  }

  function setMenuSlugs(slugs) {
    const clean = Array.from(new Set((slugs || []).filter((s) => VALID_SLUGS.has(s))));
    const current = getMenuSlugs();
    if (current.length > 0 && clean.length === 0) {
      writeJSON(PREV_MENU_KEY, current);
    }
    writeJSON(MENU_KEY, clean);
    return clean;
  }

  function toggleMenuSlug(slug) {
    if (!VALID_SLUGS.has(slug)) return false;
    const list = getMenuSlugs();
    const idx = list.indexOf(slug);
    let added = false;
    if (idx >= 0) {
      const next = list.filter((s) => s !== slug);
      setMenuSlugs(next);
      added = false;
    } else {
      list.push(slug);
      setMenuSlugs(list);
      added = true;
    }
    return added;
  }

  function restorePreviousMenu() {
    const prev = readJSON(PREV_MENU_KEY, null);
    const toRestore =
      Array.isArray(prev) && prev.some((s) => VALID_SLUGS.has(s))
        ? prev.filter((s) => VALID_SLUGS.has(s))
        : DEFAULT_MENU.slice();
    writeJSON(MENU_KEY, toRestore);
    return toRestore;
  }

  function getCookedMap() {
    const map = readJSON(COOKED_KEY, {});
    return map && typeof map === 'object' ? map : {};
  }

  function setCooked(slug, value) {
    if (!VALID_SLUGS.has(slug)) return false;
    const map = getCookedMap();
    if (value) {
      map[slug] = true;
    } else {
      delete map[slug];
    }
    writeJSON(COOKED_KEY, map);
    return !!value;
  }

  function toggleCooked(slug) {
    const map = getCookedMap();
    return setCooked(slug, !map[slug]);
  }

  function resetCooked() {
    writeJSON(COOKED_KEY, {});
  }

  function getBySlug(slug) {
    return RECETTES.find((r) => r.slug === slug) || null;
  }

  function getAllCacheableUrls(base) {
    const prefix = base || './';
    const urls = [];
    RECETTES.forEach((r) => {
      urls.push(prefix + r.url);
      urls.push(prefix + r.image);
      (r.imagesEtapes || []).forEach((img) => urls.push(prefix + img));
    });
    return urls;
  }

  window.MCM_CATALOGUE = {
    RECETTES,
    MENU_KEY,
    COOKED_KEY,
    normalizeText,
    getMenuSlugs,
    setMenuSlugs,
    toggleMenuSlug,
    restorePreviousMenu,
    getCookedMap,
    setCooked,
    toggleCooked,
    resetCooked,
    getBySlug,
    getAllCacheableUrls
  };
})();

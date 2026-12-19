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
      imagesEtapes: [
        'recettes/chili-vegetarien-decoupe.jpg',
        'recettes/chili-vegetarien-etape-1.jpg',
        'recettes/chili-vegetarien-etape-2.jpg',
        'recettes/chili-vegetarien-etape-3.jpg',
        'recettes/chili-vegetarien-etape-4.jpg',
        'recettes/chili-vegetarien-etape-5.jpg'
      ]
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

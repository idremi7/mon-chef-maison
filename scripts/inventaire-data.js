/* Mon Chef Maison — Mini gestionnaire d'inventaire & moteur de correspondance recettes (compatible file:// et GitHub Pages) */
(function () {
  const STORAGE_KEY = 'mcm_inventaire_state_v1';

  const ZONES = [
    { id: 'congelateur', label: 'Congélateur', badge: '❄️ Congélateur' },
    { id: 'frigo', label: 'Frigo', badge: '🧊 Frigo' },
    { id: 'garde_manger', label: 'Garde-manger', badge: '🥫 Garde-manger' }
  ];

  // Instantané de secours (miroir de data/inventaire.json du 2026-12-28) pour fonctionnement 100 % hors-ligne et file://
  const FALLBACK_DATA = {
    derniere_mise_a_jour: '2026-12-28',
    note_inventaire:
      "Ménage/tri en cours dans le frigo, le congélateur et le garde-manger : toujours vérifier que les ingrédients listés en stock sont bien disponibles et encore bons.",
    consigne_planification: {
      periode_active: '2026-12-17 au 2026-12-31',
      expiration: '2027-01-01',
      contexte: 'Temps des Fêtes de Noël (plusieurs soupers de famille prévus)',
      objectif:
        'Éviter les achats frais périssables pour la semaine immédiate. Cibler le longue conservation / à congeler et écouler les réserves.'
    },
    congelateur: [
      { item: 'Porc haché', quantite: '~500 g (~1,1 lb)', date_achat: '2026-12-13', cout_estime: 6.0, note: "Moitié restante d'un paquet d'1 kg (galette plate)" },
      { item: 'Mélange de légumes surgelés (pois, carottes, maïs, haricots verts)', quantite: '1 sac', note: 'Panier du congélateur coffre' },
      { item: 'Bleuets sauvages surgelés (PC)', quantite: '1 sac', note: 'Panier du congélateur coffre' },
      { item: "Morceaux d'avocat surgelés (PC)", quantite: '1 sac', note: 'Panier du congélateur coffre' },
      { item: 'Sauce à spaghetti maison (mère) ou soupe aux légumes', quantite: '2 contenants ronds', note: 'À confirmer avant utilisation' },
      { item: 'Beurre Selection (454 g)', quantite: '1 brique', date_achat: '2026-12-19', cout_estime: 4.75, note: 'Réserve Super C Portland — congelé pour janvier' },
      { item: 'Pain tranché Les Grains St-Méthode 9 grains entiers (600 g)', quantite: '2 pains', date_achat: '2026-12-19', cout_estime: 8.91, note: 'Super C Portland — congélateur / comptoir' },
      { item: 'Pain aux raisins Sun-Maid', quantite: '1 pain', date_achat: '2026-12-19', cout_estime: 3.99, note: 'Super C Portland — déjeuners / congélateur' }
    ],
    frigo: [
      { item: 'Gratin de fusilli au bœuf (cuisiné maison)', quantite: '~6 portions (frigo / à congeler)', date_achat: '2026-12-28', cout_estime: 19.8, note: '~3,30 $/portion — 3 à 4 jours frigo ou 3 mois congélateur' },
      { item: 'Œufs calibre gros (Sans Nom)', quantite: 'Plateau de 30 œufs', date_achat: '2026-12-28', cout_estime: 10.19, note: 'Maxi Portland (0,34 $/œuf)' },
      { item: 'Fromage Saputo Mozzarellissima', quantite: '~½ bloc (~250 g restants)', date_achat: '2026-12-28', cout_estime: 2.78, note: 'Maxi Portland — moitié restante après le gratin de fusilli (scellé ou râpé au congélateur)' },
      { item: 'Crème 15 % à cuisson Québon', quantite: '~390 ml restants (entamée)', date_achat: '2026-12-28', cout_estime: 2.86, note: 'Maxi Portland — version à cuisson confirmée' },
      { item: 'Yogourt classique Liberté (vanille)', quantite: '1 pot (650 g)', date_achat: '2026-12-28', cout_estime: 3.33, note: 'Maxi Portland' },
      { item: 'Poivrons doux rouges', quantite: '1 poivron (~275 g)', date_achat: '2026-12-28', cout_estime: 3.63, note: 'Super C Portland — réservé pour le chili végétarien' },
      { item: 'Pommes (Délices du Marché)', quantite: '1 sac', date_achat: '2026-12-28', cout_estime: 4.19, note: 'Maxi Portland' },
      { item: 'Mandarines (Délices du Marché)', quantite: '1 sac / boîte', date_achat: '2026-12-28', cout_estime: 3.99, note: 'Maxi Portland' },
      { item: 'Carottes', quantite: 'Restes sac 3 lb', date_achat: '2026-12-13' },
      { item: 'Beurre', quantite: '1 brique entamée', date_achat: '2026-12-13', note: 'Porte du frigo' },
      { item: 'Margarine Becel Original', quantite: '1 contenant', date_achat: '2026-12-13' },
      { item: 'Lait 2 % (Natrel)', quantite: 'En stock', date_achat: '2026-12-13', note: 'Vérifié bon le 2026-12-28' },
      { item: "Mayonnaise Hellmann's", quantite: '1 pot' },
      { item: "Sirop d'érable (cruche)", quantite: '1 cruche entamée' },
      { item: 'Vinaigrette Kraft', quantite: '1 bouteille (+ 1 autre)' },
      { item: 'Jus de citron', quantite: '1 bouteille' },
      { item: 'Jus de lime', quantite: '1 bouteille' },
      { item: 'Moutarde jaune préparée', quantite: '1 bouteille' }
    ],
    garde_manger: [
      { item: 'Pommes de terre Russet', quantite: 'Restes sac 10 lb', date_achat: '2026-12-13' },
      { item: 'Oignons jaunes', quantite: '1 filet (~5 à 7 oignons)' },
      { item: 'Ail', quantite: 'Restes paquet 90 g', date_achat: '2026-12-13' },
      { item: "Huile d'olive extra vierge", quantite: '1 bouteille', date_achat: '2026-12-13' },
      { item: 'Huile végétale / canola', quantite: '1 bouteille' },
      { item: 'Tomates italiennes en dés', quantite: '1 grosse boîte (796 ml)' },
      { item: 'Pâte de tomate Sans Nom (156 ml)', quantite: '1 boîte (156 ml)', date_achat: '2026-12-28', cout_estime: 1.29, note: 'Maxi Portland — restante pour chili végé ou poulet mijoté' },
      { item: "Boisson d'avoine non sucrée Silk", quantite: '1 contenant aseptique', date_achat: '2026-12-28', cout_estime: 3.0, note: 'Maxi Portland — réfrigérer après ouverture' },
      { item: 'Bananes', quantite: '1,10 kg', date_achat: '2026-12-28', cout_estime: 1.91, note: 'Comptoir — Maxi Portland' },
      { item: 'Mangue rouge', quantite: '1 unité', date_achat: '2026-12-28', cout_estime: 1.0, note: 'Comptoir / frigo — Maxi Portland' },
      { item: 'Maïs en crème (Sans nom)', quantite: '1 boîte' },
      { item: 'Maïs en grains / croquant (Sans nom)', quantite: '2 boîtes' },
      { item: 'Petits pois en conserve (Sans nom)', quantite: '1 boîte' },
      { item: 'Haricots rouges Unico', quantite: '1 boîte (540 ml)' },
      { item: 'Haricots noirs (Menu Bleu)', quantite: '1 boîte (540 ml)' },
      { item: 'Soupe aux tomates Aylmer', quantite: '6 boîtes' },
      { item: "Soupe condensée Campbell's", quantite: '2 boîtes' },
      { item: 'Soupe aux pois Habitant', quantite: '1 grosse boîte (796 ml)' },
      { item: 'Lait évaporé Carnation', quantite: '1 boîte' },
      { item: 'Thon en conserve', quantite: '1 petite boîte' },
      { item: 'Pâtes fusilli (Sans nom)', quantite: '~525 g restants (sac 900 g entamé)' },
      { item: 'Pâtes alimentaires Selection', quantite: '3 sacs (900 g ch.)', date_achat: '2026-12-19', cout_estime: 5.0, note: 'Super C Portland' },
      { item: 'Lait de coco Lucky Koi (400 ml)', quantite: '2 boîtes', date_achat: '2026-12-19', cout_estime: 1.98, note: 'Super C Portland' },
      { item: 'Quinoa biologique', quantite: '1 grand sac (2,04 kg, entamé)' },
      { item: 'Grains / légumineuses sèches Clic', quantite: '2 sacs', note: 'Variétés à préciser' },
      { item: 'Chapelure nature Pastene', quantite: '1 contenant' },
      { item: 'Farine tout usage Five Roses', quantite: '1 sac entamé' },
      { item: 'Levure alimentaire en flocons', quantite: '1 grand sac' },
      { item: 'Fécule de maïs', quantite: '1 boîte' },
      { item: "Bouillon de poulet en poudre (Loney's)", quantite: '~½ pot (400 g)' },
      { item: 'Herbes séchées (thym, origan, italien)', quantite: 'En stock' },
      { item: 'Paprika', quantite: 'En stock' },
      { item: 'Poudre de chili', quantite: 'En stock' },
      { item: 'Cumin moulu', quantite: 'En stock' },
      { item: "Poudre d'ail", quantite: 'En stock' },
      { item: 'Sel et poivre', quantite: 'En stock' }
    ]
  };

  function normalizeText(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/œ/gi, 'oe')
      .replace(/æ/gi, 'ae')
      .toLowerCase()
      .trim();
  }

  function hydrateFromRaw(raw) {
    const data = raw || FALLBACK_DATA;
    const items = [];
    let counter = 1;
    ZONES.forEach((z) => {
      const list = Array.isArray(data[z.id]) ? data[z.id] : [];
      list.forEach((entry) => {
        items.push({
          id: `inv_${counter++}`,
          zone: z.id,
          item: entry.item || '',
          quantite: entry.quantite || 'En stock',
          date_achat: entry.date_achat || '',
          cout_estime: typeof entry.cout_estime === 'number' ? entry.cout_estime : null,
          note: entry.note || '',
          enStock: entry.enStock !== false,
          custom: !!entry.custom
        });
      });
    });
    return {
      derniere_mise_a_jour: data.derniere_mise_a_jour || FALLBACK_DATA.derniere_mise_a_jour,
      note_inventaire: data.note_inventaire || '',
      consigne_planification: data.consigne_planification || null,
      items
    };
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.items)) return parsed;
      }
    } catch {}
    return hydrateFromRaw(FALLBACK_DATA);
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    return state;
  }

  async function syncFromJsonIfNeeded(base) {
    const current = loadState();
    const hasSaved = (() => {
      try {
        return localStorage.getItem(STORAGE_KEY) !== null;
      } catch {
        return false;
      }
    })();

    if (hasSaved || location.protocol === 'file:') {
      return current;
    }

    try {
      const res = await fetch(`${base || '../'}data/inventaire.json`, { cache: 'no-cache' });
      if (res.ok) {
        const json = await res.json();
        return saveState(hydrateFromRaw(json));
      }
    } catch {}
    return current;
  }

  async function resetFromSource(base) {
    if (location.protocol !== 'file:') {
      try {
        const res = await fetch(`${base || '../'}data/inventaire.json`, { cache: 'no-cache' });
        if (res.ok) {
          const json = await res.json();
          return saveState(hydrateFromRaw(json));
        }
      } catch {}
    }
    const fresh = hydrateFromRaw(FALLBACK_DATA);
    return saveState(fresh);
  }

  function evaluateRecipe(recipe, state) {
    const inv = state || loadState();
    const activeItems = (inv.items || []).filter((it) => it.enStock !== false);
    const indexed = activeItems.map((it) => ({
      zone: it.zone,
      item: it.item,
      haystack: normalizeText(`${it.item} ${it.note || ''}`)
    }));

    const required = Array.isArray(recipe.ingredientsCles) ? recipe.ingredientsCles : [];
    const enStock = [];
    const manquants = [];

    required.forEach((req) => {
      const keys = (req.cles || [req.nom]).map(normalizeText);
      const found = indexed.find((entry) => keys.some((k) => entry.haystack.includes(k)));
      if (found) {
        enStock.push({ nom: req.nom, zone: found.zone, source: found.item });
      } else {
        manquants.push(req.nom);
      }
    });

    const total = required.length;
    const count = enStock.length;
    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
    let statut = 'manque';
    if (manquants.length === 0) statut = 'prete';
    else if (manquants.length <= 2) statut = 'presque';

    return {
      recipe,
      total,
      count,
      pct,
      enStock,
      manquants,
      statut
    };
  }

  function evaluateAllRecipes(state) {
    const cat = window.MCM_CATALOGUE;
    if (!cat || !Array.isArray(cat.RECETTES)) return [];
    const inv = state || loadState();
    return cat.RECETTES.map((r) => evaluateRecipe(r, inv)).sort((a, b) => {
      if (a.manquants.length !== b.manquants.length) return a.manquants.length - b.manquants.length;
      return b.pct - a.pct;
    });
  }

  function buildExportJson(state) {
    const inv = state || loadState();
    const out = {
      derniere_mise_a_jour: new Date().toISOString().slice(0, 10),
      note_inventaire: inv.note_inventaire || FALLBACK_DATA.note_inventaire,
      consigne_planification: inv.consigne_planification || FALLBACK_DATA.consigne_planification,
      congelateur: [],
      frigo: [],
      garde_manger: []
    };
    (inv.items || [])
      .filter((it) => it.enStock !== false)
      .forEach((it) => {
        const row = { item: it.item, quantite: it.quantite || 'En stock' };
        if (it.date_achat) row.date_achat = it.date_achat;
        if (typeof it.cout_estime === 'number' && Number.isFinite(it.cout_estime)) {
          row.cout_estime = Math.round(it.cout_estime * 100) / 100;
        }
        if (it.note) row.note = it.note;
        if (out[it.zone]) out[it.zone].push(row);
      });
    return JSON.stringify(out, null, 2);
  }

  window.MCM_INVENTAIRE = {
    STORAGE_KEY,
    ZONES,
    normalizeText,
    loadState,
    saveState,
    syncFromJsonIfNeeded,
    resetFromSource,
    evaluateRecipe,
    evaluateAllRecipes,
    buildExportJson
  };
})();

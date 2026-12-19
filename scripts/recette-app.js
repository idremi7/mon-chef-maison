/* Mon Chef Maison — Mode cuisine étape par étape (EN OPTION) & ingrédients cochables à l'écran */
(function () {
  function getSlug() {
    const m = location.pathname.match(/recette-([a-z0-9-]+)\.html/i);
    return m ? m[1].toLowerCase() : 'recette';
  }

  const slug = getSlug();
  const ING_KEY = `mcm_ing_${slug}`;

  function loadIngState() {
    try {
      return JSON.parse(localStorage.getItem(ING_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function saveIngState(state) {
    try {
      localStorage.setItem(ING_KEY, JSON.stringify(state));
    } catch {}
  }

  // Extraction des ingrédients (supporte liste plate sans subhead ET listes groupées par <h3 class="subhead">)
  function extractIngredientsAndEnhance() {
    const recto = document.querySelector('.sheet-recto');
    if (!recto) return [];

    const state = loadIngState();
    const groups = [];
    const ingLists = Array.from(recto.querySelectorAll('ul.ingredients'));
    let globalIdx = 0;

    ingLists.forEach((ul) => {
      let heading = '';
      const prev = ul.previousElementSibling;
      if (prev && prev.tagName === 'H3') {
        heading = prev.textContent.trim();
      }
      const items = [];
      Array.from(ul.querySelectorAll('li')).forEach((li) => {
        const idx = globalIdx++;
        const html = li.innerHTML;
        const checked = !!state[idx];
        items.push({ idx, html });

        // Amélioration accessible à l'écran (redevient ☐ vierge à l'impression via @media screen)
        li.classList.add('ing-interactive');
        li.innerHTML = '';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ing-toggle';
        btn.dataset.ingIdx = String(idx);
        btn.setAttribute('aria-pressed', checked ? 'true' : 'false');
        btn.innerHTML = `<span class="ing-box" aria-hidden="true">${checked ? '☑' : '☐'}</span><span class="ing-label">${html}</span>`;
        btn.addEventListener('click', () => toggleIngredient(idx));
        li.appendChild(btn);
      });
      groups.push({ heading, items });
    });

    return groups;
  }

  function syncIngredientButtons() {
    const state = loadIngState();
    document.querySelectorAll('.ing-toggle[data-ing-idx]').forEach((btn) => {
      const idx = btn.dataset.ingIdx;
      const checked = !!state[idx];
      btn.setAttribute('aria-pressed', checked ? 'true' : 'false');
      const box = btn.querySelector('.ing-box');
      if (box) box.textContent = checked ? '☑' : '☐';
    });
  }

  function toggleIngredient(idx) {
    const state = loadIngState();
    state[idx] = !state[idx];
    saveIngState(state);
    syncIngredientButtons();
  }

  function extractSteps() {
    return Array.from(document.querySelectorAll('.steps-grid .step-card')).map((card, i) => {
      const numEl = card.querySelector('.step-num');
      const titleEl = card.querySelector('.step-head h3');
      const imgEl = card.querySelector('.step-illus img');
      const svgEl = card.querySelector('.step-illus svg');
      const textEl = card.querySelector('.step-text');
      return {
        num: numEl ? numEl.textContent.trim() : String(i + 1),
        title: titleEl ? titleEl.textContent.trim() : `Étape ${i + 1}`,
        imgSrc: imgEl ? imgEl.getAttribute('src') : null,
        imgAlt: imgEl ? imgEl.getAttribute('alt') || '' : '',
        svgHtml: !imgEl && svgEl ? svgEl.outerHTML : null,
        textHtml: textEl ? textEl.innerHTML : '',
        textPlain: textEl ? textEl.textContent.trim() : ''
      };
    });
  }

  function init() {
    const toolbar = document.querySelector('.toolbar');
    const titleEl = document.querySelector('.sheet-recto header h1');
    const recipeTitle = titleEl ? titleEl.textContent.trim() : document.title;
    const ingredientGroups = extractIngredientsAndEnhance();
    const steps = extractSteps();

    if (!toolbar || steps.length === 0) return;

    // Réorganiser la barre d'outils : Retour au carnet + Mode cuisine (optionnel) + Imprimer
    const printBtn = toolbar.querySelector('.btn-print');
    const noteEl = toolbar.querySelector('.toolbar-note');

    const leftWrap = document.createElement('div');
    leftWrap.className = 'toolbar-left';

    const backLink = document.createElement('a');
    backLink.className = 'btn-back-app';
    backLink.href = '../recettes.html';
    backLink.textContent = '← Recettes';
    leftWrap.appendChild(backLink);
    if (noteEl) leftWrap.appendChild(noteEl);

    const rightWrap = document.createElement('div');
    rightWrap.className = 'toolbar-right';

    const cookBtn = document.createElement('button');
    cookBtn.type = 'button';
    cookBtn.className = 'btn-cook-mode';
    cookBtn.innerHTML = '👨‍🍳 Mode cuisine';
    rightWrap.appendChild(cookBtn);

    if (printBtn) rightWrap.appendChild(printBtn);

    toolbar.innerHTML = '';
    toolbar.appendChild(leftWrap);
    toolbar.appendChild(rightWrap);

    // Construire le <dialog> natif Mode cuisine (strictement optionnel, épuré sans chrono)
    const dialog = document.createElement('dialog');
    dialog.className = 'cook-dialog';
    dialog.setAttribute('aria-labelledby', 'cook-dialog-title');

    dialog.innerHTML = `
      <div class="cook-header">
        <div class="cook-header-info">
          <div class="cook-step-counter" id="cook-step-counter"></div>
          <h1 class="cook-recipe-title" id="cook-dialog-title"></h1>
        </div>
        <div class="cook-header-actions">
          <button type="button" class="cook-icon-btn" id="cook-ing-btn" aria-expanded="false">Ingrédients</button>
          <button type="button" class="cook-icon-btn" id="cook-close-btn" aria-label="Quitter le mode cuisine">✕ Quitter</button>
        </div>
      </div>
      <div class="cook-progress-track" aria-hidden="true">
        <div class="cook-progress-fill" id="cook-progress-fill"></div>
      </div>
      <div class="cook-body" id="cook-body">
        <div class="cook-ingredients-drawer" id="cook-ingredients-drawer" hidden>
          <h2>Ingrédients</h2>
          <div id="cook-ingredients-content"></div>
        </div>
        <div class="cook-stage">
          <div class="cook-media" id="cook-media"></div>
          <div class="cook-content">
            <h2 class="cook-step-title">
              <span class="cook-step-badge" id="cook-step-badge"></span>
              <span id="cook-step-heading"></span>
            </h2>
            <p class="cook-step-text" id="cook-step-text"></p>
          </div>
        </div>
        <div class="cook-wake-note" id="cook-wake-note" hidden>Écran maintenu actif pendant la cuisson</div>
      </div>
      <div class="cook-footer">
        <button type="button" class="cook-nav-btn" id="cook-prev-btn">‹ Précédent</button>
        <button type="button" class="cook-nav-btn primary" id="cook-next-btn">Suivant ›</button>
      </div>
    `;

    document.body.appendChild(dialog);
    dialog.querySelector('#cook-dialog-title').textContent = recipeTitle;

    // Peupler le tiroir ingrédients (synchronisé avec le recto)
    const ingContainer = dialog.querySelector('#cook-ingredients-content');
    const ingState = loadIngState();
    ingredientGroups.forEach((group) => {
      if (group.heading) {
        const h3 = document.createElement('h3');
        h3.textContent = group.heading;
        ingContainer.appendChild(h3);
      }
      const ul = document.createElement('ul');
      ul.className = 'cook-ingredients-list';
      group.items.forEach((item) => {
        const li = document.createElement('li');
        const checked = !!ingState[item.idx];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ing-toggle';
        btn.dataset.ingIdx = String(item.idx);
        btn.setAttribute('aria-pressed', checked ? 'true' : 'false');
        btn.innerHTML = `<span class="ing-box" aria-hidden="true">${checked ? '☑' : '☐'}</span><span class="ing-label">${item.html}</span>`;
        btn.addEventListener('click', () => toggleIngredient(item.idx));
        li.appendChild(btn);
        ul.appendChild(li);
      });
      ingContainer.appendChild(ul);
    });

    const counterEl = dialog.querySelector('#cook-step-counter');
    const fillEl = dialog.querySelector('#cook-progress-fill');
    const mediaEl = dialog.querySelector('#cook-media');
    const badgeEl = dialog.querySelector('#cook-step-badge');
    const headingEl = dialog.querySelector('#cook-step-heading');
    const textEl = dialog.querySelector('#cook-step-text');
    const prevBtn = dialog.querySelector('#cook-prev-btn');
    const nextBtn = dialog.querySelector('#cook-next-btn');
    const closeBtn = dialog.querySelector('#cook-close-btn');
    const ingBtn = dialog.querySelector('#cook-ing-btn');
    const ingDrawer = dialog.querySelector('#cook-ingredients-drawer');
    const wakeNote = dialog.querySelector('#cook-wake-note');
    const cookBody = dialog.querySelector('#cook-body');

    let currentStep = 0;
    let wakeLock = null;

    async function requestWakeLock() {
      if (!('wakeLock' in navigator)) return;
      try {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeNote.hidden = false;
        wakeLock.addEventListener('release', () => {
          wakeNote.hidden = true;
        });
      } catch {
        wakeNote.hidden = true;
      }
    }

    function releaseWakeLock() {
      if (wakeLock) {
        wakeLock.release().catch(() => {});
        wakeLock = null;
      }
      wakeNote.hidden = true;
    }

    function renderStep() {
      const s = steps[currentStep];
      counterEl.textContent = `Étape ${currentStep + 1} sur ${steps.length}`;
      fillEl.style.width = `${((currentStep + 1) / steps.length) * 100}%`;
      badgeEl.textContent = s.num;
      headingEl.textContent = s.title;
      textEl.innerHTML = s.textHtml;

      mediaEl.innerHTML = '';
      if (s.imgSrc) {
        const img = document.createElement('img');
        img.src = s.imgSrc;
        img.alt = s.imgAlt;
        mediaEl.appendChild(img);
        mediaEl.hidden = false;
      } else if (s.svgHtml) {
        mediaEl.innerHTML = s.svgHtml;
        mediaEl.hidden = false;
      } else {
        mediaEl.hidden = true;
      }

      prevBtn.disabled = currentStep === 0;
      const isLast = currentStep === steps.length - 1;
      if (isLast) {
        nextBtn.textContent = '✓ Terminé — Marquer cuisinée';
        nextBtn.className = 'cook-nav-btn finish';
      } else {
        nextBtn.textContent = 'Suivant ›';
        nextBtn.className = 'cook-nav-btn primary';
      }

      cookBody.scrollTop = 0;
    }

    cookBtn.addEventListener('click', () => {
      currentStep = 0;
      ingDrawer.hidden = true;
      ingBtn.setAttribute('aria-expanded', 'false');
      syncIngredientButtons();
      renderStep();
      dialog.showModal();
      requestWakeLock();
    });

    closeBtn.addEventListener('click', () => dialog.close());

    dialog.addEventListener('close', () => {
      releaseWakeLock();
      dialog.returnValue = '';
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && dialog.open) {
        requestWakeLock();
      }
    });

    ingBtn.addEventListener('click', () => {
      const opening = ingDrawer.hidden;
      ingDrawer.hidden = !opening;
      ingBtn.setAttribute('aria-expanded', opening ? 'true' : 'false');
      if (opening) syncIngredientButtons();
    });

    prevBtn.addEventListener('click', () => {
      if (currentStep > 0) {
        currentStep -= 1;
        renderStep();
      }
    });

    nextBtn.addEventListener('click', () => {
      if (currentStep < steps.length - 1) {
        currentStep += 1;
        renderStep();
      } else {
        if (window.MCM_CATALOGUE) {
          window.MCM_CATALOGUE.setCooked(slug, true);
        }
        dialog.close();
        if (window.MCM_UI) {
          window.MCM_UI.showToast('Recette marquée cuisinée ✓', 'Menu semaine', '../index.html');
        }
      }
    });

    // Flèches clavier ← / → dans Mode cuisine
    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' && currentStep < steps.length - 1) {
        currentStep += 1;
        renderStep();
      } else if (e.key === 'ArrowLeft' && currentStep > 0) {
        currentStep -= 1;
        renderStep();
      }
    });

    // Swipe tactile prudent (ignore les 24 px des bords latéraux pour ne pas gêner iOS Safari)
    let touchStartX = null;
    let touchStartY = null;
    cookBody.addEventListener('touchstart', (e) => {
      const t = e.changedTouches[0];
      if (!t || t.clientX < 24 || t.clientX > window.innerWidth - 24) {
        touchStartX = null;
        return;
      }
      touchStartX = t.clientX;
      touchStartY = t.clientY;
    }, { passive: true });

    cookBody.addEventListener('touchend', (e) => {
      if (touchStartX === null) return;
      const t = e.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      touchStartX = null;
      if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0 && currentStep < steps.length - 1) {
          currentStep += 1;
          renderStep();
        } else if (dx > 0 && currentStep > 0) {
          currentStep -= 1;
          renderStep();
        }
      }
    }, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* Mon Chef Maison — Fondation PWA, barre d'onglets adaptative & helpers UI */
(function () {
  const scriptEl = document.currentScript;
  const base = (scriptEl && scriptEl.dataset.base) || './';
  const activeTab = (scriptEl && scriptEl.dataset.active) || 'accueil';
  const BADGE_KEY = 'mcm_epicerie_active_remaining';

  function getRemainingCount() {
    try {
      const val = parseInt(localStorage.getItem(BADGE_KEY) || '0', 10);
      return Number.isFinite(val) && val > 0 ? val : 0;
    } catch {
      return 0;
    }
  }

  function setRemainingCount(count) {
    try {
      localStorage.setItem(BADGE_KEY, String(Math.max(0, count)));
    } catch {}
    updateGroceryBadge();
  }

  function updateGroceryBadge() {
    const badge = document.getElementById('app-nav-epicerie-badge');
    if (!badge) return;
    const count = getRemainingCount();
    if (count > 0) {
      badge.textContent = String(count);
      badge.hidden = false;
      badge.setAttribute('aria-label', `${count} articles restants`);
    } else {
      badge.hidden = true;
    }
  }

  // Enregistrement du Service Worker uniquement en contexte sécurisé (HTTPS / localhost)
  if (
    'serviceWorker' in navigator &&
    (location.protocol === 'https:' ||
      location.hostname === 'localhost' ||
      location.hostname === '127.0.0.1')
  ) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register(`${base}sw.js`, { scope: base }).catch(() => {});
    });
  }

  // Injection de la barre de navigation 4 onglets (icônes SVG monochromes style encre)
  function injectNavigation() {
    if (document.querySelector('.app-nav')) return;

    const tabs = [
      {
        id: 'accueil',
        label: 'Accueil',
        href: `${base}index.html`,
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-6h5v6"/></svg>'
      },
      {
        id: 'recettes',
        label: 'Recettes',
        href: `${base}recettes.html`,
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/><path d="M8.5 7.5h7"/><path d="M8.5 11h5"/></svg>'
      },
      {
        id: 'epicerie',
        label: 'Épicerie',
        href: `${base}listes/liste-epicerie.html`,
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2.5l2.2 11h10.8l2-8H6.5"/></svg>',
        hasBadge: true
      },
      {
        id: 'stock',
        label: 'Stock',
        href: `${base}listes/inventaire.html`,
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z"/><path d="M12 12 4 7.5"/><path d="M12 12l8-4.5"/><path d="M12 12v9"/></svg>'
      },
      {
        id: 'prep',
        label: 'Prep',
        href: `${base}listes/plan-prep.html`,
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4"/><path d="M8.5 10h7"/><path d="M8.5 14h7"/><path d="M8.5 18h4"/></svg>'
      }
    ];

    const nav = document.createElement('nav');
    nav.className = 'app-nav';
    nav.setAttribute('aria-label', 'Navigation principale');

    const linksHtml = tabs
      .map((t) => {
        const current = t.id === activeTab ? ' aria-current="page"' : '';
        const badgeHtml = t.hasBadge
          ? '<span class="app-nav-badge" id="app-nav-epicerie-badge" hidden></span>'
          : '';
        return `<li><a class="app-nav-link" href="${t.href}"${current}>${t.icon}<span>${t.label}</span>${badgeHtml}</a></li>`;
      })
      .join('');

    nav.innerHTML = `
      <div class="app-nav-inner">
        <a class="app-brand" href="${base}index.html">
          <span class="app-brand-dot" aria-hidden="true"></span>
          <span>Mon Chef Maison</span>
        </a>
        <ul class="app-nav-list">${linksHtml}</ul>
      </div>
    `;

    document.body.prepend(nav);
    document.body.classList.add('has-app-nav');
    updateGroceryBadge();
  }

  // Toast non bloquant partagé
  let toastTimer = null;
  function showToast(message, actionLabel, actionHref) {
    let el = document.getElementById('mcm-app-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'mcm-app-toast';
      el.className = 'app-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.innerHTML = '';
    const span = document.createElement('span');
    span.textContent = message;
    el.appendChild(span);

    if (actionLabel && actionHref) {
      const a = document.createElement('a');
      a.textContent = actionLabel;
      a.href = actionHref;
      el.appendChild(a);
    }

    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2800);
  }

  // Dialogue de confirmation natif (<dialog> + <form method="dialog">, autofocus sur Annuler)
  function confirmDialog({ title, message, confirmLabel = 'Confirmer', cancelLabel = 'Annuler' }) {
    return new Promise((resolve) => {
      let dlg = document.getElementById('mcm-confirm-dialog');
      if (!dlg) {
        dlg = document.createElement('dialog');
        dlg.id = 'mcm-confirm-dialog';
        dlg.className = 'confirm-dialog';
        dlg.setAttribute('aria-labelledby', 'mcm-confirm-title');
        document.body.appendChild(dlg);
      }

      dlg.innerHTML = `
        <div class="confirm-body">
          <h2 id="mcm-confirm-title"></h2>
          <p id="mcm-confirm-msg"></p>
          <form method="dialog" class="confirm-actions">
            <button type="submit" value="cancel" class="btn-app-secondary" autofocus></button>
            <button type="submit" value="confirm" class="btn-app-primary"></button>
          </form>
        </div>
      `;
      dlg.querySelector('#mcm-confirm-title').textContent = title;
      dlg.querySelector('#mcm-confirm-msg').textContent = message;
      dlg.querySelector('button[value="cancel"]').textContent = cancelLabel;
      dlg.querySelector('button[value="confirm"]').textContent = confirmLabel;

      const onClose = () => {
        const result = dlg.returnValue === 'confirm';
        dlg.returnValue = '';
        dlg.removeEventListener('close', onClose);
        resolve(result);
      };
      dlg.addEventListener('close', onClose);
      dlg.showModal();
    });
  }

  // Synchronisation automatique de la liste d'épicerie (active ou en attente)
  function enhanceGroceryPage() {
    if (activeTab !== 'epicerie') return;
    const isMainGrocery = /liste-epicerie\.html$/i.test(location.pathname);
    if (!isMainGrocery) return;

    const checkboxes = Array.from(document.querySelectorAll('input[type="checkbox"][data-id]'));
    if (checkboxes.length === 0) {
      // État « Aucune liste d'épicerie en attente »
      setRemainingCount(0);
      return;
    }

    const syncCount = () => {
      const remaining = checkboxes.filter((cb) => !cb.checked).length;
      setRemainingCount(remaining);
    };
    checkboxes.forEach((cb) => cb.addEventListener('change', syncCount));
    syncCount();

    // Sécuriser #btn-reset contre un clic accidentel en magasin
    const resetBtn = document.getElementById('btn-reset');
    if (resetBtn && !resetBtn.dataset.secured) {
      resetBtn.dataset.secured = 'true';
      resetBtn.addEventListener(
        'click',
        (e) => {
          if (resetBtn.dataset.confirmed === 'true') {
            resetBtn.dataset.confirmed = '';
            setTimeout(syncCount, 0);
            return;
          }
          e.preventDefault();
          e.stopImmediatePropagation();
          confirmDialog({
            title: 'Réinitialiser la liste ?',
            message: 'Toutes les cases cochées de votre liste d\'épicerie seront décochées.',
            confirmLabel: 'Réinitialiser',
            cancelLabel: 'Annuler'
          }).then((ok) => {
            if (ok) {
              resetBtn.dataset.confirmed = 'true';
              resetBtn.click();
            }
          });
        },
        true
      );
    }
  }

  window.MCM_UI = {
    base,
    activeTab,
    showToast,
    confirmDialog,
    updateGroceryBadge,
    setRemainingCount
  };

  function init() {
    injectNavigation();
    enhanceGroceryPage();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.addEventListener('pageshow', updateGroceryBadge);
  window.addEventListener('storage', (e) => {
    if (e.key === BADGE_KEY) updateGroceryBadge();
  });
})();

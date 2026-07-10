/**
 * Percorsi Natura Calabria
 * Rendering percorsi, selezione provincia, filtri per zona, ricerca testuale e dark mode.
 */
(function () {
  const STORAGE_KEY = 'percorsi-calabria-theme';
  const html = document.documentElement;

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    html.setAttribute('data-theme', 'dark');
  }

  let activeProvincia = Object.keys(PROVINCE).find((key) => PROVINCE[key].stato === 'attivo') || Object.keys(PROVINCE)[0];
  let activeZone = 'tutti';
  let activeActivity = 'tutte';
  let searchTerm = '';

  function trailCard(trail) {
    const activityChips = trail.attivita
      .map((a) => `<span class="trail-activity-badge">${ACTIVITY_LABELS[a]}</span>`)
      .join('');

    return `
      <article class="trail-card">
        <div class="trail-card__header">
          <span class="trail-card__icon">${trail.icona}</span>
          <span class="trail-card__zone">${ZONE_LABELS[trail.zona]}</span>
        </div>
        <div class="trail-card__body">
          <h3 class="trail-card__title">${trail.nome}</h3>
          <p class="trail-card__area">📍 ${trail.area}</p>
          <div class="trail-card__meta">
            <span class="trail-meta-badge">🥾 ${trail.difficolta}</span>
            <span class="trail-meta-badge">📏 ${trail.lunghezza}</span>
            <span class="trail-meta-badge">⏱️ ${trail.durata}</span>
          </div>
          <p class="trail-card__desc">${trail.descrizione}</p>
          <div class="trail-card__activities">${activityChips}</div>
        </div>
      </article>
    `;
  }

  function renderProvinceTabs() {
    const container = document.getElementById('provinceTabs');
    container.innerHTML = Object.keys(PROVINCE)
      .map((key) => {
        const provincia = PROVINCE[key];
        const count = TRAILS.filter((t) => t.provincia === key).length;
        const badge = provincia.stato === 'in-arrivo' ? '<span class="province-tab__badge">in arrivo</span>' : `<span class="province-tab__count">${count}</span>`;
        return `<button type="button" class="province-tab${key === activeProvincia ? ' province-tab--active' : ''}" data-provincia="${key}">${provincia.label}${badge}</button>`;
      })
      .join('');

    container.querySelectorAll('.province-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeProvincia = btn.dataset.provincia;
        renderProvinceTabs();
        renderFilters();
        renderTrails();
      });
    });
  }

  function renderFilters() {
    const container = document.getElementById('filterButtons');
    container.innerHTML = Object.keys(ZONE_LABELS)
      .map(
        (zone) =>
          `<button type="button" class="filter-btn${zone === activeZone ? ' filter-btn--active' : ''}" data-zone="${zone}">${ZONE_LABELS[zone]}</button>`
      )
      .join('');

    container.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeZone = btn.dataset.zone;
        renderFilters();
        renderTrails();
      });
    });
  }

  function renderActivityFilters() {
    const container = document.getElementById('activityButtons');
    container.innerHTML = Object.keys(ACTIVITY_LABELS)
      .map(
        (activity) =>
          `<button type="button" class="filter-btn${activity === activeActivity ? ' filter-btn--active' : ''}" data-activity="${activity}">${ACTIVITY_LABELS[activity]}</button>`
      )
      .join('');

    container.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeActivity = btn.dataset.activity;
        renderActivityFilters();
        renderTrails();
      });
    });
  }

  function renderTrails() {
    const grid = document.getElementById('trailsGrid');
    const noResults = document.getElementById('noResults');
    const comingSoon = document.getElementById('comingSoon');
    const term = searchTerm.trim().toLowerCase();

    if (PROVINCE[activeProvincia].stato === 'in-arrivo') {
      grid.innerHTML = '';
      noResults.hidden = true;
      comingSoon.hidden = false;
      return;
    }

    const filtered = TRAILS.filter((trail) => {
      const matchesProvincia = trail.provincia === activeProvincia;
      const matchesZone = activeZone === 'tutti' || trail.zona === activeZone;
      const matchesActivity = activeActivity === 'tutte' || trail.attivita.includes(activeActivity);
      const matchesSearch =
        !term ||
        trail.nome.toLowerCase().includes(term) ||
        trail.area.toLowerCase().includes(term);
      return matchesProvincia && matchesZone && matchesActivity && matchesSearch;
    });

    grid.innerHTML = filtered.map(trailCard).join('');
    comingSoon.hidden = true;
    noResults.hidden = filtered.length !== 0;
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderProvinceTabs();
    renderFilters();
    renderActivityFilters();
    renderTrails();

    document.getElementById('searchInput').addEventListener('input', (e) => {
      searchTerm = e.target.value;
      renderTrails();
    });

    const toggleBtn = document.getElementById('darkModeToggle');
    if (!toggleBtn) return;

    function getCurrentTheme() {
      return html.getAttribute('data-theme') || 'light';
    }

    function setTheme(theme) {
      html.setAttribute('data-theme', theme);
      localStorage.setItem(STORAGE_KEY, theme);
      toggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Attiva modalità chiara' : 'Attiva modalità scura'
      );
    }

    toggleBtn.addEventListener('click', function () {
      const newTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    });

    window
      .matchMedia('(prefers-color-scheme: dark)')
      .addEventListener('change', function (e) {
        if (!localStorage.getItem(STORAGE_KEY)) {
          setTheme(e.matches ? 'dark' : 'light');
        }
      });

    toggleBtn.setAttribute(
      'aria-label',
      getCurrentTheme() === 'dark' ? 'Attiva modalità chiara' : 'Attiva modalità scura'
    );
  });
})();

/**
 * Percorsi Natura Catanzaro
 * Rendering percorsi, filtri per zona, ricerca testuale e dark mode.
 */
(function () {
  const STORAGE_KEY = 'percorsi-catanzaro-theme';
  const html = document.documentElement;

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    html.setAttribute('data-theme', 'dark');
  }

  let activeZone = 'tutti';
  let searchTerm = '';

  function trailCard(trail) {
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
        </div>
      </article>
    `;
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

  function renderTrails() {
    const grid = document.getElementById('trailsGrid');
    const noResults = document.getElementById('noResults');
    const term = searchTerm.trim().toLowerCase();

    const filtered = TRAILS.filter((trail) => {
      const matchesZone = activeZone === 'tutti' || trail.zona === activeZone;
      const matchesSearch =
        !term ||
        trail.nome.toLowerCase().includes(term) ||
        trail.area.toLowerCase().includes(term);
      return matchesZone && matchesSearch;
    });

    grid.innerHTML = filtered.map(trailCard).join('');
    noResults.hidden = filtered.length !== 0;
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderFilters();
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

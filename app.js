/**
 * Dark Mode Toggle
 * Persists the user's theme preference in localStorage.
 *
 * Must be loaded from <head> without `defer` or `async`: the theme is applied
 * synchronously below, before the browser paints, so a dark-mode visitor never
 * sees a flash of the light theme. Moving this to the end of <body> (or adding
 * `defer`) reintroduces that flash.
 */
(function () {
  const STORAGE_KEY = 'eventilamezia-theme';
  const html = document.documentElement;

  // Apply saved theme immediately (before DOMContentLoaded) to prevent flash
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    html.setAttribute('data-theme', 'dark');
  }

  document.addEventListener('DOMContentLoaded', function () {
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

    // Sync with OS preference changes
    window
      .matchMedia('(prefers-color-scheme: dark)')
      .addEventListener('change', function (e) {
        // Only auto-switch if user hasn't manually set a preference
        if (!localStorage.getItem(STORAGE_KEY)) {
          setTheme(e.matches ? 'dark' : 'light');
        }
      });

    // Set initial aria-label
    toggleBtn.setAttribute(
      'aria-label',
      getCurrentTheme() === 'dark' ? 'Attiva modalità chiara' : 'Attiva modalità scura'
    );
  });
})();

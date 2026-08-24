/* ============================================
   THEME MODULE - Dark/Light Mode
   ============================================ */

const ThemeManager = (() => {
  const STORAGE_KEY = 'bp-theme';
  const DARK = 'dark';
  const LIGHT = 'light';

  let currentTheme = LIGHT;

  const ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';

  function init() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      currentTheme = saved;
    } else {
      currentTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? DARK : LIGHT;
    }
    applyTheme();
    updateToggleIcon();
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme);
  }

  function toggle() {
    currentTheme = currentTheme === DARK ? LIGHT : DARK;
    localStorage.setItem(STORAGE_KEY, currentTheme);
    applyTheme();
    updateToggleIcon();
    showToast(currentTheme === DARK ? 'Dark mode enabled' : 'Light mode enabled');
  }

  function updateToggleIcon() {
    const icons = document.querySelectorAll('.theme-icon');
    const isDark = currentTheme === DARK;
    icons.forEach(icon => {
      icon.innerHTML = isDark ? ICON_SUN : ICON_MOON;
    });
    // Update theme text in bottom nav
    const themeTexts = document.querySelectorAll('.theme-text');
    themeTexts.forEach(text => {
      text.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    });
  }

  function showToast(message) {
    if (typeof ToastManager !== 'undefined') {
      ToastManager.show(message);
    }
  }

  function getTheme() {
    return currentTheme;
  }

  return { init, toggle, getTheme };
})();

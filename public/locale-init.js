// Run before first paint so the saved language, color scheme, and theme are active immediately
// and the page does not flash default values on reload.
(function () {
  var root = document.documentElement;
  var THEME_BG = {
    precision: '#09090B',
    blueprint: '#0B192C',
    daylight: '#F1F2F4',
  };

  function applyThemeMeta(theme) {
    var scheme = theme === 'daylight' ? 'light' : 'dark';
    var metaScheme = document.querySelector('meta[name="color-scheme"]');
    if (metaScheme) metaScheme.content = scheme;
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme && THEME_BG[theme]) metaTheme.content = THEME_BG[theme];
  }

  try {
    var isEnglishRoute = /^\/en(\/|$)/.test(window.location.pathname);
    var savedLocale = localStorage.getItem('portfolio-locale');
    var locale = isEnglishRoute ? 'en' : savedLocale === 'en' ? 'en' : 'es';
    root.dataset.locale = locale;
    root.lang = locale;

    var savedTheme = localStorage.getItem('portfolio-theme');
    var theme =
      savedTheme === 'blueprint' || savedTheme === 'daylight' || savedTheme === 'precision'
        ? savedTheme
        : 'precision';
    root.dataset.theme = theme;
    applyThemeMeta(theme);
  } catch (e) {
    // Private browsing or blocked storage falls back to route defaults.
    var fallbackLocale = /^\/en(\/|$)/.test(window.location.pathname) ? 'en' : 'es';
    root.dataset.locale = fallbackLocale;
    root.lang = fallbackLocale;
    root.dataset.theme = 'precision';
    applyThemeMeta('precision');
  }
})();

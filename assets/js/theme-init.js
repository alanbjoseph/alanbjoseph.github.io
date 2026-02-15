(function () {
  var themeKey = 'portfolio-theme';
  var fallbackTheme = 'dark';
  var themeColors = {
    dark: '#111315',
    light: '#f4f6f8'
  };

  var updateThemeColor = function (theme) {
    var meta = document.querySelector('meta[name="theme-color"][data-dynamic-theme]');
    if (meta) {
      meta.setAttribute('content', themeColors[theme] || themeColors.dark);
    }
  };

  try {
    var storedTheme = localStorage.getItem(themeKey);
    var prefersLight =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: light)').matches;

    var theme =
      storedTheme === 'light' || storedTheme === 'dark'
        ? storedTheme
        : prefersLight
          ? 'light'
          : fallbackTheme;

    document.documentElement.setAttribute('data-theme', theme);
    updateThemeColor(theme);
  } catch (error) {
    document.documentElement.setAttribute('data-theme', fallbackTheme);
    updateThemeColor(fallbackTheme);
  }
})();
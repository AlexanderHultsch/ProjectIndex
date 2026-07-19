/*
  Applies the saved (or system) color theme before the page paints, so
  there is no flash of the wrong theme. Must be loaded synchronously in
  <head>, before css/style.css if possible. Kept intentionally tiny and
  dependency-free.
*/
(function () {
  var STORAGE_KEY = "ahultsch-theme";
  var saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    /* localStorage unavailable (privacy mode etc.) — fall back to system preference */
  }

  var theme = saved;
  if (theme !== "dark" && theme !== "light") {
    theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }

  document.documentElement.setAttribute("data-theme", theme);
})();

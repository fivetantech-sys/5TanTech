// Applies the saved or system theme before the page paints.
(function () {
  try {
    var t = localStorage.getItem("5tan-theme");
    var dark = t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", dark);
  } catch (e) {
    document.documentElement.classList.add("dark");
  }
})();

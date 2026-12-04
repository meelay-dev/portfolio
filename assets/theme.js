(() => {
  const root = document.documentElement;
  const storageKey = "lillian-portfolio-theme";
  let theme = "light";
  try {
    if (localStorage.getItem(storageKey) === "dark") theme = "dark";
  } catch {
    // The default theme is available when storage is blocked.
  }

  function applyTheme() {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content =
      theme === "dark" ? "#191321" : "#fcf9f7";
  }

  applyTheme();

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector("[data-theme-toggle]");
    const updateButton = () => {
      toggle.setAttribute("aria-pressed", String(theme === "dark"));
    };

    updateButton();
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      theme = theme === "dark" ? "light" : "dark";
      applyTheme();
      updateButton();
      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // Theme switching still works on the current page.
      }
    });
  });
})();

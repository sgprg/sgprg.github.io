(() => {
  const key = "sg-theme";
  let theme = "light";
  try {
    if (localStorage.getItem(key) === "dark") theme = "dark";
  } catch {}

  function apply(value) {
    theme = value;
    document.documentElement.dataset.theme = value;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = value === "dark" ? "#151c21" : "#f6f5ef";
    const button = document.getElementById("theme-toggle");
    if (button) {
      button.hidden = false;
      button.setAttribute("aria-pressed", String(value === "dark"));
      button.title = value === "dark" ? "Use light theme" : "Use dark high-contrast theme";
    }
  }

  apply(theme);
  document.addEventListener("DOMContentLoaded", () => {
    apply(theme);
    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      apply(theme === "dark" ? "light" : "dark");
      try { localStorage.setItem(key, theme); } catch {}
    });
  });
  window.addEventListener("storage", (event) => {
    if (event.key === key) apply(event.newValue === "dark" ? "dark" : "light");
  });
})();

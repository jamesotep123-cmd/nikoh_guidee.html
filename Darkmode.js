(() => {
  const KEY = "nikoh-guide-theme";
  const nav = document.querySelector(".site-header ul");

  const button = document.createElement("button");
  button.className = "theme-toggle";
  button.type = "button";

  const applyTheme = () => {
    const dark = localStorage.getItem(KEY) === "dark";
    document.body.classList.toggle("dark-mode", dark);
    const label = dark ? "Switch to light mode" : "Switch to dark mode";
    button.textContent = dark ? "\u2600" : "\u263E";
    button.setAttribute("aria-label", label);
    button.title = label;
    button.setAttribute("aria-pressed", String(dark));
  };

  button.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark-mode");
    localStorage.setItem(KEY, dark ? "dark" : "light");
    applyTheme();
  });

  if (nav) {
    const item = document.createElement("li");
    item.className = "theme-toggle-item";
    item.appendChild(button);
    nav.appendChild(item);
  }

  applyTheme();

  window.addEventListener("pageshow", applyTheme);
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) applyTheme();
  });
})();
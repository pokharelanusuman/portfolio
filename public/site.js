const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

if (toggle) {
  const storedTheme = localStorage.getItem("theme");
  if (storedTheme === "light" || storedTheme === "dark") {
    root.dataset.theme = storedTheme;
  }

  const isDarkTheme = () =>
    root.dataset.theme === "dark" || (!root.dataset.theme && systemTheme.matches);
  const updateThemeControl = () => {
    const isDark = isDarkTheme();
    toggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
    toggle.setAttribute("aria-pressed", String(isDark));
  };

  updateThemeControl();
  systemTheme.addEventListener("change", updateThemeControl);
  toggle.addEventListener("click", () => {
    const isDark = isDarkTheme();
    const nextTheme = isDark ? "light" : "dark";
    root.dataset.theme = nextTheme;
    localStorage.setItem("theme", nextTheme);
    updateThemeControl();
  });
}

const menuButton = document.querySelector(".menu-toggle");
const drawer = document.querySelector("#mobile-drawer");
const closeButton = document.querySelector(".drawer-close");

if (menuButton && drawer && closeButton) {
  menuButton.addEventListener("click", () => {
    drawer.showModal();
    menuButton.setAttribute("aria-expanded", "true");
    closeButton.focus();
  });

  const closeDrawer = () => {
    if (drawer.open) drawer.close();
  };

  closeButton.addEventListener("click", closeDrawer);
  drawer.addEventListener("click", (event) => {
    if (event.target === drawer) closeDrawer();
  });
  drawer.addEventListener("close", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.focus();
  });
  menuButton.hidden = false;
}

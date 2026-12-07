// The only JavaScript the site ships: theme toggle and nav highlight.

// Theme: the choice is stored and applied before first paint by the inline script in Layout
document.querySelector("#theme")?.addEventListener("click", () => {
  const root = document.documentElement;
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = localStorage.theme = dark ? "light" : "dark";
});

// Nav: the active link is the section crossing the middle of the viewport
const links = document.querySelectorAll<HTMLAnchorElement>("a[data-section]");
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const link of links) {
        if (link.dataset.section === entry.target.id) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    }
  },
  { rootMargin: "-50% 0px -50% 0px" },
);
for (const section of document.querySelectorAll("main > section[id]")) {
  observer.observe(section);
}

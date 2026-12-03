const root = document.documentElement;

/* -------------------------------------------------------------------------- */
/* Theme                                                                      */
/* -------------------------------------------------------------------------- */

const themeToggles = Array.from(
  document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]"),
);

function syncThemeButtons(): void {
  const isDark = root.dataset.theme === "dark";
  for (const toggle of themeToggles) {
    toggle.setAttribute("aria-pressed", String(isDark));
  }
}

for (const toggle of themeToggles) {
  toggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* ignore unavailable storage */
    }
    syncThemeButtons();
  });
}
syncThemeButtons();

/* -------------------------------------------------------------------------- */
/* Language preference                                                        */
/* -------------------------------------------------------------------------- */

document.addEventListener("click", (event) => {
  const target = (event.target as Element | null)?.closest<HTMLElement>(
    "[data-set-lang]",
  );
  if (!target) return;
  const lang = target.dataset.setLang;
  if (!lang) return;
  try {
    localStorage.setItem("lang", lang);
  } catch {
    /* ignore */
  }
});

/* -------------------------------------------------------------------------- */
/* Mobile navigation                                                          */
/* -------------------------------------------------------------------------- */

const menuButton = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const mobileMenu = document.querySelector<HTMLElement>("[data-menu]");
const desktopQuery = window.matchMedia("(min-width: 981px)");

function setMenu(open: boolean, restoreFocus = false): void {
  if (!menuButton || !mobileMenu) return;
  mobileMenu.hidden = !open;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute(
    "aria-label",
    open
      ? (menuButton.dataset.labelClose ?? "Close navigation menu")
      : (menuButton.dataset.labelOpen ?? "Open navigation menu"),
  );
  root.classList.toggle("menu-open", open);
  document.querySelector("main")?.toggleAttribute("inert", open);
  document.querySelector("footer")?.toggleAttribute("inert", open);
  document.querySelector("[data-back-to-top]")?.toggleAttribute("inert", open);
  if (open) {
    mobileMenu.querySelector<HTMLElement>("a")?.focus();
  } else if (restoreFocus) {
    menuButton.focus();
  }
}

menuButton?.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton?.getAttribute("aria-expanded") === "true") {
    setMenu(false, true);
  }
});

desktopQuery.addEventListener("change", (event) => {
  if (event.matches) setMenu(false);
});

/* -------------------------------------------------------------------------- */
/* Back to top                                                                */
/* -------------------------------------------------------------------------- */

const backToTop = document.querySelector<HTMLButtonElement>("[data-back-to-top]");

function updateBackToTop(): void {
  if (!backToTop) return;
  const visible = window.scrollY > 640;
  backToTop.hidden = !visible;
}

backToTop?.addEventListener("click", () => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
});
window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();

/* -------------------------------------------------------------------------- */
/* Table of contents scrollspy                                                */
/* -------------------------------------------------------------------------- */

const tocLinks = Array.from(
  document.querySelectorAll<HTMLAnchorElement>("[data-toc-link]"),
);

const headingElements = tocLinks
  .map((link) => {
    const id = decodeURIComponent(link.hash.replace(/^#/, ""));
    return document.getElementById(id);
  })
  .filter((element): element is HTMLElement => element !== null);

if (headingElements.length > 0) {
  const setActive = (id: string): void => {
    for (const link of tocLinks) {
      link.classList.toggle("is-active", link.hash === `#${id}`);
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort(
          (a, b) =>
            a.boundingClientRect.top - b.boundingClientRect.top,
        );
      if (visible[0]) setActive(visible[0].target.id);
    },
    { rootMargin: "-15% 0px -70% 0px", threshold: 0 },
  );

  for (const heading of headingElements) observer.observe(heading);

  const initial = window.location.hash
    ? decodeURIComponent(window.location.hash.slice(1))
    : headingElements[0]?.id;
  if (initial) setActive(initial);
}

// InsighFlow Solutions — main.js
// Handles: mobile nav, persistent language preference, smooth scroll offset.

(function () {
  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", (e) => {
      if (e.target.tagName === "A" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Persist language preference
  try {
    const html = document.documentElement;
    const currentLang = html.getAttribute("lang") || "es";
    if (currentLang === "es" || currentLang === "en") {
      localStorage.setItem("if_lang", currentLang);
    }
    document.querySelectorAll(".lang-switch a").forEach((a) => {
      a.addEventListener("click", () => {
        const newLang = a.getAttribute("hreflang") || a.dataset.lang;
        if (newLang) localStorage.setItem("if_lang", newLang);
      });
    });
  } catch (_) { /* localStorage may be disabled */ }
})();

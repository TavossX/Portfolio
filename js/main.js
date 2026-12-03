(function () {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const themeToggle = document.getElementById("theme-toggle");
  const copyButton = document.getElementById("copy-email");
  const copyStatus = document.getElementById("copy-status");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function t(key) {
    const lang = window.getLanguage ? window.getLanguage() : "pt-BR";
    return (window.translations && window.translations[lang] && window.translations[lang][key]) || "";
  }

  /* Theme */
  function syncThemeColor(theme) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "light" ? "#F5EEEF" : "#13080C";
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      /* storage unavailable: theme still applies for this session */
    }
    syncThemeColor(theme);
  }

  syncThemeColor(document.documentElement.dataset.theme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      setTheme(next);
    });
  }

  /* Header on scroll */
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile menu */
  let lastFocused = null;

  function setMenuLabel() {
    if (!menuToggle) return;
    const open = header && header.classList.contains("is-open");
    menuToggle.setAttribute("aria-label", t(open ? "nav.menuClose" : "nav.menu"));
  }

  function closeMenu() {
    if (!mobileMenu || !menuToggle || !header) return;
    mobileMenu.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    header.classList.remove("is-open");
    document.body.style.overflow = "";
    setMenuLabel();
    if (lastFocused) lastFocused.focus();
    lastFocused = null;
  }

  function openMenu() {
    if (!mobileMenu || !menuToggle || !header) return;
    lastFocused = document.activeElement;
    mobileMenu.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    header.classList.add("is-open");
    document.body.style.overflow = "hidden";
    setMenuLabel();
    const first = mobileMenu.querySelector("a");
    if (first) first.focus();
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      if (mobileMenu.hidden) openMenu();
      else closeMenu();
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileMenu.hidden) closeMenu();
    });

    document.addEventListener("click", (event) => {
      if (mobileMenu.hidden) return;
      if (header.contains(event.target)) return;
      closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 980 && !mobileMenu.hidden) closeMenu();
    });
  }

  document.addEventListener("languagechange", setMenuLabel);
  setMenuLabel();

  /* Active nav link */
  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.nav))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            const active = link.dataset.nav === entry.target.id;
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  /* Reveal on scroll */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* Copy email */
  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      const email = copyButton.dataset.email;
      if (!email) return;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement("textarea");
          temp.value = email;
          temp.setAttribute("readonly", "");
          temp.style.position = "fixed";
          temp.style.opacity = "0";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        if (copyStatus) copyStatus.textContent = t("contact.copied");
      } catch (error) {
        if (copyStatus) copyStatus.textContent = email;
      }
      window.clearTimeout(copyButton._resetTimer);
      copyButton._resetTimer = window.setTimeout(() => {
        if (copyStatus) copyStatus.textContent = "";
      }, 2500);
    });
  }
})();

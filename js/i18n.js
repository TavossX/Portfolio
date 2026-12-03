(function () {
  const supported = ["pt-BR", "en-US"];
  let currentLang = null;
  try {
    currentLang = localStorage.getItem("lang");
  } catch (error) {
    currentLang = null;
  }
  if (!supported.includes(currentLang)) {
    currentLang = "pt-BR";
  }

  const metaSelectors = {
    description: 'meta[name="description"]',
    ogTitle: 'meta[property="og:title"]',
    ogDescription: 'meta[property="og:description"]',
  };

  function setText(el, value) {
    if (value != null) el.textContent = value;
  }

  function applyLanguage(lang) {
    if (!supported.includes(lang)) return;
    currentLang = lang;
    const dict = window.translations[lang];

    document.documentElement.lang = lang;
    document.title = dict["site.title"];

    const desc = document.querySelector(metaSelectors.description);
    if (desc) desc.content = dict["site.description"];
    const ogTitle = document.querySelector(metaSelectors.ogTitle);
    if (ogTitle) ogTitle.content = dict["site.title"];
    const ogDesc = document.querySelector(metaSelectors.ogDescription);
    if (ogDesc) ogDesc.content = dict["site.description"];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      setText(el, dict[el.dataset.i18n]);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const value = dict[el.dataset.i18nAria];
      if (value) el.setAttribute("aria-label", value);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const value = dict[el.dataset.i18nAlt];
      if (value) el.setAttribute("alt", value);
    });

    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });

    try {
      localStorage.setItem("lang", lang);
    } catch (error) {
      /* storage unavailable: language still applies for this session */
    }
    document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang } }));
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage(currentLang);
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });
  });

  window.applyLanguage = applyLanguage;
  window.getLanguage = () => currentLang;
})();

// Set default language or get from local storage
let currentLang = localStorage.getItem("lang") || "pt-BR";

// Function to update texts based on current language
function updateTexts() {
  const elements = document.querySelectorAll("[data-i18n]");
  elements.forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (translations[currentLang] && translations[currentLang][key]) {
      // Check if it's an input/textarea to update placeholder
      if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
         // Not currently using inputs with placeholders, but good to have
         element.placeholder = translations[currentLang][key];
      } else {
        element.innerHTML = translations[currentLang][key];
      }
    }
  });

  // Update specific attributes like meta tags and title if needed
  if (translations[currentLang]["site.title"]) {
    document.title = translations[currentLang]["site.title"];
  }
  
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && translations[currentLang]["site.description"]) {
    metaDesc.content = translations[currentLang]["site.description"];
  }

  // Set html lang attribute
  document.documentElement.lang = currentLang;

  // Toggle active class on flag buttons if they exist
  const brFlag = document.getElementById("lang-br");
  const enFlag = document.getElementById("lang-en");
  
  if (brFlag && enFlag) {
    if (currentLang === "pt-BR") {
      brFlag.classList.add("opacity-100", "scale-110");
      brFlag.classList.remove("opacity-50");
      enFlag.classList.remove("opacity-100", "scale-110");
      enFlag.classList.add("opacity-50");
    } else {
      enFlag.classList.add("opacity-100", "scale-110");
      enFlag.classList.remove("opacity-50");
      brFlag.classList.remove("opacity-100", "scale-110");
      brFlag.classList.add("opacity-50");
    }
  }
}

// Function to change language
function changeLanguage(lang) {
  if (lang !== currentLang) {
    currentLang = lang;
    localStorage.setItem("lang", currentLang);
    
    const overlay = document.getElementById("lang-overlay");
    if (overlay) {
      // Show overlay (fade in)
      overlay.classList.remove("opacity-0", "pointer-events-none");
      overlay.classList.add("opacity-100");
      
      // Wait for fade in, then update texts
      setTimeout(() => {
        updateTexts();
        
        // Short delay to ensure DOM is updated before fading out
        setTimeout(() => {
          overlay.classList.remove("opacity-100");
          overlay.classList.add("opacity-0", "pointer-events-none");
        }, 150);
      }, 300); // 300ms matches the duration-300 class
    } else {
      updateTexts();
    }
  }
}

// Initialize on DOM load
document.addEventListener("DOMContentLoaded", () => {
  // Initial update
  updateTexts();

  // Add event listeners to language buttons
  const brFlag = document.getElementById("lang-br");
  const enFlag = document.getElementById("lang-en");

  if (brFlag) {
    brFlag.addEventListener("click", () => changeLanguage("pt-BR"));
  }
  if (enFlag) {
    enFlag.addEventListener("click", () => changeLanguage("en-US"));
  }
});

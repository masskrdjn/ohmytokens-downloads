const languages = {
  fr: {
    title: "OhMyTokens | Gardez un œil sur vos quotas IA",
    description: "OhMyTokens affiche les quotas de vos outils IA dans un panneau Windows gratuit. Voyez ce qu’il reste et anticipez la saturation.",
    language: "Langue",
  },
  en: {
    title: "OhMyTokens | Keep an eye on your AI quotas",
    description: "OhMyTokens shows your AI tool quotas in a free Windows panel. See what’s left and anticipate when you might hit a limit.",
    language: "Language",
  },
};

const languageControls = document.getElementById("language");
const languageButtons = document.querySelectorAll("[data-select-language]");
const translatedContent = document.querySelectorAll("[data-lang]");
const description = document.querySelector('meta[name="description"]');
const storageKey = "ohmytokens-website-language";

function isSupported(language) {
  return Object.hasOwn(languages, language);
}

function initialLanguage() {
  try {
    const savedLanguage = localStorage.getItem(storageKey);
    if (isSupported(savedLanguage)) return savedLanguage;
  } catch {
    // Language selection also works with storage disabled.
  }

  const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
  return preferences
    .map((language) => language?.split("-")[0].toLowerCase())
    .find(isSupported) ?? "fr";
}

function showLanguage(language) {
  const labels = languages[language];
  document.documentElement.lang = language;
  document.title = labels.title;
  description.content = labels.description;
  languageControls.setAttribute("aria-label", labels.language);

  for (const element of translatedContent) {
    element.hidden = element.dataset.lang !== language;
  }
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.selectLanguage === language));
  }
}

for (const button of languageButtons) {
  button.addEventListener("click", () => {
    const language = button.dataset.selectLanguage;
    showLanguage(language);
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // The selected language remains active for the current page.
    }
  });
}

showLanguage(initialLanguage());
languageControls.hidden = false;

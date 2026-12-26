const languageLabels = { fr: "Langue", en: "Language" };
const languageControls = document.getElementById("language");
const languageButtons = document.querySelectorAll("[data-select-language]");
const translatedContent = document.querySelectorAll("[data-lang]");
const title = document.querySelector("title");
const description = document.querySelector('meta[name="description"]');
const metadata = {
  fr: { title: title.textContent, description: description.content },
  en: { title: title.dataset.en, description: description.dataset.en },
};
const storageKey = "ohmytokens-website-language";

function isSupported(language) {
  return Object.hasOwn(languageLabels, language);
}

function initialLanguage() {
  const requestedLanguage = new URLSearchParams(location.search).get("lang");
  if (isSupported(requestedLanguage)) return requestedLanguage;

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
  const labels = metadata[language];
  document.documentElement.lang = language;
  document.title = labels.title;
  description.content = labels.description;
  languageControls.setAttribute("aria-label", languageLabels[language]);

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
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    history.replaceState(history.state, "", url);
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // The selected language remains active for the current page.
    }
  });
}

showLanguage(initialLanguage());
languageControls.hidden = false;

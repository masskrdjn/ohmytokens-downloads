const copyMessages = {
  fr: { copied: "Copié.", selected: "Texte sélectionné. Copiez-le manuellement." },
  en: { copied: "Copied.", selected: "Text selected. Copy it manually." },
};

for (const button of document.querySelectorAll("[data-copy]")) {
  const container = button.closest(".mcp-copy");
  const status = container.querySelector('[role="status"]');
  button.hidden = false;

  button.addEventListener("click", async () => {
    const source = container.querySelector("[data-copy-text]:not([hidden])");
    status.textContent = "";
    try {
      await navigator.clipboard.writeText(source.textContent);
      status.textContent = copyMessages[document.documentElement.lang].copied;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = copyMessages[document.documentElement.lang].selected;
    }
  });

  languageControls.addEventListener("click", () => { status.textContent = ""; });
}

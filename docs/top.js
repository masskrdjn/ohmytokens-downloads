// "Back to top" button, shared by every page. It shows once the header is more than one screen away.
const header = document.querySelector("header, nav");
const backToTop = document.createElement("a");
backToTop.className = "to-top";
backToTop.href = "#top";
backToTop.hidden = true;
backToTop.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
document.querySelector("main").append(backToTop);

new IntersectionObserver(([entry]) => {
  const label = document.documentElement.lang === "en" ? "Back to top" : "Retour en haut";
  backToTop.setAttribute("aria-label", label);
  backToTop.title = label;
  backToTop.hidden = entry.isIntersecting;
}, { rootMargin: "100% 0px 0px" }).observe(header);

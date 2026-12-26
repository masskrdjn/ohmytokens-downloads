const tray = document.getElementById("tray");
const panel = document.getElementById("panel");

tray.addEventListener("click", () => {
  const open = tray.getAttribute("aria-expanded") !== "true";
  tray.setAttribute("aria-expanded", String(open));
  panel.classList.toggle("closed", !open);
});

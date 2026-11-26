const $ = (s) => document.querySelector(s),
  R = document.documentElement;
// Theme toggle (remembers choice)
$("#theme").onclick = () => {
  const t = R.dataset.theme === "dark" ? "light" : "dark";
  R.dataset.theme = t;
  try {
    localStorage.theme = t;
  } catch (e) {}
};
// Mobile menu
$("#menu").onclick = () => $("#nav").classList.toggle("is-open");
document
  .querySelectorAll(".nav-links a")
  .forEach((a) => (a.onclick = () => $("#nav").classList.remove("is-open")));
// Architecture carousel arrow: scroll forward, loop back at the end
$("#next").onclick = () => {
  const t = $("#track"),
    end = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4;
  t.scrollBy({
    left: end ? -t.scrollWidth : t.clientWidth * 0.8,
    behavior: "smooth",
  });
};
// Category cards are now rendered at build time by Categories.astro
// (see src/data/categories.js). Only the initial scroll offset stays here.
const cat = $("#cat");
// Start scrolled by one card on desktop so cards bleed off both edges, as in the design
if (cat && innerWidth > 900) cat.scrollLeft = 356;
// Copy buttons
async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) {}
  // Fallback for older browsers and non-secure contexts
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.cssText = "position:fixed;top:0;opacity:0";
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch (e) {}
  area.remove();
  return ok;
}
// Only report success once the copy really worked; otherwise select the command for manual copy
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.onclick = async () => {
    const ok = await copyText(btn.dataset.copy);
    const msg = ok ? "Copied!" : "Copy failed. Press Ctrl/\u2318 + C";
    if (!ok) {
      const range = document.createRange();
      range.selectNodeContents(btn.parentNode.querySelector("code"));
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
    btn.dataset.msg = msg;
    btn.classList.toggle("is-copied", ok);
    btn.classList.toggle("is-error", !ok);
    $("#live").textContent = "";
    setTimeout(() => ($("#live").textContent = msg), 50);
    clearTimeout(btn.timer);
    btn.timer = setTimeout(
      () => btn.classList.remove("is-copied", "is-error"),
      ok ? 1400 : 4000,
    );
  };
});

// Entry point: holds the page state and connects clicks and typing to the functions in other files.

let searchText = "";
let vegOnly = false;
let observer = null;
let focusObserver = null;
let revealObserver = null;
let tabClickLock = false; // stops the active tab flickering while a tab-click scroll is running

const header = document.getElementById("siteHeader");

// Tell the CSS how tall the sticky header is, so section titles are not hidden behind it.
function updateHeaderHeight() {
  document.documentElement.style.setProperty("--header-h", header.offsetHeight + 8 + "px");
}

function highlightTab(categoryId) {
  document.querySelectorAll("#tabs a").forEach(function (tab) {
    const isActive = tab.dataset.category === categoryId;
    tab.classList.toggle("active", isActive);
    if (isActive) tab.scrollIntoView({ inline: "center", block: "nearest" }); // keep the tab visible in the row
  });
}

// Watches which section is near the top of the screen and highlights its tab.
function watchSections() {
  if (observer) observer.disconnect();
  const sections = document.querySelectorAll(".category");
  if (sections.length === 0) return;
  highlightTab(sections[0].id);

  observer = new IntersectionObserver(function (entries) {
    if (tabClickLock) return;
    entries.forEach(function (entry) { if (entry.isIntersecting) highlightTab(entry.target.id); });
  }, { rootMargin: "-" + (header.offsetHeight + 10) + "px 0px -60% 0px" });

  sections.forEach(function (section) { observer.observe(section); });
}

// While scrolling, highlight the cards in the middle of the screen (works on phones and desktop).
function watchFocusedItems() {
  if (focusObserver) focusObserver.disconnect();
  // rootMargin shrinks the "visible area" to a thin band across the middle of the screen
  focusObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) { entry.target.classList.toggle("in-focus", entry.isIntersecting); });
  }, { rootMargin: "-40% 0px -40% 0px" });

  document.querySelectorAll(".item").forEach(function (item) { focusObserver.observe(item); });
}

// Scroll reveal: cards fade and slide in the first time they come into view.
function watchReveal(animate) {
  if (revealObserver) revealObserver.disconnect();
  const items = document.querySelectorAll(".item");
  if (!animate) { // after a search or filter, show cards straight away so typing does not flicker
    items.forEach(function (item) { item.classList.add("revealed"); });
    return;
  }
  revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("revealed");
      revealObserver.unobserve(entry.target); // only animate once
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  items.forEach(function (item) { revealObserver.observe(item); });
}

// ---- Theme toggle (light / dark): remembers the choice in the browser ----
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const button = document.getElementById("themeToggle");
  button.setAttribute("aria-pressed", theme === "dark");
  button.textContent = theme === "dark" ? "Light mode" : "Dark mode"; // the button shows what it will switch TO
  updateHeaderHeight();
  try { localStorage.setItem("pizzahut-theme", theme); } catch (error) { /* storage blocked: ignore */ }
}

// Redraws everything that depends on the search text or the filter.
function update(animate) {
  const shown = renderMenu(searchText, vegOnly);
  renderEmptyMessage(searchText, shown);
  document.getElementById("clearSearch").hidden = searchText === "";
  updateHeaderHeight();
  watchSections();
  watchFocusedItems();
  watchReveal(animate);
}

// ---- Events ----
document.getElementById("searchInput").addEventListener("input", function (e) {
  searchText = e.target.value; // "input" fires on every keystroke, so results update instantly
  update();
});

document.getElementById("clearSearch").addEventListener("click", function () {
  searchText = "";
  document.getElementById("searchInput").value = "";
  update();
});

document.getElementById("vegToggle").addEventListener("click", function (e) {
  vegOnly = !vegOnly;
  e.currentTarget.setAttribute("aria-pressed", vegOnly);
  update();
});

document.getElementById("tabs").addEventListener("click", function (e) {
  const tab = e.target.closest("a");
  if (!tab) return;
  e.preventDefault();
  tabClickLock = true;
  highlightTab(tab.dataset.category);
  document.getElementById(tab.dataset.category).scrollIntoView();
  setTimeout(function () { tabClickLock = false; }, 700);
});

// One listener for every "Add" button (event delegation), since the buttons are re-created often.
document.addEventListener("click", function (e) {
  const add = e.target.closest(".add");
  if (add) changeQuantity(add.dataset.id, 1);

  if (e.target.id === "resetSearch") {
    searchText = "";
    vegOnly = false;
    document.getElementById("searchInput").value = "";
    document.getElementById("vegToggle").setAttribute("aria-pressed", "false");
    update();
  }
});

document.getElementById("orderLines").addEventListener("click", function (e) {
  const button = e.target.closest("button");
  if (!button) return;
  if (button.dataset.plus) changeQuantity(button.dataset.plus, 1);
  if (button.dataset.minus) changeQuantity(button.dataset.minus, -1);
});

document.getElementById("openOrder").addEventListener("click", openDrawer);
document.getElementById("closeOrder").addEventListener("click", closeDrawer);
document.getElementById("overlay").addEventListener("click", closeDrawer);
document.getElementById("clearOrder").addEventListener("click", clearOrder);
document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDrawer(); });
window.addEventListener("resize", updateHeaderHeight);

document.getElementById("themeToggle").addEventListener("click", function () {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

// ---- Start ----
// Use the saved choice, or else follow the phone's own light/dark setting
let savedTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
try { savedTheme = localStorage.getItem("pizzahut-theme") || savedTheme; } catch (error) { /* ignore */ }
applyTheme(savedTheme === "dark" ? "dark" : "light");
renderHours();
renderDealOfDay();
renderOrder();
update(true); // true = play the scroll-reveal animation

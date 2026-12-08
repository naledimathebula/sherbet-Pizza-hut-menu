// Functions that turn data into HTML. They only build and show things; they hold no state.

function formatPrice(n) { return "R" + n; }

function itemHtml(item) {
  const vegTag = item.veg ? '<span class="veg-tag">Veg</span>' : "";
  const type = item.veg ? "veg" : "nonveg";            // decides the hover colour in CSS
  const image = item.image || "images/" + item.category + ".svg";
  return (
    '<li class="item ' + type + '">' +
      '<img class="thumb" src="' + image + '" alt="" loading="lazy" width="64" height="64">' +
      '<div class="info"><h3>' + item.name + vegTag + "</h3><p>" + item.description + "</p></div>" +
      '<div class="buy"><span class="price">' + formatPrice(item.price) + "</span>" +
      '<button class="add" data-id="' + item.id + '" aria-label="Add ' + item.name + ' to order">Add</button></div>' +
    "</li>"
  );
}

// Returns only the items that match the search text and the vegetarian filter.
function filterItems(items, query, vegOnly) {
  const text = query.trim().toLowerCase();
  return items.filter(function (item) {
    const matchesText = text === "" || (item.name + " " + item.description).toLowerCase().includes(text);
    const matchesVeg = !vegOnly || item.veg;
    return matchesText && matchesVeg;
  });
}

// Draws the menu sections and the tabs. Returns how many items were shown.
function renderMenu(query, vegOnly) {
  let menuHtml = "";
  let tabsHtml = "";
  let shown = 0;

  MENU.forEach(function (category) {
    const items = filterItems(category.items, query, vegOnly);
    if (items.length === 0) return; // hide categories with no matches
    shown += items.length;
    tabsHtml += '<a href="#' + category.id + '" data-category="' + category.id + '">' + category.name + "</a>";
    menuHtml += '<section class="category" id="' + category.id + '"><h2>' + category.name + '</h2><ul class="items">' + items.map(itemHtml).join("") + "</ul></section>";
  });

  document.getElementById("menu").innerHTML = menuHtml;
  document.getElementById("tabs").innerHTML = tabsHtml;
  return shown;
}

function renderEmptyMessage(query, count) {
  const box = document.getElementById("emptyMessage");
  box.hidden = count > 0;
  if (count > 0) return;
  box.innerHTML = "<strong></strong>Try a shorter word like \"chicken\", check the spelling, or clear the search.<br><button id=\"resetSearch\">Show full menu</button>";
  // textContent (not innerHTML) so whatever the user typed can never run as code
  box.querySelector("strong").textContent = query.trim() ? 'No items found for "' + query.trim() + '"' : "No vegetarian items found";
}

// Deal of the day: one deal, chosen by the day of the week.
function renderDealOfDay() {
  const deals = MENU.find(function (c) { return c.id === "deals"; }).items;
  const deal = deals[new Date().getDay() % deals.length];
  document.getElementById("dealOfDay").innerHTML =
    "<div><strong>Deal of the day: " + deal.name + "</strong><span>" + deal.description + "</span></div>" +
    '<div class="buy"><span class="price">' + formatPrice(deal.price) + '</span><button class="add" data-id="' + deal.id + '">Add</button></div>';
}

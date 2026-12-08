// The add-to-order list. A Map stores item id -> quantity.

const order = new Map();

function changeQuantity(id, change) {
  const newQty = (order.get(id) || 0) + change;
  if (newQty > 0) order.set(id, newQty);
  else order.delete(id);
  renderOrder();
}

function renderOrder() {
  let count = 0;
  let total = 0;
  let linesHtml = "";

  order.forEach(function (qty, id) {
    const item = ALL_ITEMS.find(function (i) { return i.id === id; });
    count += qty;
    total += qty * item.price;
    linesHtml +=
      "<li><span>" + item.name + '</span><div class="qty">' +
      '<button data-minus="' + id + '" aria-label="Remove one ' + item.name + '">&minus;</button>' + qty +
      '<button data-plus="' + id + '" aria-label="Add one ' + item.name + '">+</button>' +
      "<strong>" + formatPrice(qty * item.price) + "</strong></div></li>";
  });

  document.getElementById("orderLines").innerHTML = linesHtml;
  document.getElementById("orderTotal").textContent = formatPrice(total);
  const estimate = count > 0 ? estimateOrder() : null;
  renderEstimate(estimate);
  document.getElementById("orderSummary").textContent = count + (count === 1 ? " item" : " items") + " - " + formatPrice(total) + (estimate ? " - about " + estimate.min + " min" : "");
  document.getElementById("orderBar").hidden = count === 0;

  if (count === 0) closeDrawer(); // nothing left to show
}

function openDrawer() {
  renderOrder(); // refresh, so the estimate uses the current time of day
  document.getElementById("orderDrawer").classList.add("open");
  document.getElementById("orderDrawer").setAttribute("aria-hidden", "false");
  document.getElementById("overlay").hidden = false;
}

function closeDrawer() {
  document.getElementById("orderDrawer").classList.remove("open");
  document.getElementById("orderDrawer").setAttribute("aria-hidden", "true");
  document.getElementById("overlay").hidden = true;
}

function clearOrder() {
  order.clear();
  renderOrder();
}

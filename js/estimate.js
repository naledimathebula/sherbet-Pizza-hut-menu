// Works out roughly how long an order will take to be ready and served.
// It is a simple rule-based guess, not real kitchen data. The rules:
//   1. Different dishes cook at the same time, so we start with the LONGEST prep time in the order.
//   2. The oven only fits OVEN_SIZE pizzas at once. Each extra batch adds OVEN_BATCH_MINUTES.
//   3. At rush hour (lunch and dinner) the kitchen has a queue, so we add BUSY_EXTRA_MINUTES.
//   4. We add SERVE_MINUTES to carry the food to the table.

const OVEN_SIZE = 2;
const OVEN_BATCH_MINUTES = 8;
const BUSY_EXTRA_MINUTES = 10;
const SERVE_MINUTES = 3;
const RANGE_MINUTES = 5; // we show a range such as 20-25 min, because no kitchen is exact

// Rush hours in South African time: 12:00-14:00 and 18:00-20:30
function isKitchenBusy(hour) {
  return (hour >= 12 && hour < 14) || (hour >= 18 && hour < 20.5);
}

// Reads the global `order` Map (item id -> quantity) and returns the estimate.
function estimateOrder() {
  let longestPrep = 0;
  let ovenItems = 0;

  order.forEach(function (qty, id) {
    const item = ALL_ITEMS.find(function (i) { return i.id === id; });
    longestPrep = Math.max(longestPrep, item.prep);
    if (item.category === "pizzas" || item.category === "deals") ovenItems += qty;
  });

  const extraBatches = Math.max(0, Math.ceil(ovenItems / OVEN_SIZE) - 1);
  const ovenExtra = extraBatches * OVEN_BATCH_MINUTES;
  const busy = isKitchenBusy(getSouthAfricaNow().hour); // getSouthAfricaNow() comes from hours.js
  const busyExtra = busy ? BUSY_EXTRA_MINUTES : 0;
  const total = longestPrep + ovenExtra + busyExtra + SERVE_MINUTES;

  return { min: total, max: total + RANGE_MINUTES, longestPrep: longestPrep, ovenExtra: ovenExtra, busy: busy, busyExtra: busyExtra };
}

// Shows the estimate inside the order drawer.
function renderEstimate(est) {
  if (!est) return;
  document.getElementById("etaTime").textContent = est.min + "-" + est.max + " min";

  const parts = ["Cooking " + est.longestPrep + " min"];
  if (est.ovenExtra > 0) parts.push("oven queue +" + est.ovenExtra);
  if (est.busy) parts.push("busy kitchen +" + est.busyExtra);
  parts.push("serving +" + SERVE_MINUTES);
  document.getElementById("etaDetail").textContent = parts.join(" · ");

  document.getElementById("etaStatus").textContent = est.busy ? "Kitchen is busy" : "Kitchen is quiet";
  document.getElementById("etaStatus").classList.toggle("busy", est.busy);
}

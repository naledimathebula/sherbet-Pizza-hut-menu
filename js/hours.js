// Works out whether we are open, using South African time (SAST)
// even if the phone is set to another time zone.

function getSouthAfricaNow() {
  // Ask the browser what day and hour it is in Johannesburg
  const parts = new Intl.DateTimeFormat("en-ZA", {
    timeZone: "Africa/Johannesburg", weekday: "long", hour: "numeric", minute: "numeric", hour12: false
  }).formatToParts(new Date());

  const get = function (type) { return parts.find(function (p) { return p.type === type; }).value; };
  return { dayName: get("weekday"), hour: Number(get("hour")) % 24 + Number(get("minute")) / 60 };
}

function formatHour(h) { return String(h).padStart(2, "0") + ":00"; }

function renderHours() {
  const now = getSouthAfricaNow();
  const today = HOURS.find(function (h) { return h.day === now.dayName; });
  const isOpen = now.hour >= today.open && now.hour < today.close;

  const badge = document.getElementById("openBadge");
  badge.textContent = isOpen ? "Open now" : "Closed";
  badge.classList.toggle("closed", !isOpen);

  document.getElementById("hoursList").innerHTML = HOURS.map(function (h) {
    const cls = h.day === now.dayName ? ' class="today"' : "";
    return "<li" + cls + "><span>" + h.day + "</span><span>" + formatHour(h.open) + " - " + formatHour(h.close) + "</span></li>";
  }).join("");
}

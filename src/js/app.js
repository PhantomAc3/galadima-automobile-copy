/* ============================================================
   GALADIMA AUTOMOBILE LTD — SITE APPLICATION
   Depends on config.js (window.BUSINESS, waLink, fmtNaira,
   carEnquiryMessage) and cars.js (window.CARS list via const).
   All vehicle information comes from cars.js only.
   ============================================================ */

/* Fallbacks if config.js ever fails to load */
if (!window.BUSINESS) {
  window.BUSINESS = { whatsapp: "2348033449400", whatsappDisplay: "0803 344 9400",
    primaryPhoneIntl: "+2348033449400", email: "galadimaautomobile24@gmail.com" };
  window.waLink = function (m) { return "https://wa.me/2348033449400" + (m ? "?text=" + encodeURIComponent(m) : ""); };
  window.fmtNaira = function (n) { return "\u20A6" + Number(n).toLocaleString("en-NG"); };
  window.carDisplayName = function (c) { return [c.year, c.make, c.model].filter(Boolean).join(" "); };
  window.carEnquiryMessage = function (c) {
    return "Hello Galadima Automobile, I am interested in the " + window.carDisplayName(c) +
      " listed on your website. Please share more details about its availability, price, condition and viewing arrangements.";
  };
}
var ALL_CARS = (typeof CARS !== "undefined") ? CARS : [];
var waLink = window.waLink;
var fmt = function (n) { return !Number(n) ? "Price on request" : window.fmtNaira(n); };
var esc = function (s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
  });
};
var carTitle = function (c) { return window.carDisplayName(c); };
var telHref = "tel:" + window.BUSINESS.primaryPhoneIntl;
var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

var WA_MESSAGES = {
  general: "Hello Galadima Automobile, I found your website and would like to ask about a car. Please share today's available vehicles and prices.",
  ev: "Hello Galadima Automobile, I am interested in your electric vehicles. Please share the electric cars you currently have, their prices and inspection arrangements.",
  cng: "Hello Galadima Automobile, I would like to ask about CNG (compressed natural gas) vehicles or CNG options. Please share what is available and the next steps.",
  armoured: "Hello Galadima Automobile, I am interested in an armoured vehicle. Please share what armoured vehicles are currently available, with specifications and prices.",
  finance: "Hello Galadima Automobile, I would like to discuss finance options for a car from your showroom. Please advise on the process and available terms.",
  tradein: "Hello Galadima Automobile, I would like to discuss trading in my current car. I will share its details in this chat.",
  inspection: "Hello Galadima Automobile, I would like to arrange an inspection / viewing at your Abuja showroom. Please advise on available times.",
  visit: "Hello Galadima Automobile, I would like to visit your showroom at Plot 390, Muhammad Buhari Way, Abuja. Please confirm today's stock and opening hours."
};

/* Monthly payment for an amortising loan. apr is a percent (24 = 24%). */
function monthlyPayment(principal, aprPercent, months) {
  var p = Math.max(0, Number(principal) || 0);
  var n = Math.max(1, Number(months) || 1);
  var r = (Number(aprPercent) || 0) / 100 / 12;
  if (r === 0) return p / n;
  return (p * r) / (1 - Math.pow(1 + r, -n));
}

function specLine(c) {
  var parts = [];
  if (c.year) parts.push(c.year);
  if (c.body) parts.push(c.body);
  if (c.fuel) parts.push(c.fuel);
  if (c.mileage !== null && c.mileage !== undefined)
    parts.push(c.mileage === 0 ? "Brand new" : Number(c.mileage).toLocaleString("en-NG") + " km");
  if (c.transmission) parts.push(c.transmission);
  return parts.join(" · ");
}

function carCard(c) {
  var waMsg = window.carEnquiryMessage(c);
  var badgeClass = c.fuel === "Electric" ? "badge electric" : "badge brand";
  return '<article class="card">' +
    '<div class="card-media"><a href="car-details.html?id=' + c.id + '" aria-label="View details of ' + esc(carTitle(c)) + '">' +
    '<img class="car" src="' + esc(c.image) + '" alt="' + esc(carTitle(c)) + ' — model photo" width="800" height="500" loading="lazy" decoding="async"></a></div>' +
    '<div class="card-body">' +
      '<div><span class="' + badgeClass + '">' + esc(c.badge || "") + '</span></div>' +
      '<h3><a href="car-details.html?id=' + c.id + '">' + esc(carTitle(c)) + '</a></h3>' +
      '<p class="card-sub">' + esc(c.short || "") + '</p>' +
      '<div class="card-price">' + esc(fmt(c.price)) +
        '<small>' + (c.price ? "Published price — confirm current price with us" : "Ask us for price and inspection") + '</small></div>' +
      (specLine(c) ? '<p class="card-specs">' + esc(specLine(c)) + '</p>' : "") +
      '<p class="card-ref" style="margin:.5rem 0 0">Ref: ' + esc(c.ref || "") + '</p>' +
      '<div class="card-actions">' +
        '<a class="btn btn-dark btn-sm" href="car-details.html?id=' + c.id + '">View details</a>' +
        '<a class="btn btn-wa btn-sm" href="' + esc(waLink(waMsg)) + '" target="_blank" rel="noopener noreferrer" aria-label="Enquire on WhatsApp about ' + esc(carTitle(c)) + '">Enquire on WhatsApp</a>' +
      '</div>' +
    '</div></article>';
}

function toast(msg) {
  var t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  window.setTimeout(function () { t.classList.remove("show"); }, 5500);
}

/* ---------- Homepage ---------- */
function renderFeatured() {
  var el = document.getElementById("featuredCars"); if (!el) return;
  var list = ALL_CARS.filter(function (c) { return c.featured; });
  el.innerHTML = list.map(carCard).join("");
}
function renderEV() {
  var el = document.getElementById("evCars"); if (!el) return;
  /* Never repeat a car that is already in the featured section above. */
  var shown = {};
  ALL_CARS.forEach(function (c) { if (c.featured) shown[c.id] = 1; });
  var list = ALL_CARS.filter(function (c) { return c.fuel === "Electric" && !shown[c.id]; });
  el.innerHTML = list.map(carCard).join("");
}
/* Type tiles: counts come from the real inventory; types with no stock
   open an honest WhatsApp enquiry instead of an empty listing page. */
function renderTypes() {
  var el = document.getElementById("typeGrid"); if (!el) return;
  var count = function (fn) { return ALL_CARS.filter(fn).length; };
  var tiles = [
    { label: "Electric", desc: "Battery electric cars", href: "inventory.html?fuel=Electric", n: count(function (c) { return c.fuel === "Electric"; }) },
    { label: "Hybrid", desc: "Petrol-electric cars", href: "inventory.html?fuel=Hybrid", n: count(function (c) { return c.fuel === "Hybrid"; }) },
    { label: "Plug-in hybrid", desc: "Electric + fuel (PHEV)", href: "inventory.html?fuel=Hybrid%20(PHEV)", n: count(function (c) { return c.fuel === "Hybrid (PHEV)"; }) },
    { label: "Petrol / fuel", desc: "Conventional engines", href: "inventory.html?fuel=Petrol", n: count(function (c) { return c.fuel === "Petrol"; }) },
    { label: "CNG", desc: "Compressed natural gas", wa: "cng" },
    { label: "Armoured", desc: "Armoured vehicles on enquiry", wa: "armoured" }
  ];
  el.innerHTML = tiles.map(function (t) {
    var meta = t.wa
      ? '<span class="type-ask">Ask us on WhatsApp</span>'
      : '<span class="type-count">' + t.n + " listed</span>";
    return '<a class="type-tile" href="' + esc(t.href || waLink(WA_MESSAGES[t.wa])) + '"' +
      (t.wa ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" +
      "<strong>" + esc(t.label) + "</strong><span>" + esc(t.desc) + "</span>" + meta + "</a>";
  }).join("");
}

/* ---------- Inventory ---------- */
var inventoryInited = false;
function uniqueVals(key) {
  var seen = {}, out = [];
  ALL_CARS.forEach(function (c) { if (c[key] && !seen[c[key]]) { seen[c[key]] = 1; out.push(c[key]); } });
  return out.sort();
}
function fillSelect(id, values, allLabel) {
  var s = document.getElementById(id); if (!s) return;
  var cur = s.value;
  s.innerHTML = '<option value="">' + esc(allLabel) + "</option>" +
    values.map(function (v) { return '<option value="' + esc(v) + '">' + esc(v) + "</option>"; }).join("");
  if (cur && Array.prototype.some.call(s.options, function (o) { return o.value === cur; })) s.value = cur;
}
function fillModelSelect() {
  var make = (document.getElementById("fMake") || {}).value || "";
  var models = [];
  ALL_CARS.forEach(function (c) {
    if ((!make || c.make === make) && c.model && models.indexOf(c.model) === -1) models.push(c.model);
  });
  fillSelect("fModel", models.sort(), "All models");
}

function readInventoryFilters() {
  var g = function (id) { var e = document.getElementById(id); return e ? e.value.trim() : ""; };
  var min = g("fMin"), max = g("fMax");
  return {
    q: g("q").toLowerCase(), make: g("fMake"), model: g("fModel"), body: g("fBody"),
    fuel: g("fFuel"), year: g("fYear"),
    min: min === "" ? null : Number(min), max: max === "" ? null : Number(max),
    sort: g("fSort") || "featured"
  };
}

function renderInventory() {
  var grid = document.getElementById("inventoryGrid"); if (!grid) return;
  var f = readInventoryFilters();
  var priceFilterActive = f.min !== null || f.max !== null;
  var hiddenForPrice = 0;

  var list = ALL_CARS.filter(function (c) {
    var name = (carTitle(c) + " " + (c.ref || "") + " " + (c.badge || "")).toLowerCase();
    if (f.q && name.indexOf(f.q) === -1) return false;
    if (f.make && c.make !== f.make) return false;
    if (f.model && c.model !== f.model) return false;
    if (f.body && c.body !== f.body) return false;
    if (f.fuel && c.fuel !== f.fuel) return false;
    if (f.year === "unknown" && c.year) return false;
    if (f.year && f.year !== "unknown" && String(c.year) !== f.year) return false;
    if (priceFilterActive) {
      if (!c.price) { hiddenForPrice++; return false; }
      if (f.min !== null && c.price < f.min) return false;
      if (f.max !== null && c.price > f.max) return false;
    }
    return true;
  });

  if (f.sort === "price-low") list.sort(function (a, b) { return (a.price || Infinity) - (b.price || Infinity); });
  else if (f.sort === "price-high") list.sort(function (a, b) { return (b.price || 0) - (a.price || 0); });
  else if (f.sort === "year") list.sort(function (a, b) { return (b.year || 0) - (a.year || 0); });
  else if (f.sort === "name") list.sort(function (a, b) { return carTitle(a).localeCompare(carTitle(b)); });
  else list.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a.id - b.id; });

  var count = document.getElementById("resultCount");
  if (count) count.textContent = list.length + " car" + (list.length === 1 ? "" : "s") + " found";
  var note = document.getElementById("resultNote");
  if (note) {
    note.textContent = priceFilterActive && hiddenForPrice > 0
      ? hiddenForPrice + " car" + (hiddenForPrice === 1 ? " with no published price is" : "s with no published price are") +
        " hidden by your price filter — clear the price filter to include cars priced on request."
      : "";
  }
  grid.innerHTML = list.length ? list.map(carCard).join("") :
    '<div class="not-found"><h3>No cars match your search</h3>' +
    "<p>Try widening your filters — or tell us what you are looking for on WhatsApp and we will help if we can.</p>" +
    '<p><a class="btn btn-wa" href="' + esc(waLink(WA_MESSAGES.general)) + '" target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a> ' +
    '<button class="btn btn-light" type="button" id="emptyClearBtn">Clear all filters</button></p></div>';
  var clearBtn = document.getElementById("emptyClearBtn");
  if (clearBtn) clearBtn.addEventListener("click", clearInventoryFilters);
  syncInventoryUrl(f);
}

function syncInventoryUrl(f) {
  if (!document.getElementById("inventoryGrid")) return;
  var p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.make) p.set("make", f.make);
  if (f.model) p.set("model", f.model);
  if (f.body) p.set("body", f.body);
  if (f.fuel) p.set("fuel", f.fuel);
  if (f.year) p.set("year", f.year);
  if (f.min !== null) p.set("min", f.min);
  if (f.max !== null) p.set("max", f.max);
  if (f.sort && f.sort !== "featured") p.set("sort", f.sort);
  var qs = p.toString();
  try { window.history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "")); } catch (e) { /* file:// etc. */ }
}

function clearInventoryFilters() {
  ["q", "fMin", "fMax"].forEach(function (id) { var e = document.getElementById(id); if (e) e.value = ""; });
  ["fMake", "fModel", "fBody", "fFuel", "fYear"].forEach(function (id) { var e = document.getElementById(id); if (e) e.value = ""; });
  var sort = document.getElementById("fSort"); if (sort) sort.value = "featured";
  fillModelSelect();
  renderInventory();
  var q = document.getElementById("q"); if (q) q.focus();
}

function initInventory() {
  if (inventoryInited || !document.getElementById("inventoryGrid")) return;
  inventoryInited = true;
  fillSelect("fMake", uniqueVals("make"), "All makes");
  fillSelect("fBody", uniqueVals("body"), "All body types");
  fillSelect("fFuel", uniqueVals("fuel"), "All fuel types");
  var years = []; ALL_CARS.forEach(function (c) { if (c.year && years.indexOf(c.year) === -1) years.push(c.year); });
  fillSelect("fYear", years.sort(function (a, b) { return b - a; }), "All years");
  var yearSel = document.getElementById("fYear");
  if (yearSel && ALL_CARS.some(function (c) { return !c.year; })) {
    var o = document.createElement("option"); o.value = "unknown"; o.textContent = "Year not stated"; yearSel.appendChild(o);
  }
  fillModelSelect();

  /* URL parameters (from homepage finder, EV nav link, shared links) */
  var p = new URLSearchParams(location.search);
  var setVal = function (id, v) { var e = document.getElementById(id); if (e && v) e.value = v; };
  /* A fuel type can be requested that has no car listed right now (e.g. CNG):
     keep it selectable so the filter genuinely applies and shows the honest
     empty state instead of silently resetting to "all cars". */
  var urlFuel = p.get("fuel");
  if (urlFuel) {
    var fuelSel = document.getElementById("fFuel");
    if (fuelSel && !Array.prototype.some.call(fuelSel.options, function (o) { return o.value === urlFuel; })) {
      var fo = document.createElement("option"); fo.value = urlFuel; fo.textContent = urlFuel; fuelSel.appendChild(fo);
    }
  }
  setVal("q", p.get("q")); setVal("fMake", p.get("make")); setVal("fBody", p.get("body"));
  setVal("fFuel", p.get("fuel")); setVal("fYear", p.get("year"));
  setVal("fMin", p.get("min")); setVal("fMax", p.get("max") || p.get("maxPrice"));
  setVal("fSort", p.get("sort"));
  fillModelSelect();
  setVal("fModel", p.get("model"));

  ["q", "fMake", "fModel", "fBody", "fFuel", "fYear", "fMin", "fMax", "fSort"].forEach(function (id) {
    var e = document.getElementById(id); if (!e) return;
    e.addEventListener("input", function () { if (id === "fMake") { fillModelSelect(); } renderInventory(); });
    e.addEventListener("change", function () { if (id === "fMake") { fillModelSelect(); } renderInventory(); });
  });
  var clear = document.getElementById("clearFilters");
  if (clear) clear.addEventListener("click", clearInventoryFilters);
  renderInventory();
}

/* ---------- Car detail ---------- */
function renderDetail() {
  var el = document.getElementById("carDetail"); if (!el) return;
  var id = Number(new URLSearchParams(location.search).get("id"));
  var c = ALL_CARS.find(function (x) { return x.id === id; });
  if (!c) {
    el.innerHTML = '<div class="not-found"><h2>We could not find that car</h2>' +
      "<p>The listing may have changed. Browse the cars currently listed, or ask us on WhatsApp what is in the showroom today.</p>" +
      '<p><a class="btn btn-dark" href="inventory.html">Browse available cars</a> <a class="btn btn-wa" href="' +
      esc(waLink(WA_MESSAGES.general)) + '" target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a></p></div>';
    document.title = "Car not found — Galadima Automobile Ltd";
    return;
  }
  var name = carTitle(c);
  document.title = name + (c.year ? " (" + c.year + ")" : "") + " — Galadima Automobile Ltd";
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", name + " at Galadima Automobile Ltd, Abuja. " +
    (c.price ? "Published price " + fmt(c.price) + " — confirm current price. " : "Price on request. ") +
    "Message us on WhatsApp to arrange an inspection.");

  var specs = [["Year", c.year], ["Body type", c.body], ["Fuel / power", c.fuel],
    ["Mileage", (c.mileage === null || c.mileage === undefined) ? null : (c.mileage === 0 ? "Brand new" : Number(c.mileage).toLocaleString("en-NG") + " km")],
    ["Transmission", c.transmission], ["Website ref", c.ref]]
    .filter(function (pair) { return pair[1]; });
  var gallery = (c.images && c.images.length) ? c.images : [c.image];

  var walkaround = c.video
    ? '<h2>Walkaround film</h2><div class="video-frame" style="aspect-ratio:16/10;max-height:none">' +
      '<video controls preload="none" poster="' + esc(c.image) + '" src="' + esc(c.video) +
      '" aria-label="Walkaround film of the ' + esc(name) + '"></video></div>'
    : '<div class="walkaround-note"><h3>See this car in person</h3>' +
      "<p>We do not yet have a walkaround film for this car on the website. Message us on WhatsApp and ask — we can share photos or a film of the exact car in our showroom.</p>" +
      '<a class="btn btn-wa btn-sm" href="' + esc(waLink("Hello Galadima Automobile, please send me photos or a walkaround film of the " + name + (c.ref ? " (" + c.ref + ")" : "") + " listed on your website.")) +
      '" target="_blank" rel="noopener noreferrer">Ask for photos / film on WhatsApp</a></div>';

  var financeBox = c.price
    ? '<hr style="border-color:var(--line);margin:1.2rem 0">' +
      '<label class="small-label" for="dDeposit">Deposit (\u20A6)</label>' +
      '<input type="number" id="dDeposit" value="15000000" min="0" step="500000" inputmode="numeric">' +
      '<label class="small-label" for="dTerm" style="margin-top:.9rem">Term (months)</label>' +
      '<select id="dTerm"><option>12</option><option>24</option><option>36</option><option selected>48</option><option>60</option></select>' +
      '<label class="small-label" for="dApr" style="margin-top:.9rem">Illustrative APR (%) — example only</label>' +
      '<input type="number" id="dApr" value="24" step="0.5" min="0" max="100" inputmode="decimal">' +
      '<p style="margin:1rem 0 .2rem">Estimated monthly payment</p>' +
      '<div class="calc-out" id="dMonthly">\u2014</div>' +
      '<p style="margin:.3rem 0 0" id="dFinanceAmt"></p>' +
      '<p class="disclaimer">Illustration only — not a finance quotation or approval. Actual terms are subject to confirmation by the financing provider.</p>'
    : '<p class="disclaimer" style="border-top:0;padding-top:0">Finance figures depend on the confirmed price and lender terms. Message us and we will talk through your options.</p>';

  var related = ALL_CARS.filter(function (x) { return x.id !== c.id && (x.fuel && x.fuel === c.fuel || x.body && c.body && x.body === c.body); }).slice(0, 3);

  el.innerHTML =
    '<div class="detail-grid"><div>' +
      '<span class="' + (c.fuel === "Electric" ? "badge electric" : "badge brand") + '">' + esc(c.badge || "") + "</span>" +
      "<h1>" + esc(name) + "</h1>" +
      (specLine(c) ? '<p class="lead">' + esc(specLine(c)) + "</p>" : "") +
      '<div class="gallery-main"><img id="detailMainImg" src="' + esc(gallery[0]) + '" alt="' + esc(name) + ' — model photo" width="1000" height="625"></div>' +
      (gallery.length > 1
        ? '<div class="thumbs" role="group" aria-label="More photos">' + gallery.map(function (src, i) {
            return '<button type="button" data-thumb="' + esc(src) + '" aria-current="' + (i === 0) + '" aria-label="Photo ' + (i + 1) + '"><img src="' + esc(src) + '" alt="" loading="lazy"></button>';
          }).join("") + "</div>" : "") +
      '<p class="photo-note">' + esc(c.photoNote || "") + "</p>" +
      '<div class="spec-table">' + specs.map(function (pair) {
        return '<div class="spec-box"><span>' + esc(pair[0]) + "</span><b>" + esc(pair[1]) + "</b></div>";
      }).join("") + "</div>" +
      "<h2>Details</h2><ul class=\"detail-list\">" + c.features.map(function (ft) { return "<li>" + esc(ft) + "</li>"; }).join("") + "</ul>" +
      "<p>Galadima Automobile Ltd has been registered with the Corporate Affairs Commission of Nigeria (RC 1770415) since 2 May 2009. To inspect this car, visit our showroom at Plot 390, Muhammad Buhari Way, Central Business District, Abuja.</p>" +
      walkaround +
    "</div>" +
    '<aside class="panel panel-sticky" aria-label="Enquire about this car">' +
      '<div class="price">' + esc(fmt(c.price)) + "</div>" +
      "<p style=\"color:var(--muted);margin:.3rem 0 0\">" + (c.price ? "Published price — please confirm it is still current." : "Price on request — message us for today's price.") + "</p>" +
      financeBox +
      '<a class="btn btn-wa btn-block" style="margin-top:1.1rem" href="' + esc(waLink(window.carEnquiryMessage(c))) + '" target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a>' +
      '<a class="btn btn-primary btn-block" style="margin-top:.6rem" href="inspection.html?car=' + encodeURIComponent(name) + '">Book an inspection</a>' +
      '<a class="btn btn-light btn-block" style="margin-top:.6rem" href="trade-in.html">Trade in your current car</a>' +
      '<a class="btn btn-light btn-block" style="margin-top:.6rem" href="' + esc(telHref) + '">Call ' + esc(window.BUSINESS.whatsappDisplay) + "</a>" +
    "</aside></div>" +
    (related.length ? '<section style="margin-top:3rem"><h2>You may also like</h2><div class="grid" style="margin-top:1.4rem">' + related.map(carCard).join("") + "</div></section>" : "");

  /* Gallery thumbnails */
  el.querySelectorAll("[data-thumb]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var img = document.getElementById("detailMainImg");
      if (img) img.src = btn.getAttribute("data-thumb");
      el.querySelectorAll("[data-thumb]").forEach(function (b) { b.setAttribute("aria-current", b === btn ? "true" : "false"); });
    });
  });

  /* Mini finance estimate */
  if (c.price) {
    var calc = function () {
      var depEl = document.getElementById("dDeposit"), termEl = document.getElementById("dTerm"), aprEl = document.getElementById("dApr");
      var dep = Math.min(Math.max(0, Number(depEl.value) || 0), c.price);
      var principal = c.price - dep;
      var monthly = monthlyPayment(principal, aprEl.value, termEl.value);
      document.getElementById("dMonthly").textContent = fmt(Math.round(monthly)) + "/month";
      var amt = document.getElementById("dFinanceAmt");
      if (amt) amt.textContent = "Amount to finance: " + fmt(principal) + " · Estimated total interest: " +
        fmt(Math.round(monthly * Number(termEl.value) - principal));
    };
    ["dDeposit", "dTerm", "dApr"].forEach(function (sid) {
      var e1 = document.getElementById(sid);
      if (e1) { e1.addEventListener("input", calc); e1.addEventListener("change", calc); }
    });
    calc();
  }

  /* Structured data for this vehicle (no invented price/availability) */
  try {
    var ld = {
      "@context": "https://schema.org", "@type": "Vehicle",
      name: name, brand: { "@type": "Brand", name: c.make }, model: c.model || undefined,
      vehicleConfiguration: c.body || undefined, fuelType: c.fuel || undefined,
      productionDate: c.year ? String(c.year) : undefined,
      image: new URL(c.image, location.href).href,
      description: (c.short ? c.short + ". " : "") + (c.photoNote || "")
    };
    if (c.price) ld.offers = { "@type": "Offer", priceCurrency: "NGN", price: c.price,
      seller: { "@type": "AutoDealer", name: "Galadima Automobile Ltd" } };
    Object.keys(ld).forEach(function (k) { if (ld[k] === undefined) delete ld[k]; });
    var script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(ld);
    document.head.appendChild(script);
  } catch (e) { /* structured data is progressive enhancement */ }
}

/* ---------- Finance page calculator ---------- */
function initFinanceCalc() {
  var priceRange = document.getElementById("finPriceRange"); if (!priceRange) return;
  var priceNum = document.getElementById("finPriceNum");
  var depRange = document.getElementById("finDepositRange");
  var depNum = document.getElementById("finDepositNum");
  var aprEl = document.getElementById("finApr");
  var termEl = document.getElementById("finTerm");
  var outMonthly = document.getElementById("finMonthly");
  var outFinance = document.getElementById("finFinanceAmt");
  var outTotal = document.getElementById("finTotal");
  var outInterest = document.getElementById("finInterest");
  var outDeposit = document.getElementById("finDepositOut");
  var waBtn = document.getElementById("finWa");

  function upd(from) {
    var price = Math.max(0, Number(priceNum.value) || 0);
    var deposit = Math.min(Math.max(0, Number(depNum.value) || 0), price);
    if (from !== "depNum") depNum.value = deposit;
    priceRange.value = Math.min(Number(priceRange.max), price);
    depRange.value = deposit;
    if (Number(depRange.max) < price) depRange.max = price;
    var apr = Math.min(100, Math.max(0, Number(aprEl.value) || 0));
    var months = Number(termEl.value) || 48;
    var principal = price - deposit;
    var monthly = principal > 0 ? monthlyPayment(principal, apr, months) : 0;
    var total = monthly * months;
    outMonthly.textContent = fmt(Math.round(monthly)) + "/month";
    outFinance.textContent = fmt(principal);
    outTotal.textContent = fmt(Math.round(total));
    outInterest.textContent = fmt(Math.max(0, Math.round(total - principal)));
    outDeposit.textContent = fmt(deposit);
    if (waBtn) {
      var msg = "Hello Galadima Automobile, I used the finance calculator on your website and would like to discuss these figures. Car price: " + fmt(price) + ", deposit: " + fmt(deposit) + ", amount to finance: " + fmt(principal) +
        ", illustrative APR " + apr + "% over " + months + " months = approx. " + fmt(Math.round(monthly)) + "/month. " +
        "Please advise on the actual finance options and terms available.";
      waBtn.href = waLink(msg);
    }
  }
  priceRange.addEventListener("input", function () { priceNum.value = priceRange.value; upd("range"); });
  priceNum.addEventListener("input", function () { upd("priceNum"); });
  depRange.addEventListener("input", function () { depNum.value = depRange.value; upd("range"); });
  depNum.addEventListener("input", function () { upd("depNum"); });
  aprEl.addEventListener("input", function () { upd("apr"); });
  termEl.addEventListener("change", function () { upd("term"); });
  upd();
}

/* ---------- WhatsApp handoff forms ----------
   There is no backend on this static site, so forms never
   pretend to save anything. Submitting builds a WhatsApp
   message from the visitor's own answers and presents a
   clearly labelled button that opens WhatsApp with it
   prefilled. Nothing is sent until the visitor taps it. */
function formField(fd, key) { var v = fd.get(key); return v ? String(v).trim() : ""; }

function buildFormMessage(type, fd, form) {
  var lines = [];
  if (type === "tradein") {
    lines.push("Hello Galadima Automobile, I would like to discuss trading in my current car.");
    lines.push("Name: " + formField(fd, "name"));
    lines.push("My WhatsApp number: " + formField(fd, "phone"));
    lines.push("Car: " + [formField(fd, "make"), formField(fd, "model"), formField(fd, "year")].filter(Boolean).join(" "));
    if (formField(fd, "mileage")) lines.push("Mileage: " + formField(fd, "mileage"));
    if (formField(fd, "condition")) lines.push("Condition: " + formField(fd, "condition"));
    if (formField(fd, "notes")) lines.push("Additional information: " + formField(fd, "notes"));
    var photoInput = form.querySelector('input[name="photos"]');
    var n = photoInput && photoInput.files ? photoInput.files.length : 0;
    if (n > 0) lines.push("I have " + n + " photo(s) of the car ready to attach in this chat.");
    lines.push("Please let me know the next steps for an assessment. I understand no valuation can be given until you see the car.");
  } else if (type === "inspection") {
    lines.push("Hello Galadima Automobile, I would like to arrange an inspection / viewing at your Abuja showroom.");
    lines.push("Name: " + formField(fd, "name"));
    lines.push("Contact number: " + formField(fd, "phone"));
    lines.push("Vehicle of interest: " + (formField(fd, "car") || "Not specified yet"));
    if (formField(fd, "date")) lines.push("Preferred date: " + formField(fd, "date"));
    if (formField(fd, "time")) lines.push("Preferred time: " + formField(fd, "time"));
    if (formField(fd, "notes")) lines.push("Message: " + formField(fd, "notes"));
    lines.push("Please confirm whether this time works. I understand the inspection is only confirmed once you reply.");
  } else if (type === "finance") {
    lines.push("Hello Galadima Automobile, I would like to discuss finance options.");
    lines.push("Name: " + formField(fd, "name"));
    lines.push("Phone: " + formField(fd, "phone"));
    if (formField(fd, "car")) lines.push("Car of interest: " + formField(fd, "car"));
    var fm = document.getElementById("finMonthly");
    if (fm && fm.textContent !== "\u2014") {
      lines.push("Calculator estimate I saw: " + fm.textContent + " (amount to finance " +
        (document.getElementById("finFinanceAmt") || {}).textContent + ", illustrated at the APR I entered).");
    }
    if (formField(fd, "notes")) lines.push("Message: " + formField(fd, "notes"));
    lines.push("Please advise on actual finance options and terms available.");
  } else {
    lines.push("Hello Galadima Automobile, I have an enquiry from your website.");
    lines.push("Name: " + formField(fd, "name"));
    lines.push("Phone: " + formField(fd, "phone"));
    if (formField(fd, "email")) lines.push("Email: " + formField(fd, "email"));
    if (formField(fd, "car")) lines.push("I am interested in: " + formField(fd, "car"));
    if (formField(fd, "message")) lines.push("Message: " + formField(fd, "message"));
  }
  return lines.filter(function (l) { return !/:\s*$/.test(l); }).join("\n");
}

function initWaForms() {
  document.querySelectorAll("form[data-wa-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      /* Light-touch validation beyond native `required` */
      var phone = form.querySelector('[name="phone"]');
      var ok = true;
      form.querySelectorAll(".field").forEach(function (f) { f.classList.remove("invalid"); });
      if (phone) {
        var digits = phone.value.replace(/\D/g, "");
        if (digits.length < 7) {
          ok = false;
          var wrap = phone.closest(".field"); if (wrap) wrap.classList.add("invalid");
          phone.focus();
        }
      }
      var dateInput = form.querySelector('[name="date"]');
      if (dateInput && dateInput.value) {
        var today = new Date(); today.setHours(0, 0, 0, 0);
        if (new Date(dateInput.value + "T00:00:00") < today) {
          ok = false;
          var w2 = dateInput.closest(".field"); if (w2) w2.classList.add("invalid");
          dateInput.focus();
        }
      }
      if (!ok) { toast("Please check the highlighted field and try again."); return; }

      var fd = new FormData(form);
      var msg = buildFormMessage(form.getAttribute("data-wa-form"), fd, form);
      var box = form.querySelector(".form-success");
      if (!box) return;
      var link = box.querySelector(".form-success-link");
      if (link) link.href = waLink(msg);
      box.classList.add("show");
      box.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });
      if (link) link.focus({ preventScroll: true });
      toast("Your enquiry is ready. Tap \u201CSend on WhatsApp\u201D to send it to Galadima Automobile \u2014 nothing has been sent yet.");
    });
  });

  /* Prefill the car of interest from ?car= links (detail page, cards) */
  var preset = new URLSearchParams(location.search).get("car");
  if (preset) {
    document.querySelectorAll('[name="car"]').forEach(function (el) { el.value = preset; });
    var sel = document.getElementById("interestCarSelect");
    if (sel) {
      var found = Array.prototype.some.call(sel.options, function (o) { return o.value === preset; });
      if (found) sel.value = preset;
    }
  }
  /* Inspection date cannot be in the past */
  document.querySelectorAll('input[name="date"]').forEach(function (d) {
    var t = new Date(); t.setHours(0, 0, 0, 0);
    d.min = t.toISOString().slice(0, 10);
  });
}

/* Populate the inspection page's vehicle picker from inventory */
function initCarPicker() {
  var sel = document.getElementById("interestCarSelect"); if (!sel) return;
  ALL_CARS.forEach(function (c) {
    var o = document.createElement("option");
    o.value = carTitle(c); o.textContent = carTitle(c) + " (" + (c.ref || "") + ")";
    sel.appendChild(o);
  });
  sel.addEventListener("change", function () {
    var fields = document.querySelectorAll('[name="car"]');
    fields.forEach(function (f) { if (f !== sel) f.value = sel.value; });
  });
}

/* ---------- Showroom films (portrait, genuine, click-to-play) ----------
   Files expected at public/videos/show-room-1.mp4 and
   public/videos/show-room-2.mp4 (the owner's showroom clips).
   If a file is not yet in the project, the player is replaced
   by its genuine poster frame and an honest note — we never
   substitute stock or generated footage. */
function initShowroomVideos() {
  document.querySelectorAll("video[data-video-src]").forEach(function (video) {
    var src = video.getAttribute("data-video-src");
    var frame = video.closest(".video-frame") || video.parentElement;
    var note = frame ? frame.querySelector(".video-missing-note") : null;
    var markMissing = function () {
      video.removeAttribute("controls");
      video.removeAttribute("src");
      if (note) note.hidden = false;
      video.setAttribute("aria-label", "Showroom film not yet added");
      /* Show the genuine poster frame as a plain image (some mobile
         browsers render an empty player for a <video> with no src). */
      var poster = video.getAttribute("poster");
      if (poster && frame && !frame.querySelector(".video-poster-img")) {
        var img = document.createElement("img");
        img.className = "video-poster-img";
        img.src = poster;
        img.alt = "";
        img.setAttribute("aria-hidden", "true");
        img.loading = "lazy";
        frame.insertBefore(img, video);
        video.style.display = "none";
      }
    };
    video.addEventListener("error", markMissing, true);
    /* On a web server, check the film exists before offering play.
       When the page is opened directly from disk (file://), fetch is
       not allowed — trust the src there so local previews still play;
       the error listener above still handles a genuinely missing file. */
    var onWeb = /^https?:$/i.test(location.protocol);
    if (!onWeb || !window.fetch) {
      video.src = src;
      video.controls = true;
      video.preload = "none";
      return;
    }
    fetch(src, { method: "HEAD" }).then(function (res) {
      if (!res.ok) { markMissing(); return; }
      video.src = src;
      video.controls = true;
      video.preload = "none";
    }).catch(markMissing);
  });
}

/* ---------- Central WhatsApp links in static HTML ---------- */
function initConfigLinks() {
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    var key = a.getAttribute("data-wa");
    var msg = a.getAttribute("data-wa-msg") || WA_MESSAGES[key] || WA_MESSAGES.general;
    a.href = waLink(msg);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
}

/* ---------- Mobile menu ---------- */
function initMenu() {
  var btn = document.querySelector(".menu-toggle");
  var menu = document.querySelector(".menu");
  if (!btn || !menu) return;
  var close = function () { menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); };
  btn.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("open")) { close(); btn.focus(); } });
  document.addEventListener("click", function (e) {
    if (menu.classList.contains("open") && !e.target.closest("header.site")) close();
  });
}

/* ---------- Homepage quick finder ---------- */
function initHeroSearch() {
  var form = document.getElementById("heroSearch"); if (!form) return;
  var makeSel = document.getElementById("heroMake");
  if (makeSel) {
    var cur = makeSel.value;
    makeSel.innerHTML = '<option value="">All makes</option>' +
      uniqueVals("make").map(function (m) { return '<option value="' + esc(m) + '">' + esc(m) + "</option>"; }).join("");
    makeSel.value = cur;
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var p = new URLSearchParams();
    var make = (document.getElementById("heroMake") || {}).value || "";
    var fuel = (document.getElementById("heroFuel") || {}).value || "";
    var body = (document.getElementById("heroBody") || {}).value || "";
    var max = (document.getElementById("heroMax") || {}).value || "";
    if (make) p.set("make", make);
    if (fuel && fuel !== "Any") p.set("fuel", fuel);
    if (body && body !== "Any") p.set("body", body);
    if (max) p.set("max", max);
    location.href = "inventory.html" + (p.toString() ? "?" + p.toString() : "");
  });
}

/* ---------- Counters ---------- */
function initCounters() {
  var counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;
  if (reducedMotion || !("IntersectionObserver" in window)) {
    counters.forEach(function (el) { el.textContent = el.getAttribute("data-count"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target, target = Number(el.getAttribute("data-count")), cur = 0;
      var tick = function () {
        cur += Math.ceil(target / 40);
        if (cur >= target) cur = target;
        el.textContent = cur;
        if (cur < target) requestAnimationFrame(tick);
      };
      tick(); io.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach(function (c) { io.observe(c); });
}

/* ---------- Homepage brand intro ----------
   The ribbon loop runs in CSS; here we only scrub the dismissal with
   scroll (fully reversible) and hand the reveal progress to CSS so the
   hero can rise in behind the fading intro. */
function initBrandIntro() {
  var intro = document.getElementById("brandIntro");
  if (!intro) return;
  var skip = intro.querySelector(".bi-skip");
  var hint = intro.querySelector(".bi-hint");
  var fx = intro.querySelector(".bi-fx");
  var logoExit = document.getElementById("biLogoExit");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) intro.classList.add("revealed");
  else setTimeout(function () { intro.classList.add("revealed"); }, 3200);

  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function smooth(v) { return v * v * (3 - 2 * v); }
  function seg(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }

  /* Scroll distance the intro completes over. Measured once per resize
     instead of inside the scroll handler: reading scrollHeight/offsetHeight
     every frame forces a fresh layout and is a classic source of phone jank. */
  var track = document.querySelector(".bi-track");
  var narrow = window.matchMedia("(max-width: 900px)");
  var distance = 1;
  var lastH = window.innerHeight;
  function measure() {
    /* The scrub distance is exactly the runway height (55svh on phones,
       150vh on larger screens); clamped to the scrollable range. */
    var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    var want = track ? track.offsetHeight : window.innerHeight * 0.8;
    distance = Math.max(1, Math.min(want, maxScroll));
  }

  /* The hero write-up reveal is time-smoothed so it always plays, even when a
     fast touch fling skips straight over the reveal band of the scrub. */
  var heroShown = 0, heroTarget = 0, heroRaf = null;
  function heroTick() {
    heroRaf = null;
    heroShown += (heroTarget - heroShown) * (reduced ? 1 : 0.16);
    if (Math.abs(heroTarget - heroShown) < 0.003) heroShown = heroTarget;
    document.documentElement.style.setProperty("--intro-t", String(heroShown));
    if (heroShown !== heroTarget) heroRaf = window.requestAnimationFrame(heroTick);
  }
  function queueReveal(v) {
    heroTarget = v;
    if (heroRaf === null) heroRaf = window.requestAnimationFrame(heroTick);
  }

  var done = false, ticking = false;
  function update() {
    ticking = false;
    var t = clamp(window.scrollY / distance, 0, 1);
    /* Once fully revealed, do no per-frame work at all. */
    if (done && t >= 1) return;
    /* Staged exit:
       1) emblem, logo and ribbon film lift away upward,
       2) a plain black beat,
       3) the hero rises into view and stays readable. */
    var exit = smooth(seg(t, 0, .45));
    var dark = smooth(seg(t, .45, .55));
    var hero = smooth(seg(t, .55, .85));
    if (fx) {
      fx.style.opacity = String(1 - exit);
      fx.style.transform = "translateY(" + (-14 * exit) + "%)";
    }
    if (logoExit) {
      logoExit.style.opacity = String(1 - exit);
      logoExit.style.transform = "translateY(" + (-18 * exit) + "%)";
    }
    intro.style.opacity = String(1 - dark);
    queueReveal(hero);
    if (hint) hint.style.opacity = String(1 - clamp(t * 3, 0, 1));
    if (skip) {
      skip.style.opacity = String(1 - clamp(t * 2, 0, 1));
      skip.style.pointerEvents = t >= 1 ? "none" : "auto";
    }
    intro.style.visibility = t >= 1 ? "hidden" : "visible";
    document.body.classList.toggle("bi-active", t < 1);
    done = t >= 1;
  }
  /* One update per animation frame, no matter how many scroll events fire. */
  function schedule() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", function () {
    var h = window.innerHeight;
    /* Ignore the small height change when a phone's URL bar hides/shows:
       re-measuring there would make the reveal jump mid-swipe. */
    if (narrow.matches && Math.abs(h - lastH) < 120) return;
    lastH = h;
    measure();
    done = false;
    schedule();
  });
  window.addEventListener("load", function () { measure(); schedule(); });
  if (skip) skip.addEventListener("click", function () {
    done = false;
    window.scrollTo({ top: distance + 1, behavior: reduced ? "auto" : "smooth" });
  });
  measure();
  update();
}

document.addEventListener("DOMContentLoaded", function () {
  initConfigLinks();
  initMenu();
  initBrandIntro();
  renderFeatured();
  renderEV();
  renderTypes();
  initHeroSearch();
  initInventory();
  renderDetail();
  initFinanceCalc();
  initCarPicker();
  initWaForms();
  initShowroomVideos();
  initCounters();
});

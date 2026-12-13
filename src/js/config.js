/* ============================================================
   GALADIMA AUTOMOBILE LTD — CENTRAL BUSINESS CONFIGURATION
   ------------------------------------------------------------
   To change the WhatsApp number, phone numbers, email or
   address, edit ONLY this file. Every JavaScript-generated
   WhatsApp link on the site is built from here, and static
   links in the HTML carry data-wa attributes that this
   configuration rewrites on page load.

   Never invent a number: 2348033449400 is the dealership's
   existing published WhatsApp number (0803 344 9400).
   ============================================================ */
window.BUSINESS = {
  name: "Galadima Automobile Ltd",
  shortName: "Galadima Automobile",
  rc: "1770415",
  established: "2 May 2009",
  establishedYear: 2009,

  /* WhatsApp — international format, digits only, no "+" or spaces */
  whatsapp: "2348033449400",
  whatsappDisplay: "0803 344 9400",

  /* All published phone numbers (tel: links are built from these) */
  phones: [
    { display: "0803 344 9400", intl: "+2348033449400", label: "Showroom (also WhatsApp)" },
    { display: "0908 888 8577", intl: "+2349088888577", label: "Showroom" },
    { display: "0704 444 9284", intl: "+2347044449284", label: "Showroom" },
    { display: "0703 186 9949", intl: "+2347031869949", label: "Showroom" }
  ],
  primaryPhoneIntl: "+2348033449400",

  email: "galadimaautomobile24@gmail.com",
  address: {
    line1: "Plot 390, Muhammad Buhari Way",
    line2: "Central Business District, Abuja",
    country: "Nigeria"
  },
  /* Opening hours are not published by the business — do not
     invent them. The site tells visitors to call/WhatsApp ahead
     until the owner supplies confirmed hours. */
  openingHoursNote: "Please call or WhatsApp ahead to confirm today's stock and showroom opening hours.",

  instagram: "https://www.instagram.com/galadimaautomobile_/",
  instagramHandle: "@galadimaautomobile_",

  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Galadima+Automobile+Plot+390+Muhammad+Buhari+Way+Abuja"
};

/* --- Shared helpers (used by app.js) --- */
window.waLink = function (message) {
  var base = "https://wa.me/" + window.BUSINESS.whatsapp;
  return message ? base + "?text=" + encodeURIComponent(message) : base;
};

window.carDisplayName = function (c) {
  return [c.year, c.make, c.model].filter(Boolean).join(" ");
};

/* Vehicle-specific WhatsApp enquiry message.
   Only facts present in the inventory record are included. */
window.carEnquiryMessage = function (c) {
  var name = window.carDisplayName(c);
  var pricePart = c.price
    ? " I see a published price of " + window.fmtNaira(c.price) + " on your website — please confirm if this is still current."
    : " Please share its price, condition and viewing arrangements.";
  var refPart = c.ref ? " (Website ref: " + c.ref + ")" : "";
  return "Hello Galadima Automobile, I am interested in the " + name + refPart +
    " listed on your website." + pricePart +
    " Please let me know if it is still available.";
};

window.fmtNaira = function (n) {
  return "\u20A6" + Number(n).toLocaleString("en-NG");
};

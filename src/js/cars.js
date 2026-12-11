// ============================================================
// GALADIMA AUTOMOBILE LTD — LISTINGS (corrected)
// Only cars Galadima actually posted about on Instagram (@galadimaautomobile_):
//  - Rolls-Royce: "ROLLS ROYCE AVAILABLE IN GALADIMAAUTOMOBILE" (model/price not stated → no invented details)
//  - Toyota Camry Hybrid 2025: Galadima post, DM for inspection (no price published)
//  - Avatr 12 2025: Galadima posts; ₦90m in Instagram post text ("Brand New AVATAR 12 2025. Price: 90m") — CONFIRM current price
//  - Changan Oshan Z6 2024: Carmart Aug 2024 — ₦75,000,000 published
//  - Nezha U Series Electric: Galadima post specs (no price published)
// No generic/illustrative cars. No invented prices, years or specs:
// fields are null/omitted where the source post does not state them.
// Photos in public/images/cars/ are real model photos (Wikimedia Commons) matching
// each model — replace with Galadima's own showroom photos when available;
// detail pages disclose that the photo shows the model.
// ============================================================
const CARS = [
  {id:1, make:"Rolls-Royce", model:"", year:null, price:0, fuel:null, body:null, badge:"Luxury",
   short:"Available in our Abuja showroom",
   image:"public/images/cars/rolls-royce.jpg",
   photoNote:"Photo shows a Rolls-Royce Phantom. Our post announced a Rolls-Royce available in showroom without naming the model — DM/call for the exact car, specification and price.",
   features:["Rolls-Royce available at Galadima Automobile — Plot 390, Muhammad Buhari Way, Abuja (per Galadima Instagram post)","Model, specification & price on request — DM or call to inspect"]},
  {id:2, make:"Toyota", model:"Camry Hybrid", year:2025, price:0, fuel:"Hybrid", body:"Saloon", badge:"New Arrival",
   short:"2025 model · Hybrid",
   image:"public/images/cars/toyota-camry-hybrid-2025.jpg",
   photoNote:"Photo shows a 2025 Toyota Camry Hybrid (the model). DM for inspection or details of the exact car in our showroom.",
   features:["2025 Toyota Camry Hybrid — elegance, comfort, and efficiency in one perfect ride (per Galadima post)","Now available at Galadima Automobile — DM for inspection or details"]},
  {id:3, make:"Avatr", model:"12", year:2025, price:90000000, fuel:"Electric", body:"Saloon", badge:"Electric",
   short:"Premium electric luxury saloon",
   image:"public/images/cars/avatr-12.jpg",
   photoNote:"Photo shows the Avatr 12 model (also written “Avatar 12” in Galadima's posts). DM for photos of the exact car in our showroom.",
   features:["2025 Avatr 12 — the future just arrived (per Galadima post)","Premium electric luxury sedan","₦90,000,000 published in Instagram post text — please confirm current price before purchase"]},
  {id:4, make:"Changan", model:"Oshan Z6", year:2024, price:75000000, fuel:"Hybrid (PHEV)", body:"SUV", badge:"Plug-in Hybrid",
   short:"Plug-in hybrid SUV",
   image:"public/images/cars/changan-oshan-z6.jpg",
   photoNote:"Photo shows the Changan Oshan Z6 (UNI-Z) model. DM for photos of the exact car in our showroom.",
   features:["Plug-in hybrid — use electric and fuel simultaneously; switch to electric when fuel runs low (Carmart)","Up to 150 km on electric power (Carmart, Aug 2024)","5-seater mid-size crossover SUV imported by Galadima Automobile Ltd, Abuja","₦75,000,000 published Aug 2024 — please confirm current price"]},
  {id:5, make:"Nezha", model:"U Series Electric", year:null, price:0, fuel:"Electric", body:"SUV", badge:"Electric",
   short:"Dual-motor electric SUV",
   image:"public/images/cars/nezha-u.jpg",
   photoNote:"Photo shows the Nezha (Neta) U model. DM for photos of the exact car in our showroom.",
   features:["Dual motors & 4-wheel drive (per Galadima post)","435 miles range · 90 kWh battery · fast charging","12.3-inch touchscreen · 5G connectivity","0–60 mph in 4 seconds · advanced safety features"]},
  // Cars filmed in the Galadima showroom videos, Dec 2026 (owner-supplied phone videos).
  // Identified from the videos; no year/price published — DM for specification & price.
  {id:6, make:"Mercedes-Benz", model:"AMG GT 63 S", year:null, price:0, fuel:"Petrol", body:"Saloon", badge:"AMG",
   short:"Black AMG filmed in our showroom",
   image:"public/images/cars/mercedes-amg-gt.jpg",
   photoNote:"Photo shows a black Mercedes-AMG GT 63 S with Panamericana grille, as filmed in our showroom. DM/call to confirm the exact variant, specification and price of the car in stock.",
   features:["Black Mercedes-AMG shown in Galadima showroom video (Dec 2026) — Panamericana grille filmed in close-up","Exact variant, specification & price on request — DM or call to inspect"]},
  {id:7, make:"Mercedes-AMG", model:"G63", year:null, price:0, fuel:"Petrol", body:"SUV", badge:"Luxury",
   short:"White AMG G63 in our showroom",
   image:"public/images/cars/mercedes-amg-g63.jpg",
   photoNote:"Photo shows a white Mercedes-AMG G63, as filmed in our showroom. DM/call for specification and price of the exact car in stock.",
   features:["White Mercedes-AMG G63 shown in Galadima showroom video (Dec 2026) — round headlights & Panamericana grille","Specification & price on request — DM or call to inspect"]},
  {id:8, make:"Land Rover", model:"Range Rover", year:null, price:0, fuel:null, body:"SUV", badge:"Luxury",
   short:"Black Range Rover in our showroom",
   image:"public/images/cars/range-rover.jpg",
   photoNote:"Photo shows a black Range Rover (L460), as filmed in our showroom under the Galadima sign. DM/call to confirm the exact car, specification and price.",
   features:["Black Range Rover shown in Galadima showroom video (Dec 2026)","Specification & price on request — DM or call to inspect"]},
  {id:9, make:"Avatr", model:"11", year:null, price:0, fuel:"Electric", body:"SUV", badge:"Electric",
   short:"Electric coupe SUV in our showroom",
   image:"public/images/cars/avatr-11.jpg",
   photoNote:"Photo shows a white Avatr 11 electric coupe SUV, as filmed in our showroom. DM/call for specification and price of the exact car in stock.",
   features:["Silver/white Avatr electric SUV shown in Galadima showroom video (Dec 2026) — split headlights & aero wheels","Specification & price on request — DM or call to inspect"]},
];

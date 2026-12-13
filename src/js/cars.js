// ============================================================
// GALADIMA AUTOMOBILE LTD — CENTRAL INVENTORY (single source)
// ------------------------------------------------------------
// To add or update a car, edit this file only. Cards, filters,
// detail pages, the EV spotlight and WhatsApp enquiry messages
// are all generated from here.
//
// HONESTY RULES (see RESEARCH.md):
//  - Only cars Galadima actually posted about / filmed in the
//    showroom are listed. No invented cars, prices, specs or years.
//  - price: 0  means no price has been published -> the site
//    shows "Price on request".
//  - null fields mean "not stated in the source post" and are
//    NEVER displayed on the website.
//  - mileage / transmission stay null until the dealership
//    confirms them for a specific car.
//  - Photos are real model photos (Wikimedia Commons). Each
//    listing's photoNote says so and invites visitors to ask
//    for photos of the exact showroom car. Replace `image`
//    with the dealership's own showroom photos when available.
//  - video: null means no walkaround film exists yet. When one
//    is supplied, put the file in public/videos/ and set it
//    here, e.g. video: "public/videos/cars/camry-walkaround.mp4"
//    The detail page will then offer it automatically.
// ============================================================
const CARS = [
  {id:1, ref:"GAL-001", featured:true, make:"Rolls-Royce", model:"", year:null, price:0, fuel:null, body:null, mileage:null, transmission:null, badge:"Luxury",
   short:"Available in our Abuja showroom",
   image:"public/images/cars/rolls-royce.jpg",
   images:["public/images/cars/rolls-royce.jpg"],
   video:null,
   photoNote:"Photo shows a Rolls-Royce Phantom. Our post announced a Rolls-Royce available in the showroom without naming the model — WhatsApp or call us for the exact car, specification and price.",
   features:["Rolls-Royce available at Galadima Automobile — Plot 390, Muhammad Buhari Way, Abuja (per Galadima Instagram post)","Model, specification and price on request — message us or call to arrange an inspection"]},
  {id:2, ref:"GAL-002", featured:true, make:"Toyota", model:"Camry Hybrid", year:2025, price:0, fuel:"Hybrid", body:"Saloon", mileage:null, transmission:null, badge:"New Arrival",
   short:"2025 model · Hybrid",
   image:"public/images/cars/toyota-camry-hybrid-2025.jpg",
   images:["public/images/cars/toyota-camry-hybrid-2025.jpg"],
   video:null,
   photoNote:"Photo shows a 2025 Toyota Camry Hybrid (the model). Message us for an inspection or for details and photos of the exact car in our showroom.",
   features:["2025 Toyota Camry Hybrid — elegance, comfort and efficiency in one ride (per Galadima post)","Now available at Galadima Automobile — message us for an inspection or details"]},
  {id:3, ref:"GAL-003", featured:false, make:"Avatr", model:"12", year:2025, price:90000000, fuel:"Electric", body:"Saloon", mileage:null, transmission:null, badge:"Electric",
   short:"Premium electric luxury saloon",
   image:"public/images/cars/avatr-12.jpg",
   images:["public/images/cars/avatr-12.jpg"],
   video:null,
   photoNote:"Photo shows the Avatr 12 model (also written \u201CAvatar 12\u201D in Galadima's posts). Message us for photos of the exact car in our showroom.",
   features:["2025 Avatr 12 — the future just arrived (per Galadima post)","Premium electric luxury saloon","Price of \u20A690,000,000 was published in Instagram post text — please confirm the current price with our team"]},
  {id:4, ref:"GAL-004", featured:true, make:"Changan", model:"Oshan Z6", year:2024, price:75000000, fuel:"Hybrid (PHEV)", body:"SUV", mileage:null, transmission:null, badge:"Plug-in Hybrid",
   short:"Plug-in hybrid SUV",
   image:"public/images/cars/changan-oshan-z6.jpg",
   images:["public/images/cars/changan-oshan-z6.jpg"],
   video:null,
   photoNote:"Photo shows the Changan Oshan Z6 (UNI-Z) model. Message us for photos of the exact car in our showroom.",
   features:["Plug-in hybrid — use electric and fuel simultaneously; switch to electric when fuel runs low (Carmart)","Up to 150 km on electric power (Carmart, Aug 2024)","5-seater mid-size crossover SUV imported by Galadima Automobile Ltd, Abuja","Price of \u20A675,000,000 was published in Aug 2024 — please confirm the current price"]},
  {id:5, ref:"GAL-005", featured:false, make:"Nezha", model:"U Series Electric", year:null, price:0, fuel:"Electric", body:"SUV", mileage:null, transmission:null, badge:"Electric",
   short:"Dual-motor electric SUV",
   image:"public/images/cars/nezha-u.jpg",
   images:["public/images/cars/nezha-u.jpg"],
   video:null,
   photoNote:"Photo shows the Nezha (Neta) U model. Message us for photos of the exact car in our showroom.",
   features:["Dual motors and 4-wheel drive (per Galadima post)","435-mile range · 90 kWh battery · fast charging (per Galadima post)","12.3-inch touchscreen · 5G connectivity (per Galadima post)","0\u201360 mph in 4 seconds · advanced safety features (per Galadima post)"]},
  // Cars filmed in the Galadima showroom videos (owner-supplied phone footage).
  // Identified from the videos; no year or price published — ask us for details.
  {id:6, ref:"GAL-006", featured:false, make:"Mercedes-Benz", model:"AMG GT 63 S", year:null, price:0, fuel:"Petrol", body:"Saloon", mileage:null, transmission:null, badge:"AMG",
   short:"Black AMG filmed in our showroom",
   image:"public/images/cars/mercedes-amg-gt.jpg",
   images:["public/images/cars/mercedes-amg-gt.jpg"],
   video:null,
   photoNote:"Photo shows a black Mercedes-AMG GT 63 S with Panamericana grille, as filmed in our showroom. Message or call us to confirm the exact variant, specification and price of the car in stock.",
   features:["Black Mercedes-AMG shown in Galadima showroom video — Panamericana grille filmed in close-up","Exact variant, specification and price on request — message us or call to arrange an inspection"]},
  {id:7, ref:"GAL-007", featured:false, make:"Mercedes-AMG", model:"G63", year:null, price:0, fuel:"Petrol", body:"SUV", mileage:null, transmission:null, badge:"Luxury",
   short:"White AMG G63 in our showroom",
   image:"public/images/cars/mercedes-amg-g63.jpg",
   images:["public/images/cars/mercedes-amg-g63.jpg"],
   video:null,
   photoNote:"Photo shows a white Mercedes-AMG G63, as filmed in our showroom. Message or call us for the specification and price of the exact car in stock.",
   features:["White Mercedes-AMG G63 shown in Galadima showroom video — round headlights and Panamericana grille","Specification and price on request — message us or call to arrange an inspection"]},
  {id:8, ref:"GAL-008", featured:false, make:"Land Rover", model:"Range Rover", year:null, price:0, fuel:null, body:"SUV", mileage:null, transmission:null, badge:"Luxury",
   short:"Black Range Rover in our showroom",
   image:"public/images/cars/range-rover.jpg",
   images:["public/images/cars/range-rover.jpg"],
   video:null,
   photoNote:"Photo shows a black Range Rover (L460), as filmed in our showroom under the Galadima sign. Message or call us to confirm the exact car, specification and price.",
   features:["Black Range Rover shown in Galadima showroom video","Specification and price on request — message us or call to arrange an inspection"]},
  {id:9, ref:"GAL-009", featured:false, make:"Avatr", model:"11", year:null, price:0, fuel:"Electric", body:"SUV", mileage:null, transmission:null, badge:"Electric",
   short:"Electric coupe SUV in our showroom",
   image:"public/images/cars/avatr-11.jpg",
   images:["public/images/cars/avatr-11.jpg"],
   video:null,
   photoNote:"Photo shows a white Avatr 11 electric coupe SUV, as filmed in our showroom. Message or call us for the specification and price of the exact car in stock.",
   features:["Silver/white Avatr electric SUV shown in Galadima showroom video — split headlights and aero wheels","Specification and price on request — message us or call to arrange an inspection"]}
];

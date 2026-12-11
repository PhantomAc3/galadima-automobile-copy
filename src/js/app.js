const fmt = n => !Number(n) ? "Price on request" : "₦" + Number(n).toLocaleString("en-NG");
const fmtKm = n => (n===null||n===undefined) ? "—" : (Number(n)===0 ? "Brand new" : Number(n).toLocaleString("en-NG") + " km");
const telHref = "tel:+2348033449400";
const waLink = t => "https://wa.me/2348033449400?text=" + encodeURIComponent(t);

const carTitle = c => [c.make,c.model].filter(Boolean).join(" ");

function carCard(c){
  return `<article class="card">
    <a href="car-details.html?id=${c.id}"><img class="car" src="${c.image}" alt="${carTitle(c)}" loading="lazy"></a>
    <div class="card-body">
      <span class="badge gold">${c.badge}</span>
      <h3><a href="car-details.html?id=${c.id}">${carTitle(c)}</a></h3>
      <p style="color:var(--muted);margin:.2rem 0 .6rem">${c.short||""}</p>
      <div class="price">${fmt(c.price)} ${c.price?'<small>· published price, confirm current</small>':'<small>· DM for price &amp; inspection</small>'}</div>
      <p style="margin-top:1rem"><a class="btn btn-dark" href="car-details.html?id=${c.id}" style="padding:.6rem 1rem">View details →</a></p>
    </div></article>`;
}

function renderFeatured(){
  const el=document.getElementById("featuredCars"); if(!el) return;
  el.innerHTML=CARS.filter(c=>["Luxury","New Arrival","Electric","Plug-in Hybrid"].includes(c.badge)).slice(0,3).map(carCard).join("");
}

function renderInventory(){
  const grid=document.getElementById("inventoryGrid"); if(!grid) return;
  const q=(document.getElementById("q")?.value||"").toLowerCase();
  const make=document.getElementById("fMake")?.value||"";
  const body=document.getElementById("fBody")?.value||"";
  const fuel=document.getElementById("fFuel")?.value||"";
  const max=Number(document.getElementById("fPrice")?.value||250000000);
  const sort=document.getElementById("fSort")?.value||"featured";
  let list=CARS.filter(c =>
    (!make||c.make===make) && (!body||c.body===body) && (!fuel||c.fuel===fuel) &&
    (c.price===0||c.price<=max) && (`${c.make} ${c.model}`.toLowerCase().includes(q))
  );
  if(sort==="price-low") list.sort((a,b)=>(a.price||Infinity)-(b.price||Infinity));
  if(sort==="price-high") list.sort((a,b)=>b.price-a.price);
  if(sort==="year") list.sort((a,b)=>(b.year||0)-(a.year||0));
  if(sort==="mileage") list.sort((a,b)=>(a.mileage??Infinity)-(b.mileage??Infinity));

  const pl=document.getElementById("priceLabel"); if(pl) pl.textContent="Up to "+fmt(max);
  document.getElementById("resultCount").textContent=list.length+" car"+(list.length===1?"":"s")+" found";
  grid.innerHTML=list.length?list.map(carCard).join(""):`<div class="not-found" style="grid-column:1/-1"><h3>No cars match your search</h3><p>Try widening your filters — or tell us what you're looking for and we'll help you source it.</p><a class="btn btn-primary" href="contact.html">Request a car</a></div>`;
  ["q","fMake","fBody","fFuel","fPrice","fSort"].forEach(id=>document.getElementById(id)?.addEventListener("input",renderInventory));
}

function renderDetail(){
  const el=document.getElementById("carDetail"); if(!el) return;
  const id=Number(new URLSearchParams(location.search).get("id"));
  const c=CARS.find(x=>x.id===id)||CARS[0];
  document.title=`${carTitle(c)} — Galadima Automobile Ltd`;
  const carName=carTitle(c);
  const specBoxes=[["Year",c.year],["Body",c.body],["Fuel / Power",c.fuel],["Availability","In Abuja showroom — DM to inspect"]].filter(([,v])=>v);
  el.innerHTML=`
    <div class="detail-grid">
      <div>
        <span class="badge gold">${c.badge}</span>
        <h1 style="font-size:clamp(2rem,4vw,3rem)">${carName}</h1>
        <p class="lead">${[c.year,c.body,c.fuel].filter(Boolean).join(" · ")}</p>
        <img src="${c.image}" alt="${carName}" style="border-radius:16px;height:420px;width:100%;object-fit:cover;margin:1rem 0">
        <p style="color:var(--muted);font-size:.85rem">${c.photoNote||""}</p>
        <div class="spec-table">
          ${specBoxes.map(([k,v])=>`<div class="spec-box"><span>${k}</span><b>${v}</b></div>`).join("")}
        </div>
        <h2>Details</h2>
        <ul>${c.features.map(f=>`<li>${f}</li>`).join("")}</ul>
        <p>Galadima Automobile Ltd — registered with the Corporate Affairs Commission of Nigeria (RC 1770415) on 2 May 2009. Visit or call our showroom at Plot 390, Muhammad Buhari Way, Central Business District, Abuja to inspect this car.</p>
      </div>
      <aside class="panel" style="position:sticky;top:110px">
        <div class="price" style="font-size:2rem">${fmt(c.price)}</div>
        <p style="color:var(--muted)">${c.price?"Illustrative finance estimate below — confirm terms with our team.":"DM / call for price & inspection."}</p>
        ${c.price?`<hr style="border-color:var(--line)">
        <label class="small">Deposit (₦)</label><input type="number" id="dDeposit" value="15000000" min="0" step="500000">
        <label class="small" style="margin-top:1rem">Term (months)</label>
        <select id="dTerm"><option>12</option><option>24</option><option>36</option><option selected>48</option><option>60</option></select>
        <label class="small" style="margin-top:1rem">Illustrative APR (%)</label><input type="number" id="dApr" value="24" step="0.5" min="0">
        <p style="margin:1rem 0 0">Estimated monthly payment</p>
        <div class="calc-out" id="dMonthly">—</div>`:""}
        <a class="btn btn-primary" style="width:100%;justify-content:center;margin-top:1rem" href="contact.html?car=${encodeURIComponent(carName)}">Book an inspection</a>
        <a class="btn btn-light" style="width:100%;justify-content:center;margin-top:.6rem" href="${waLink("Hello Galadima Automobile, I'm interested in the "+carName+". Please send details.")}" target="_blank" rel="noopener">Chat on WhatsApp</a>
        <a class="btn btn-light" style="width:100%;justify-content:center;margin-top:.6rem" href="${telHref}">Call 0803 344 9400</a>
      </aside>
    </div>`;
  if(!c.price) return;
  const calc=()=>{
    const p=Math.max(0,c.price-Number(document.getElementById("dDeposit").value||0));
    const r=Number(document.getElementById("dApr").value||0)/100/12, n=Number(document.getElementById("dTerm").value);
    const m=r===0?p/n:p*r/(1-Math.pow(1+r,-n));
    document.getElementById("dMonthly").textContent=fmt(Math.round(m))+"/mo";
  };
  ["dDeposit","dTerm","dApr"].forEach(id=>document.getElementById(id).addEventListener("input",calc)); calc();
}

function initFinanceCalc(){
  const price=document.getElementById("finPrice"); if(!price) return;
  const out=document.getElementById("finMonthly");
  const upd=()=>{
    document.getElementById("finPriceLabel").textContent=fmt(price.value);
    document.getElementById("finDepLabel").textContent=fmt(document.getElementById("finDeposit").value);
    document.getElementById("finTermLabel").textContent=document.getElementById("finTerm").value+" months";
    const p=Math.max(0,price.value-document.getElementById("finDeposit").value);
    const r=24/100/12, n=Number(document.getElementById("finTerm").value);
    out.textContent=fmt(Math.round(p*r/(1-Math.pow(1+r,-n))))+"/mo";
  };
  [price,document.getElementById("finDeposit"),document.getElementById("finTerm")].forEach(e=>e.addEventListener("input",upd)); upd();
}

function toast(msg){
  let t=document.querySelector(".toast");
  if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t);}
  t.textContent=msg; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),4500);
}

function initForms(){
  document.querySelectorAll("form[data-demo]").forEach(f=>f.addEventListener("submit",e=>{
    e.preventDefault(); toast("Thank you — we've received your enquiry. For an instant response, WhatsApp us on 0803 344 9400. (Demo form: connect this to your email/CRM next.)"); f.reset();
  }));
  const preset=new URLSearchParams(location.search).get("car");
  const msg=document.getElementById("interestCar"); if(preset&&msg) msg.value=preset;
}

function initSlideshow(){
  const track=document.getElementById("slidesTrack"); if(!track||!CARS.length) return;
  track.innerHTML=CARS.map(c=>`<div class="slide">
    <img src="${c.image}" alt="${carTitle(c)}">
    <div class="slide-cap"><span class="badge gold">${c.badge}</span><h3>${carTitle(c)}</h3>
    <p>${c.short||""} · <strong>${fmt(c.price)}</strong>${c.price?"":" · DM for inspection"}</p>
    <a class="btn btn-primary" href="car-details.html?id=${c.id}" style="padding:.55rem 1.1rem">View details</a></div>
  </div>`).join("");
  const dots=document.getElementById("slideDots");
  dots.innerHTML=CARS.map((_,i)=>`<button aria-label="Go to slide ${i+1}" data-i="${i}"></button>`).join("");
  let idx=0, timer=null;
  const go=i=>{
    idx=(i+CARS.length)%CARS.length;
    track.style.transform=`translateX(-${idx*100}%)`;
    dots.querySelectorAll("button").forEach((b,j)=>b.classList.toggle("active",j===idx));
  };
  const play=()=>{ stop(); timer=setInterval(()=>go(idx+1),4500); };
  const stop=()=>{ if(timer) clearInterval(timer); timer=null; };
  document.getElementById("slidePrev")?.addEventListener("click",()=>{go(idx-1);play();});
  document.getElementById("slideNext")?.addEventListener("click",()=>{go(idx+1);play();});
  dots.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{go(+b.dataset.i);play();}));
  const box=document.getElementById("slideshow");
  box?.addEventListener("mouseenter",stop); box?.addEventListener("mouseleave",play);
  box?.addEventListener("focusin",stop); box?.addEventListener("focusout",play);
  go(0); play();
}

function initMenu(){ document.querySelector(".menu-toggle")?.addEventListener("click",()=>document.querySelector(".menu")?.classList.toggle("open")); }

document.addEventListener("DOMContentLoaded",()=>{
  initMenu(); renderFeatured(); renderInventory(); renderDetail(); initFinanceCalc(); initForms(); initSlideshow();

  document.getElementById("heroSearch")?.addEventListener("submit",e=>{
    e.preventDefault();
    const make=document.getElementById("heroMake").value, max=document.getElementById("heroPrice").value;
    const fuel=document.getElementById("heroFuel")?.value||"Any";
    location.href=`inventory.html?make=${encodeURIComponent(make)}&max=${max}&fuel=${encodeURIComponent(fuel==="Any"?"":fuel)}`;
  });

  const p=new URLSearchParams(location.search);
  if(p.get("make")){const s=document.getElementById("fMake"); if(s) s.value=p.get("make");}
  if(p.get("max")){const s=document.getElementById("fPrice"); if(s) s.value=p.get("max");}
  if(p.get("fuel")){const s=document.getElementById("fFuel"); if(s) s.value=p.get("fuel");}
  if(p.get("make")||p.get("max")||p.get("fuel")) renderInventory();

  const counters=document.querySelectorAll("[data-count]");
  if(counters.length && "IntersectionObserver" in window){
    const io=new IntersectionObserver(es=>es.forEach(en=>{
      if(!en.isIntersecting) return; const el=en.target,target=+el.dataset.count; let cur=0;
      const tick=()=>{cur+=Math.ceil(target/40); if(cur>=target)cur=target; el.textContent=cur.toLocaleString()+""; if(cur<target)requestAnimationFrame(tick);};
      tick(); io.unobserve(el);
    }),{threshold:.4});
    counters.forEach(c=>io.observe(c));
  }
});

// Copy homepage: shrink the large header logo after scrolling.
// Hysteresis (shrink >180px, expand <50px) + rAF throttle stops toggle flicker at the threshold.
let shrinkLogo=false;
function updateShrinkLogo(){
  const y=window.scrollY;
  if(!shrinkLogo && y>180) shrinkLogo=true;
  else if(shrinkLogo && y<50) shrinkLogo=false;
  document.body.classList.toggle("scrolled",shrinkLogo);
}
window.addEventListener("scroll",function(){requestAnimationFrame(updateShrinkLogo);},{passive:true});
updateShrinkLogo();

/* ===========================================================
   PS MOTOR BIZKAIA — Lógica de la home (usa data.js)
   Filtros, buscador, modal con galería y calculadora.
   =========================================================== */

const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];

/* ---------- Estado de filtros ---------- */
let state = { q:"", marca:"todas", comb:"todos", cambio:"todos", precio:99999999, sort:"relevancia" };

/* ---------- Render tarjetas ---------- */
function cardHTML(v, i){
  const fallback = BRAND_COLORS[v.marca] || "#444";
  const nfotos = v.imgs ? v.imgs.length : 0;
  return `
  <article class="card" data-i="${i}" style="--bc:${fallback}">
    <div class="card-media">
      <img src="${cover(v)}" alt="${v.marca} ${v.modelo}" loading="lazy"
           onerror="this.onerror=null;this.src='${IMG[v.tipo]}'">
      ${hasReal(v) ? '<span class="card-real">📷 Foto real</span>' : ''}
      ${nfotos>1 ? `<span class="card-count">▦ ${nfotos} fotos</span>` : ''}
      <span class="card-badge">${v.anio}</span>
      ${v.destacado ? '<span class="card-hot">★ Destacado</span>' : ''}
      <span class="card-brand">${v.marca}</span>
    </div>
    <div class="card-body">
      <h3>${v.marca} ${v.modelo}</h3>
      <ul class="card-specs">
        <li><svg viewBox="0 0 24 24"><path d="M12 1 3 5v6c0 5 3.8 9.7 9 11 5.2-1.3 9-6 9-11V5z"/></svg>${num(v.km)} km</li>
        <li><svg viewBox="0 0 24 24"><path d="M3 13h2l1-5h12l1 5h2M5 13v5h14v-5M7 18v2M17 18v2"/></svg>${v.comb}</li>
        <li><svg viewBox="0 0 24 24"><path d="M12 4v16M5 8l7-4 7 4"/></svg>${v.cambio}</li>
      </ul>
      <div class="card-foot">
        <span class="price">${euro(v.precio)}</span>
        <button class="btn-ver" data-i="${i}">Ver ficha</button>
      </div>
    </div>
  </article>`;
}

function applyFilters(){
  let list = VEHICLES.map((v,i)=>({...v,_i:i}));
  if(state.q){
    const q = state.q.toLowerCase();
    list = list.filter(v => (v.marca+" "+v.modelo+" "+v.anio).toLowerCase().includes(q));
  }
  if(state.marca!=="todas") list = list.filter(v=>v.marca===state.marca);
  if(state.comb!=="todos") list = list.filter(v=>v.comb===state.comb);
  if(state.cambio!=="todos") list = list.filter(v=>v.cambio===state.cambio);
  list = list.filter(v=>v.precio<=state.precio);
  switch(state.sort){
    case "precio-asc": list.sort((a,b)=>a.precio-b.precio); break;
    case "precio-desc": list.sort((a,b)=>b.precio-a.precio); break;
    case "km-asc": list.sort((a,b)=>a.km-b.km); break;
    case "anio-desc": list.sort((a,b)=>b.anio-a.anio); break;
    default: list.sort((a,b)=>(b.destacado?1:0)-(a.destacado?1:0)); break;
  }
  const grid = $("#grid");
  grid.innerHTML = list.length
    ? list.map(v=>cardHTML(v,v._i)).join("")
    : `<p class="no-res">No hay vehículos con esos filtros. <button class="link" id="reset2">Quitar filtros</button></p>`;
  $("#count").textContent = list.length;
  const r2 = $("#reset2"); if(r2) r2.onclick = resetFilters;
}

function resetFilters(){
  state = { q:"", marca:"todas", comb:"todos", cambio:"todos", precio:99999999, sort:"relevancia" };
  $("#search").value=""; $("#f-marca").value="todas"; $("#f-comb").value="todos";
  $("#f-cambio").value="todos"; $("#f-precio").value=$("#f-precio").max; $("#priceOut").textContent="Sin límite";
  $("#f-sort").value="relevancia";
  applyFilters();
}

/* ---------- Modal ficha con galería ---------- */
function openModal(i){
  const v = VEHICLES[i];
  const cuota = Math.round(financ(v.precio, 0.20, 72));
  const imgs = v.imgs && v.imgs.length ? v.imgs : [IMG[v.tipo]];
  const thumbs = imgs.length>1 ? `
    <div class="gallery-thumbs">
      ${imgs.map((src,k)=>`<button class="g-thumb${k===0?' active':''}" data-src="${src}"><img src="${src}" alt="" loading="lazy" onerror="this.closest('.g-thumb').style.display='none'"></button>`).join("")}
    </div>` : '';
  const m = $("#modal");
  $("#modal-content").innerHTML = `
    <button class="modal-close" aria-label="Cerrar">&times;</button>
    <div class="modal-grid">
      <div class="modal-media" style="--bc:${BRAND_COLORS[v.marca]||'#444'}">
        <img id="g-main" src="${imgs[0]}" alt="${v.marca} ${v.modelo}" onerror="this.onerror=null;this.src='${IMG[v.tipo]}'">
        <span class="card-brand">${v.marca}</span>
        ${v.destacado?'<span class="card-hot">★ Destacado</span>':''}
        ${imgs.length>1?`<span class="g-counter"><b>1</b>/${imgs.length}</span>`:''}
        ${thumbs}
      </div>
      <div class="modal-info">
        <h3>${v.marca} ${v.modelo}</h3>
        <p class="modal-price">${euro(v.precio)}</p>
        <p class="modal-cuota">desde <b>${cuota} €/mes*</b></p>
        <div class="modal-specs">
          <div><span>Año</span><b>${v.anio}</b></div>
          <div><span>Kilómetros</span><b>${num(v.km)} km</b></div>
          <div><span>Combustible</span><b>${v.comb}</b></div>
          <div><span>Cambio</span><b>${v.cambio}</b></div>
          <div><span>Garantía</span><b>Incluida</b></div>
          <div><span>Estado</span><b>Revisado</b></div>
        </div>
        <div class="modal-actions">
          <a class="btn btn-primary" href="vehiculo.html?id=${i}">Ver ficha completa →</a>
          <a class="btn btn-wa" target="_blank" href="${waLink(`Hola PS Motor, me interesa el ${v.marca} ${v.modelo} (${v.anio}) de ${euro(v.precio)}. ¿Sigue disponible?`)}">
            <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.6-.6-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 .9-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.3.3c-.1.1-.3.3-.1.6.1.3.6 1 1.3 1.7.9.8 1.6 1 1.9 1.2.3.1.4.1.6-.1l.7-.9c.2-.2.4-.2.6-.1l1.9.9c.3.1.5.2.5.4.1.2.1 1-.2 1.5z"/></svg>
            Consultar por WhatsApp
          </a>
        </div>
        <p class="modal-note">Vehículo revisado, garantizado y desinfectado. Financiación a medida y envío a toda Europa.</p>
      </div>
    </div>`;
  m.classList.add("open");
  document.body.style.overflow="hidden";
  $(".modal-close", m).onclick = closeModal;
  // galería: cambiar imagen principal al pulsar miniatura
  const main = $("#g-main", m), counter = $(".g-counter b", m);
  $$(".g-thumb", m).forEach((t,k)=>t.onclick=()=>{
    main.src = t.dataset.src;
    $$(".g-thumb", m).forEach(x=>x.classList.remove("active"));
    t.classList.add("active");
    if(counter) counter.textContent = k+1;
  });
}
function closeModal(){ $("#modal").classList.remove("open"); document.body.style.overflow=""; }

/* ---------- Calculadora ---------- */
function updateCalc(){
  const precio = +$("#c-precio").value;
  const entrada = +$("#c-entrada").value/100;
  const meses = +$("#c-meses").value;
  $("#c-precio-out").textContent = euro(precio);
  $("#c-entrada-out").textContent = Math.round(entrada*100)+"% ("+euro(Math.round(precio*entrada))+")";
  $("#c-meses-out").textContent = meses+" meses";
  const cuota = financ(precio, entrada, meses);
  $("#c-cuota").textContent = (isFinite(cuota)?Math.round(cuota):0)+" €";
}

/* ---------- Reseñas ---------- */
function stars(n){ return '★★★★★☆☆☆☆☆'.slice(5-n,10-n); }
function renderReviews(){
  const wrap = $("#reviews"); if(!wrap) return;
  wrap.innerHTML = REVIEWS.map(r=>`
    <article class="review">
      <div class="review-head">
        <img class="review-av" src="${r.avatar}" alt="${r.nombre}" loading="lazy"
             onerror="this.onerror=null;this.replaceWith(Object.assign(document.createElement('span'),{className:'review-av review-ini',textContent:'${r.nombre[0]}'}))">
        <div>
          <b>${r.nombre}</b>
          <span class="review-stars">${stars(r.rating)}</span>
        </div>
        <svg class="review-g" viewBox="0 0 24 24" aria-label="Google"><path fill="#4285F4" stroke="none" d="M22.5 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-2 3.2-4.9 3.2-7.8z"/><path fill="#34A853" stroke="none" d="M12 23c2.9 0 5.4-1 7.2-2.6l-3.6-2.7c-1 .7-2.3 1-3.6 1-2.8 0-5.1-1.9-6-4.4H2.3v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" stroke="none" d="M6 14.3a6.6 6.6 0 0 1 0-4.2V7.3H2.3a11 11 0 0 0 0 9.8z"/><path fill="#EA4335" stroke="none" d="M12 5.4c1.6 0 3 .6 4.1 1.6l3-3A11 11 0 0 0 2.3 7.3L6 10.1c.9-2.6 3.2-4.5 6-4.5z"/></svg>
      </div>
      <p>${r.texto}</p>
    </article>`).join("");
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", ()=>{
  renderReviews();
  const marcas = [...new Set(VEHICLES.map(v=>v.marca))].sort();
  $("#f-marca").innerHTML = `<option value="todas">Todas las marcas</option>` +
    marcas.map(m=>`<option value="${m}">${m}</option>`).join("");

  const maxP = Math.max(...VEHICLES.map(v=>v.precio));
  const fp = $("#f-precio"); fp.max = maxP; fp.value = maxP;

  applyFilters();

  $("#search").addEventListener("input", e=>{ state.q=e.target.value; applyFilters(); });
  $("#f-marca").addEventListener("change", e=>{ state.marca=e.target.value; applyFilters(); });
  $("#f-comb").addEventListener("change", e=>{ state.comb=e.target.value; applyFilters(); });
  $("#f-cambio").addEventListener("change", e=>{ state.cambio=e.target.value; applyFilters(); });
  $("#f-sort").addEventListener("change", e=>{ state.sort=e.target.value; applyFilters(); });
  fp.addEventListener("input", e=>{
    state.precio=+e.target.value;
    $("#priceOut").textContent = (+e.target.value>=maxP) ? "Sin límite" : "hasta "+euro(+e.target.value);
    applyFilters();
  });
  $("#reset").addEventListener("click", resetFilters);

  $("#grid").addEventListener("click", e=>{
    if(e.target.closest(".btn-ver") || e.target.closest(".card")) openModal(+(e.target.closest("[data-i]")).dataset.i);
  });
  $("#modal").addEventListener("click", e=>{ if(e.target.id==="modal") closeModal(); });
  document.addEventListener("keydown", e=>{ if(e.key==="Escape") closeModal(); });

  const cp=$("#c-precio"); cp.max=maxP; cp.value=Math.min(21990,maxP);
  ["c-precio","c-entrada","c-meses"].forEach(id=>$("#"+id).addEventListener("input",updateCalc));
  updateCalc();

  $("#burger").addEventListener("click", ()=> $("#nav").classList.toggle("open"));
  $$("#nav a").forEach(a=>a.addEventListener("click",()=>$("#nav").classList.remove("open")));

  const header=$("#header");
  const onScroll=()=>header.classList.toggle("scrolled", window.scrollY>40);
  window.addEventListener("scroll", onScroll); onScroll();

  const io=new IntersectionObserver((ents)=>ents.forEach(en=>{
    if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
  }),{threshold:.12});
  $$(".reveal").forEach(el=>io.observe(el));

  $("#contactForm").addEventListener("submit", e=>{
    e.preventDefault();
    const d=new FormData(e.target);
    const txt=`Hola PS Motor, soy ${d.get("nombre")}.\n${d.get("mensaje")}\nTel: ${d.get("tel")}`;
    window.open(waLink(txt),"_blank");
  });

  $("#year").textContent = new Date().getFullYear();
});

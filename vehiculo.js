/* ===========================================================
   PS MOTOR BIZKAIA — Ficha individual del vehículo
   Lee ?id=N de la URL y pinta galería + especificaciones.
   =========================================================== */
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];

const params = new URLSearchParams(location.search);
const id = parseInt(params.get("id"), 10);
const v = VEHICLES[id];

const root = $("#ficha");
$("#year").textContent = new Date().getFullYear();

if(!v){
  root.innerHTML = `<div class="container ficha-404">
    <h1>Vehículo no encontrado</h1>
    <p>Es posible que ya se haya vendido.</p>
    <a class="btn btn-primary" href="index.html#stock">Ver vehículos disponibles</a>
  </div>`;
} else {
  document.title = `${v.marca} ${v.modelo} (${v.anio}) · PS Motor Bizkaia`;
  const imgs = v.imgs && v.imgs.length ? v.imgs : [IMG[v.tipo]];
  const cuota72 = Math.round(financ(v.precio, 0.20, 72));
  const carroceria = {suv:"SUV / 4x4",sedan:"Berlina",sport:"Deportivo",van:"Monovolumen / Furgón",compact:"Compacto",hybrid:"SUV Híbrido"}[v.tipo] || "Turismo";
  const edad = (new Date().getFullYear()) - v.anio;

  const desc = `El ${v.marca} ${v.modelo} de ${v.anio} es un ${carroceria.toLowerCase()} `+
    `${v.comb.toLowerCase()} con cambio ${v.cambio.toLowerCase()} y ${num(v.km)} km. `+
    `Como todos nuestros vehículos, se entrega revisado, garantizado y completamente desinfectado, `+
    `con la procedencia y el historial verificados. Posibilidad de financiación a medida y envío a toda Europa.`;

  const galleryThumbs = imgs.length>1 ? `
    <div class="fg-thumbs">
      ${imgs.map((src,k)=>`<button class="fg-thumb${k===0?' active':''}" data-k="${k}">
        <img src="${src}" alt="${v.marca} ${v.modelo} foto ${k+1}" loading="lazy" onerror="this.closest('.fg-thumb').style.display='none'">
      </button>`).join("")}
    </div>` : '';

  root.innerHTML = `
  <div class="container">
    <a class="ficha-back" href="index.html#stock">← Volver al stock</a>

    <div class="ficha-grid">
      <!-- Galería -->
      <div class="ficha-gallery">
        <div class="fg-main" style="--bc:${BRAND_COLORS[v.marca]||'#444'}">
          ${hasReal(v)?'<span class="card-real">📷 Fotos reales del vehículo</span>':''}
          ${v.destacado?'<span class="card-hot">★ Destacado</span>':''}
          <img id="fg-img" src="${imgs[0]}" alt="${v.marca} ${v.modelo}" onerror="this.onerror=null;this.src='${IMG[v.tipo]}'">
          ${imgs.length>1?'<button class="fg-nav fg-l" aria-label="Anterior">‹</button><button class="fg-nav fg-r" aria-label="Siguiente">›</button>':''}
          ${imgs.length>1?`<span class="fg-counter"><b>1</b>/${imgs.length}</span>`:''}
          <button class="fg-zoom" aria-label="Ampliar">⤢ Ampliar</button>
        </div>
        ${galleryThumbs}
      </div>

      <!-- Panel de compra -->
      <aside class="ficha-panel">
        <span class="ficha-brandtag">${v.marca}</span>
        <h1>${v.marca} ${v.modelo}</h1>
        <p class="ficha-sub">${v.anio} · ${num(v.km)} km · ${v.comb} · ${v.cambio}</p>
        <p class="ficha-price">${euro(v.precio)}</p>
        <p class="ficha-cuota">desde <b>${cuota72} €/mes*</b> · financiación a medida</p>
        <div class="ficha-actions">
          <a class="btn btn-wa full" target="_blank" href="${waLink(`Hola PS Motor, me interesa el ${v.marca} ${v.modelo} (${v.anio}) de ${euro(v.precio)}. ¿Sigue disponible? ¿Podemos verlo?`)}">
            <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2z"/></svg>
            Consultar por WhatsApp
          </a>
          <a class="btn btn-outline full" href="tel:${TEL}">Llamar 690 88 25 23</a>
        </div>
        <ul class="ficha-trust">
          <li><svg viewBox="0 0 24 24"><path d="m5 12 5 5L20 7"/></svg>Garantía incluida</li>
          <li><svg viewBox="0 0 24 24"><path d="m5 12 5 5L20 7"/></svg>Revisado y desinfectado</li>
          <li><svg viewBox="0 0 24 24"><path d="m5 12 5 5L20 7"/></svg>Procedencia verificada</li>
          <li><svg viewBox="0 0 24 24"><path d="m5 12 5 5L20 7"/></svg>Envío a toda Europa</li>
        </ul>
      </aside>
    </div>

    <!-- Especificaciones -->
    <section class="ficha-block">
      <h2>Ficha técnica</h2>
      <div class="spec-grid">
        <div class="spec"><span>Marca</span><b>${v.marca}</b></div>
        <div class="spec"><span>Modelo</span><b>${v.modelo}</b></div>
        <div class="spec"><span>Año</span><b>${v.anio}</b></div>
        <div class="spec"><span>Kilómetros</span><b>${num(v.km)} km</b></div>
        <div class="spec"><span>Combustible</span><b>${v.comb}</b></div>
        <div class="spec"><span>Cambio</span><b>${v.cambio}</b></div>
        <div class="spec"><span>Carrocería</span><b>${carroceria}</b></div>
        <div class="spec"><span>Antigüedad</span><b>${edad} años</b></div>
        <div class="spec"><span>Garantía</span><b>Incluida</b></div>
        <div class="spec"><span>Estado</span><b>Revisado · Desinfectado</b></div>
        <div class="spec"><span>Disponibilidad</span><b>En stock</b></div>
        <div class="spec"><span>Ubicación</span><b>Ortuella (Bizkaia)</b></div>
      </div>
    </section>

    <!-- Descripción -->
    <section class="ficha-block">
      <h2>Descripción</h2>
      <p class="ficha-desc">${desc}</p>
      <p class="ficha-mini">¿Quieres el equipamiento completo, más fotos o concertar una prueba? Escríbenos por WhatsApp y te lo contamos sin compromiso.</p>
    </section>

    <!-- Calculadora -->
    <section class="ficha-block">
      <h2>Calcula tu cuota</h2>
      <div class="calc calc-ficha">
        <div class="calc-row"><label>Entrada <b id="c-entrada-out">20%</b></label><input id="c-entrada" type="range" min="0" max="60" step="5" value="20"></div>
        <div class="calc-row"><label>Plazo <b id="c-meses-out">72 meses</b></label><input id="c-meses" type="range" min="12" max="96" step="12" value="72"></div>
        <div class="calc-result"><span>Cuota estimada</span><b><span id="c-cuota">0 €</span>/mes</b></div>
        <p class="calc-note">*Cálculo orientativo (TIN 7,95%) sobre ${euro(v.precio)}. No constituye oferta vinculante.</p>
      </div>
    </section>

    <div class="ficha-cta-final">
      <a class="btn btn-primary" target="_blank" href="${waLink(`Hola PS Motor, quiero más información del ${v.marca} ${v.modelo} (${v.anio}).`)}">Me interesa este coche</a>
      <a class="btn btn-light" href="index.html#stock">Ver otros vehículos</a>
    </div>
  </div>`;

  /* ---- Galería + lightbox ---- */
  let cur = 0;
  const main = $("#fg-img");
  const counter = $(".fg-counter b");
  function show(k){
    cur = (k+imgs.length)%imgs.length;
    main.src = imgs[cur];
    if(counter) counter.textContent = cur+1;
    $$(".fg-thumb").forEach((t,i)=>t.classList.toggle("active", i===cur));
  }
  $$(".fg-thumb").forEach(t=>t.onclick=()=>show(+t.dataset.k));
  const l=$(".fg-l"), r=$(".fg-r");
  if(l) l.onclick=()=>show(cur-1);
  if(r) r.onclick=()=>show(cur+1);

  // Lightbox
  const lb=$("#lightbox"), lbImg=$("#lb-img"), lbCount=$("#lb-count");
  function openLb(){ lbImg.src=imgs[cur]; lbCount.textContent=`${cur+1} / ${imgs.length}`; lb.classList.add("open"); document.body.style.overflow="hidden"; }
  function closeLb(){ lb.classList.remove("open"); document.body.style.overflow=""; }
  function lbShow(k){ cur=(k+imgs.length)%imgs.length; lbImg.src=imgs[cur]; lbCount.textContent=`${cur+1} / ${imgs.length}`; show(cur); }
  $(".fg-zoom").onclick=openLb;
  main.onclick=openLb;
  $(".lb-close").onclick=closeLb;
  $(".lb-prev").onclick=()=>lbShow(cur-1);
  $(".lb-next").onclick=()=>lbShow(cur+1);
  lb.addEventListener("click",e=>{ if(e.target.id==="lightbox") closeLb(); });
  document.addEventListener("keydown",e=>{
    if(!lb.classList.contains("open")) return;
    if(e.key==="Escape") closeLb();
    if(e.key==="ArrowLeft") lbShow(cur-1);
    if(e.key==="ArrowRight") lbShow(cur+1);
  });

  /* ---- Calculadora ---- */
  function upd(){
    const entrada=+$("#c-entrada").value/100, meses=+$("#c-meses").value;
    $("#c-entrada-out").textContent=Math.round(entrada*100)+"% ("+euro(Math.round(v.precio*entrada))+")";
    $("#c-meses-out").textContent=meses+" meses";
    const c=financ(v.precio,entrada,meses);
    $("#c-cuota").textContent=(isFinite(c)?Math.round(c):0)+" €";
  }
  ["c-entrada","c-meses"].forEach(idn=>$("#"+idn).addEventListener("input",upd));
  upd();
}

/* Menú móvil + año */
$("#burger").addEventListener("click", ()=> $("#nav").classList.toggle("open"));

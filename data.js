/* ===========================================================
   PS MOTOR BIZKAIA — Datos compartidos (index + ficha)
   Stock real, galerías de fotos reales y reseñas de Google.
   =========================================================== */

const WHATSAPP = "34690882523";
const TEL = "690882523";

/* Imagen representativa por carrocería (fallback si no hay foto real). */
const IMG = {
  suv:    "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=900&q=70",
  sedan:  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=70",
  sport:  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=70",
  van:    "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=900&q=70",
  compact:"https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=70",
  hybrid: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=70"
};

/* Construye la lista de fotos reales: base + base-foto1..N (en assets/). */
function gal(prefix, n){
  const a = ["assets/"+prefix+".jpg"];
  for(let i=1;i<=n;i++) a.push("assets/"+prefix+"-foto"+i+".jpg");
  return a;
}

/* Stock real. imgs = galería de fotos REALES del negocio. */
const VEHICLES = [
  { marca:"Audi", modelo:"A3 2.0 TDI S tronic Sportback", anio:2018, km:150000, comb:"Diésel", cambio:"Automático", precio:21990, tipo:"compact", destacado:true, imgs:gal("audi-a3-2018",8) },
  { marca:"Audi", modelo:"S3 Sportback 2.0 TFSI quattro", anio:2010, km:198000, comb:"Gasolina", cambio:"Automático", precio:15990, tipo:"sport", destacado:false },
  { marca:"Audi", modelo:"SQ5 3.0 TDI plus quattro", anio:2016, km:220000, comb:"Diésel", cambio:"Automático", precio:26990, tipo:"suv", destacado:true },
  { marca:"BMW", modelo:"Serie 3 320d", anio:2012, km:198000, comb:"Diésel", cambio:"Automático", precio:9990, tipo:"sedan", destacado:false, imgs:gal("bmw-320-2012",9) },
  { marca:"Citroën", modelo:"Berlingo 1.6 HDi 90 Seduction", anio:2013, km:280000, comb:"Diésel", cambio:"Manual", precio:5990, tipo:"van", destacado:false, imgs:gal("citroen-ds4-2013",8) },
  { marca:"Citroën", modelo:"Berlingo 1.6 HDi 90 Seduction", anio:2014, km:198000, comb:"Diésel", cambio:"Automático", precio:12990, tipo:"van", destacado:false, imgs:gal("citroen-berlingo-2014",9) },
  { marca:"Citroën", modelo:"C3 PureTech Live Pack", anio:2022, km:22000, comb:"Gasolina", cambio:"Manual", precio:11990, tipo:"compact", destacado:true },
  { marca:"Citroën", modelo:"C4 BlueHDi Tonic", anio:2018, km:230000, comb:"Diésel", cambio:"Manual", precio:6990, tipo:"compact", destacado:false, imgs:gal("citroen-c4-2018",6) },
  { marca:"Citroën", modelo:"Grand C4 Picasso 1.2 130cv", anio:2016, km:105000, comb:"Gasolina", cambio:"Manual", precio:9990, tipo:"van", destacado:false },
  { marca:"Citroën", modelo:"Grand C4 Picasso 1.6 HDi", anio:2016, km:128000, comb:"Diésel", cambio:"Manual", precio:10990, tipo:"van", destacado:false },
  { marca:"Jeep", modelo:"Wrangler 2.8 CRD Sport", anio:2007, km:85000, comb:"Diésel", cambio:"Manual", precio:21990, tipo:"suv", destacado:true, imgs:gal("jeep-wrangler-2007",9) },
  { marca:"Mercedes-Benz", modelo:"Viano Fun 2.2 CDI 150CV", anio:2004, km:268000, comb:"Diésel", cambio:"Manual", precio:11990, tipo:"van", destacado:false, imgs:gal("mercedes-viano-2004",9) },
  { marca:"Mini", modelo:"Cooper Countryman All4 Hybrid", anio:2020, km:90000, comb:"Híbrido", cambio:"Automático", precio:19990, tipo:"hybrid", destacado:true, imgs:["assets/mini-countryman-2020.jpg"] },
  { marca:"Porsche", modelo:"Cayenne GTS", anio:2017, km:95000, comb:"Gasolina", cambio:"Automático", precio:54990, tipo:"suv", destacado:true, imgs:gal("porche-cayenne-2017",8) },
  { marca:"Porsche", modelo:"Macan S", anio:2017, km:195000, comb:"Diésel", cambio:"Automático", precio:33990, tipo:"suv", destacado:true, imgs:["assets/porche-macan-2017.jpg"] },
  { marca:"Porsche", modelo:"Panamera 4.8 Turbo Executive", anio:2015, km:140000, comb:"Gasolina", cambio:"Automático", precio:49990, tipo:"sport", destacado:true },
  { marca:"Volkswagen", modelo:"Caddy Trendline 1.2 TSI", anio:2013, km:173000, comb:"Gasolina", cambio:"Manual", precio:10990, tipo:"van", destacado:false, imgs:gal("volkswagen-caddy-2013",9) },
  { marca:"Volkswagen", modelo:"Golf 8.5 2.0 TDI 150CV", anio:2024, km:22000, comb:"Diésel", cambio:"Automático", precio:34990, tipo:"compact", destacado:true },
  { marca:"Volkswagen", modelo:"Golf GTD 2.0 TDI DSG", anio:2016, km:208000, comb:"Diésel", cambio:"Automático", precio:16990, tipo:"sport", destacado:false },
  { marca:"Volkswagen", modelo:"Tiguan Sport 2.0 TDI", anio:2016, km:44000, comb:"Diésel", cambio:"Manual", precio:21990, tipo:"suv", destacado:true }
];

// Reseñas REALES de Google (Places API) — PS Motor Bizkaia · 4,3★ · 205 valoraciones
const GOOGLE_RATING = 4.3, GOOGLE_COUNT = 205;
const GOOGLE_URL = "https://www.google.com/maps/place/?q=place_id:ChIJwehVht9ZTg0RX83YQfhfTEo";
const REVIEWS = [
  { nombre:"Aleix Morales Aguirre", fecha:"Hace 6 meses", rating:5, avatar:"https://lh3.googleusercontent.com/a/ACg8ocJqocmE9CaTkhIJMMjIj1fCQ5ATawfy0Gz0PY7thW_14kpz8A=s64-c", texto:"Fui a ver un coche que tenían anunciado y todo estaba tal como lo mostraban. Me dejaron revisarlo con calma y la entrega fue rápida, con los papeles en regla. Visité varios concesionarios y al final me decanté por PS Motor Bizkaia: un acierto. Muy buena experiencia." },
  { nombre:"Santiago Olaya", fecha:"Hace 3 meses", rating:5, avatar:"https://lh3.googleusercontent.com/a-/ALV-UjUaqHWa01W_9_zFG1IgzehjDxun20hSnzzkVLum45SUzzHAvWvf=s64-c", texto:"PS MOTOR BIZKAIA se ha convertido en mi taller y concesionario de confianza. La combinación de compraventa y taller propio es un lujo: sabes que el coche que compras está revisado por especialistas y que tienen su propio servicio postventa." },
  { nombre:"Nisrin Leh", fecha:"Hace 5 meses", rating:5, avatar:"https://lh3.googleusercontent.com/a/ACg8ocJ8GMMRgZ1m5hw4riIpH35S2ZySGNwiSjBPoKKouXuV7WsZqA=s64-c", texto:"Me interesaba un coche, me pasaron fotos y fui a verlo: igualito que el de las fotos. Me dejaron revisar todo lo que quise y lo probé. Un servicio excelente y gente muy maja." },
  { nombre:"Rafael Bonilla", fecha:"Hace 5 meses", rating:5, avatar:"https://lh3.googleusercontent.com/a/ACg8ocKk1U46TpjyATb5_eYg2FbkhBu2BFvoXWCUcR8ohv84hfMkjQ=s64-c", texto:"El taller PS Motor Bizkaia es simplemente excepcional. El equipo de expertos ofrece un servicio rápido y eficiente con resultados de alta calidad. ¡Altamente recomendable!" }
];

const BRAND_COLORS = {
  "Audi":"#bb0a30","BMW":"#1c69d4","Citroën":"#6e2585","Jeep":"#3a5a2b",
  "Mercedes-Benz":"#00adef","Mini":"#222","Porsche":"#b12b28","Volkswagen":"#001e50"
};

/* ---------- Helpers compartidos ---------- */
const euro = n => n.toLocaleString("es-ES") + " €";
const num  = n => n.toLocaleString("es-ES");
const waLink = (txt) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(txt)}`;
const cover = v => (v.imgs && v.imgs[0]) || IMG[v.tipo];
const hasReal = v => !!(v.imgs && v.imgs.length);

/* Cuota de financiación (sistema francés). */
function financ(precio, entradaPct, meses, tin=0.0795){
  const capital = precio * (1 - entradaPct);
  const i = tin/12;
  return capital * i / (1 - Math.pow(1+i, -meses));
}

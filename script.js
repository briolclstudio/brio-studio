/* =========================================================
   BRIO_STUDIO — PARTE 1: LÓGICA (datos + contenido)
   Variables, condicionales y bucles que construyen la página.
   Las animaciones artísticas viven en efectos.js
   ========================================================= */

/* ---------- 1. VARIABLES ---------- */
const estudio = "BRIO_STUDIO";
const nombre = "Lucas Chavarro López";
const ciudad = "Bogotá";
const whatsapp = "573105463329"; // número sin "+" ni espacios
let disponible = true;            // cámbialo a false si tienes la agenda llena

// ¿La persona pidió menos movimiento en su sistema? (accesibilidad)
const menosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const servicios = [
  { titulo: "Identidad de marca", texto: "Logotipo, paleta, tipografía y brandbook." },
  { titulo: "Piezas promocionales", texto: "Flyers, afiches y publicaciones que se leen desde lejos." },
  { titulo: "Contenido de producto", texto: "Fotografía, composición y precio para tu catálogo." },
  { titulo: "Empaques y etiquetas", texto: "Cajas, stickers, etiquetas y bolsas con tu identidad." },
  { titulo: "Diseño de locales", texto: "Fachada, vitrina, menús y recorrido del espacio." },
];

const pasos = [
  { titulo: "Concepto e identidad", texto: "Una idea que se sostiene en logotipo, color y tipografía." },
  { titulo: "Piezas y local", texto: "Redes, impresos, empaque y fachada con la misma cara." },
  { titulo: "Archivos para producir", texto: "Entregas listas para imprenta, corte o aviso, sin adivinar." },
];

// Storytelling: tres capítulos que se iluminan palabra por palabra al hacer scroll
const capitulos = [
  { titulo: "El problema", texto: "Muchos negocios tienen algo bueno que contar, pero se ven igual que el de al lado." },
  { titulo: "La idea", texto: "Encontrar lo que los hace distintos y sostenerlo en un logo, un color y una tipografía." },
  { titulo: "La marca", texto: "Que se reconozca en el empaque, en el feed y en la fachada. Que se recuerde." },
];

const planes = [
  {
    etiqueta: "Piezas para redes e impresión",
    nombre: "Plan Flyers",
    precio: 80000,
    desde: true,
    destacado: false,
    incluye: ["3 diseños de flyer", "Versión para redes e impresión", "2 rondas de ajustes", "Archivos finales (JPG, PNG y PDF)"],
    entrega: "3 a 5 días hábiles",
  },
  {
    etiqueta: "Marca completa",
    nombre: "Identidad de marca",
    precio: 900000,
    desde: false,
    destacado: true,
    incluye: ["Concepto e investigación", "Logotipo y todas sus versiones", "Paleta de color y tipografía", "Brandbook en PDF", "Aplicaciones básicas", "2 rondas de ajustes"],
    entrega: "2 a 3 semanas",
  },
  {
    etiqueta: "Tu negocio en internet",
    nombre: "Sitio web",
    precio: 1200000,
    desde: false,
    destacado: false,
    incluye: ["Diseño de sitio de hasta 5 secciones", "Versión móvil", "Botón directo a WhatsApp", "Publicación y dominio guiados", "2 rondas de ajustes"],
    entrega: "2 a 3 semanas",
  },
  {
    etiqueta: "Combo marca + web",
    nombre: "Identidad + Sitio web",
    precio: 1950000,
    desde: false,
    destacado: false,
    combina: ["Identidad de marca", "Sitio web"], // planes que junta este combo
    incluye: ["Todo lo del plan Identidad de marca", "Todo lo del plan Sitio web", "Sitio diseñado con tu nueva identidad", "2 rondas de ajustes"],
    entrega: "3 a 4 semanas",
  },
];

/* BUCLE + CONDICIONAL: calcula cuánto ahorra cada combo. */
for (const plan of planes) {
  if (plan.combina) {
    let separado = 0;
    for (const nombrePlan of plan.combina) {
      const encontrado = planes.find((p) => p.nombre === nombrePlan);
      if (encontrado) separado += encontrado.precio;
    }
    plan.ahorro = separado - plan.precio;  // 2.100.000 - 1.950.000 = 150.000
  }
}

// Proyectos. Cada uno cuenta su historia en 3 actos: reto → idea → resultado.
// "palabras" son las que giran en la transición de tipografía cinética.
const proyectos = [
  {
    titulo: "VIPER — Identidad de marca",
    corto: "VIPER",
    cliente: "VIPER Colombia",
    tipo: "Marca propia",   // Cliente / Marca propia / Concepto
    anio: 2026,
    categoria: "Identidad de marca",
    palabras: ["VIPER", "VENENO", "BELLEZA"],
    reto: "VIPER es mi propia marca de ropa: iba a vivir en prendas, empaques y redes, y cada pieza se veía por su lado.",
    idea: "Una serpiente que se enreda en la tipografía y una frase que lo resume todo: la belleza esconde su veneno.",
    resultado: "Un brandbook de 14 páginas: logo, color, tipografía y aplicaciones. Un solo sistema en vez de piezas sueltas.",
    imagenes: [], // se llena con un bucle (14 páginas del brand book)
  },
  {
    titulo: "Barber King — Corte + Barba",
    corto: "Barber King",
    cliente: "Barber King",
    tipo: "Concepto",
    anio: 2026,
    categoria: "Pieza promocional",
    palabras: ["CORTE", "BARBA", "KING"],
    reto: "Proyecto propio: en muchas barberías la oferta no se lee desde la calle, se pierde entre la foto y los adornos.",
    idea: "Tipografía más grande, la foto de un local de fondo y el precio como protagonista.",
    resultado: "Una pieza pensada para entenderse en dos segundos, impresa en la vitrina o en el estado de WhatsApp.",
    imagenes: ["img/barber-king.webp"],
  },
  {
    titulo: "Frutería Tío Rico — Campaña de diciembre",
    corto: "Tío Rico",
    cliente: "Frutería Tío Rico",
    tipo: "Cliente",
    anio: 2025,
    categoria: "Campaña",
    palabras: ["BUÑUELOS", "NAVIDAD", "TÍO RICO"],
    reto: "Querían vender en diciembre, pero no tenían fotos profesionales del producto.",
    idea: "Ilustración de temporada alrededor de una foto real y precios claros por combo.",
    resultado: "Una campaña lista para vender desde el celular: caja maxi, mini y combo navideño.",
    imagenes: ["img/fruteria-1.webp", "img/fruteria-2.webp"],
  },
  {
    titulo: "Black Burger — Combo Kíng",
    corto: "Black Burger",
    cliente: "Black Burger",
    tipo: "Concepto",
    anio: 2025,
    categoria: "Pieza promocional",
    palabras: ["COMBO", "KÍNG", "BURGER"],
    reto: "Proyecto propio: en muchos menús el combo estrella se pierde entre todas las demás opciones.",
    idea: "Darle nombre propio —Combo Kíng— y poner el precio en grande, sin rodeos.",
    resultado: "Una pieza pensada para leerse igual impresa en el local y en el feed de Instagram.",
    imagenes: ["img/black-burger.webp"],
  },
  {
    titulo: "Nike × NOCTA Hot Step 2 — Concepto",
    corto: "NOCTA",
    cliente: "Nike × NOCTA",
    tipo: "Concepto",
    anio: 2026,
    categoria: "Contenido de producto",
    palabras: ["NOCTA", "HOT STEP", "NIKE"],
    reto: "Proyecto propio, sin relación con Nike ni NOCTA: mostrar el Hot Step 2 sin que el texto compita con el producto ni tape la silueta del tenis.",
    idea: "Jerarquía limpia: fondo negro, el producto manda y el texto se hace a un lado.",
    resultado: "La silueta es la protagonista, y el precio y la colección se leen sin taparla.",
    imagenes: ["img/ropa-1.webp"],
  },
];

// BUCLE for: genera las 14 rutas del brand book de VIPER
for (let i = 1; i <= 14; i++) {
  proyectos[0].imagenes.push(`img/viper-${i}.webp`);
}

/* ---------- 2. FUNCIONES DE AYUDA ---------- */
function formatoPrecio(valor) {
  return "$ " + valor.toLocaleString("es-CO");
}
function dosDigitos(n) {
  return n < 10 ? "0" + n : String(n);
}
// Versión pequeña (600 px) de una imagen: "img/ropa-1.webp" → "img/ropa-1-600.webp"
function miniatura(ruta) {
  return ruta.replace(".webp", "-600.webp");
}
function enlaceWhatsapp(mensaje) {
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
// Botón animado: el texto va dentro de <span class="texto"> para el brillo
function textoBoton(texto) {
  return `<span class="texto">${texto}</span>`;
}

/* ---------- 3. CONDICIONAL: disponibilidad ---------- */
const estado = document.getElementById("disponibilidad");
if (disponible) {
  estado.textContent = "Disponible para nuevos proyectos";
  estado.classList.add("si");
} else {
  estado.textContent = "Agenda llena — escríbeme para la próxima fecha";
  estado.classList.add("no");
}

/* ---------- 4. BUCLES: pintar cada sección ---------- */

// 4a) Servicios
const listaServicios = document.getElementById("lista-servicios");
let numero = 1;
for (const s of servicios) {
  listaServicios.innerHTML += `
    <li class="servicio">
      <span class="numero">${dosDigitos(numero)}</span>
      <div><h3>${s.titulo}</h3><p>${s.texto}</p></div>
    </li>`;
  numero++;
}

// 4b) Proceso
const listaPasos = document.getElementById("lista-pasos");
pasos.forEach(function (paso, indice) {
  listaPasos.innerHTML += `
    <li class="paso">
      <span class="numero">${dosDigitos(indice + 1)}</span>
      <h3>${paso.titulo}</h3>
      <p>${paso.texto}</p>
    </li>`;
});

// 4c) Storytelling: cada palabra en su propio <span> para iluminarla luego
const historia = document.getElementById("historia-texto");
let totalPalabras = 0;
capitulos.forEach(function (cap, c) {
  const parrafo = document.createElement("p");
  parrafo.className = "historia-parrafo";
  for (const palabra of cap.texto.split(" ")) {
    const span = document.createElement("span");
    span.className = "palabra";
    span.dataset.capitulo = c;      // a qué capítulo pertenece
    span.textContent = palabra + " ";
    parrafo.appendChild(span);
    totalPalabras++;
  }
  historia.appendChild(parrafo);
});

// 4d) Planes
const gridPlanes = document.getElementById("grid-planes");
for (const plan of planes) {
  let items = "";
  for (const item of plan.incluye) items += `<li>${item}</li>`;

  const insignia = plan.destacado ? `<span class="insignia">Más pedido</span>` : "";
  const desde = plan.desde ? `<small>Desde</small>` : "";
  const ahorro = plan.ahorro > 0 ? `<p class="ahorro">Ahorras ${formatoPrecio(plan.ahorro)}</p>` : "";
  // Condicional: "el Plan Flyers" ya trae la palabra "Plan"; los demás no
  const nombrePlan = plan.nombre.startsWith("Plan") ? plan.nombre : `plan ${plan.nombre}`;
  const mensaje = `Hola ${estudio}, quiero encargar el ${nombrePlan}.`;

  gridPlanes.innerHTML += `
    <article class="plan ${plan.destacado ? "plan-destacado" : ""}">
      <p class="etiqueta">${plan.etiqueta}</p>
      <h3>${plan.nombre}</h3>
      ${insignia}
      <p class="precio">${desde}${formatoPrecio(plan.precio)}</p>
      ${ahorro}
      <p class="etiqueta">Pago del 50 % para iniciar</p>
      <ul class="incluye">${items}</ul>
      <p class="etiqueta">Entrega: ${plan.entrega}</p>
      <a class="boton ${plan.destacado ? "" : "boton-borde"}" href="${enlaceWhatsapp(mensaje)}" target="_blank" rel="noopener noreferrer">${textoBoton("Encargar este plan")}</a>
    </article>`;
}

// 4e) Catálogo de piezas (escalonado). Cada pieza se abre con su historia.
const catalogo = document.getElementById("catalogo");
for (let i = 0; i < proyectos.length; i++) {
  const p = proyectos[i];
  catalogo.innerHTML += `
    <figure class="pieza">
      <button class="pieza-abrir" type="button" data-abrir="${i}" aria-label="Ver la historia de ${p.titulo}">
        <img class="pieza-img" src="${miniatura(p.imagenes[0])}"
             srcset="${miniatura(p.imagenes[0])} 600w, ${p.imagenes[0]} 1200w"
             sizes="(max-width: 900px) 50vw, 20vw"
             alt="${p.titulo}" loading="lazy" decoding="async" draggable="false">
      </button>
      <figcaption class="pieza-pie">
        <div>
          <h3>${dosDigitos(i + 1)} — ${p.corto}</h3>
          <p class="etiqueta">${p.tipo} · ${p.categoria} · ${p.anio}</p>
        </div>
        <button class="pieza-agregar" type="button" data-agregar="${i}" aria-label="Agregar ${p.corto} a mi pedido">+</button>
      </figcaption>
    </figure>`;
}
// El escalón de cada pieza se pone desde JS (la política de seguridad no permite style="" en el HTML)
catalogo.querySelectorAll(".pieza").forEach((pieza, i) => pieza.style.setProperty("--i", i));

/* ---------- 5. GALERÍA (modal) ---------- */
const modal = document.getElementById("galeria");
const modalImagen = document.getElementById("galeria-imagen");
const modalTitulo = document.getElementById("galeria-titulo");
const modalContador = document.getElementById("galeria-contador");
let proyectoActual = 0;
let imagenActual = 0;

function mostrarImagen() {
  const imgs = proyectos[proyectoActual].imagenes;
  if (imagenActual >= imgs.length) imagenActual = 0;      // vuelta al inicio
  if (imagenActual < 0) imagenActual = imgs.length - 1;   // vuelta al final
  modalImagen.src = imgs[imagenActual];
  modalImagen.alt = `${proyectos[proyectoActual].titulo} — imagen ${imagenActual + 1}`;
  modalContador.textContent = `${dosDigitos(imagenActual + 1)} / ${dosDigitos(imgs.length)}`;
  modal.classList.toggle("una-sola", imgs.length === 1);
}

function abrirGaleria(indice) {
  proyectoActual = indice;
  imagenActual = 0;
  modalTitulo.textContent = proyectos[indice].titulo;
  mostrarImagen();
  modal.showModal();
}

document.getElementById("galeria-anterior").onclick = () => { imagenActual--; mostrarImagen(); };
document.getElementById("galeria-siguiente").onclick = () => { imagenActual++; mostrarImagen(); };
document.getElementById("galeria-cerrar").onclick = () => modal.close();
document.addEventListener("keydown", function (e) {
  if (!modal.open) return;
  if (e.key === "ArrowRight") { imagenActual++; mostrarImagen(); }
  else if (e.key === "ArrowLeft") { imagenActual--; mostrarImagen(); }
});

/* ---------- 6. MI PEDIDO (fly to cart) ---------- */
const botonPedido = document.getElementById("boton-pedido");
const contadorPedido = document.getElementById("contador-pedido");
const panelPedido = document.getElementById("pedido");
const listaPedido = document.getElementById("pedido-lista");
const enviarPedido = document.getElementById("pedido-enviar");
const toast = document.getElementById("toast");

// El pedido guarda los ÍNDICES de los proyectos elegidos
let pedido = [];
try {
  pedido = JSON.parse(localStorage.getItem("brio-pedido")) || [];
} catch (e) {
  pedido = [];
}
// SEGURIDAD: lo guardado en el navegador se puede alterar a mano.
// Solo aceptamos números enteros que correspondan a un proyecto real y sin repetir.
if (!Array.isArray(pedido)) pedido = [];
pedido = pedido.filter(function (valor, posicion, lista) {
  return Number.isInteger(valor) && valor >= 0 && valor < proyectos.length && lista.indexOf(valor) === posicion;
});

function guardarPedido() {
  try { localStorage.setItem("brio-pedido", JSON.stringify(pedido)); } catch (e) { /* sin almacenamiento */ }
}

function mostrarToast(texto) {
  toast.textContent = texto;
  toast.classList.add("visible");
  clearTimeout(mostrarToast.timer);
  mostrarToast.timer = setTimeout(() => toast.classList.remove("visible"), 2200);
}

function pintarPedido() {
  contadorPedido.textContent = pedido.length;
  contadorPedido.classList.toggle("vacio", pedido.length === 0);

  // Condicional: lista vacía vs. con piezas
  if (pedido.length === 0) {
    listaPedido.innerHTML = `<li class="pedido-vacio">Aún no has elegido piezas. Toca el <strong>+</strong> de una pieza del catálogo para guardarla aquí.</li>`;
    enviarPedido.classList.add("deshabilitado");
    enviarPedido.removeAttribute("href");
    return;
  }

  let html = "";
  let mensaje = `Hola ${estudio}, quiero algo como estas piezas de tu portafolio:\n`;
  for (const indice of pedido) {               // bucle por cada pieza elegida
    const p = proyectos[indice];
    html += `
      <li class="pedido-item">
        <img src="${miniatura(p.imagenes[0])}" alt="" loading="lazy" decoding="async" draggable="false">
        <div><p>${p.titulo}</p><p class="etiqueta">${p.categoria}</p></div>
        <button type="button" class="boton-icono" data-quitar="${indice}" aria-label="Quitar ${p.corto}">✕</button>
      </li>`;
    mensaje += `• ${p.titulo} (${p.categoria})\n`;
  }
  listaPedido.innerHTML = html;
  enviarPedido.classList.remove("deshabilitado");
  enviarPedido.href = enlaceWhatsapp(mensaje);
}

// Anima una copia de la imagen volando hasta el botón del pedido
function volarAlPedido(imagen) {
  if (menosMovimiento || !imagen || !imagen.animate) return Promise.resolve();

  const origen = imagen.getBoundingClientRect();
  const destino = botonPedido.getBoundingClientRect();
  const copia = imagen.cloneNode();
  copia.className = "copia-voladora";
  Object.assign(copia.style, {
    left: origen.left + "px",
    top: origen.top + "px",
    width: origen.width + "px",
    height: origen.height + "px",
  });
  document.body.appendChild(copia);

  const dx = destino.left + destino.width / 2 - (origen.left + origen.width / 2);
  const dy = destino.top + destino.height / 2 - (origen.top + origen.height / 2);

  const vuelo = copia.animate(
    [
      { transform: "translate(0, 0) scale(1) rotate(0deg)", opacity: 1 },
      { transform: `translate(${dx * 0.35}px, ${dy * 0.35 - 140}px) scale(0.55) rotate(-8deg)`, opacity: 1, offset: 0.45 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.06) rotate(12deg)`, opacity: 0.3 },
    ],
    { duration: 900, easing: "cubic-bezier(.55,0,.25,1)" }
  );
  return vuelo.finished.then(() => copia.remove());
}

function agregarAlPedido(indice, imagen) {
  // Condicional: no repetir la misma pieza
  if (pedido.includes(indice)) {
    mostrarToast(`${proyectos[indice].corto} ya está en tu pedido`);
    return;
  }
  pedido.push(indice);
  guardarPedido();
  volarAlPedido(imagen).then(() => {
    pintarPedido();
    botonPedido.classList.remove("rebote");
    void botonPedido.offsetWidth;            // reinicia la animación
    botonPedido.classList.add("rebote");
    mostrarToast(`${proyectos[indice].corto} agregado a tu pedido`);
  });
}

function abrirPedido() {
  panelPedido.classList.add("abierto");
  panelPedido.setAttribute("aria-hidden", "false");
  botonPedido.setAttribute("aria-expanded", "true");
}
function cerrarPedido() {
  panelPedido.classList.remove("abierto");
  panelPedido.setAttribute("aria-hidden", "true");
  botonPedido.setAttribute("aria-expanded", "false");
}

botonPedido.addEventListener("click", abrirPedido);
document.getElementById("pedido-cerrar").addEventListener("click", cerrarPedido);
document.getElementById("pedido-fondo").addEventListener("click", cerrarPedido);
listaPedido.addEventListener("click", function (e) {
  const quitar = e.target.closest("[data-quitar]");
  if (!quitar) return;
  pedido = pedido.filter((i) => i !== Number(quitar.dataset.quitar));
  guardarPedido();
  pintarPedido();
});

// Un solo "escuchador" para todos los botones "+" de la página
document.addEventListener("click", function (e) {
  const boton = e.target.closest("[data-agregar]");
  if (!boton) return;
  const indice = Number(boton.dataset.agregar);
  // Busca la imagen visible más cercana para hacerla volar
  const contenedor = boton.closest(".pieza, .relato-articulo");
  const imagen = contenedor ? contenedor.querySelector("img") : null;
  agregarAlPedido(indice, imagen);
});

pintarPedido();

/* ---------- 7. FORMULARIO → WhatsApp ---------- */
const formulario = document.getElementById("formulario");
const aviso = document.getElementById("aviso-form");

const selectPlan = formulario.plan;
for (const plan of planes) {
  const opcion = document.createElement("option");
  opcion.textContent = `${plan.nombre} — ${formatoPrecio(plan.precio)}`;
  selectPlan.appendChild(opcion);
}

formulario.addEventListener("submit", function (e) {
  e.preventDefault();
  const n = formulario.nombre.value.trim();
  const negocio = formulario.negocio.value.trim();
  const plan = formulario.plan.value;
  const mensaje = formulario.mensaje.value.trim();

  if (n === "" || mensaje === "") {
    aviso.textContent = "Completa tu nombre y cuéntame tu proyecto.";
    aviso.className = "aviso error";
    return;
  }
  if (mensaje.length < 15) {
    aviso.textContent = "Cuéntame un poco más (mínimo 15 caracteres).";
    aviso.className = "aviso error";
    return;
  }
  // SEGURIDAD: límites de largo (también están en el HTML con maxlength)
  if (n.length > 60 || negocio.length > 80 || mensaje.length > 800) {
    aviso.textContent = "El texto es demasiado largo. Resúmelo un poco, por favor.";
    aviso.className = "aviso error";
    return;
  }

  let texto = `Hola ${estudio}, soy ${n}`;
  if (negocio !== "") texto += ` de ${negocio}`;
  texto += `.\nMe interesa: ${plan}.\n${mensaje}`;
  // Condicional: si tiene piezas en el pedido, las sumamos al mensaje
  if (pedido.length > 0) {
    texto += `\nReferencias: ${pedido.map((i) => proyectos[i].corto).join(", ")}.`;
  }

  aviso.textContent = `¡Gracias, ${n}! Abriendo WhatsApp…`;
  aviso.className = "aviso exito";
  window.open(enlaceWhatsapp(texto), "_blank", "noopener,noreferrer");
  formulario.reset();
});

/* ---------- 8. MENÚ MÓVIL ---------- */
const botonMenu = document.getElementById("boton-menu");
const menu = document.getElementById("menu");
let menuAbierto = false;

botonMenu.addEventListener("click", function () {
  menuAbierto = !menuAbierto;
  menu.classList.toggle("abierto", menuAbierto);
  botonMenu.setAttribute("aria-expanded", menuAbierto);
  botonMenu.querySelector("span").textContent = menuAbierto ? "Cerrar" : "Menú";
});
menu.addEventListener("click", function (e) {
  if (e.target.tagName === "A" && menuAbierto) botonMenu.click();
});

/* ---------- 9. PROTECCIÓN DE LAS PIEZAS ----------
   La protección real es la marca de agua (herramientas/marca-de-agua.ps1).
   Esto suma una capa: evita "Guardar imagen como…" y arrastrar las piezas. */
const zonasProtegidas = ".pieza, .relato-img-wrap, .galeria, .pedido-item, .copia-voladora";

function estaProtegido(elemento) {
  return elemento instanceof Element && (elemento.tagName === "IMG" || elemento.closest(zonasProtegidas) !== null);
}

// Clic derecho (o mantener presionado en el celular) sobre una pieza
document.addEventListener("contextmenu", function (e) {
  if (estaProtegido(e.target)) {
    e.preventDefault();
    mostrarToast("Pieza protegida · © BRIO_STUDIO");
  }
});
// Arrastrar una imagen al escritorio
document.addEventListener("dragstart", function (e) {
  if (estaProtegido(e.target)) e.preventDefault();
});
// Bucle: marca todas las imágenes como no arrastrables
document.querySelectorAll("img").forEach((img) => img.setAttribute("draggable", "false"));

/* ---------- 10. DETALLES ---------- */
document.getElementById("anio").textContent = new Date().getFullYear();
document.getElementById("firma").textContent = `${nombre} · ${ciudad}`;
document.querySelectorAll(".enlace-whatsapp").forEach(function (a) {
  a.href = enlaceWhatsapp(`Hola ${estudio}, quiero información sobre los planes.`);
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && panelPedido.classList.contains("abierto")) cerrarPedido();
});

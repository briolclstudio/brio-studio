/* =========================================================
   BRIO_STUDIO — EFECTOS ARTÍSTICOS
   1. Portada ASCII interactiva (inspirada en "interactive ascii logo")
   2. Storytelling: palabras que se iluminan con el scroll
   3. Catálogo con transición de tipografía cinética (GSAP)
   Usa las variables de script.js (proyectos, capitulos, menosMovimiento…)
   ========================================================= */

/* =========================================================
   1. PORTADA ASCII
   El nombre del estudio se dibuja como una rejilla de caracteres.
   Al pasar el cursor (o el dedo) los caracteres se apartan
   y vuelven a su sitio como si tuvieran un resorte.
   ========================================================= */
(function portadaAscii() {
  const lienzo = document.getElementById("ascii");
  if (!lienzo) return;
  const ctx = lienzo.getContext("2d");
  const seccion = lienzo.parentElement;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Variables de configuración
  const COLOR_REJILLA = "#101010";
  const COLOR_LETRA = "#dadada";
  const COLOR_ACENTO = "#00bd61";
  const CARACTERES = ".:+*#%@0369";
  const UMBRAL = 0.45;          // brillo mínimo para que una celda tenga letra
  const RADIO = 5;              // radio de empuje (en celdas)
  const FUERZA = 30;
  const RESORTE = 0.025;
  const FRENO = 0.5;

  let tam, hueco, paso, columnas, filas, ancho, alto;
  let celdas = [];              // todas las celdas de la rejilla
  let encendidas = [];          // solo las que forman las letras
  let raton = { col: -999, fila: -999, moviendo: false };
  let temporizador = null;
  let visible = true;

  function medir() {
    const chico = window.innerWidth < 768;
    tam = chico ? 4 : 8;        // tamaño de cada celda
    hueco = chico ? 1 : 2;
    paso = tam + hueco;
    ancho = seccion.clientWidth;
    alto = seccion.clientHeight;
    columnas = Math.floor(ancho / paso);
    filas = Math.floor(alto / paso);
    lienzo.width = ancho * dpr;
    lienzo.height = alto * dpr;
    lienzo.style.width = ancho + "px";
    lienzo.style.height = alto + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Dibuja el texto en un lienzo pequeño (1 píxel = 1 celda) y lee su brillo
  function muestrear() {
    const muestra = document.createElement("canvas");
    muestra.width = columnas;
    muestra.height = filas;
    const m = muestra.getContext("2d");
    m.fillStyle = "#000";
    m.fillRect(0, 0, columnas, filas);
    m.fillStyle = "#fff";
    m.strokeStyle = "#fff";
    m.textAlign = "center";
    m.textBaseline = "middle";

    // Condicional: en pantallas verticales, dos líneas; en horizontales, una
    const vertical = columnas / filas < 1.3;
    const lineas = vertical ? ["BRIO", "STUDIO"] : ["BRIO_STUDIO"];
    let fuente = filas;
    m.font = `400 ${fuente}px "Bodoni Moda", Georgia, serif`;
    // Bucle: achica la fuente hasta que la línea más larga quepa
    for (const linea of lineas) {
      while (m.measureText(linea).width > columnas * 0.86 && fuente > 6) {
        fuente--;
        m.font = `400 ${fuente}px "Bodoni Moda", Georgia, serif`;
      }
    }
    m.lineWidth = Math.max(1, fuente * 0.035); // engrosa los trazos finos de la Bodoni
    const altoLinea = fuente * 0.95;
    const inicioY = filas * 0.46 - ((lineas.length - 1) * altoLinea) / 2;
    lineas.forEach((linea, i) => {
      m.fillText(linea, columnas / 2, inicioY + i * altoLinea);
      m.strokeText(linea, columnas / 2, inicioY + i * altoLinea);
    });

    const { data } = m.getImageData(0, 0, columnas, filas);
    celdas = [];
    encendidas = [];
    for (let fila = 0; fila < filas; fila++) {
      for (let col = 0; col < columnas; col++) {
        const idx = (fila * columnas + col) * 4;
        const brillo = data[idx] / 255;
        const celda = { col, fila, letra: " ", encendida: brillo > UMBRAL, dx: 0, dy: 0, vx: 0, vy: 0, verde: false };
        if (celda.encendida) {
          celda.letra = CARACTERES[Math.min(CARACTERES.length - 1, Math.floor(brillo * CARACTERES.length))];
          celda.verde = Math.random() < 0.12;     // algunas letras en verde
          encendidas.push(celda);
        }
        celdas.push(celda);
      }
    }
  }

  function dibujar() {
    ctx.clearRect(0, 0, ancho, alto);
    ctx.fillStyle = COLOR_REJILLA;
    for (let fila = 0; fila < filas; fila++) {
      for (let col = 0; col < columnas; col++) {
        ctx.fillRect(col * paso, fila * paso, tam, tam);
      }
    }
    ctx.font = `${tam + 2}px "Jost", monospace`;
    ctx.textBaseline = "top";
    ctx.textAlign = "center";
    for (const c of encendidas) {
      ctx.fillStyle = c.verde ? COLOR_ACENTO : COLOR_LETRA;
      const x = (c.col + Math.round(c.dx)) * paso;
      const y = (c.fila + Math.round(c.dy)) * paso;
      ctx.fillText(c.letra, x + tam / 2, y);
    }
  }

  function fisica() {
    for (const c of encendidas) {
      if (raton.moviendo) {
        const dx = c.col + c.dx - raton.col;
        const dy = c.fila + c.dy - raton.fila;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < RADIO && dist > 0) {
          const f = (1 - dist / RADIO) ** 2 * FUERZA;
          c.vx += (dx / dist) * f;
          c.vy += (dy / dist) * f;
        }
      }
      c.vx += -c.dx * RESORTE;   // el resorte la devuelve a su sitio
      c.vy += -c.dy * RESORTE;
      c.vx *= FRENO;
      c.vy *= FRENO;
      c.dx += c.vx;
      c.dy += c.vy;
      if (Math.abs(c.dx) < 0.01 && Math.abs(c.vx) < 0.01) c.dx = c.vx = 0;
      if (Math.abs(c.dy) < 0.01 && Math.abs(c.vy) < 0.01) c.dy = c.vy = 0;
    }
  }

  function bucle() {
    if (visible) {
      fisica();
      dibujar();
    }
    requestAnimationFrame(bucle);
  }

  function mover(x, y) {
    const r = lienzo.getBoundingClientRect();
    raton.col = (x - r.left) / paso;
    raton.fila = (y - r.top) / paso;
    raton.moviendo = true;
    clearTimeout(temporizador);
    temporizador = setTimeout(() => (raton.moviendo = false), 60);
  }

  function iniciar() {
    medir();
    muestrear();
    dibujar();
  }

  seccion.addEventListener("pointermove", (e) => mover(e.clientX, e.clientY));
  seccion.addEventListener("touchmove", (e) => mover(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  seccion.addEventListener("pointerleave", () => { raton.col = raton.fila = -999; raton.moviendo = false; });

  let esperaResize;
  window.addEventListener("resize", () => {
    clearTimeout(esperaResize);
    esperaResize = setTimeout(iniciar, 150);
  });

  // Solo anima mientras la portada está en pantalla (ahorra batería)
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(seccion);

  // Espera a que cargue la fuente Bodoni para dibujar el texto correcto
  (document.fonts ? document.fonts.load('400 40px "Bodoni Moda"') : Promise.resolve())
    .catch(() => {})
    .then(() => {
      iniciar();
      if (menosMovimiento) return;          // sin animación si se pidió menos movimiento
      // Cada 70 ms las letras cambian de carácter: efecto "vivo"
      setInterval(() => {
        if (!visible) return;
        for (const c of encendidas) {
          if (Math.random() < 0.35) c.letra = CARACTERES[Math.floor(Math.random() * CARACTERES.length)];
        }
      }, 70);
      bucle();
    });
})();

/* =========================================================
   2. STORYTELLING CON SCROLL
   La sección mide 3 pantallas de alto. Mientras bajas,
   se encienden las palabras una por una y cambia el capítulo.
   ========================================================= */
(function historiaScroll() {
  const seccion = document.getElementById("historia");
  if (!seccion) return;
  const palabras = [...seccion.querySelectorAll(".palabra")];
  const numeroCap = document.getElementById("historia-numero");
  const tituloCap = document.getElementById("historia-capitulo");
  const barra = document.getElementById("historia-barra");
  let capituloActual = -1;
  let pendiente = false;

  function actualizar() {
    pendiente = false;
    const r = seccion.getBoundingClientRect();
    const recorrido = r.height - window.innerHeight;
    // Progreso de 0 a 1 según cuánto se ha bajado dentro de la sección
    let progreso = -r.top / recorrido;
    if (progreso < 0) progreso = 0;
    if (progreso > 1) progreso = 1;

    const encendidas = Math.round(progreso * palabras.length * 1.08);
    let capitulo = 0;
    palabras.forEach((p, i) => {
      const on = i < encendidas;
      p.classList.toggle("encendida", on);
      if (on) capitulo = Number(p.dataset.capitulo);
    });

    // Condicional: solo cambia el texto si cambió el capítulo
    if (capitulo !== capituloActual) {
      capituloActual = capitulo;
      numeroCap.textContent = dosDigitos(capitulo + 1);
      tituloCap.textContent = capitulos[capitulo].titulo;
      seccion.dataset.capitulo = capitulo;
    }
    barra.style.transform = `scaleX(${progreso})`;
  }

  window.addEventListener("scroll", () => {
    if (!pendiente) {
      pendiente = true;
      requestAnimationFrame(actualizar);
    }
  }, { passive: true });
  actualizar();
})();

/* =========================================================
   3. CATÁLOGO + TRANSICIÓN DE TIPOGRAFÍA CINÉTICA
   Al abrir una pieza: las piezas se dispersan, líneas gigantes
   de texto giran y cruzan la pantalla, y aparece la historia
   de la pieza (reto → idea → resultado).
   ========================================================= */
(function catalogoCinetico() {
  const relato = document.getElementById("relato");
  const tipo = document.getElementById("tipo");
  const volver = document.getElementById("relato-volver");
  const piezas = () => [...document.querySelectorAll(".pieza")];
  const gsap = window.gsap;                  // librería de animación (puede faltar sin internet)
  const OPACIDAD_LINEA = 0.07;
  const TOTAL_LINEAS = 11;
  let animando = false;
  let abierto = -1;

  // Crea las líneas de texto gigante con un bucle
  for (let i = 0; i < TOTAL_LINEAS; i++) {
    const linea = document.createElement("div");
    linea.className = "tipo-linea";
    tipo.appendChild(linea);
  }
  const lineas = [...tipo.children];

  // Llena el relato con los datos del proyecto elegido
  function llenarRelato(i) {
    const p = proyectos[i];
    // Bucle: cada línea repite una de las palabras del proyecto
    lineas.forEach((linea, n) => {
      const palabra = p.palabras[n % p.palabras.length];
      linea.textContent = `${palabra} ${palabra} ${palabra}`;
    });
    relato.querySelector(".relato-img").src = p.imagenes[0];
    relato.querySelector(".relato-img").alt = p.titulo;
    relato.querySelector(".relato-numero").textContent = dosDigitos(i + 1);
    relato.querySelector(".relato-titulo").textContent = p.titulo;
    relato.querySelector(".relato-meta").textContent = `${p.cliente} · ${p.anio} · ${p.categoria}`;
    relato.querySelector('[data-acto="reto"]').textContent = p.reto;
    relato.querySelector('[data-acto="idea"]').textContent = p.idea;
    relato.querySelector('[data-acto="resultado"]').textContent = p.resultado;

    const verGaleria = relato.querySelector(".relato-galeria");
    const cantidad = p.imagenes.length;
    verGaleria.querySelector(".texto").textContent = cantidad > 1 ? `Ver las ${cantidad} imágenes` : "Ver pieza completa";
    verGaleria.dataset.galeria = i;
    relato.querySelector(".relato-agregar").dataset.agregar = i;
  }

  const partesTexto = () => relato.querySelectorAll(".relato-numero, .relato-titulo, .relato-meta, .acto, .relato-acciones");

  function abrir(i) {
    if (animando) return;
    abierto = i;
    llenarRelato(i);
    document.documentElement.classList.add("sin-scroll");
    relato.hidden = false;
    relato.scrollTop = 0;

    // Sin GSAP o con menos movimiento: se muestra directo
    if (!gsap || menosMovimiento) {
      relato.classList.add("listo");
      volver.focus();
      return;
    }

    animando = true;
    const imgWrap = relato.querySelector(".relato-img-wrap");
    const img = relato.querySelector(".relato-img");
    gsap.set(relato, { opacity: 1 });
    gsap.set(relato.querySelector(".relato-fondo"), { opacity: 0 });
    gsap.set(tipo, { scale: 1, rotate: 0 });
    gsap.set(lineas, { x: "0%", opacity: OPACIDAD_LINEA });
    gsap.set(partesTexto(), { opacity: 0, y: "50%" });
    gsap.set(volver, { opacity: 0 });
    gsap.set(imgWrap, { y: "101%" });
    gsap.set(img, { y: "-101%" });

    const tl = gsap.timeline({ onComplete: () => { animando = false; volver.focus(); } });
    tl.addLabel("inicio", 0)
      .addLabel("tipo", 0.25)
      .addLabel("articulo", 2.0)
      // las piezas se dispersan arriba y abajo (pares / impares)
      .to(piezas(), { duration: 0.8, ease: "power2.inOut", opacity: 0, y: (n) => (n % 2 ? "25%" : "-25%") }, "inicio")
      .to(relato.querySelector(".relato-fondo"), { duration: 0.6, opacity: 1 }, "inicio")
      // la tipografía gira y las líneas cruzan la pantalla
      .to(tipo, { duration: 1.4, ease: "power2.inOut", scale: 2.7, rotate: -90 }, "tipo")
      .to(lineas, {
        keyframes: [
          { x: "20%", duration: 1, ease: "power1.inOut" },
          { x: "-200%", duration: 1.5, ease: "power1.in" },
        ],
        stagger: 0.04,
      }, "tipo")
      .to(lineas, {
        keyframes: [
          { opacity: 1, duration: 1, ease: "power1.in" },
          { opacity: 0, duration: 1.5, ease: "power1.in" },
        ],
      }, "tipo")
      // aparece la historia de la pieza
      .add(() => relato.classList.add("listo"), "articulo")
      .to(volver, { duration: 0.7, opacity: 1 }, "articulo")
      .to(partesTexto(), { duration: 1, ease: "expo", opacity: 1, y: "0%", stagger: 0.05 }, "articulo")
      .to([imgWrap, img], { duration: 1.1, ease: "expo", y: "0%" }, "articulo");
  }

  function cerrar() {
    if (animando || abierto < 0) return;
    const terminar = () => {
      relato.hidden = true;
      relato.classList.remove("listo");
      document.documentElement.classList.remove("sin-scroll");
      const boton = document.querySelector(`[data-abrir="${abierto}"]`);
      abierto = -1;
      animando = false;
      if (boton) boton.focus({ preventScroll: true });
    };

    if (!gsap || menosMovimiento) {
      terminar();
      return;
    }

    animando = true;
    const imgWrap = relato.querySelector(".relato-img-wrap");
    const img = relato.querySelector(".relato-img");
    const tl = gsap.timeline({ onComplete: terminar });
    tl.timeScale(1.35); // el regreso va un poco más rápido que la ida
    tl.addLabel("inicio", 0)
      .addLabel("tipo", 0.6)
      .addLabel("piezas", 1.9)
      .to(volver, { duration: 0.5, opacity: 0 }, "inicio")
      .to(partesTexto(), { duration: 0.8, ease: "power4.in", opacity: 0, y: "50%", stagger: -0.03 }, "inicio")
      .to(imgWrap, { duration: 0.9, ease: "power4.in", y: "101%" }, "inicio")
      .to(img, { duration: 0.9, ease: "power4.in", y: "-101%" }, "inicio")
      .add(() => relato.classList.remove("listo"), "tipo")
      // las líneas vuelven y la tipografía regresa a su sitio
      .to(lineas, { duration: 1.6, ease: "back", x: "0%", stagger: -0.03 }, "tipo")
      .to(lineas, { keyframes: [{ opacity: 1, duration: 0.8 }, { opacity: OPACIDAD_LINEA, duration: 0.8 }] }, "tipo")
      .to(tipo, { duration: 1.2, ease: "power2.inOut", scale: 1, rotate: 0 }, "tipo+=0.4")
      .to(relato, { duration: 0.6, opacity: 0 }, "piezas")
      .to(piezas(), { duration: 1, ease: "power3.inOut", opacity: 1, y: "0%" }, "piezas");
  }

  // Abrir: un solo escuchador para todo el catálogo
  document.getElementById("catalogo").addEventListener("click", function (e) {
    const boton = e.target.closest("[data-abrir]");
    if (boton) abrir(Number(boton.dataset.abrir));
  });
  volver.addEventListener("click", cerrar);
  relato.querySelector(".relato-galeria").addEventListener("click", function () {
    abrirGaleria(Number(this.dataset.galeria));
  });
  document.addEventListener("keydown", function (e) {
    // Condicional: Escape cierra el relato solo si la galería no está abierta encima
    if (e.key === "Escape" && !relato.hidden && !document.getElementById("galeria").open) cerrar();
  });
})();

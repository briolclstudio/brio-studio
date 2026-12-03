# BRIO_STUDIO

Portafolio de **BRIO_STUDIO**, estudio de diseño gráfico y de marca de Lucas Chavarro López en Bogotá.

Hecho a mano con **HTML, CSS y JavaScript**, sin frameworks, como proyecto de aprendizaje:
variables, condicionales, bucles, estructura HTML, formularios, colores, fuentes, cajas y flexbox.

## Qué tiene

- **Portada ASCII interactiva**: el nombre del estudio dibujado con caracteres que se apartan con el cursor (canvas + física de resorte).
- **Storytelling con scroll**: tres capítulos cuyas palabras se iluminan al bajar.
- **Catálogo con tipografía cinética**: al abrir una pieza, líneas gigantes giran y cruzan la pantalla (GSAP) y aparece su historia en tres actos: reto, idea y resultado.
- **Mi pedido con "fly to cart"**: las piezas vuelan al pedido y se envían como referencia por WhatsApp.
- **Planes con precios** y cálculo automático del ahorro del combo.
- **Botones animados** inspirados en el Animated Button de VengeanceUI, recreados en CSS.
- **Seguridad**: CSP, SRI, validación de datos y cabeceras de servidor (ver `SEGURIDAD.md`).
- **Piezas protegidas**: marca de agua, baja resolución y anti-hotlinking.

## Estructura

```
index.html        estructura y textos
styles.css        colores, fuentes, cajas, flexbox y efectos
script.js         datos y lógica (variables, condicionales, bucles)
efectos.js        portada ASCII, storytelling y transición cinética
img/              piezas con marca de agua (WebP, 1200 px y 600 px)
fonts/            Bodoni Moda y Jost alojadas aquí (woff2 variables)
js/               GSAP 3.12.5
.htaccess         seguridad para Hostinger / Apache
_headers          seguridad para Netlify / Cloudflare Pages
herramientas/     script de marca de agua
```

## Verlo en tu computador

Abre `index.html` en el navegador, o levanta un servidor local:

```
npx http-server -p 5500
```

## Derechos

Las piezas gráficas (carpeta `img/`) son trabajo de BRIO_STUDIO para sus clientes y se muestran solo como portafolio.
**No está permitido reutilizarlas, descargarlas para otros fines ni quitarles la marca de agua.**
© BRIO_STUDIO — Todos los derechos reservados sobre las imágenes.

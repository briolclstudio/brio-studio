# Seguridad — BRIO_STUDIO

Tu tienda es un **sitio estático**: no tiene base de datos, no guarda contraseñas ni cobra con tarjeta.
Los pedidos y mensajes salen directo a **WhatsApp**. Eso ya la hace muy segura; estas capas la cierran del todo.

## 1. Lo que ya está protegido en el código

| Protección | Dónde | Qué evita |
|---|---|---|
| **CSP** (Content-Security-Policy) | `<meta>` en `index.html` | Que se ejecute código inyectado de otros sitios. Solo se permiten este sitio, Google Fonts y GSAP. |
| **SRI** (`integrity=`) en GSAP | `index.html` | Si alguien altera GSAP en el CDN, el navegador no lo ejecuta. |
| Pedido validado | `script.js` → "MI PEDIDO" | Lo guardado en el navegador se puede alterar a mano; solo se aceptan piezas que existen. |
| Formulario con límites | `maxlength` en HTML + condicional en `script.js` | Textos gigantes o mensajes vacíos. |
| Datos codificados | `encodeURIComponent` en `enlaceWhatsapp()` | Que un texto raro rompa el enlace de WhatsApp. |
| Textos del usuario con `textContent` | `script.js` | Que lo que alguien escribe se interprete como HTML. |
| `method="post"` + `form-action 'none'` | Formulario | Que los datos queden en la URL si el JavaScript falla. |
| `rel="noopener noreferrer"` | Enlaces externos | Que la pestaña nueva controle tu página o vea de dónde vino. |
| `referrer` estricto | `<meta>` | Al salir del sitio solo se comparte el dominio. |

## 2. Cabeceras del servidor (al publicar)

Algunas protecciones solo funcionan si las envía el servidor:

- **Hostinger / Apache / LiteSpeed** → sube el archivo `.htaccess` junto a `index.html`.
- **Netlify / Cloudflare Pages** → sube el archivo `_headers`.

Incluyen: HTTPS obligatorio (HSTS), bloqueo de `<iframe>` (clickjacking), `nosniff`, permisos de cámara/micrófono/ubicación desactivados y la misma CSP.
El `.htaccess` además bloquea el listado de carpetas y archivos como `.zip`, `.md` o `.png` originales.

## 3. Protección de los flyers

Ninguna web puede impedir al 100 % una captura de pantalla. Por eso la protección es por capas,
y la más importante viaja **dentro** de la imagen:

| Capa | Qué hace |
|---|---|
| **Marca de agua** (`herramientas/marca-de-agua.ps1`) | "© BRIO_STUDIO" en diagonal + firma en la esquina. Cualquier copia lleva tu nombre. |
| **Baja resolución** | Máx. 1200 px: sirve para verla en pantalla, no para imprimirla. Los originales nunca se suben. |
| **Sin "Guardar imagen"** | Clic derecho, arrastrar y mantener presionado en el celular están bloqueados sobre las piezas (`script.js` §9 y `styles.css` §21). |
| **Sin imprimir** | Al imprimir o guardar como PDF, las piezas no salen. |
| **Anti-hotlinking** | Otra web no puede mostrar tus flyers enlazándolos desde tu hosting (`.htaccess` / `_headers`). |
| **Fuera de Google Imágenes** | `noimageindex`: tus flyers no aparecen sueltos en buscadores de imágenes. |

**Para agregar un flyer nuevo:**
1. Pon el original (.png) en la carpeta del portafolio.
2. Súmalo a la lista `$piezas` de `herramientas\marca-de-agua.ps1`.
3. Ejecuta (la primera vez, antes: `cd herramientas; npm install; cd ..`):
   ```
   powershell -ExecutionPolicy Bypass -File herramientas\marca-de-agua.ps1
   node herramientas\optimizar-imagenes.mjs
   ```
   El primero pone la marca de agua; el segundo crea en `img/` el `.webp` de 1200 px y el `-600.webp` para el catálogo.
4. Agrega el proyecto en `script.js` apuntando a `img/tu-archivo.webp` (la miniatura se busca sola).

Para que la marca sea más o menos visible, cambia `$opacidad` en el script (hoy 38 de 255).

## 4. Qué subir al hosting (y qué NO)

**Sí:**
```
index.html
styles.css
script.js
efectos.js
img/            (solo los .webp optimizados)
fonts/          (las 3 fuentes .woff2)
js/             (GSAP)
.htaccess       (o _headers, según el hosting)
```

**No** (quedan solo en tu computador):
```
Brand Book (2).zip      ← material completo del cliente
1.png, 2.png, 3.png     ← originales pesados
Barberias/, Ropa/, Fruteria tio rico/   ← originales en alta
PROMPTS-FRAMER.md, SEGURIDAD.md, PUBLICAR.md
publicar/               ← el zip se sube y se borra después de extraerlo
herramientas/           ← el script de marca de agua
.claude/
```

## 5. Lista de revisión antes de publicar

- [ ] El dominio abre con **https://** y candado.
- [ ] Pasa la prueba en **securityheaders.com** (debería dar A o A+).
- [ ] Consola del navegador (F12) sin errores rojos de "Content Security Policy".
- [ ] Los botones de WhatsApp abren con el número correcto.
- [ ] Revisar con el cliente que acepta mostrar su pieza (y los teléfonos que aparecen en ella) en tu portafolio.

## 6. Si cambias algo en el futuro

- **Nueva librería externa** (otro CDN): agrégala a `script-src` en la CSP (en `index.html`, `.htaccess` y `_headers`) y ponle `integrity`.
- **Imágenes de otra web**: agrega ese dominio a `img-src`, o mejor descárgalas a `img/`.
- **Nunca** pongas claves, contraseñas ni tokens en `script.js`: todo lo que está ahí lo puede leer cualquiera.

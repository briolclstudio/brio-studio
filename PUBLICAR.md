# Cómo publicar BRIO_STUDIO en Hostinger

Tu plan **Premium (Unlimited)** está activo, pero todavía no tiene sitio ni dominio.
Necesitas 3 cosas: **un dominio**, **un sitio vacío** y **subir el paquete**.

> El paquete listo está en `publicar\brio-studio-web.zip` (1,9 MB).
> Solo trae lo público: `index.html`, `styles.css`, `script.js`, `efectos.js`, `.htaccess` e `img/`.

---

## Paso 1 — Reclama tu dominio gratis

1. Entra a **hpanel.hostinger.com**.
2. Ve a **Dominios** → verás tu dominio gratis "pendiente de configurar" → **Reclamar**.
3. Escribe el nombre. Revisé y están **libres**:
   - `briostudio.online`
   - `briostudio.studio`
   - `briostudio.com.co`
   - `brio-studio.co`

   (`briostudio.com` y `briostudio.co` ya están ocupados.)
   El dominio gratis suele cubrir solo algunas terminaciones (.com, .online, .store…); si eliges `.co` o `.com.co` puede tener costo.
4. Completa tus datos de contacto (los pide el registro de dominios) y confirma.
5. Revisa tu correo: llega un mensaje para **verificar el dominio**. Si no lo verificas en 15 días, se suspende.

> ¿Quieres publicar ya, sin esperar el dominio? En el paso 2 elige **usar un dominio temporal**. Luego conectas el dominio real sin volver a subir nada.

## Paso 2 — Crea un sitio web vacío

1. En hPanel → **Sitios web** → **Agregar sitio web** (o "Crear o migrar un sitio web").
2. Cuando te ofrezca WordPress o el Creador de sitios, elige **Omitir / Crear un sitio vacío** (o "Personalizado / Otro"). Tu sitio es HTML puro: no necesita WordPress.
3. Elige el dominio del paso 1 (o el temporal).
4. Espera unos minutos a que termine la configuración.

## Paso 3 — Sube el paquete

1. En el sitio → **Archivos** → **Administrador de archivos**.
2. Entra a la carpeta **`public_html`**.
3. Si hay un archivo `default.php` (la página de "bienvenida" de Hostinger), **bórralo**.
4. Arrastra `brio-studio-web.zip` (o usa el botón **Subir** ⬆).
5. Clic derecho sobre el zip → **Extraer** → destino: `public_html` (deja el campo vacío o con `.`).
6. Revisa que quede así, con `index.html` **directamente** dentro de `public_html`:
   ```
   public_html/
   ├── .htaccess
   ├── index.html
   ├── styles.css
   ├── script.js
   ├── efectos.js
   └── img/
   ```
   Si quedó dentro de una subcarpeta (por ejemplo `public_html/brio-studio-web/`), mueve todo un nivel arriba.
7. **Borra el zip** de `public_html` (ya no hace falta).
8. Si no ves `.htaccess`, activa **"Mostrar archivos ocultos"** en la configuración del administrador.

## Paso 4 — Activa el candado (SSL)

1. hPanel → tu sitio → **Seguridad** → **SSL**.
2. Si no está **Activo**, instala el SSL gratis. Puede tardar hasta unas horas en quedar listo.
3. Mientras el SSL no esté activo, el navegador puede avisar "no seguro": es normal, espera a que termine.

## Paso 5 — Revisa que todo esté bien

- [ ] Abre tu dominio: carga la portada ASCII y se ve el candado 🔒.
- [ ] Abre una pieza del catálogo: corre la transición y se ve la historia.
- [ ] El **+** hace volar la pieza al pedido y el pedido abre WhatsApp con tu número.
- [ ] Los botones **Encargar este plan** abren WhatsApp con el mensaje correcto.
- [ ] Prueba en tu celular.
- [ ] Revisa tus cabeceras de seguridad en **securityheaders.com** (debería dar **A** o **A+**).

---

## Opción B — Publicar desde GitHub (automático) ⭐

Tu código vive en **https://github.com/briolclstudio/brio-studio** (público, rama `main`).
Si conectas Hostinger a GitHub, cada vez que subas un cambio el sitio se actualiza solo: sin zip ni Administrador de archivos.

1. Crea el sitio vacío (paso 2 de arriba).
2. hPanel → tu sitio → **Avanzado → Git** (o "Implementar desde GitHub") → **Conectar con GitHub** y autoriza a Hostinger.
3. Elige el repositorio `brio-studio`, rama `main`, carpeta destino vacía (`public_html`).
4. Activa el **despliegue automático**.

> También puedes pedirle a Claude: *"publica brio-studio en mi dominio"*: usa el conector de Hostinger para hacerlo.

## Cuando cambies algo

**Con GitHub (opción B):** guarda los cambios y súbelos:
```
git add -A
git commit -m "Describe aquí qué cambiaste"
git push
```
Hostinger lo publica en uno o dos minutos.

**Sin GitHub:**
1. Edita los archivos en tu computador.
2. En el Administrador de archivos, sube **solo los archivos que cambiaste** a `public_html` y elige **reemplazar**.
3. Si no ves el cambio: hPanel → **Rendimiento / Caché** → **Limpiar caché**, y recarga con `Ctrl + F5`.

> Ojo: GitHub no recibe los originales (`.png`, `.zip`, carpetas de clientes): el `.gitignore` los deja fuera a propósito.
> Si agregas un flyer nuevo, primero corre la marca de agua y la optimización para que el `.webp` protegido quede en `img/` (ver `SEGURIDAD.md`).
> Si cambias `styles.css`, `script.js` o `efectos.js`, sube el número `?v=` en `index.html` para que los visitantes reciban la versión nueva.

## Si algo falla

| Problema | Solución |
|---|---|
| Sale la página de Hostinger y no la tuya | Falta borrar `default.php`, o `index.html` quedó en una subcarpeta. |
| Página en blanco o sin estilos | `styles.css` o `script.js` no están junto a `index.html`. Revisa nombres (minúsculas). |
| Sin imágenes | La carpeta debe llamarse `img` y estar dentro de `public_html`. |
| Error 500 | Renombra `.htaccess` a `htaccess.txt` para probar; si se arregla, avísame y lo ajustamos. |
| "Demasiadas redirecciones" | El SSL aún no está activo: espera o actívalo en el paso 4. |

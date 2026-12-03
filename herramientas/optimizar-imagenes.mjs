// =========================================================
// BRIO_STUDIO — Imágenes livianas para la web (WebP)
//
// Toma las piezas con marca de agua de herramientas/marcadas/
// (las crea marca-de-agua.ps1) y deja en img/ dos tamaños:
//   - nombre.webp      → 1200 px, para la galería y la historia
//   - nombre-600.webp  → 600 px, para el catálogo y "Mi pedido"
//
// Cómo usarlo (desde la carpeta del portafolio, solo la primera vez
// hay que instalar sharp):
//   cd herramientas; npm install; cd ..
//   node herramientas/optimizar-imagenes.mjs
// =========================================================

import { readdir, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const origen = path.join(aqui, "marcadas");
const destino = path.join(aqui, "..", "img");

// Variables de configuración
const tamanos = [
  { ancho: 1200, sufijo: "" },
  { ancho: 600, sufijo: "-600" },
];
const calidad = 78;

await mkdir(destino, { recursive: true });

// Limpia los WebP viejos para que no queden piezas que ya no existen
for (const archivo of await readdir(destino)) {
  if (archivo.endsWith(".webp")) await rm(path.join(destino, archivo));
}

const archivos = (await readdir(origen)).filter((a) => /\.(jpe?g|png)$/i.test(a));
if (archivos.length === 0) {
  console.log("✗ No hay imágenes en herramientas/marcadas. Corre primero marca-de-agua.ps1");
  process.exit(1);
}

let despues = 0;
for (const archivo of archivos) {
  const nombre = archivo.replace(/\.[^.]+$/, "");
  const entrada = path.join(origen, archivo);
  for (const { ancho, sufijo } of tamanos) {
    const salida = path.join(destino, `${nombre}${sufijo}.webp`);
    const info = await sharp(entrada)
      .resize({ width: ancho, withoutEnlargement: true })
      .webp({ quality: calidad, effort: 6 })
      .toFile(salida);
    despues += info.size;
    console.log(`  ✓ ${nombre}${sufijo}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
  }
}
console.log(`Listo: ${archivos.length} piezas, ${Math.round(despues / 1024)} KB en total.`);

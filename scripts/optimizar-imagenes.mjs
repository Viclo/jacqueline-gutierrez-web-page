// Convierte las fotos de imagenes-originales/ en WebP livianos dentro de public/images/.
// Uso: npm run imagenes
import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ORIGEN = "imagenes-originales";
const DESTINO = "public/images";
const ANCHO_MAXIMO = 1920;
const CALIDAD = 86;

const nombreWeb = (archivo) =>
  path
    .parse(archivo)
    .name.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

await mkdir(DESTINO, { recursive: true });
const fotos = (await readdir(ORIGEN)).filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f));
if (!fotos.length) console.log(`No hay fotos en ${ORIGEN}/`);

for (const foto of fotos) {
  const entrada = path.join(ORIGEN, foto);
  const salida = path.join(DESTINO, `${nombreWeb(foto)}.webp`);
  // rotate() respeta la orientación de la cámara; los metadatos (GPS incluido) se descartan.
  const { width, height, size } = await sharp(entrada)
    .rotate()
    .resize({ width: ANCHO_MAXIMO, withoutEnlargement: true })
    .webp({ quality: CALIDAD, effort: 6 })
    .toFile(salida);
  const antes = (await stat(entrada)).size;
  console.log(`${foto}: ${Math.round(antes / 1024)} KB -> ${salida} ${width}x${height}, ${Math.round(size / 1024)} KB`);
}

import type { MetadataRoute } from "next";
import { resultados } from "@/lib/resultados";
import { site } from "@/lib/site";
import { tratamientos } from "@/lib/tratamientos";

export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = ["", "/tratamientos", "/sobre-jacqueline", ...(resultados.length ? ["/resultados"] : []), "/contacto", "/politica-de-privacidad", "/politica-de-cookies"];
  return [...rutas, ...tratamientos.map((t) => `/tratamientos/${t.slug}`)].map((ruta) => ({ url: site.url + ruta }));
}

import { site } from "@/lib/site";

/** Mapa de la ficha de Google. Se carga solo cuando la persona se acerca a esta sección. */
export function Mapa({ className = "" }: { className?: string }) {
  return (
    <iframe
      title={`Mapa de ${site.nombreComercial}`}
      src={site.mapaInsertado}
      loading="lazy"
      allowFullScreen
      referrerPolicy="no-referrer-when-downgrade"
      className={`block h-full min-h-[380px] w-full border-0 bg-arena ${className}`}
    />
  );
}

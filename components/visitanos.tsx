import { Mapa } from "@/components/mapa";
import { site, telHref, whatsappHref } from "@/lib/site";

export function Visitanos() {
  return (
    <section aria-labelledby="visitanos" className="grid bg-rosa md:grid-cols-2">
      <div className="px-5 py-16 sm:px-7 md:py-[88px] xl:pl-[max(28px,calc((100vw-1240px)/2))]">
        <h2 id="visitanos" className="t2">
          Te esperamos en {site.ciudad}
        </h2>
        <address className="mt-6 text-lg not-italic leading-relaxed">
          <strong className="block font-semibold">{site.nombreComercial}</strong>
          {site.direccion}
          <br />
          {site.referencia}
          <br />
          <a href={telHref} className="underline-offset-4 hover:underline">
            Teléfono y WhatsApp: {site.telefono}
          </a>
          {site.horarios.map((h) => (
            <span key={h.dias} className="block">
              {h.dias}: {h.horas}
            </span>
          ))}
        </address>
        <div className="mt-8 flex flex-wrap gap-3.5">
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="boton boton-principal">
            Agenda tu valoración
          </a>
          <a href={site.mapa} target="_blank" rel="noopener noreferrer" className="boton boton-claro">
            Cómo llegar
          </a>
        </div>
      </div>
      <Mapa />
    </section>
  );
}

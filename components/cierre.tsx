import { whatsappHref } from "@/lib/site";

export function Cierre({ mensaje, texto }: { mensaje?: string; texto: string }) {
  return (
    <section className="border-b border-white/25 bg-borgona text-white">
      <div className="contenedor flex flex-wrap items-center justify-between gap-x-16 gap-y-8 py-16 lg:py-[72px]">
        <div className="max-w-[38rem]">
          <h2 className="t2 text-white lg:whitespace-nowrap">Conversemos sobre tu caso</h2>
          <p className="mt-3.5 max-w-[34em]">{texto}</p>
        </div>
        <a href={whatsappHref(mensaje)} target="_blank" rel="noopener noreferrer" className="boton boton-claro px-8">
          Escribir por WhatsApp
        </a>
      </div>
    </section>
  );
}

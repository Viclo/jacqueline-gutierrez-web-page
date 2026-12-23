"use client";

import { MapPin, MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { MENSAJE_GENERAL, site, whatsappHref } from "@/lib/site";

/** Barra inferior en celulares y botón flotante en escritorio. El mensaje depende de la página. */
export function ContactoFijo({ mensajes }: { mensajes: Record<string, string> }) {
  const slug = usePathname().match(/^\/tratamientos\/([^/]+)/)?.[1];
  const href = whatsappHref((slug && mensajes[slug]) || MENSAJE_GENERAL);

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-50 flex gap-2.5 bg-white px-4 pb-[max(14px,env(safe-area-inset-bottom))] pt-3 shadow-barra lg:hidden">
        <a href={href} target="_blank" rel="noopener noreferrer" className="boton boton-principal flex-1">
          Agenda tu valoración
        </a>
        <a href={site.mapa} target="_blank" rel="noopener noreferrer" aria-label="Cómo llegar" className="flex w-[52px] items-center justify-center rounded bg-rosa text-borgona">
          <MapPin size={24} aria-hidden="true" />
        </a>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
        className="fixed bottom-6 right-6 z-30 hidden h-14 w-14 items-center justify-center rounded-full bg-borgona text-white shadow-menu ring-2 ring-white transition-colors hover:bg-vino lg:flex"
      >
        <MessageCircle size={27} aria-hidden="true" />
      </a>
    </>
  );
}

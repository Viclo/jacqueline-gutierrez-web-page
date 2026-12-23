"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FotoPendiente } from "@/components/foto-pendiente";
import { whatsappHref } from "@/lib/site";
import type { Figura } from "@/lib/tratamientos";

export type Destacado = { slug: string; nombre: string; resumen: string; mensaje: string; figura?: Figura; fondo: string };

function Panel({ d, className }: { d: Destacado; className: string }) {
  return (
    <div className={`relative overflow-hidden rounded-lg ${d.fondo} ${className}`}>
      <svg viewBox="0 0 540 600" aria-hidden="true" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <ellipse cx="270" cy="370" rx="206" ry="282" fill="#fff" fillOpacity=".55" />
      </svg>
      {d.figura ? (
        <Image
          key={d.slug}
          src={d.figura.src}
          alt={d.figura.alt}
          width={d.figura.width}
          height={d.figura.height}
          sizes="(min-width: 768px) 480px, 300px"
          className={`absolute bottom-0 w-auto max-w-none ${d.figura.tipo === "rostro" ? "left-0 h-[102%]" : "left-1/2 h-[96%] -translate-x-1/2"}`}
        />
      ) : (
        <FotoPendiente className="inset-x-0 bottom-0 top-[12%]" />
      )}
    </div>
  );
}

export function Destacados({ lista }: { lista: Destacado[] }) {
  const [elegido, setElegido] = useState(lista[1]?.slug ?? lista[0].slug);
  const actual = lista.find((d) => d.slug === elegido) ?? lista[0];

  return (
    <div className="contenedor grid items-center gap-12 md:grid-cols-2 lg:gap-[72px]">
      <Panel d={actual} className="hidden h-[600px] md:block" />
      <div>
        <h2 className="t2 mb-5">Tratamientos destacados</h2>
        {lista.map((d) => {
          const abierto = d.slug === elegido;
          return (
            <div key={d.slug} className="border-t border-nude">
              <h3>
                <button
                  type="button"
                  aria-expanded={abierto}
                  onClick={() => setElegido(d.slug)}
                  className={`min-h-16 w-full py-3.5 text-left font-titulo text-[1.55rem] leading-tight hover:text-borgona sm:text-[1.7rem] ${abierto ? "text-borgona" : ""}`}
                >
                  {d.nombre}
                </button>
              </h3>
              {abierto ? (
                <div className="pb-7">
                  <Panel d={d} className="mb-5 h-[340px] md:hidden" />
                  <p className="max-w-[34em]">{d.resumen}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <a href={whatsappHref(d.mensaje)} target="_blank" rel="noopener noreferrer" className="boton boton-principal min-h-12 px-5">
                      Agenda tu valoración
                    </a>
                    <Link href={`/tratamientos/${d.slug}`} className="enlace py-2.5">
                      Ver tratamiento
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

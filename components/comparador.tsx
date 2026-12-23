"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useState } from "react";

type Props = { antes?: string; despues?: string; titulo?: string };

/** Comparador con deslizador. Sin fotos muestra los espacios pendientes. Funciona con teclado. */
export function Comparador({ antes, despues, titulo = "este caso" }: Props) {
  const id = useId();
  const [pos, setPos] = useState(50);

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-arena sm:aspect-[16/11]">
      {despues ? (
        <Image src={despues} alt={`Después de ${titulo}`} fill sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
      ) : (
        <span className="pendiente absolute inset-y-0 right-0 w-1/2 px-8">Foto autorizada</span>
      )}
      <div className="absolute inset-0 bg-nude" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {antes ? (
          <Image src={antes} alt={`Antes de ${titulo}`} fill sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
        ) : (
          <span className="pendiente absolute inset-y-0 left-0 w-1/2 px-8">Foto autorizada</span>
        )}
      </div>
      <span className="absolute left-4 top-4 rounded bg-white px-3.5 py-1.5 text-[15px] font-semibold leading-snug">Antes</span>
      <span className="absolute right-4 top-4 rounded bg-borgona px-3.5 py-1.5 text-[15px] font-semibold leading-snug text-white">Después</span>
      <label htmlFor={id} className="sr-only">
        Comparar antes y después
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="peer absolute inset-0 z-10 m-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -ml-px w-0.5 bg-white" style={{ left: `${pos}%` }} />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -ml-[26px] -mt-[26px] flex h-[52px] w-[52px] items-center justify-center rounded-full bg-white text-borgona shadow-menu outline-[3px] outline-offset-2 outline-borgona peer-focus-visible:outline"
        style={{ left: `${pos}%` }}
      >
        <ChevronLeft size={20} className="-mr-1" />
        <ChevronRight size={20} className="-ml-1" />
      </span>
    </div>
  );
}

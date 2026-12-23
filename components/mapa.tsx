"use client";

import { useState } from "react";
import { site } from "@/lib/site";

/** El mapa se carga solo si la persona lo pide: la página abre más rápido y Google no recibe datos antes. */
export function Mapa({ className = "" }: { className?: string }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={`relative flex min-h-[380px] items-center justify-center bg-arena ${className}`}>
      {visible ? (
        <iframe
          title={`Mapa de ${site.nombreComercial}`}
          src={site.mapaInsertado}
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <div className="px-6 text-center">
          <button type="button" onClick={() => setVisible(true)} className="boton boton-claro">
            Ver el mapa
          </button>
          <p className="mt-3 text-[15px]">Se cargará Google Maps.</p>
        </div>
      )}
    </div>
  );
}

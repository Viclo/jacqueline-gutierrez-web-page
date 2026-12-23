import Image from "next/image";
import { FotoPendiente } from "@/components/foto-pendiente";
import type { Figura } from "@/lib/tratamientos";

/**
 * Figura recortada sobre el óvalo dorado del logo.
 * El contenedor define el ancho; la figura se apoya en el borde inferior.
 */
export function FiguraOvalo({ figura, className = "" }: { figura?: Figura; className?: string }) {
  const posicion = {
    // La figura baja un poco para que el corte inferior de la foto quede oculto.
    cuerpo: "left-1/2 top-[3%] h-[113%] -translate-x-1/2",
    objeto: "left-1/2 top-[62%] h-[50%] -translate-x-1/2 -translate-y-1/2",
  };

  return (
    <div className={`relative aspect-[480/620] ${className}`}>
      <svg viewBox="0 0 480 620" aria-hidden="true" preserveAspectRatio="xMidYMax meet" className="absolute inset-0 h-full w-full overflow-visible">
        <ellipse cx="240" cy="388" rx="222" ry="306" fill="#F7F0E7" />
        <path fill="#C5A36B" fillRule="evenodd" d="M240 52a251 334 0 1 0 0 668a251 334 0 1 0 0-668Zm7 1a246 333 0 1 1 0 666a246 333 0 1 1 0-666Z" />
      </svg>
      {figura ? (
        figura.tipo === "rostro" ? (
          <div className="absolute left-[3.75%] top-[13.2%] h-[98.7%] w-[92.5%] overflow-hidden rounded-[50%]">
            <Image src={figura.src} alt={figura.alt} fill priority quality={85} sizes="460px" className="object-cover object-[50%_20%]" />
          </div>
        ) : (
          <Image
            src={figura.src}
            alt={figura.alt}
            width={figura.width}
            height={figura.height}
            priority
            quality={85}
            sizes={figura.tipo === "objeto" ? "380px" : "460px"}
            className={`absolute w-auto max-w-none ${posicion[figura.tipo]}`}
          />
        )
      ) : (
        <FotoPendiente className="inset-x-0 bottom-0 top-[15%]" />
      )}
    </div>
  );
}

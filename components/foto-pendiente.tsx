import Image from "next/image";
import { site } from "@/lib/site";

/**
 * Ocupa el lugar de una foto que todavía no llegó.
 * En el sitio publicado muestra el logo, para que el público no vea el aviso.
 */
export function FotoPendiente({ className = "" }: { className?: string }) {
  return (
    <span className={`absolute flex items-center justify-center text-center ${className}`}>
      {site.mostrarPendientes ? (
        <span className="max-w-[9rem] text-balance text-base leading-snug">Foto pendiente por subir</span>
      ) : (
        <Image src="/logo/marca-ciruela.svg" alt="" width={178} height={250} className="h-[58%] w-auto opacity-80" />
      )}
    </span>
  );
}

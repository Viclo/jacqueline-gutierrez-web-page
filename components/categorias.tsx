import Image from "next/image";
import Link from "next/link";
import { FotoPendiente } from "@/components/foto-pendiente";
import { categorias } from "@/lib/tratamientos";

export function Categorias() {
  return (
    <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-14 sm:grid-cols-3 lg:mt-[72px] lg:grid-cols-5 lg:gap-x-5">
      {categorias.map(({ id, nombre, texto, figura, fondo }) => (
        <li key={id} className="last:odd:col-span-2 sm:last:odd:col-span-1">
          <Link href={`/tratamientos#${id}`} className="group block">
            <span className={`relative block h-60 rounded-lg sm:h-[330px] ${fondo} ${figura?.tipo === "cuerpo" ? "" : "overflow-hidden"}`}>
              {!figura ? (
                <FotoPendiente className="inset-0" />
              ) : (
                <Image
                  src={figura.src}
                  alt=""
                  width={figura.width}
                  height={figura.height}
                  sizes="260px"
                  className={`absolute w-auto max-w-none transition-transform duration-500 ease-out group-hover:scale-[1.035] ${
                    {
                      cuerpo: "bottom-0 left-1/2 h-[113%] origin-bottom -translate-x-1/2",
                      rostro: "-right-3.5 bottom-0 h-full origin-bottom-right",
                      objeto: "left-1/2 top-1/2 h-[57%] -translate-x-1/2 -translate-y-1/2",
                    }[figura.tipo]
                  }`}
                />
              )}
            </span>
            <span className="mt-4 block font-titulo text-[1.4rem] leading-tight text-borgona decoration-dorado decoration-1 underline-offset-4 group-hover:underline sm:text-[1.55rem]">
              {nombre}
            </span>
            <span className="mt-2 block text-base leading-normal">{texto}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

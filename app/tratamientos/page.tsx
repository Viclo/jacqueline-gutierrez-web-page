import type { Metadata } from "next";
import Link from "next/link";
import { Cierre } from "@/components/cierre";
import { site } from "@/lib/site";
import { categorias, porCategoria } from "@/lib/tratamientos";

export const metadata: Metadata = {
  title: "Tratamientos",
  description: `Tratamientos de estética facial, corporal, bienestar íntimo, recuperación postparto y glúteos en ${site.ciudad}.`,
  alternates: { canonical: "/tratamientos" },
};

export default function Tratamientos() {
  return (
    <>
      <section className="bg-rosa">
        <div className="contenedor py-14 lg:py-20">
          <h1 className="t1">Tratamientos</h1>
          <p className="mt-5 max-w-[34em] text-lg">Si no sabes cuál es para ti, escríbenos. Lo definimos en la valoración.</p>
          <nav aria-label="Categorías" className="mt-7 flex flex-wrap gap-2.5">
            {categorias.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="boton boton-claro min-h-11 px-4 py-2 text-base">
                {c.nombre}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="contenedor pb-24">
        {categorias.map((c) => (
          <section key={c.id} id={c.id} className="grid scroll-mt-20 gap-x-[72px] gap-y-6 pt-16 lg:grid-cols-[1fr_1.9fr] lg:pt-24">
            <div>
              <h2 className="t2">{c.nombre}</h2>
              <p className="mt-3 max-w-[24em]">{c.texto}</p>
            </div>
            <ul className="border-b border-nude">
              {porCategoria(c.id).map((t) => (
                <li key={t.slug} className="border-t border-nude">
                  <Link href={`/tratamientos/${t.slug}`} className="group block py-5">
                    <span className="block font-titulo text-[1.6rem] leading-tight text-borgona decoration-dorado decoration-1 underline-offset-[6px] group-hover:underline">
                      {t.nombre}
                    </span>
                    <span className="mt-1.5 block max-w-[38em]">{t.resumen}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <Cierre texto="Cuéntanos qué te gustaría trabajar y coordinamos tu valoración." />
    </>
  );
}

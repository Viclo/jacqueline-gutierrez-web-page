import type { Metadata } from "next";
import { Cierre } from "@/components/cierre";
import { Comparador } from "@/components/comparador";
import { resultados } from "@/lib/resultados";
import { site } from "@/lib/site";
import { buscar } from "@/lib/tratamientos";

export const metadata: Metadata = {
  title: "Resultados",
  description: `Resultados de pacientes del ${site.nombreComercial}, publicados con su autorización.`,
  alternates: { canonical: "/resultados" },
  robots: resultados.length ? undefined : { index: false },
};

export default function Resultados() {
  return (
    <>
      <section className="bg-rosa">
        <div className="contenedor py-14 lg:py-20">
          <h1 className="t1">Resultados</h1>
          <p className="mt-5 max-w-[36em] text-lg">
            Solo publicamos fotografías reales y con autorización expresa. Los resultados son individuales y pueden variar.
          </p>
        </div>
      </section>
      <section className="contenedor py-16 lg:py-24">
        {resultados.length ? (
          <ul className="grid gap-x-8 gap-y-12 lg:grid-cols-2">
            {resultados.map((r) => {
              const nombre = buscar(r.tratamiento)?.nombre ?? "";
              return (
                <li key={r.id}>
                  <Comparador antes={r.antes} despues={r.despues} titulo={nombre} />
                  <h2 className="t3 mt-4">{nombre}</h2>
                  {r.descripcion ? <p className="mt-1.5">{r.descripcion}</p> : null}
                </li>
              );
            })}
          </ul>
        ) : site.mostrarPendientes ? (
          <div className="mx-auto max-w-3xl">
            <Comparador />
          </div>
        ) : (
          <p className="max-w-[36em] text-lg">Estamos reuniendo las autorizaciones de nuestras pacientes. En tu valoración te contamos qué puedes esperar en tu caso.</p>
        )}
      </section>
      <Cierre texto="Cuéntanos qué te gustaría trabajar y coordinamos tu valoración." />
    </>
  );
}

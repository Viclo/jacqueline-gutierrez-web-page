import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cierre } from "@/components/cierre";
import { Comparador } from "@/components/comparador";
import { FotoPendiente } from "@/components/foto-pendiente";
import { FiguraOvalo } from "@/components/ovalo";
import { Preguntas } from "@/components/preguntas";
import { resultados } from "@/lib/resultados";
import { site, whatsappHref } from "@/lib/site";
import { buscar, categoriaDe, tratamientos } from "@/lib/tratamientos";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => tratamientos.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = buscar(slug);
  if (!t) return {};
  return {
    title: `${t.nombre} en ${site.ciudad}`,
    description: `${t.resumen} Agenda tu valoración en el ${site.nombreComercial}.`,
    alternates: { canonical: `/tratamientos/${slug}` },
  };
}

export default async function PaginaTratamiento({ params }: Props) {
  const { slug } = await params;
  const t = buscar(slug);
  if (!t) notFound();

  const categoria = categoriaDe(t);
  const relacionados = t.relacionados.map(buscar).filter((x) => x !== undefined);
  const casos = resultados.filter((r) => r.tratamiento === t.slug);
  const pasos = [
    { titulo: "Valoración", texto: "Revisamos la zona, tus antecedentes y lo que esperas lograr." },
    { titulo: "Sesión", texto: t.sesion },
    { titulo: "Seguimiento", texto: "Te damos indicaciones de cuidado y revisamos contigo la evolución." },
  ];

  return (
    <>
      <section className="overflow-hidden bg-rosa">
        <div className="contenedor grid items-end gap-x-[72px] lg:grid-cols-[1.35fr_1fr]">
          <div className="pt-8 lg:self-center lg:py-14">
            <nav aria-label="Ruta" className="text-[15px]">
              <Link href="/tratamientos" className="inline-block py-1 text-vino underline underline-offset-4">
                Tratamientos
              </Link>{" "}
              /{" "}
              <Link href={`/tratamientos#${categoria.id}`} className="inline-block py-1 text-vino underline underline-offset-4">
                {categoria.nombre}
              </Link>
            </nav>
            <h1 className={`t1 mt-3 ${t.nombre.length < 16 ? "lg:text-[5.3rem]" : ""}`}>{t.nombre}</h1>
            <p className="mt-5 max-w-[31em] text-lg lg:text-xl lg:leading-relaxed">{t.resumen} Empezamos con una valoración para saber si es para ti.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 max-lg:mt-2 lg:mt-8">
              <a href={whatsappHref(t.mensaje)} target="_blank" rel="noopener noreferrer" className="boton boton-principal hidden lg:inline-flex">
                Agenda tu valoración
              </a>
              <a href="#procedimiento" className="enlace py-3 text-vino">
                Cómo es el procedimiento
              </a>
            </div>
          </div>
          <FiguraOvalo figura={t.figura} className="mx-auto mt-6 w-full max-w-[310px] lg:mt-0 lg:max-w-[480px]" />
        </div>
      </section>

      <section className="contenedor grid gap-x-[88px] gap-y-12 pt-16 lg:grid-cols-[1.6fr_1fr] lg:pt-24">
        <div>
          <h2 className="t2">Qué es</h2>
          <p className="mt-4 max-w-[36em] text-lg">{t.queEs}</p>
          <h2 className="t2 mt-14">Para quién podría ser</h2>
          <ul className="mt-4 max-w-[36em] list-disc space-y-2.5 pl-5 marker:text-dorado">
            {t.paraQuien.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          {t.nota ? <p className="mt-5 max-w-[36em]">{t.nota}</p> : null}
        </div>
        {t.zonas.length || t.duracion || site.mostrarPendientes ? (
          <aside className="h-fit rounded-lg bg-crema p-7 pb-9 lg:p-9">
            {t.zonas.length || site.mostrarPendientes ? (
              <>
                <h2 className="t3">Zonas de aplicación</h2>
                <ul className="mt-3.5">
                  {(t.zonas.length ? t.zonas : ["[POR APROBAR]"]).map((z) => (
                    <li key={z} className="border-t border-nude py-3">
                      {z}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            {t.duracion || site.mostrarPendientes ? (
              <>
                <h2 className="t3 mt-5">Duración</h2>
                <p className="mt-2">{t.duracion ?? "[POR APROBAR]"}</p>
              </>
            ) : null}
          </aside>
        ) : null}
      </section>

      <section id="procedimiento" className="contenedor scroll-mt-16 py-20 lg:py-[104px]">
        <h2 className="t2">Cómo es el procedimiento</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-9">
          {pasos.map((paso, i) => (
            <li key={paso.titulo} className="border-t-2 border-dorado pt-5">
              <h3 className="t3">
                {i + 1}. {paso.titulo}
              </h3>
              <p className="mt-2.5">{paso.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      {casos.length ? (
        <section className="contenedor pb-20 lg:pb-[104px]">
          <h2 className="t2">Resultados</h2>
          <p className="mt-4 max-w-[36em]">Fotografías publicadas con autorización. Los resultados son individuales y pueden variar.</p>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {casos.map((c) => (
              <Comparador key={c.id} antes={c.antes} despues={c.despues} titulo={t.nombre} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="bg-crema py-16 lg:py-[88px]">
        <div className="contenedor grid gap-x-[88px] gap-y-14 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="t2">Avísanos antes si</h2>
            <ul className="mt-5 list-disc space-y-2.5 pl-5 marker:text-dorado">
              {t.avisar.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="t2 mb-5">Preguntas frecuentes</h2>
            <Preguntas lista={t.preguntas} />
          </div>
        </div>
      </section>

      <section className="contenedor py-20 lg:py-24">
        <h2 className="t2">También podría interesarte</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {relacionados.map((r) => (
            <li key={r.slug}>
              <Link href={`/tratamientos/${r.slug}`} className={`group relative flex h-[230px] items-end overflow-hidden rounded-lg ${categoriaDe(r).fondo}`}>
                {r.figura ? (
                  <Image
                    src={r.figura.src}
                    alt=""
                    width={r.figura.width}
                    height={r.figura.height}
                    sizes="260px"
                    className={`absolute w-auto max-w-none ${
                      { cuerpo: "right-1 top-4 h-[330px]", rostro: "-right-2 bottom-0 h-full", objeto: "right-5 top-1/2 h-[62%] -translate-y-1/2" }[r.figura.tipo]
                    }`}
                  />
                ) : (
                  <FotoPendiente className="inset-y-0 right-0 w-[45%]" />
                )}
                <span className="relative w-[175px] p-6 pr-0 font-titulo text-[1.5rem] leading-tight text-vino decoration-1 underline-offset-4 group-hover:underline">
                  {r.nombre}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Cierre
        mensaje={t.mensaje}
        texto="Los resultados son individuales y pueden variar. Esta página es informativa y no reemplaza la valoración profesional."
      />
    </>
  );
}

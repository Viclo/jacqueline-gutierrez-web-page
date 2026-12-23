import Image from "next/image";
import Link from "next/link";
import { Categorias } from "@/components/categorias";
import { Comparador } from "@/components/comparador";
import { Destacados } from "@/components/destacados";
import { Preguntas } from "@/components/preguntas";
import { Visitanos } from "@/components/visitanos";
import { resultados } from "@/lib/resultados";
import { site, whatsappHref } from "@/lib/site";
import { buscar, categoriaDe, destacados } from "@/lib/tratamientos";

const beneficios = [
  "Atención personalizada",
  "Valoración profesional previa",
  "Tecnología especializada",
  "Privacidad y confianza",
  "Acompañamiento en el proceso",
  "Enfoque integral en tu bienestar",
];

const preguntas = [
  { p: "¿Cómo agendo una valoración?", r: "Escríbenos por WhatsApp. Coordinamos contigo el día y la hora." },
  { p: "¿Qué tratamiento es para mí?", r: "Se define en la valoración, según tu caso y lo que quieras lograr." },
  { p: "¿Mis datos y fotografías son privados?", r: "Sí. Ninguna fotografía se publica sin tu autorización expresa." },
];

export default function Inicio() {
  const lista = destacados
    .map(buscar)
    .filter((t) => t !== undefined)
    .map((t) => ({ slug: t.slug, nombre: t.nombre, resumen: t.resumen, mensaje: t.mensaje, figura: t.figura, fondo: categoriaDe(t).fondo }));
  const caso = resultados[0];

  return (
    <>
      <section className="overflow-hidden bg-rosa">
        <div className="contenedor grid items-end gap-x-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="pt-8 lg:self-center lg:py-16">
            <h1 className="t1">
              <span className="block">Tu bienestar,</span>
              <span className="block">tu confianza,</span>
              <span className="block">tu mejor versión</span>
            </h1>
            <p className="mt-4 max-w-[33em] text-[17px] leading-normal lg:mt-6 lg:text-[19px] lg:leading-relaxed">
              <span className="lg:hidden">Tratamientos personalizados de fisioterapia dermatofuncional y estética en {site.ciudad}.</span>
              <span className="hidden lg:inline">
                Descubre tratamientos personalizados de fisioterapia dermatofuncional y estética, con atención profesional y un enfoque integral en tu
                bienestar.
              </span>
            </p>
            <div className="mt-8 hidden flex-wrap gap-3.5 lg:flex">
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="boton boton-principal">
                Agenda tu valoración
              </a>
              <Link href="#tratamientos" className="boton boton-claro">
                Conoce nuestros tratamientos
              </Link>
            </div>
          </div>

          <div className="relative mx-auto aspect-[3/4] w-full max-w-[335px] lg:max-w-[540px]">
            <svg viewBox="0 0 540 720" aria-hidden="true" preserveAspectRatio="xMidYMax meet" className="absolute inset-0 h-full w-full overflow-visible">
              <ellipse cx="270" cy="440" rx="252" ry="346" fill="#F7F0E7" />
              <path fill="#C5A36B" fillRule="evenodd" d="M270 58a284 378 0 1 0 0 756a284 378 0 1 0 0-756Zm8 1a279 377 0 1 1 0 754a279 377 0 1 1 0-754Z" />
            </svg>
            <Image
              src="/images/figuras/jacqueline-gutierrez.webp"
              alt={`${site.nombre}, ${site.profesion.toLowerCase()}`}
              width={1307}
              height={2184}
              priority
              quality={85}
              sizes="(min-width: 1024px) 520px, 320px"
              className="absolute left-1/2 top-[5.3%] h-[120.5%] w-auto max-w-none -translate-x-1/2"
            />
          </div>
        </div>
      </section>

      <section id="tratamientos" className="contenedor overflow-x-clip scroll-mt-20 pt-16 lg:pt-[104px]">
        <h2 className="t2">¿Qué te gustaría cuidar?</h2>
        <Categorias />
      </section>

      <section className="py-20 lg:py-[116px]">
        <Destacados lista={lista} />
      </section>

      {caso || site.mostrarPendientes ? (
        <section className="bg-crema py-16 lg:py-[104px]">
          <div className="contenedor grid items-center gap-10 lg:grid-cols-[1fr_1.55fr] lg:gap-[72px]">
            <div>
              <h2 className="t2">Resultados reales, con autorización de cada paciente</h2>
              <p className="mt-5 max-w-[32em]">
                Desliza para comparar. Cada cuerpo responde de forma distinta: los resultados son individuales y pueden variar.
              </p>
              <Link href="/resultados" className="enlace mt-4 inline-block py-2.5">
                Ver todos los resultados
              </Link>
            </div>
            <Comparador antes={caso?.antes} despues={caso?.despues} titulo={caso ? buscar(caso.tratamiento)?.nombre : undefined} />
          </div>
        </section>
      ) : null}

      <section className="contenedor grid items-center gap-12 py-16 lg:grid-cols-[1fr_1.25fr] lg:gap-20 lg:py-28">
        {site.fotoConsultorio ? (
          <div className="relative h-[380px] overflow-hidden rounded-lg lg:h-[560px]">
            <Image src={site.fotoConsultorio} alt={`Consultorio del ${site.nombreComercial}`} fill sizes="(min-width: 1024px) 540px, 100vw" className="object-cover" />
          </div>
        ) : site.mostrarPendientes ? (
          <div className="pendiente h-[300px] rounded-lg bg-crema lg:h-[560px]">Foto del consultorio</div>
        ) : null}
        <div className={!site.fotoConsultorio && !site.mostrarPendientes ? "lg:col-span-2" : ""}>
          <h2 className="t2">Primero la valoración, después el tratamiento</h2>
          <p className="mt-5 max-w-[36em]">
            {site.nombre} es {site.profesion.toLowerCase()} en {site.ciudad}. Antes de recomendarte un equipo, conoce tu caso, tus objetivos y tus
            dudas.
          </p>
          <ul className="mt-8 grid gap-x-9 sm:grid-cols-2">
            {beneficios.map((b) => (
              <li key={b} className="border-t border-dorado pb-4 pt-3.5">
                {b}
              </li>
            ))}
          </ul>
          <Link href="/sobre-jacqueline" className="enlace mt-3 inline-block py-2.5">
            Conoce a Jacqueline
          </Link>
        </div>
      </section>

      <section className="contenedor grid gap-8 pb-20 lg:grid-cols-[1fr_1.9fr] lg:gap-[72px] lg:pb-28">
        <h2 className="t2">Antes de tu visita</h2>
        <Preguntas lista={preguntas} />
      </section>

      <Visitanos />
    </>
  );
}

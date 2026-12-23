import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Visitanos } from "@/components/visitanos";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre ${site.nombre}`,
  description: `${site.nombre} es ${site.profesion.toLowerCase()} y atiende en su centro de estética en ${site.ciudad}.`,
  alternates: { canonical: "/sobre-jacqueline" },
};

const valores = [
  { titulo: "Empatía", texto: "Te escuchamos sin juicios. Tu historia y tus dudas son el punto de partida." },
  { titulo: "Honestidad", texto: "Te explicamos qué puedes esperar. Si un tratamiento no es para ti, te lo decimos." },
  { titulo: "Privacidad", texto: "Tus datos, tu historial y tus fotografías se manejan con reserva." },
];

export default function Sobre() {
  return (
    <>
      <section className="overflow-hidden bg-rosa">
        <div className="contenedor grid items-end gap-x-16 lg:grid-cols-[1fr_1.25fr]">
          <div className="relative order-2 mx-auto aspect-[3/4] w-full max-w-[320px] lg:order-1 lg:max-w-[465px]">
            <svg viewBox="0 0 540 720" aria-hidden="true" preserveAspectRatio="xMidYMax meet" className="absolute inset-0 h-full w-full overflow-visible">
              <ellipse cx="270" cy="440" rx="252" ry="346" fill="#F7F0E7" />
              <path fill="#C5A36B" fillRule="evenodd" d="M270 58a284 378 0 1 0 0 756a284 378 0 1 0 0-756Zm8 1a279 377 0 1 1 0 754a279 377 0 1 1 0-754Z" />
            </svg>
            <Image
              src="/images/figuras/jacqueline-gutierrez.webp"
              alt={`Retrato de ${site.nombre}`}
              width={1307}
              height={2184}
              priority
              quality={85}
              sizes="(min-width: 1024px) 460px, 310px"
              className="absolute left-1/2 top-[5.3%] h-[120.5%] w-auto max-w-none -translate-x-1/2"
            />
          </div>
          <div className="order-1 pb-6 pt-10 lg:order-2 lg:self-center lg:py-16">
            <h1 className="t1">{site.nombre}</h1>
            <p className="mt-5 max-w-[31em] text-lg lg:text-xl lg:leading-relaxed">
              {site.profesion} en {site.ciudad}. Acompaña a cada paciente con atención profesional, personalizada y cercana.
            </p>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="boton boton-principal mt-7 max-lg:hidden">
              Agenda tu valoración
            </a>
          </div>
        </div>
      </section>

      <section className="contenedor grid gap-x-[88px] gap-y-14 py-16 lg:grid-cols-2 lg:py-28">
        <div>
          <h2 className="t2">Qué es la fisioterapia dermatofuncional</h2>
          <p className="mt-5 max-w-[36em]">
            Es la rama de la fisioterapia que trabaja con la piel y los tejidos que hay debajo de ella. Une el conocimiento del cuerpo con tecnología
            estética. Por eso cada tratamiento parte de una valoración, y no de una fórmula igual para todas.
          </p>
          <Link href="/tratamientos" className="enlace mt-4 inline-block py-2.5">
            Ver tratamientos
          </Link>
        </div>
        {site.formacion.length || site.mostrarPendientes ? (
          <div>
            <h2 className="t2">Formación y especialidades</h2>
            <ul className="mt-5 border-b border-nude">
              {(site.formacion.length ? site.formacion : ["[POR CONFIRMAR]"]).map((f) => (
                <li key={f} className="border-t border-nude py-3.5">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      <section className="bg-crema py-16 lg:py-24">
        <div className="contenedor">
          <h2 className="t2">Cómo te atendemos</h2>
          <ul className="mt-8 grid gap-8 md:grid-cols-3 md:gap-9">
            {valores.map((v) => (
              <li key={v.titulo} className="border-t-2 border-dorado pt-5">
                <h3 className="t3">{v.titulo}</h3>
                <p className="mt-2.5">{v.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Visitanos />
    </>
  );
}

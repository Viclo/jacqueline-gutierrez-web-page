import type { Metadata } from "next";
import Link from "next/link";
import { Mapa } from "@/components/mapa";
import { site, telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Dirección, teléfono, WhatsApp y horarios del ${site.nombreComercial} en ${site.ciudad}.`,
  alternates: { canonical: "/contacto" },
};

function Dato({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-nude py-5 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
      <dt className="font-semibold text-borgona">{titulo}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export default function Contacto() {
  return (
    <>
      <section className="bg-rosa">
        <div className="contenedor py-14 lg:py-20">
          <h1 className="t1">Contacto</h1>
          <p className="mt-5 max-w-[34em] text-lg">La forma más rápida de agendar tu valoración es por WhatsApp.</p>
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="boton boton-principal mt-7 max-lg:hidden">
            Escribir por WhatsApp
          </a>
        </div>
      </section>

      <section className="contenedor grid gap-12 py-16 lg:grid-cols-2 lg:gap-[72px] lg:py-24">
        <div>
          <dl className="border-b border-nude">
            <Dato titulo="Nombre">
              {site.nombreComercial}
              <br />
              {site.nombre}, {site.profesion.toLowerCase()}
            </Dato>
            <Dato titulo="Dirección">
              {site.direccion}
              <br />
              {site.referencia}
              <br />
              {site.ciudad}, {site.pais}
              <br />
              <a href={site.mapa} target="_blank" rel="noopener noreferrer" className="enlace inline-block py-1.5">
                Cómo llegar
              </a>
            </Dato>
            <Dato titulo="Teléfono">
              <a href={telHref} className="enlace">
                {site.telefono}
              </a>
            </Dato>
            <Dato titulo="WhatsApp">
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="enlace">
                {site.telefono}
              </a>
            </Dato>
            <Dato titulo="Correo">
              <a href={`mailto:${site.correo}`} className="enlace break-words">
                {site.correo}
              </a>
            </Dato>
            <Dato titulo="Horarios">
              {site.horarios.map((h) => (
                <span key={h.dias} className="block">
                  {h.dias}: {h.horas}
                </span>
              ))}
            </Dato>
            {site.razonSocial || site.nit ? (
              <Dato titulo="Datos legales">
                {site.razonSocial}
                {site.nit ? <span className="block">NIT {site.nit}</span> : null}
              </Dato>
            ) : null}
          </dl>
          <p className="mt-6 text-base">
            Usamos tus datos para responderte y agendar tu cita. Lee la{" "}
            <Link href="/politica-de-privacidad" className="enlace">
              política de privacidad
            </Link>
            .
          </p>
        </div>
        <Mapa className="overflow-hidden rounded-lg lg:min-h-[560px]" />
      </section>
    </>
  );
}

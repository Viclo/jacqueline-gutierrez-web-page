import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de cookies",
  description: `Qué cookies usa la página del ${site.nombreComercial}.`,
  alternates: { canonical: "/politica-de-cookies" },
};

export default function Cookies() {
  return (
    <article className="contenedor py-14 lg:py-20">
      <div className="prosa max-w-[70ch]">
        <h1 className="t2">Política de cookies</h1>
        <p>Última actualización: {site.politicaActualizada}</p>
        <p>Las cookies son archivos pequeños que una página guarda en tu navegador para recordar información.</p>
        <h2>Qué cookies usamos</h2>
        <p>Hoy esta página no guarda cookies propias, ni de analítica ni de publicidad. Por eso no te pedimos consentimiento al entrar.</p>
        <h2>Mapa de Google</h2>
        <p>
          El mapa no se carga hasta que presionas “Ver el mapa”. Al hacerlo, Google puede guardar cookies y recibir datos como tu dirección IP, según sus
          propias políticas.
        </p>
        <h2>Enlaces a WhatsApp</h2>
        <p>Los botones de WhatsApp te llevan a un servicio de Meta, que aplica sus propias políticas de cookies y privacidad.</p>
        <h2>Si esto cambia</h2>
        <p>
          Si incorporamos cookies que no sean necesarias, te pediremos permiso antes de activarlas y actualizaremos esta página. Para saber cómo tratamos tus
          datos, lee la{" "}
          <Link href="/politica-de-privacidad" className="enlace">
            política de privacidad
          </Link>
          .
        </p>
      </div>
    </article>
  );
}

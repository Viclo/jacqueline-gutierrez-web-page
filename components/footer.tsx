import Link from "next/link";
import { Logo } from "@/components/logo";
import { navItems, site, telHref, whatsappHref } from "@/lib/site";
import { categorias } from "@/lib/tratamientos";

export function Footer() {
  const redes = Object.entries(site.redes).filter(([, url]) => url);
  const item = "w-fit py-1 hover:underline hover:underline-offset-4";

  return (
    <footer className="bg-borgona text-base text-white">
      <div className="contenedor grid gap-10 pb-10 pt-16 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.4fr]">
        <div>
          <Logo tono="dorado" grande />
          <p className="mt-5 max-w-[19rem] font-semibold">{site.nombreComercial}</p>
          <p className="mt-1.5 max-w-[19rem]">Fisioterapia dermatofuncional y estética facial, corporal e íntima en {site.ciudad}.</p>
        </div>
        <nav aria-label="Tratamientos" className="flex flex-col">
          {categorias.map((c) => (
            <Link key={c.id} href={`/tratamientos#${c.id}`} className={item}>
              {c.nombre}
            </Link>
          ))}
        </nav>
        <nav aria-label="Sitio" className="flex flex-col">
          {navItems.map((n) => (
            <Link key={n.href} href={n.href} className={item}>
              {n.label}
            </Link>
          ))}
          <Link href="/politica-de-privacidad" className={item}>
            Política de privacidad
          </Link>
          <Link href="/politica-de-cookies" className={item}>
            Política de cookies
          </Link>
          {redes.map(([red, url]) => (
            <a key={red} href={url} target="_blank" rel="noopener noreferrer" className={`${item} capitalize`}>
              {red}
            </a>
          ))}
        </nav>
        <address className="flex flex-col not-italic">
          <span className="py-1">
            {site.direccion}
            <br />
            {site.referencia}
            <br />
            {site.ciudad}, {site.pais}
          </span>
          <a href={telHref} className={item}>
            Teléfono: {site.telefono}
          </a>
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={item}>
            WhatsApp: {site.telefono}
          </a>
          <a href={`mailto:${site.correo}`} className={item}>
            {site.correo}
          </a>
        </address>
      </div>
      <p className="contenedor pb-9 text-sm">
        © {new Date().getFullYear()} {site.nombreComercial}. {site.nit ? `NIT ${site.nit}. ` : null}Todos los derechos reservados.
      </p>
    </footer>
  );
}

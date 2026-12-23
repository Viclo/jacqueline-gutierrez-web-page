"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { RedesSociales } from "@/components/redes-sociales";
import { navItems, site, whatsappHref } from "@/lib/site";

type Grupo = { id: string; nombre: string; items: { slug: string; nombre: string }[] };

export function Header({ grupos }: { grupos: Grupo[] }) {
  const ruta = usePathname();
  const cabecera = useRef<HTMLElement>(null);
  const [submenu, setSubmenu] = useState(false);
  const [movil, setMovil] = useState(false);
  const [grupo, setGrupo] = useState<string | null>(null);

  const cerrar = () => {
    setSubmenu(false);
    setMovil(false);
  };

  useEffect(() => {
    if (!submenu && !movil) return;

    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      cerrar();
      cabecera.current?.querySelector<HTMLElement>(movil ? "[data-abrir-movil]" : "[data-abrir-submenu]")?.focus();
    };
    const fuera = (e: PointerEvent) => {
      if (!cabecera.current?.contains(e.target as Node)) cerrar();
    };
    document.addEventListener("keydown", tecla);
    document.addEventListener("pointerdown", fuera);
    if (movil) document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", tecla);
      document.removeEventListener("pointerdown", fuera);
      document.body.style.overflow = "";
    };
  }, [submenu, movil]);

  const enlace = "decoration-dorado decoration-1 underline-offset-[6px] hover:underline aria-[current=page]:font-semibold aria-[current=page]:text-borgona";

  return (
    <header ref={cabecera} className="sticky top-0 z-40 bg-white">
      <div className="contenedor flex items-center justify-between gap-8 py-2.5 lg:py-4">
        <Link href="/" aria-label={`${site.nombreComercial}, inicio`} onClick={cerrar}>
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-6 text-base lg:flex">
          <button
            type="button"
            data-abrir-submenu
            aria-expanded={submenu}
            aria-controls="submenu-tratamientos"
            onClick={() => setSubmenu((v) => !v)}
            className={`flex min-h-11 items-center gap-1.5 ${enlace} ${ruta.startsWith("/tratamientos") ? "font-semibold text-borgona" : ""}`}
          >
            Tratamientos
            <ChevronDown size={16} aria-hidden="true" className={`text-borgona transition-transform ${submenu ? "rotate-180" : ""}`} />
          </button>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={cerrar} aria-current={ruta === item.href ? "page" : undefined} className={`py-2.5 ${enlace}`}>
              {item.label}
            </Link>
          ))}
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="boton boton-principal min-h-12 px-5">
            Agenda tu valoración
          </a>
        </nav>

        <button
          type="button"
          data-abrir-movil
          aria-expanded={movil}
          aria-controls="menu-movil"
          aria-label={movil ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setMovil((v) => !v)}
          className="-mr-2.5 flex h-12 w-12 items-center justify-center text-borgona lg:hidden"
        >
          {movil ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {submenu ? (
        <div id="submenu-tratamientos" className="absolute inset-x-0 top-full hidden border-t border-rosa bg-white shadow-menu lg:block">
          <div className="contenedor grid grid-cols-5 gap-7 pb-6 pt-8">
            {grupos.map((g) => (
              <div key={g.id}>
                <p className="font-titulo text-xl leading-tight text-borgona">{g.nombre}</p>
                <ul className="mt-2">
                  {g.items.map((t) => (
                    <li key={t.slug}>
                      <Link
                        href={`/tratamientos/${t.slug}`}
                        onClick={cerrar}
                        aria-current={ruta === `/tratamientos/${t.slug}` ? "page" : undefined}
                        className={`block py-1.5 text-base leading-snug ${enlace}`}
                      >
                        {t.nombre}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="contenedor pb-8">
            <Link href="/tratamientos" onClick={cerrar} className="enlace">
              Ver todos los tratamientos
            </Link>
          </div>
        </div>
      ) : null}

      {movil ? (
        <nav
          id="menu-movil"
          aria-label="Principal"
          className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto overscroll-contain border-t border-rosa bg-white px-5 pb-40 pt-2 lg:hidden"
        >
          {grupos.map((g) => {
            const abierto = grupo === g.id;
            return (
              <div key={g.id} className="border-b border-arena">
                <button
                  type="button"
                  aria-expanded={abierto}
                  onClick={() => setGrupo(abierto ? null : g.id)}
                  className="flex min-h-[58px] w-full items-center justify-between text-left font-titulo text-[23px] leading-tight text-borgona"
                >
                  {g.nombre}
                  <ChevronDown size={20} aria-hidden="true" className={`transition-transform ${abierto ? "rotate-180" : ""}`} />
                </button>
                {abierto ? (
                  <ul className="pb-3">
                    {g.items.map((t) => (
                      <li key={t.slug}>
                        <Link href={`/tratamientos/${t.slug}`} onClick={cerrar} className="flex min-h-11 items-center">
                          {t.nombre}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            );
          })}
          <ul className="grid grid-cols-2 gap-x-5 pt-3 font-medium">
            {[{ label: "Todos los tratamientos", href: "/tratamientos" }, ...navItems].map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={cerrar} className="flex min-h-12 items-center leading-snug">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <RedesSociales className="mt-6" />
        </nav>
      ) : null}
    </header>
  );
}

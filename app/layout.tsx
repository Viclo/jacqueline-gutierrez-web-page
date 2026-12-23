import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Footer } from "@/components/footer";
import { ContactoFijo } from "@/components/contacto-fijo";
import { Header } from "@/components/header";
import { site } from "@/lib/site";
import { menuTratamientos, tratamientos } from "@/lib/tratamientos";

// Fuentes locales: no dependen de Google durante la compilación ni al cargar la página.
const figtree = localFont({
  src: [
    { path: "./fonts/figtree-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/figtree-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/figtree-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-figtree",
});

const gilda = localFont({
  src: "./fonts/gilda-display-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-gilda",
});

const titulo = `${site.nombreComercial} | ${site.ciudad}`;
const descripcion = `${site.nombreComercial}, ${site.ciudad}. Tratamientos faciales, corporales, íntimos y de recuperación postparto con ${site.nombre}, ${site.profesion.toLowerCase()}. Agenda tu valoración.`;
const mensajes = Object.fromEntries(tratamientos.map((t) => [t.slug, t.mensaje]));

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: titulo, template: `%s | ${site.nombreComercial}` },
  description: descripcion,
  openGraph: {
    title: titulo,
    description: descripcion,
    siteName: site.nombreComercial,
    type: "website",
    locale: "es_BO",
  },
};

export const viewport: Viewport = { themeColor: "#FFFFFF" };

const datosNegocio = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: site.nombreComercial,
  alternateName: site.nombre,
  legalName: site.razonSocial || undefined,
  description: descripcion,
  url: site.url,
  telephone: site.telefono,
  email: site.correo,
  image: `${site.url}/opengraph-image.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.direccion,
    addressLocality: site.ciudad,
    addressCountry: "BO",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.coordenadas.lat, longitude: site.coordenadas.lng },
  hasMap: site.mapa,
  openingHoursSpecification: site.horarios.flatMap(({ iso }) =>
    iso ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: iso.dias, opens: iso.abre, closes: iso.cierra }] : [],
  ),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" data-scroll-behavior="smooth" className={`${figtree.variable} ${gilda.variable}`}>
      <body>
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2">
          Ir al contenido
        </a>
        {site.enPreparacion ? (
          <p className="bg-cafe px-4 py-2 text-center text-sm leading-snug text-white">
            Sitio en preparación. El correo es un dato de ejemplo y faltan textos y fotos por aprobar.
          </p>
        ) : null}
        <Header grupos={menuTratamientos} />
        <main id="contenido">{children}</main>
        <Footer />
        <ContactoFijo mensajes={mensajes} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(datosNegocio).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}

/**
 * DATOS DEL NEGOCIO
 * Toda la web lee la información desde aquí. Los campos marcados con "PENDIENTE"
 * todavía faltan. Nombre, dirección y teléfono deben coincidir con los
 * documentos que se presentan a Meta.
 *
 * `mostrarPendientes`: true muestra los espacios de fotos y textos que faltan
 * ("Foto pendiente por subir"). En false se ocultan o se reemplazan por el logo.
 */
export const site = {
  mostrarPendientes: false,

  nombre: "Jacqueline Gutierrez", // la profesional
  nombreComercial: "Centro de Estética Jacqueline Gutierrez", // el negocio, igual que en Google y Meta
  profesion: "Fisioterapeuta dermatofuncional",
  rubro: "Centro de estética",
  razonSocial: "", // PENDIENTE: igual al documento legal. Vacía no se muestra
  nit: "", // PENDIENTE: vacío no se muestra
  url: "https://jacqueline-gutierrez.nexiacrm.com", // sin barra al final

  telefono: "+591 62677444",
  whatsapp: "59162677444", // solo números, con código de país

  direccion: "Av. Uyuni #1217, esquina Guillermo Vizcarra",
  referencia: "Edificio V y V, planta baja",
  ciudad: "Cochabamba",
  pais: "Bolivia",
  // Ficha de Google: "Centro de Estética Jacqueline Gutierrez"
  mapa: "https://maps.app.goo.gl/7QDLFVGHj7MH35ux5",
  mapaInsertado:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1900!2d-66.1438328!3d-17.3769649!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x93e37569a9d5607d%3A0xe553ed67ad723998!2sCentro%20de%20Est%C3%A9tica%20Jacqueline%20Gutierrez!5e0!3m2!1ses!2sbo",
  coordenadas: { lat: -17.3769649, lng: -66.1438328 },

  // Tomados de la ficha de Google. `iso` alimenta los datos para buscadores.
  horarios: [
    { dias: "Lunes a viernes", horas: "9:00 a 19:30", iso: { dias: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], abre: "09:00", cierra: "19:30" } },
    { dias: "Sábado", horas: "9:00 a 12:30", iso: { dias: ["Saturday"], abre: "09:00", cierra: "12:30" } },
    { dias: "Domingo", horas: "cerrado", iso: null },
  ],

  // Déjalos vacíos si no existen y no se mostrarán.
  redes: {
    facebook: "https://www.facebook.com/JaquelineGFisio/",
    instagram: "https://www.instagram.com/clinica.de.estetica.jacqueline/",
    tiktok: "https://www.tiktok.com/@jacquelinedermoestetica",
  },

  // Se muestra en "Sobre Jacqueline". No agregar títulos sin respaldo.
  formacion: [] as string[], // PENDIENTE
  fotoConsultorio: "", // PENDIENTE: por ejemplo "/images/consultorio.webp"

  politicaActualizada: "23 de diciembre de 2026",
};

export const telHref = `tel:${site.telefono.replace(/\s/g, "")}`;

export const MENSAJE_GENERAL = "Hola, quisiera agendar una valoración profesional.";

export const whatsappHref = (mensaje: string = MENSAJE_GENERAL) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const navItems = [
  { label: "Sobre Jacqueline", href: "/sobre-jacqueline" },
  { label: "Resultados", href: "/resultados" },
  { label: "Contacto", href: "/contacto" },
];

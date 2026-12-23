# Web del Centro de Estética Jacqueline Gutierrez

Sitio informativo del centro de estética. Next.js (App Router), TypeScript y Tailwind CSS.

## Desarrollo

```bash
npm install
npm run dev
```

Abre http://localhost:3002 (KUNA usa el 3001).

## Dónde se edita cada cosa

- `lib/site.ts`: nombre, dirección, teléfono, correo, horarios, mapa, NIT, dominio, redes, formación y foto del consultorio.
- `lib/tratamientos.ts`: categorías, los 14 tratamientos, sus fotos, sus mensajes de WhatsApp y los destacados del inicio.
- `lib/resultados.ts`: fotos de antes y después. Solo reales y con autorización.
- `app/politica-de-privacidad` y `app/politica-de-cookies`: textos legales.
- `tailwind.config.ts`: colores y tipografías.

## Antes de publicar

En `lib/site.ts`:

- [ ] Correo real
- [ ] Razón social y NIT, iguales a los documentos presentados a Meta
- [ ] Dominio final en `url`
- [ ] Formación, foto del consultorio y redes (opcionales)
- [ ] `enPreparacion: false`

Con `enPreparacion: false` se quita el aviso superior y desaparecen los espacios sin contenido
(antes y después, foto del consultorio, formación y duración de las sesiones).

Jacqueline debe revisar y aprobar los textos de `lib/tratamientos.ts` y la política de privacidad.

## Enlaces para Meta

- Política de privacidad: `/politica-de-privacidad`
- Eliminación de datos: `/politica-de-privacidad#eliminacion-de-datos`

## Agregar fotos

1. Copia los originales en `imagenes-originales/` (no se suben a git).
2. Ejecuta `npm run imagenes`.
3. Usa el `.webp` generado en `public/images/`.

Las figuras sin fondo están en `public/images/figuras/`.

### Fotos pendientes de la clienta

Muestran "Foto pendiente por subir". Al recibirlas, se agrega `figura` al tratamiento en `lib/tratamientos.ts`.

- [ ] Lipo Química o Enzimática
- [ ] Vela PRO 5 en 1
- [ ] Exilis Corporal
- [ ] EMS Ultra Corporal
- [ ] EMS Silla
- [ ] Postparto (también se usa en la categoría Recuperación postparto)
- [ ] Post Tirzepatida
- [ ] Consultorio (`fotoConsultorio` en `lib/site.ts`)
- [ ] Antes y después, con autorización (`lib/resultados.ts`)

import type { Metadata } from "next";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: `Cómo el ${site.nombreComercial} recopila, usa y protege tus datos personales, y cómo pedir su eliminación.`,
};

export default function Privacidad() {
  const whatsapp = (
    <a href={whatsappHref("Hola, tengo una consulta sobre mis datos personales.")} target="_blank" rel="noopener noreferrer" className="enlace">
      {site.telefono}
    </a>
  );

  return (
    <article className="contenedor py-14 sm:py-20">
      <div className="prosa max-w-[70ch]">
        <h1 className="t2">Política de privacidad</h1>
        <p>Última actualización: {site.politicaActualizada}</p>
        <p>
          Esta política explica qué datos personales recopilamos cuando visitas esta página, nos escribes o te atiendes con nosotros, para
          qué los usamos y cómo puedes pedir que los corrijamos o eliminemos.
        </p>

        <h2>Quién es responsable de tus datos</h2>
        <p>
          {site.nombreComercial}{site.razonSocial ? `, razón social ${site.razonSocial}` : null}{site.nit ? `, NIT ${site.nit}` : null}, con domicilio en {site.direccion}, {site.referencia}, {site.ciudad}, {site.pais}. Teléfono y WhatsApp{" "}
          {whatsapp}.
        </p>

        <h2>Qué datos recopilamos</h2>
        <ul>
          <li>Datos de contacto: nombre y número de teléfono.</li>
          <li>El contenido de los mensajes que nos envías por WhatsApp, Facebook, Instagram o TikTok.</li>
          <li>Datos de tus citas: fecha, tratamiento consultado o realizado y pagos.</li>
          <li>
            Datos de salud que compartes para tu evaluación, como antecedentes, alergias, medicamentos o embarazo, y fotografías de la zona a
            tratar si las autorizas.
          </li>
        </ul>
        <p>Esta página no tiene formularios ni cuentas de usuario, y no usa cookies de publicidad ni de seguimiento. Las páginas con dirección muestran un mapa de Google, que puede recibir datos como tu dirección IP y guardar sus propias cookies.</p>

        <h2>Para qué los usamos</h2>
        <ul>
          <li>Responder tus consultas y agendar, confirmar o reprogramar tus citas.</li>
          <li>Evaluar si un tratamiento es adecuado para ti y realizarlo de forma segura.</li>
          <li>Enviarte indicaciones de cuidado y hacer seguimiento.</li>
          <li>Emitir facturas y cumplir obligaciones legales.</li>
          <li>Enviarte novedades o promociones, solo si aceptaste recibirlas. Puedes pedir que dejemos de hacerlo en cualquier momento.</li>
        </ul>
        <p>Tus datos de salud se usan solo para tu atención, nunca para publicidad. No publicamos tus fotografías sin tu autorización por escrito.</p>

        <h2>WhatsApp y otros servicios de Meta</h2>
        <p>
          Usamos WhatsApp y otros servicios de Meta para conversar contigo. Cuando nos escribes por esos medios, Meta también trata tus datos
          según sus propias políticas. Podemos usar herramientas de mensajería y gestión de citas de otros proveedores para atenderte, incluidas
          respuestas automáticas. Esos proveedores solo pueden usar tus datos para prestarnos el servicio.
        </p>

        <h2>Con quién los compartimos</h2>
        <p>
          No vendemos tus datos. Los compartimos únicamente con los proveedores tecnológicos necesarios para atenderte, con autoridades cuando
          la ley lo exige y con otros profesionales de salud si tú lo autorizas.
        </p>

        <h2>Cuánto tiempo los guardamos</h2>
        <p>
          Conservamos tus datos mientras seas paciente o mantengas una consulta abierta, y después durante el tiempo que exijan las normas de
          salud, contables o tributarias. Luego los eliminamos.
        </p>

        <h2>Cómo los protegemos</h2>
        <p>
          Limitamos el acceso a las personas que participan en tu atención y usamos contraseñas y dispositivos protegidos. Ningún sistema es
          infalible. Si ocurriera un incidente que te afecte, te avisaremos.
        </p>

        <h2>Tus derechos</h2>
        <p>
          Puedes pedir acceso a tus datos, corregirlos, eliminarlos o retirar un consentimiento que nos hayas dado. Escríbenos por
          WhatsApp al {whatsapp} o visítanos en nuestra dirección. Podemos pedirte que confirmes tu identidad antes de responder.
        </p>

        <h2 id="eliminacion-de-datos">Cómo pedir la eliminación de tus datos</h2>
        <p>
          Envía un mensaje al WhatsApp {whatsapp} con el texto “Eliminar mis datos” e indica tu nombre y el número desde el que
          nos escribiste. Te confirmaremos la eliminación en un plazo máximo de 30 días. Si debemos conservar algún dato por obligación legal,
          te diremos cuál y por cuánto tiempo.
        </p>

        <h2>Menores de edad</h2>
        <p>Atendemos a menores de 18 años solo con la autorización y presencia de su madre, padre o tutor.</p>

        <h2>Cambios en esta política</h2>
        <p>Si cambiamos esta política, publicaremos la nueva versión en esta página con su fecha de actualización.</p>
      </div>
    </article>
  );
}

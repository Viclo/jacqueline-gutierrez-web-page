export type CategoriaId = "facial" | "corporal" | "intimo" | "recuperacion" | "gluteos";

export type Figura = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Las fotos de rostro llegan hasta el borde; las de cuerpo entero van centradas. */
  tipo: "cuerpo" | "rostro" | "objeto";
};

export type Tratamiento = {
  slug: string;
  categoria: CategoriaId;
  nombre: string;
  resumen: string;
  queEs: string;
  paraQuien: string[];
  nota?: string;
  zonas: string[];
  /** Solo con información aprobada por la profesional. */
  duracion?: string;
  sesion: string;
  avisar: string[];
  preguntas: { p: string; r: string }[];
  relacionados: string[];
  mensaje: string;
  /** Sin figura se muestra "Foto pendiente por subir" mientras el sitio está en preparación. */
  figura?: Figura;
};

const figuras = {
  hifuFacial: { src: "/images/figuras/hifu-facial.webp", width: 614, height: 805, alt: "Imagen ilustrativa: perfil de una mujer", tipo: "rostro" },
  hifuCorporal: { src: "/images/figuras/hifu-corporal.webp", width: 668, height: 992, alt: "Imagen ilustrativa: mujer con vestido corto claro", tipo: "cuerpo" },
  crio: { src: "/images/figuras/criolipolisis.webp", width: 362, height: 880, alt: "Imagen ilustrativa: mujer con vestido de fiesta", tipo: "cuerpo" },
  lipo: { src: "/images/figuras/lipo-hd.webp", width: 397, height: 910, alt: "Imagen ilustrativa: mujer con vestido largo dorado", tipo: "cuerpo" },
  ems: { src: "/images/figuras/ems-gluteos.webp", width: 407, height: 789, alt: "Imagen ilustrativa: mujer de espaldas con vestido blanco", tipo: "cuerpo" },
  orquidea: { src: "/images/figuras/orquidea.webp", width: 630, height: 520, alt: "Orquídea rosada", tipo: "objeto" },
} satisfies Record<string, Figura>;

export const rostro: Figura = {
  src: "/images/figuras/rostro.webp",
  width: 607,
  height: 1010,
  alt: "",
  tipo: "rostro",
};

export const categorias: { id: CategoriaId; nombre: string; texto: string; figura?: Figura; fondo: string }[] = [
  { id: "facial", nombre: "Estética facial", texto: "Firmeza, contorno y calidad de la piel del rostro.", figura: rostro, fondo: "bg-rosa" },
  { id: "corporal", nombre: "Estética corporal", texto: "Contorno, grasa localizada y tono, sin cirugía.", figura: figuras.hifuCorporal, fondo: "bg-arena" },
  { id: "intimo", nombre: "Bienestar íntimo", texto: "Atención privada, respetuosa y sin prisa.", figura: figuras.orquidea, fondo: "bg-crema" },
  { id: "recuperacion", nombre: "Recuperación postparto", texto: "Un plan a tu medida para esta nueva etapa.", fondo: "bg-arena" },
  { id: "gluteos", nombre: "Glúteos", texto: "Cuidado y remodelación con EMS Zero Ultra.", figura: figuras.ems, fondo: "bg-rosa" },
];

const consulta = (nombre: string) => `Hola, quisiera recibir información sobre ${nombre} y agendar una valoración.`;

const cuantasSesiones = { p: "¿Cuántas sesiones necesito?", r: "Se define en la valoración, según tu caso." };
const cuandoSeNota = { p: "¿Cuándo se nota el cambio?", r: "Es gradual y varía en cada persona. Lo revisamos contigo en el seguimiento." };

/**
 * BORRADOR CLÍNICO: estos textos son información general y deben ser revisados
 * y aprobados por Jacqueline Gutierrez antes de publicar.
 */
export const tratamientos: Tratamiento[] = [
  {
    slug: "hifu-facial",
    categoria: "facial",
    nombre: "HIFU 2.5D Facial",
    resumen: "Ultrasonido focalizado para trabajar la firmeza y el contorno del rostro, sin cirugía.",
    queEs:
      "El HIFU concentra ultrasonido en puntos precisos bajo la piel. Ese calor controlado busca estimular la producción de colágeno, sin cortes ni agujas.",
    paraQuien: ["Notas pérdida de firmeza en mejillas, cuello o papada.", "Quieres definir mejor el contorno del rostro.", "Buscas una alternativa sin cirugía."],
    zonas: ["Mejillas", "Línea mandibular", "Papada y cuello"],
    sesion: "Aplicamos gel y recorremos la zona con el cabezal. Puedes sentir calor o pequeños pinchazos.",
    avisar: ["Estás embarazada o en lactancia.", "Tienes implantes metálicos en la zona.", "Te aplicaste rellenos o hilos recientemente.", "Tienes heridas, infección o acné inflamado."],
    preguntas: [
      { p: "¿Duele?", r: "La sensación cambia en cada persona. Puedes sentir calor o pequeños pinchazos, y ajustamos la intensidad contigo." },
      cuandoSeNota,
      cuantasSesiones,
    ],
    relacionados: ["exilis-facial", "hifu-corporal", "post-tirzepatida"],
    mensaje: consulta("HIFU facial"),
    figura: figuras.hifuFacial,
  },
  {
    slug: "exilis-facial",
    categoria: "facial",
    nombre: "Exilis Facial",
    resumen: "Calor controlado para trabajar la firmeza y la textura de la piel del rostro.",
    queEs:
      "Exilis usa radiofrecuencia y ultrasonido para calentar la piel de forma controlada. Ese calor busca estimular el colágeno y mejorar el aspecto de la piel.",
    paraQuien: ["Notas la piel del rostro menos firme.", "Quieres mejorar la textura y las líneas finas.", "Prefieres un tratamiento sin agujas."],
    zonas: ["Rostro", "Cuello"],
    sesion: "Movemos el cabezal sobre la piel mientras controlamos la temperatura. Se siente como un masaje cálido.",
    avisar: ["Estás embarazada o en lactancia.", "Usas marcapasos u otro implante electrónico.", "Tienes implantes metálicos en la zona.", "Tienes heridas o infección en la piel."],
    preguntas: [
      { p: "¿Duele?", r: "Se siente calor. Si resulta molesto, bajamos la intensidad." },
      cuandoSeNota,
      cuantasSesiones,
    ],
    relacionados: ["hifu-facial", "exilis-corporal"],
    mensaje: consulta("Exilis facial"),
    figura: { ...rostro, alt: "Imagen ilustrativa: mujer de ojos cerrados con la mano en la mejilla" },
  },
  {
    slug: "hifu-corporal",
    categoria: "corporal",
    nombre: "HIFU 2.5D Corporal",
    resumen: "Ultrasonido focalizado para trabajar la firmeza y el contorno del cuerpo.",
    queEs:
      "Es la misma tecnología del HIFU facial, con cabezales que llegan a mayor profundidad. Se usa para trabajar grasa localizada y flacidez de la piel.",
    paraQuien: ["Tienes grasa localizada en zonas puntuales.", "Notas la piel del cuerpo menos firme.", "Buscas trabajar el contorno sin cirugía."],
    nota: "No es un tratamiento para bajar de peso.",
    zonas: ["Abdomen", "Brazos", "Muslos"],
    sesion: "Marcamos la zona, aplicamos gel y la recorremos con el cabezal. Puedes sentir calor y algo de presión.",
    avisar: ["Estás embarazada o en lactancia.", "Usas marcapasos o tienes implantes metálicos en la zona.", "Tienes hernias.", "Tuviste una cirugía reciente."],
    preguntas: [
      { p: "¿Duele?", r: "Puedes sentir calor y la zona puede quedar sensible unos días." },
      cuandoSeNota,
      cuantasSesiones,
    ],
    relacionados: ["criolipolisis", "lipo-hd", "ems-zero-ultra-gluteos"],
    mensaje: consulta("HIFU corporal"),
    figura: figuras.hifuCorporal,
  },
  {
    slug: "criolipolisis",
    categoria: "corporal",
    nombre: "Criolipólisis",
    resumen: "Frío controlado para trabajar zonas de grasa localizada, sin cirugía.",
    queEs:
      "Un aplicador enfría de forma controlada el pliegue de grasa. Las células de grasa son sensibles al frío, y el cuerpo las elimina poco a poco durante las semanas siguientes.",
    paraQuien: ["Tienes grasa localizada que no cede con alimentación y ejercicio.", "Buscas trabajar el contorno sin cirugía.", "Prefieres un cambio gradual y con acompañamiento."],
    nota: "No es un tratamiento para bajar de peso.",
    zonas: ["Abdomen", "Flancos"],
    sesion: "Colocamos el aplicador mientras descansas. Al inicio sentirás frío y succión.",
    avisar: ["Estás embarazada o en lactancia.", "Tienes crioglobulinemia o urticaria por frío.", "Tienes hernias o problemas de circulación.", "Tuviste una cirugía reciente en la zona."],
    preguntas: [
      { p: "¿Duele?", r: "Al inicio se siente frío y succión, y luego la zona se adormece. Puede quedar sensible o rosada unos días." },
      cuandoSeNota,
      cuantasSesiones,
    ],
    relacionados: ["hifu-corporal", "lipo-hd", "ems-zero-ultra-gluteos"],
    mensaje: consulta("el tratamiento de criolipólisis"),
    figura: figuras.crio,
  },
  {
    slug: "lipo-hd",
    categoria: "corporal",
    nombre: "Lipo HD",
    resumen: "Protocolo no aspirativo para trabajar el contorno corporal por zonas.",
    queEs:
      "Combina aparatología para trabajar medidas y definición. No es una liposucción: no hay incisiones, anestesia ni aspiración de grasa.",
    paraQuien: ["Quieres trabajar la cintura y el abdomen.", "Buscas definición sin cirugía.", "Mantienes hábitos de alimentación y ejercicio."],
    nota: "No reemplaza la alimentación ni el ejercicio.",
    zonas: ["Abdomen", "Cintura"],
    sesion: "Aplicamos los equipos elegidos para tu caso, zona por zona, según el plan de tu valoración.",
    avisar: ["Estás embarazada o en lactancia.", "Usas marcapasos u otro implante electrónico.", "Tienes hernias.", "Tienes enfermedades del hígado o los riñones."],
    preguntas: [
      { p: "¿Es una cirugía?", r: "No. Se trabaja desde fuera del cuerpo, sin incisiones ni aspiración." },
      cuandoSeNota,
      cuantasSesiones,
    ],
    relacionados: ["criolipolisis", "hifu-corporal", "ems-ultra-corporal"],
    mensaje: consulta("Lipo HD"),
    figura: figuras.lipo,
  },
  {
    slug: "lipo-enzimatica",
    categoria: "corporal",
    nombre: "Lipo Química o Enzimática",
    resumen: "Aplicación localizada para trabajar depósitos pequeños de grasa.",
    queEs:
      "Se aplican sustancias en puntos específicos con el fin de ayudar a degradar la grasa de esa zona. La valoración previa es indispensable para saber si es adecuada para ti.",
    paraQuien: ["Tienes un depósito pequeño y localizado de grasa.", "Buscas una alternativa sin cirugía.", "No tienes alergias a los componentes."],
    nota: "No es un tratamiento para bajar de peso.",
    zonas: [],
    sesion: "Limpiamos la zona y realizamos la aplicación en los puntos definidos en tu valoración.",
    avisar: ["Estás embarazada o en lactancia.", "Tienes alergias a medicamentos o alimentos.", "Tomas anticoagulantes.", "Tienes diabetes o enfermedades del hígado, los riñones o la tiroides."],
    preguntas: [
      { p: "¿Qué puedo sentir después?", r: "Puede haber inflamación, sensibilidad o moretones en la zona durante unos días. Si algo te preocupa, escríbenos." },
      cuandoSeNota,
      cuantasSesiones,
    ],
    relacionados: ["criolipolisis", "lipo-hd", "vela-pro"],
    mensaje: consulta("Lipo Química o Enzimática"),
  },
  {
    slug: "vela-pro",
    categoria: "corporal",
    nombre: "Vela PRO 5 en 1",
    resumen: "Un equipo que reúne varias tecnologías para trabajar el contorno y la piel.",
    queEs:
      "Combina en un mismo equipo estímulo mecánico y calor controlado sobre la piel. Se usa para trabajar la textura, la firmeza y el contorno.",
    paraQuien: ["Quieres mejorar el aspecto de la celulitis.", "Notas la piel menos firme.", "Buscas trabajar el contorno sin cirugía."],
    zonas: ["Abdomen", "Muslos", "Glúteos"],
    sesion: "Recorremos la zona con el cabezal. Se siente como un masaje profundo y cálido.",
    avisar: ["Estás embarazada o en lactancia.", "Usas marcapasos u otro implante electrónico.", "Tienes várices marcadas o antecedentes de trombosis.", "Tienes heridas o infección en la piel."],
    preguntas: [
      { p: "¿Duele?", r: "Suele ser cómodo. La piel puede quedar rosada por un rato." },
      cuandoSeNota,
      cuantasSesiones,
    ],
    relacionados: ["exilis-corporal", "hifu-corporal", "lipo-hd"],
    mensaje: consulta("Vela PRO 5 en 1"),
  },
  {
    slug: "exilis-corporal",
    categoria: "corporal",
    nombre: "Exilis Corporal",
    resumen: "Calor controlado para trabajar la firmeza de la piel y el contorno del cuerpo.",
    queEs:
      "Usa radiofrecuencia y ultrasonido para calentar la zona de forma controlada. Busca estimular el colágeno y mejorar la firmeza de la piel.",
    paraQuien: ["Notas flacidez en abdomen, brazos o muslos.", "Quieres mejorar el aspecto de la piel.", "Buscas una alternativa sin agujas ni cirugía."],
    zonas: ["Abdomen", "Brazos", "Muslos"],
    sesion: "Movemos el cabezal sobre la zona mientras controlamos la temperatura. Se siente como un masaje cálido.",
    avisar: ["Estás embarazada o en lactancia.", "Usas marcapasos u otro implante electrónico.", "Tienes implantes metálicos en la zona.", "Tienes heridas o infección en la piel."],
    preguntas: [
      { p: "¿Duele?", r: "Se siente calor. Si resulta molesto, bajamos la intensidad." },
      cuandoSeNota,
      cuantasSesiones,
    ],
    relacionados: ["exilis-facial", "hifu-corporal", "vela-pro"],
    mensaje: consulta("Exilis corporal"),
  },
  {
    slug: "ems-ultra-corporal",
    categoria: "corporal",
    nombre: "EMS Ultra Corporal",
    resumen: "Estimulación electromagnética para tonificar la musculatura del cuerpo.",
    queEs:
      "El equipo, conocido como Escultor, produce contracciones musculares mediante pulsos electromagnéticos mientras estás recostada. Se usa para trabajar el tono muscular.",
    paraQuien: ["Quieres tonificar el abdomen, los brazos o las piernas.", "Buscas complementar tu entrenamiento.", "Quieres retomar fuerza de forma progresiva."],
    zonas: ["Abdomen", "Brazos", "Piernas"],
    sesion: "Colocamos los aplicadores y subimos la intensidad poco a poco. Sentirás contracciones fuertes.",
    avisar: ["Usas marcapasos, bomba de insulina u otro implante electrónico.", "Tienes prótesis, DIU de cobre u otro metal cerca de la zona.", "Tienes epilepsia.", "Estás embarazada."],
    preguntas: [
      { p: "¿Qué se siente?", r: "Contracciones intensas, como en un entrenamiento exigente. Puedes tener dolor muscular al día siguiente." },
      { p: "¿Es lo mismo que EMS Zero Ultra Glúteos?", r: "No. EMS Zero Ultra es un tratamiento aparte, enfocado solo en glúteos." },
      cuantasSesiones,
    ],
    relacionados: ["ems-zero-ultra-gluteos", "lipo-hd", "post-tirzepatida"],
    mensaje: consulta("EMS Ultra Corporal"),
  },
  {
    slug: "hifu-intimo",
    categoria: "intimo",
    nombre: "HIFU Íntimo",
    resumen: "Cuidado de la zona íntima en un espacio privado y respetuoso.",
    queEs:
      "Es ultrasonido focalizado aplicado con un cabezal específico para la zona íntima. Antes de decidir, conversamos sobre lo que te preocupa y si es adecuado para ti.",
    paraQuien: ["Notas cambios de firmeza después del parto o con la edad.", "Tienes un control ginecológico reciente.", "Quieres resolver dudas con una profesional, sin juicios."],
    nota: "No reemplaza la consulta con tu ginecólogo.",
    zonas: [],
    sesion: "Se realiza en privado, con material de uso individual y explicándote cada paso.",
    avisar: ["Estás embarazada o sospechas que podrías estarlo.", "Tienes infección, sangrado o dolor sin diagnóstico.", "Tuviste un parto o una cirugía reciente.", "Usas DIU."],
    preguntas: [
      { p: "¿Es privado?", r: "Sí. Tu consulta, tus datos y tu atención son confidenciales." },
      { p: "¿Necesito un control ginecológico?", r: "Sí, te pediremos uno reciente antes de empezar." },
      cuantasSesiones,
    ],
    relacionados: ["ems-silla", "postparto"],
    mensaje: "Hola, quisiera recibir información sobre bienestar íntimo y agendar una valoración.",
    figura: figuras.orquidea,
  },
  {
    slug: "ems-silla",
    categoria: "intimo",
    nombre: "EMS Silla",
    resumen: "Estimulación electromagnética para fortalecer el piso pélvico, sentada y con ropa.",
    queEs:
      "Te sientas en un sillón que produce contracciones en los músculos del piso pélvico mediante pulsos electromagnéticos. No requiere desvestirse.",
    paraQuien: ["Quieres fortalecer el piso pélvico.", "Notas debilidad después del parto o con la edad.", "Buscas una opción cómoda y discreta."],
    nota: "Si tienes pérdidas de orina, dolor o molestias, consulta también con tu médico.",
    zonas: ["Piso pélvico"],
    sesion: "Te sientas con tu ropa puesta y subimos la intensidad de forma gradual.",
    avisar: ["Usas marcapasos u otro implante electrónico.", "Tienes DIU de cobre o prótesis metálicas en cadera o pelvis.", "Tienes epilepsia.", "Estás embarazada."],
    preguntas: [
      { p: "¿Tengo que desvestirme?", r: "No. Se realiza con ropa. Solo retira objetos metálicos y el celular." },
      { p: "¿Es lo mismo que EMS Zero Ultra Glúteos?", r: "No. La silla trabaja el piso pélvico. EMS Zero Ultra se enfoca en glúteos." },
      cuantasSesiones,
    ],
    relacionados: ["hifu-intimo", "postparto"],
    mensaje: "Hola, quisiera recibir información sobre bienestar íntimo y agendar una valoración.",
  },
  {
    slug: "postparto",
    categoria: "recuperacion",
    nombre: "Postparto",
    resumen: "Acompañamiento para recuperar tu abdomen, tu piel y tu fuerza después del parto, a tu ritmo.",
    queEs:
      "Cada mamá evoluciona de manera diferente. Primero valoramos tu musculatura, tu piel y tu cicatriz, si la hay. Con eso armamos un plan para ti.",
    paraQuien: ["Quieres recuperar la fuerza del abdomen.", "Notas flacidez o estrías después del embarazo.", "Tuviste una cesárea y quieres cuidar tu cicatriz."],
    zonas: ["Abdomen", "Cicatriz de cesárea"],
    sesion: "Aplicamos las técnicas elegidas para tu etapa y avanzamos según cómo te sientas.",
    avisar: ["Tienes fiebre, sangrado o dolor intenso.", "Tu herida está roja, abierta o con secreción.", "Estás en lactancia.", "Tu médico te indicó reposo."],
    preguntas: [
      { p: "¿Cuándo puedo empezar?", r: "Depende de tu parto y de tu recuperación. Necesitas el visto bueno de tu ginecólogo, y en caso de cesárea que ya te hayan retirado los puntos." },
      { p: "¿Puedo ir con mi bebé?", r: "Escríbenos antes para organizar tu cita con comodidad." },
      cuantasSesiones,
    ],
    relacionados: ["ems-silla", "exilis-corporal", "hifu-intimo"],
    mensaje: "Hola, estoy interesada en conocer los tratamientos de recuperación postparto y solicitar una valoración.",
  },
  {
    slug: "post-tirzepatida",
    categoria: "recuperacion",
    nombre: "Post Tirzepatida",
    resumen: "Cuidado de la piel y la musculatura después de una pérdida de peso importante.",
    queEs:
      "Al bajar mucho de peso, la piel puede perder firmeza y el músculo puede debilitarse. Valoramos tu caso y combinamos tratamientos para trabajar ambas cosas.",
    paraQuien: ["Bajaste de peso y notas la piel más suelta.", "Sientes menos fuerza o tono muscular.", "Quieres acompañamiento en esta etapa."],
    nota: "No vendemos, recetamos ni ajustamos medicamentos. Eso le corresponde a tu médico.",
    zonas: ["Abdomen", "Brazos", "Rostro"],
    sesion: "Aplicamos los tratamientos elegidos en tu valoración, por zonas y de forma progresiva.",
    avisar: ["Estás tomando algún medicamento.", "Usas marcapasos u otro implante electrónico.", "Estás embarazada o en lactancia.", "Tienes una enfermedad en tratamiento."],
    preguntas: [
      { p: "¿Puedo empezar si sigo en tratamiento médico?", r: "Cuéntanos en la valoración qué medicamentos usas. Si hace falta, te pediremos consultarlo con tu médico." },
      cuandoSeNota,
      cuantasSesiones,
    ],
    relacionados: ["hifu-corporal", "ems-ultra-corporal", "hifu-facial"],
    mensaje: "Hola, quisiera recibir información sobre tratamientos después de bajar de peso y agendar una valoración.",
  },
  {
    slug: "ems-zero-ultra-gluteos",
    categoria: "gluteos",
    nombre: "EMS Zero Ultra Glúteos",
    resumen: "Estimulación electromagnética enfocada solo en glúteos, para tonificar el músculo.",
    queEs:
      "Los pulsos electromagnéticos producen contracciones intensas en los glúteos mientras estás recostada. Se usa para trabajar el tono y la forma del músculo.",
    paraQuien: ["Quieres tonificar los glúteos.", "Buscas una opción sin cirugía ni inyecciones.", "Quieres complementar tu entrenamiento."],
    zonas: ["Glúteos"],
    sesion: "Colocamos los aplicadores sobre los glúteos y subimos la intensidad poco a poco.",
    avisar: ["Usas marcapasos, bomba de insulina u otro implante electrónico.", "Tienes DIU de cobre o prótesis metálicas en cadera o pelvis.", "Tienes epilepsia.", "Estás embarazada."],
    preguntas: [
      { p: "¿Qué se siente?", r: "Contracciones intensas, como en un entrenamiento exigente. Puedes tener dolor muscular al día siguiente." },
      cuandoSeNota,
      cuantasSesiones,
    ],
    relacionados: ["ems-ultra-corporal", "hifu-corporal", "vela-pro"],
    mensaje: consulta("EMS Zero Ultra Glúteos"),
    figura: figuras.ems,
  },
];

/** Tratamientos destacados en el inicio, en orden. El segundo aparece abierto. */
export const destacados = ["postparto", "criolipolisis", "hifu-facial", "hifu-corporal", "ems-zero-ultra-gluteos"];

export const buscar = (slug: string) => tratamientos.find((t) => t.slug === slug);
export const porCategoria = (id: CategoriaId) => tratamientos.filter((t) => t.categoria === id);
export const categoriaDe = (t: Tratamiento) => categorias.find((c) => c.id === t.categoria)!;

export const menuTratamientos = categorias.map((c) => ({
  id: c.id,
  nombre: c.id === "recuperacion" ? "Recuperación" : c.nombre,
  items: porCategoria(c.id).map(({ slug, nombre }) => ({ slug, nombre })),
}));

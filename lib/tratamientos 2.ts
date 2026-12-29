export type Zona = "rostro" | "cuerpo" | "mujer";

export type Tratamiento = {
  slug: string;
  zona: Zona;
  /** El título se compone como en las publicaciones: palabra pesada + palabra manuscrita. */
  titulo: string;
  firma?: string;
  resumen: string;
  descripcion: string;
  usos: string[];
  esperar: string;
  avisar: string;
  imagen: string;
  alt: string;
  /** Punto de enfoque de la foto al recortarla (object-position). */
  foco?: string;
};

export const zonas: { id: Zona; titulo: string; texto: string }[] = [
  {
    id: "rostro",
    titulo: "Rostro",
    texto: "Limpieza, firmeza, textura y tono de la piel.",
  },
  {
    id: "cuerpo",
    titulo: "Cuerpo",
    texto: "Contorno, grasa localizada y tono muscular, sin cirugía.",
  },
  {
    id: "mujer",
    titulo: "Posparto y salud íntima",
    texto: "Acompañamiento para cada etapa, a tu ritmo.",
  },
];

export const tratamientos: Tratamiento[] = [
  {
    slug: "hidrafacial",
    zona: "rostro",
    titulo: "Hidra",
    firma: "facial",
    resumen: "Limpieza profunda, extracción e hidratación en una misma sesión.",
    descripcion:
      "Un cabezal de succión suave recorre el rostro mientras aplica soluciones líquidas. Retira células muertas e impurezas de los poros y deja la piel hidratada.",
    usos: ["Limpieza profunda y extracción de impurezas", "Piel opaca o deshidratada", "Preparar la piel antes de otros tratamientos"],
    esperar: "Suele ser una sesión cómoda. La piel puede quedar algo rosada durante unas horas. Usa protector solar los días siguientes.",
    avisar: "Avísanos si tienes la piel irritada, heridas abiertas, acné muy inflamado o si usas retinoides.",
    imagen: "/images/hidrafacial.webp",
    alt: "Aplicación de hidrafacial con cabezal de succión sobre la mejilla",
    foco: "40% 50%",
  },
  {
    slug: "hifu-25d-facial",
    zona: "rostro",
    titulo: "HIFU 25D",
    firma: "facial",
    resumen: "Ultrasonido focalizado para trabajar la flacidez y el contorno del rostro.",
    descripcion:
      "El HIFU concentra ultrasonido en puntos precisos bajo la piel. Ese calor controlado estimula la producción de colágeno sin cirugía ni cortes.",
    usos: ["Líneas de expresión", "Flacidez en mejillas, cuello y papada", "Definición de la línea mandibular"],
    esperar: "Puedes sentir calor o pequeños pinchazos durante la sesión. Los cambios aparecen de forma gradual, a lo largo de semanas.",
    avisar: "Avísanos si estás embarazada, tienes implantes metálicos en la zona, rellenos recientes o alguna enfermedad de la piel activa.",
    imagen: "/images/hifu-25d-facial.webp",
    alt: "Perfil de una mujer con líneas que señalan las zonas de trabajo del HIFU facial",
    foco: "60% 40%",
  },
  {
    slug: "endovela-facial",
    zona: "rostro",
    titulo: "Endovela",
    firma: "facial",
    resumen: "Tecnología de contorno para tensar y definir el rostro.",
    descripcion:
      "Trabaja los tejidos del rostro con estímulo mecánico y calor controlado. Se usa para mejorar la firmeza y marcar mejor los contornos.",
    usos: ["Pérdida de firmeza", "Contornos poco definidos", "Rostro con aspecto cansado"],
    esperar: "Se siente como un masaje con calor. Puede quedar un enrojecimiento leve que baja en poco tiempo.",
    avisar: "Avísanos si estás embarazada, usas marcapasos o tienes infecciones o heridas en el rostro.",
    imagen: "/images/endovela.webp",
    alt: "Mujer de ojos cerrados con la mano apoyada en la mejilla",
    foco: "50% 35%",
  },
  {
    slug: "laser-co2",
    zona: "rostro",
    titulo: "Láser CO₂",
    resumen: "Renovación de la piel para trabajar textura, manchas y cicatrices.",
    descripcion:
      "El láser actúa en puntos muy finos de la piel y estimula su renovación. La intensidad se ajusta según tu tipo de piel y lo que se quiera tratar.",
    usos: ["Rejuvenecimiento facial", "Tono desigual y manchas", "Cicatrices", "Estrías"],
    esperar: "Requiere días de recuperación: es normal ver enrojecimiento y descamación. Tendrás indicaciones de cuidado y deberás evitar el sol.",
    avisar: "Avísanos si estás bronceada, embarazada, tomas isotretinoína, tuviste herpes labial o formas queloides.",
    imagen: "/images/laser-co2.webp",
    alt: "Aplicación de láser CO2 en el rostro con gafas de protección",
    foco: "45% 50%",
  },
  {
    slug: "pdrn",
    zona: "rostro",
    titulo: "PDRN",
    resumen: "Bioestimulación con ADN de salmón para una piel más firme y luminosa.",
    descripcion:
      "El PDRN es un compuesto obtenido del ADN de salmón. Se aplica con microagujas para que llegue a las capas de la piel donde se busca estimular la regeneración.",
    usos: ["Piel apagada o fina", "Pérdida de firmeza", "Primeras arrugas"],
    esperar: "Tras la sesión puede haber enrojecimiento y pequeños puntos durante uno o dos días. Evita maquillaje y sol en ese tiempo.",
    avisar: "Avísanos si eres alérgica al pescado, estás embarazada o en lactancia, o tomas anticoagulantes.",
    imagen: "/images/pdrn.webp",
    alt: "Dispositivo de microagujas sobre la mejilla durante una sesión de PDRN",
    foco: "40% 45%",
  },
  {
    slug: "lipo-hd-no-aspirativa",
    zona: "cuerpo",
    titulo: "Lipo HD",
    firma: "no aspirativa",
    resumen: "Protocolo de contorno corporal sin cirugía ni aspiración de grasa.",
    descripcion:
      "Combina aparatología para trabajar medidas y definición por zonas. No es una liposucción: no hay incisiones, anestesia ni aspiración de grasa.",
    usos: ["Definir la cintura y el abdomen", "Trabajar medidas por zonas", "Complementar alimentación y ejercicio"],
    esperar: "Se realiza por sesiones. El resultado depende de tu punto de partida y de tus hábitos, y se conversa contigo en la evaluación.",
    avisar: "Avísanos si estás embarazada, usas marcapasos o tienes hernias o enfermedades del hígado o los riñones.",
    imagen: "/images/lipo-hd.webp",
    alt: "Mujer con vestido de fiesta dorado y las manos en la cintura",
    foco: "50% 20%",
  },
  {
    slug: "hifu-25d-corporal",
    zona: "cuerpo",
    titulo: "HIFU 25D",
    firma: "corporal",
    resumen: "Ultrasonido focalizado para grasa localizada y firmeza.",
    descripcion:
      "La misma tecnología del HIFU facial, con cabezales de mayor profundidad para el cuerpo. También se usa para la flacidez que queda después de bajar de peso.",
    usos: ["Grasa localizada", "Firmeza y elasticidad de la piel", "Remodelar la silueta"],
    esperar: "Puedes sentir calor y algo de sensibilidad en la zona durante unos días. Los cambios son graduales.",
    avisar: "Avísanos si estás embarazada, tienes implantes metálicos, marcapasos o hernias en la zona.",
    imagen: "/images/hifu-25d-corporal.webp",
    alt: "Mujer con vestido corto plateado posando con una mano en la cintura",
    foco: "50% 15%",
  },
  {
    slug: "criolipolisis",
    zona: "cuerpo",
    titulo: "Crio",
    firma: "lipólisis",
    resumen: "Frío controlado para reducir grasa localizada.",
    descripcion:
      "Un aplicador enfría de forma controlada el pliegue de grasa. Las células de grasa son sensibles al frío y el cuerpo las elimina poco a poco.",
    usos: ["Abdomen y flancos", "Zonas de grasa que no ceden con ejercicio", "Contorno corporal sin cirugía"],
    esperar: "Es normal sentir la zona adormecida, rosada o sensible unos días. El cambio se aprecia a partir de las semanas siguientes.",
    avisar: "Avísanos si tienes crioglobulinemia, urticaria por frío, problemas de circulación, hernias o si estás embarazada.",
    imagen: "/images/criolipolisis.webp",
    alt: "Mujer con vestido de fiesta fucsia y el cabello recogido",
    foco: "50% 10%",
  },
  {
    slug: "ems-zero",
    zona: "cuerpo",
    titulo: "EMS Zero",
    firma: "ultra",
    resumen: "Estimulación electromagnética para tonificar glúteos y abdomen.",
    descripcion:
      "Pulsos electromagnéticos producen contracciones musculares intensas mientras estás recostada. Se usa para fortalecer y dar volumen al músculo.",
    usos: ["Tonificar y dar forma a los glúteos", "Fortalecer el abdomen", "Debilidad muscular después de bajar de peso"],
    esperar: "Se siente como un entrenamiento exigente. Puedes tener dolor muscular al día siguiente.",
    avisar: "No se realiza si usas marcapasos o implantes electrónicos. Avísanos si tienes DIU de cobre, prótesis metálicas, epilepsia o si estás embarazada.",
    imagen: "/images/ems-zero.webp",
    alt: "Mujer de cabello largo con vestido blanco, vista de espaldas",
    foco: "60% 5%",
  },
  {
    slug: "rehabilitacion-posparto",
    zona: "mujer",
    titulo: "Rehabilitación",
    firma: "posparto",
    resumen: "Evaluación y plan personalizado para recuperar tu abdomen después del parto.",
    descripcion:
      "Cada mamá evoluciona de manera diferente. Primero evaluamos tu musculatura, tu piel y tu cicatriz si la hay. Con eso armamos un plan para ti.",
    usos: ["Fortalecer la musculatura abdominal", "Flacidez de la piel", "Estrías", "Cuidado de la cicatriz de cesárea"],
    esperar: "Tras un parto natural puede iniciarse a los 10 días. En caso de cesárea, una vez retirados los puntos. Siempre con el visto bueno de tu ginecólogo.",
    avisar: "Avísanos si tienes fiebre, sangrado, dolor intenso o molestias en la herida, y consulta antes con tu médico.",
    imagen: "/images/rehabilitacion-posparto.webp",
    alt: "Abdomen de una mujer después del embarazo",
    foco: "60% 75%",
  },
  {
    slug: "hifu-7d-intimo",
    zona: "mujer",
    titulo: "HIFU 7D",
    firma: "íntimo",
    resumen: "Cuidado de la zona íntima en un espacio privado y respetuoso.",
    descripcion:
      "Ultrasonido focalizado aplicado con un cabezal específico para la zona íntima. Antes de decidir, conversamos sobre lo que te preocupa y si este tratamiento es para ti.",
    usos: ["Pérdida de firmeza en la zona íntima", "Cambios después del parto", "Cambios propios de la edad"],
    esperar: "Se realiza en privado, con material de uso individual. Recibirás indicaciones de cuidado para los días siguientes.",
    avisar: "Necesitas un control ginecológico reciente. No se realiza durante el embarazo ni si hay infecciones, sangrado o lesiones sin diagnóstico.",
    imagen: "/images/hifu-7d-intimo.webp",
    alt: "Manos que enmarcan una orquídea rosada",
    foco: "50% 60%",
  },
];

export const nombreCompleto = (t: Tratamiento) =>
  t.slug === "criolipolisis" ? "Criolipólisis" : t.slug === "hidrafacial" ? "Hidrafacial" : [t.titulo, t.firma].filter(Boolean).join(" ");

export const porZona = (zona: Zona) => tratamientos.filter((t) => t.zona === zona);

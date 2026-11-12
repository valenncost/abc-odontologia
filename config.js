/*
  ============================================================
  ABC Odontología · DATOS Y TEXTOS DE LA WEB
  ============================================================
  Todo lo que se puede cambiar sin tocar el diseño está acá:
  doctor, contacto, horarios, WhatsApp, Google, implantes,
  tratamientos, fotos, reseñas y preguntas.

  - Cambiá lo que está entre comillas y guardá.
  - Ojo: no borres las comas ni las llaves { } [ ].
  - Lo que dice "A CONFIRMAR" hay que preguntarlo.
  - Logo, fotos y tratamientos salen de su web actual (drbarletta.com.ar).
  ============================================================
*/
window.CONFIG = {

  /* ---------- EL DOCTOR ----------
     El nombre completo va en su sección; en la portada, el corto. */
  doctor: {
    nombre: "Dr. Aarón Barletta Cantarelli",
    nombreCorto: "Dr. Aarón Barletta"
  },

  /* ---------- CONTACTO ---------- */
  contacto: {
    direccion: "Gral. Urquiza 418",
    ciudad: "Bahía Blanca",
    whatsapp: "5492914442789",                 // sin + ni espacios
    telefonoVisible: "+54 9 291 444-2789",
    instagram: "abcodontologiaok",
    // Mensaje del botón flotante y de "Pedí tu turno"
    mensajeTurno: "Hola! Quiero pedir un turno",
    // Mensaje del botón "Evaluar mi caso por WhatsApp" (sección Implantes)
    mensajeImplantes: "Hola! Quiero evaluar mi caso de implantes",
    // Mapa y "Cómo llegar": el pin de su ficha de Google (Gral. Urquiza 418)
    mapaEmbed: "https://maps.google.com/maps?q=ABC%20Odontolog%C3%ADa%2C%20Gral.%20Urquiza%20418%2C%20Bah%C3%ADa%20Blanca&z=16&output=embed",
    comoLlegar: "https://www.google.com/maps/dir/?api=1&destination=-38.7064475,-62.2600856"
  },

  /* ---------- HORARIOS ----------
     "texto" es lo que se ve. "abre" son las horas (24 hs) que usa el cartel
     "Abierto ahora / Cerrado ahora", con la hora de Argentina.
     Para cerrar un día: abre: [] */
  horarios: [
    { dia: "Lunes",     texto: "15 a 19 hs", abre: [[15, 19]] },
    { dia: "Martes",    texto: "10 a 15 hs", abre: [[10, 15]] },
    { dia: "Miércoles", texto: "10 a 15 hs", abre: [[10, 15]] },
    { dia: "Jueves",    texto: "15 a 19 hs", abre: [[15, 19]] },
    { dia: "Viernes",   texto: "10 a 15 hs", abre: [[10, 15]] },
    { dia: "Sábado",    texto: "Cerrado",    abre: [] },
    { dia: "Domingo",   texto: "Cerrado",    abre: [] }
  ],

  /* ---------- GOOGLE ----------
     Su ficha de Google Maps. Puntaje y cantidad se actualizan a mano. */
  google: {
    puntaje: "4,4",
    opiniones: 60,
    link: "https://maps.google.com/?cid=10323431699160159730"
  },

  /* ---------- IMPLANTES (la sección estrella) ----------
     icono: "una", "varias" o "completa" (dibujos en index.html).
     foto: una de las del consultorio (img/<foto>-480.webp). */
  implantes: [
    { titulo: "Una pieza", subtitulo: "Implante unitario", icono: "una", foto: "box-ventana",
      texto: "Para quien perdió un diente y quiere reponerlo con una pieza fija, sin tocar los dientes de al lado." },
    { titulo: "Varias piezas", subtitulo: "Implantes y puente fijo", icono: "varias", foto: "equipo",
      texto: "Para quien le faltan varios dientes y quiere volver a masticar firme, con una solución fija." },
    { titulo: "Rehabilitación completa", subtitulo: "Toda la boca", icono: "completa", foto: "sillon",
      texto: "Para quien le faltan todas o casi todas las piezas, o usa una prótesis que se mueve, y quiere recuperar su sonrisa." }
  ],
  // "Cómo es el tratamiento": sin plazos ni porcentajes
  pasos: [
    { titulo: "Consulta y evaluación de tu caso", texto: "Revisamos tu boca, vemos qué necesitás y te explicamos las opciones." },
    { titulo: "Plan de tratamiento y presupuesto", texto: "Te contamos qué vamos a hacer y cuánto sale, antes de empezar." },
    { titulo: "Colocación del implante", texto: "Con anestesia local y con calma. Te decimos cómo cuidarte los días siguientes." },
    { titulo: "Corona definitiva y controles", texto: "Colocamos la pieza final y te seguimos con controles para que dure." }
  ],
  preguntasImplantes: [
    { p: "¿Duele?", r: "No. Se hace con anestesia local y con calma, explicándote cada paso.", cita: "ni un dolor", autor: "Lucas Barroso, reseña de Google" },
    { p: "¿Cuánto tarda?", r: "Depende de cada caso: de cuántas piezas son y de cómo está el hueso. En la consulta te explicamos los tiempos de tu tratamiento." },
    { p: "¿Cuánto sale?", r: "Depende de cada caso. Lo evaluamos en la consulta y te pasamos el presupuesto antes de empezar." }
  ],

  /* ---------- OTROS TRATAMIENTOS ----------
     "consulta" es lo que dice el mensaje de WhatsApp al tocar "Consultar". */
  tratamientos: [
    { titulo: "Prótesis", texto: "Coronas y prótesis para reponer piezas: de zirconio o porcelana pura hechas con tecnología CAD-CAM, o de metalcerámica.", consulta: "prótesis" },
    { titulo: "Cirugía", texto: "Extracciones y cirugías de la boca, con anestesia y explicándote cada paso antes de empezar.", consulta: "una cirugía" },
    { titulo: "Ortodoncia", texto: "Corrige dientes torcidos y problemas de mordida para lograr una sonrisa prolija, cómoda y estable.", consulta: "ortodoncia" },
    { titulo: "Endodoncia", texto: "El tratamiento de conducto: se limpia y se sella el interior del diente para salvarlo y sacarte el dolor.", consulta: "una endodoncia" },
    { titulo: "Blanqueamiento", texto: "Aclara las manchas que dejan el café, el mate, el vino, el cigarrillo o el paso de los años.", consulta: "un blanqueamiento" },
    { titulo: "Estética dental", texto: "Mejora la forma, el color y la armonía de tus dientes para que te guste cómo te ves al sonreír.", consulta: "estética dental" },
    { titulo: "Odontopediatría", texto: "Atención para chicos, con paciencia y sin apuro, para que su primera visita al dentista sea un buen recuerdo.", consulta: "odontopediatría" }
  ],

  /* ---------- EL CONSULTORIO ----------
     Las fotos de su web (eran 16, pero son 8 repetidas). Cada una en 480 y 768 px. */
  fotos: [
    { nombre: "recepcion", alt: "Recepción con el logo de ABC en la pared de madera" },
    { nombre: "box-ventana", alt: "Sillón odontológico junto a la ventana" },
    { nombre: "mostrador", alt: "Mostrador negro de la recepción y ventana al jardín" },
    { nombre: "box-madera", alt: "Consultorio con muebles de madera clara" },
    { nombre: "pasillo", alt: "Bacha de mármol y espejo redondo en el pasillo" },
    { nombre: "equipo", alt: "Equipo odontológico con luz natural" },
    { nombre: "box-recepcion", alt: "Consultorio con vista a la recepción" },
    { nombre: "sillon", alt: "Sillón y muebles de madera del consultorio" }
  ],

  /* ---------- RESEÑAS ----------
     Reales, de su ficha de Google, tal cual. "hace" se actualiza a mano. */
  resenas: [
    { nombre: "Lucas Barroso", hace: "Hace 2 meses", texto: "Excelente atención del Dr, ni un dolor y siempre disponible para atender alguna urgencia después de hora, lo recomiendo" },
    { nombre: "Matias Petroccello", hace: "Hace 3 años", texto: "Me atendió sin turno, de urgencia porque estaba de viaje, me solucionó el inconveniente y me explicó con mucha claridad cómo seguir el tema. Muy copado. El consultorio está impecable." },
    { nombre: "Ines Claverie", hace: "Hace 2 meses", texto: "Excelente profesional, muy atento y cuidadoso. Transmite confianza y se nota su experiencia. ¡Súper recomendable!" },
    { nombre: "Mariano Lindor Burgos", hace: "Hace 2 meses", texto: "Tremenda atención y servicio. Todo de primera, tanto la secretaria como el Dr. Barletta." },
    { nombre: "Gonzalo Bostal", hace: "Hace 2 meses", texto: "¡Impecable tanto el dentista como la secretaria! Muy buena predisposición al atender y el dentista muy bueno con su mano y los consejos. ¡Recomiendo!" },
    { nombre: "Celina Burgos", hace: "Hace un año", texto: "Excelente atención del profesional, claro y seguro en los tratamientos como en la explicación. Cuentan con los equipos necesarios, el lugar es cálido, muy bien cuidado y limpio. La secretaria muy atenta. Recomiendo" },
    { nombre: "Hermano mio Tattoo", hace: "Hace 2 meses", texto: "10/10 hermoso lugar y excelente atención! Muchas gracias Aarón por tantos años de atención!" },
    { nombre: "Daniel Ameri", hace: "Hace 4 meses", texto: "Muy buen profesional y una secretaria amorosa" }
  ],

  /* ---------- PREGUNTAS FRECUENTES ---------- */
  preguntas: [
    { p: "¿Atienden urgencias?", r: "Sí, incluso sin turno. Escribinos por WhatsApp y te decimos cuándo venir." },
    { p: "¿Hacen factura para la obra social?", r: "Sí. Te damos factura para que pidas el reintegro a tu obra social." },
    { p: "¿Cómo puedo pagar?", r: "En efectivo o por transferencia." },
    { p: "¿Cómo saco turno?", r: "Por WhatsApp, al +54 9 291 444-2789. Contanos qué necesitás y te pasamos los días disponibles." }
  ]
};

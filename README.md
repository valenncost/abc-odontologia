# ABC Odontología · landing (DEMO)

Demo para mostrarle al dueño de ABC Odontología (Dr. Aarón Barletta Cantarelli, Gral. Urquiza 418, Bahía Blanca) como propuesta. El código está en `sitios/abc-odontologia`. Pensada para la gente que entra desde el anuncio de Google en el celular: la portada dice qué hacen, su lema ("Odontología de excelencia, pensada en vos"), "Atendemos urgencias", el botón "Pedí tu turno por WhatsApp" y si está abierto o cerrado ahora, todo a la vista sin bajar.

Secciones: portada · barra de confianza · **Implantes** (la estrella: qué es un implante, tres opciones con ícono y foto, "Cómo es el tratamiento" en 4 pasos, preguntas de implantes y "Evaluar mi caso por WhatsApp") · más tratamientos · el doctor · el consultorio · opiniones · preguntas frecuentes · contacto con horarios y mapa.

- **No aparece en Google**: `<meta name="robots" content="noindex,nofollow">`, `robots.txt` con `Disallow: /` y el encabezado `X-Robots-Tag` en `_headers` (y `vercel.json`).
- **WhatsApp de verdad**: todos los botones abren el chat al 291 444-2789. El flotante y "Pedí tu turno" con "Hola! Quiero pedir un turno"; "Evaluar mi caso por WhatsApp" con "Hola! Quiero evaluar mi caso de implantes"; cada tratamiento con su propio mensaje ("Hola! Quiero consultar por un implante unitario", etc.). En su web actual ningún botón de "TURNOS" andaba (llevaban a `#`).
- **Abierto ahora / Cerrado ahora**: debajo del botón de la portada y al lado del de contacto, con la hora de Argentina (UTC-3) y los horarios de `config.js` → `horarios` (ej. "Cerrado ahora · abre mañana a las 15 hs"). En la lista de horarios se marca el día de hoy.
- **Liviana**: al abrir en el celu baja unos 160 KB (las dos letras, logo, foto de portada, CSS y JS). Las demás fotos se bajan al llegar a ellas. Fotos en webp a 480 y 768 px; las letras van en el sitio, sin Google Fonts.

## Publicada en Cloudflare: https://abc-odontologia.costanzovalentino09.workers.dev

Worker `abc-odontologia` (Cloudflare Workers, como las otras webs), conectado al repo `valenncost/cono` desde el 28/10/2026: se publica sola con cada push a `main` (tarda unos minutos). El `name` de `wrangler.jsonc` tiene que ser igual al del Worker. `.assetsignore` evita que se publiquen `.wrangler/` (datos de la cuenta), `wrangler.jsonc` y `vercel.json`.

## Cómo se ve

Doble clic en `sitios/abc-odontologia/index.html` alcanza (el mapa necesita internet). Capturas en `referencias/`.

## Identidad

La estética del consultorio (pedido del 28/10/2026): madera clara, beige y blanco, detalles en el verde de sus plantas. Cálido, no de clínica.

- **Colores**: beige `#F3ECE1`, blanco cálido `#FBF8F3`, madera `#C29A6B`, verde planta `#3F6645` (botones) y `#2E4F33`, tinta cálida `#2A2520` (el mostrador negro). Todos con contraste suficiente para leer.
- **Letras**: Cormorant (serif) en los títulos, Figtree (sans) en los textos.
- **Logo**: el suyo, en tinta (`img/logo-abc-oscuro-*.webp`) sobre los fondos claros; el blanco original queda en `img/logo-abc-*.webp`.

## De dónde salió cada cosa

Todo de su web actual, **drbarletta.com.ar** (WordPress con Elementor), bajado el 28/10/2026:

- **Logo**: `Logo-aaron-blanco.png` (el ABC con el diente, en blanco), recortado y pasado a webp. La versión en tinta es el mismo dibujo, recoloreado.
- **Ícono de la pestaña**: el diente turquesa de su web (`cropped-icon-1`).
- **Fotos del consultorio**: su galería dice tener 16, pero **son 8 fotos repetidas** (idénticas, archivo por archivo: `1.jpeg` = `1-1.jpeg`, etc.). Se usan las 8, a 768 px (es el tamaño más grande que tienen). Tres tienen el logo a la vista y son las que van cambiando en la portada.
- **Tratamientos**: los de su web, reescritos (tenían textos repetidos, los tres implantes con el mismo título "Implante unitario", Prótesis con el texto de Implantes y errores de tildes). Implantes es su propia sección: una pieza, varias piezas y rehabilitación completa. Las fotos de las tarjetas son del consultorio (no hay fotos de casos). Los pasos y las preguntas no prometen plazos, precios ni porcentajes.
- **Doctor**: Dr. Aarón Barletta Cantarelli (en la portada, "Dr. Aarón Barletta"). Los 4 chips son lo que más repiten sus reseñas de Google; la cita es de Ines Claverie (su reseña, recortada) y la de "¿Duele?" ("ni un dolor") de Lucas Barroso.
- **Reseñas**: 8 reales de su ficha de Google, tal cual (con sus errores). Cada tarjeta: inicial en un círculo de color, nombre, 5 estrellas, "Hace…" y "Reseña de Google". En el celu se deslizan (se ve una y media); en la compu van en 2 filas de 4, todas de la misma altura, con "Ver más" si el texto no entra.
- **Google**: 4,4 con 60 opiniones. Ficha: https://maps.google.com/?cid=10323431699160159730 (pin en -38.7064475, -62.2600856). Se actualiza a mano en `config.js` → `google`.

## Qué cambiar en `config.js`

Doctor (nombre completo y corto), contacto, WhatsApp, mensajes, horarios, Google, implantes (opciones, pasos y preguntas), tratamientos (con el mensaje de WhatsApp de cada uno), fotos, reseñas y preguntas. Lo marcado `A CONFIRMAR` hay que preguntarlo.

## Pendiente (A CONFIRMAR)

1. **Foto del Dr. Aarón Barletta Cantarelli**: hoy hay una foto del consultorio con un cartel "Foto del Dr. …" (en `index.html`, sección `doctor`: cambiar el `src` y sacar el `figcaption.doctor__cartel`).
2. **Título, universidad, matrícula y años de experiencia**: no se inventaron. Hay un lugar comentado en `index.html`, sección `doctor`, para agregarlos.
3. **Fotos en mejor calidad**: las de su web son de 768 px; en la compu la de la portada se ve algo blanda. Si tienen los originales del celular, mejor.
4. **Su galería repite las 8 fotos**: avisarles.
5. **"Hace 2 meses"** de las reseñas: se van quedando viejos; actualizar a mano o sacar.

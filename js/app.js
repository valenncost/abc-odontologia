/* =========================================================
   ABC Odontología · app.js
   Llena la página con config.js (doctor, implantes, pasos,
   tratamientos, galería, reseñas, preguntas, horarios) y maneja:
   links de WhatsApp, "Abierto ahora / Cerrado ahora", "Ver más"
   de las reseñas, visor de fotos, la foto de la portada que
   cambia sola y las entradas al bajar.
   ========================================================= */
(function () {
  "use strict";

  const C = window.CONFIG;
  const ct = C.contacto;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const quieto = window.matchMedia("(prefers-reduced-motion: reduce)");

  // wa.me con el mensaje armado (los ! y espacios quedan como en el link pedido)
  const waLink = (texto) => "https://wa.me/" + String(ct.whatsapp).replace(/\D/g, "") + (texto ? "?text=" + encodeURIComponent(texto) : "");

  /* ---------------------------------------------- WhatsApp, doctor y contacto */
  $$("[data-wa]").forEach((a) => { a.href = waLink(ct.mensajeTurno); });
  $$("[data-wa-implantes]").forEach((a) => { a.href = waLink(ct.mensajeImplantes); });
  $$("[data-doctor]").forEach((el) => { const n = C.doctor[el.dataset.doctor === "corto" ? "nombreCorto" : "nombre"]; if (n) el.textContent = n; });
  const mapa = $("#mapa"); if (mapa && ct.mapaEmbed) mapa.src = ct.mapaEmbed;
  const llegar = $("#como-llegar"); if (llegar && ct.comoLlegar) llegar.href = ct.comoLlegar;
  const linkGoogle = $("#link-google"); if (linkGoogle) linkGoogle.href = C.google.link;

  /* ---------------------------------------------- implantes */
  $("#opciones-implantes").innerHTML = C.implantes.map((o) =>
    `<li class="opcion aparece">` +
    `<img class="opcion__foto" src="img/${esc(o.foto)}-480.webp" srcset="img/${esc(o.foto)}-480.webp 480w, img/${esc(o.foto)}-768.webp 768w" sizes="(min-width: 700px) 32vw, 100vw" alt="" width="768" height="1024" loading="lazy" decoding="async">` +
    `<div class="opcion__cuerpo"><span class="opcion__icono" aria-hidden="true"><svg><use href="#i-${esc(o.icono)}"/></svg></span>` +
    `<h3>${esc(o.titulo)}</h3><p class="opcion__sub">${esc(o.subtitulo)}</p><p class="opcion__texto">${esc(o.texto)}</p></div></li>`
  ).join("");
  $("#pasos").innerHTML = C.pasos.map((p) => `<li class="aparece"><h4>${esc(p.titulo)}</h4><p>${esc(p.texto)}</p></li>`).join("");

  // Acordeón: pregunta, respuesta y (si hay) la cita real de un paciente
  const pregunta = (q) =>
    `<details class="aparece"><summary>${esc(q.p)}</summary><p>${esc(q.r)}</p>` +
    (q.cita ? `<figure class="cita-corta"><blockquote>“${esc(q.cita)}”</blockquote><figcaption><svg aria-hidden="true"><use href="#i-google"/></svg>${esc(q.autor)}</figcaption></figure>` : "") +
    `</details>`;
  $("#preguntas-implantes").innerHTML = C.preguntasImplantes.map(pregunta).join("");

  /* ---------------------------------------------- otros tratamientos */
  // Cada uno con su link de WhatsApp: "Hola! Quiero consultar por ortodoncia"
  $("#lista-tratamientos").innerHTML = C.tratamientos.map((t) =>
    `<li class="aparece"><h3>${esc(t.titulo)}</h3><p>${esc(t.texto)}</p>` +
    `<a class="consultar" href="${esc(waLink("Hola! Quiero consultar por " + t.consulta))}">Consultar por WhatsApp<span aria-hidden="true">→</span></a></li>`
  ).join("");

  /* ---------------------------------------------- galería */
  const fotos = C.fotos;
  const src = (f, w) => `img/${f.nombre}-${w}.webp`;
  $("#galeria").innerHTML = fotos.map((f, i) =>
    `<button class="galeria__foto aparece" type="button" data-foto="${i}" aria-label="Ver grande: ${esc(f.alt)}">` +
    `<img src="${src(f, 480)}" srcset="${src(f, 480)} 480w, ${src(f, 768)} 768w" sizes="(min-width: 900px) 30vw, 50vw" alt="${esc(f.alt)}" width="768" height="1024" loading="lazy" decoding="async"></button>`
  ).join("");

  // Visor: foto grande con anterior / siguiente (flechas del teclado y deslizar)
  const visor = $("#visor"), visorImg = $("#visor-img");
  let actual = 0;
  function mostrar(i) {
    actual = (i + fotos.length) % fotos.length;
    visorImg.src = src(fotos[actual], 768);
    visorImg.alt = fotos[actual].alt;
  }
  if (visor && typeof visor.showModal === "function") {
    $("#galeria").addEventListener("click", (e) => {
      const b = e.target.closest("[data-foto]"); if (!b) return;
      mostrar(+b.dataset.foto); visor.showModal();
    });
    visor.addEventListener("click", (e) => {
      const b = e.target.closest("[data-visor]");
      if (b) { b.dataset.visor === "cerrar" ? visor.close() : mostrar(actual + +b.dataset.visor); return; }
      if (e.target === visor) visor.close();   // tocar afuera de la foto
    });
    visor.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") mostrar(actual + 1);
      if (e.key === "ArrowLeft") mostrar(actual - 1);
    });
    let x0 = null;
    visor.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    visor.addEventListener("touchend", (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) mostrar(actual + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------------------------------------------- reseñas */
  // Colores de los avatares (como los de Google), uno por reseña
  const colores = ["#1A73E8", "#00897B", "#C2185B", "#5E35B1", "#E8710A", "#0B8043", "#D93025", "#3949AB"];
  const estrellas = '<span class="resena__estrellas" role="img" aria-label="5 de 5 estrellas">' +
    '<svg aria-hidden="true"><use href="#i-estrella"/></svg>'.repeat(5) + "</span>";
  $("#resenas").innerHTML = C.resenas.map((r, i) =>
    `<li class="resena">` +
    `<div class="resena__cabeza"><span class="resena__avatar" style="background:${colores[i % colores.length]}" aria-hidden="true">${esc(r.nombre.trim()[0])}</span>` +
    `<div><p class="resena__nombre">${esc(r.nombre)}</p><p class="resena__hace">${esc(r.hace)}</p></div></div>` +
    estrellas +
    `<p class="resena__texto" id="resena-${i}">${esc(r.texto)}</p>` +
    `<button class="resena__mas" type="button" aria-expanded="false" aria-controls="resena-${i}" hidden>Ver más</button>` +
    `<p class="resena__fuente"><svg aria-hidden="true"><use href="#i-google"/></svg>Reseña de Google</p></li>`
  ).join("");

  // "Ver más" solo si el texto no entra en las líneas de la tarjeta
  function revisarLargos() {
    $$(".resena").forEach((li) => {
      const p = $(".resena__texto", li), b = $(".resena__mas", li);
      if (b.getAttribute("aria-expanded") === "true") return;
      b.hidden = p.scrollHeight <= p.clientHeight + 2;
    });
  }
  $("#resenas").addEventListener("click", (e) => {
    const b = e.target.closest(".resena__mas"); if (!b) return;
    const abierta = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", abierta);
    b.closest(".resena").classList.toggle("abierta", abierta);
    b.textContent = abierta ? "Ver menos" : "Ver más";
  });
  revisarLargos();
  if (document.fonts) document.fonts.ready.then(revisarLargos);
  let espera; window.addEventListener("resize", () => { clearTimeout(espera); espera = setTimeout(revisarLargos, 150); });

  /* ---------------------------------------------- preguntas */
  $("#lista-preguntas").innerHTML = C.preguntas.map(pregunta).join("");

  /* ---------------------------------------------- horarios y "Abierto ahora" */
  // Hora de Argentina: UTC-3 todo el año (no hay horario de verano desde 2009).
  const H = C.horarios;   // 0 = lunes … 6 = domingo
  function ahoraArgentina() {
    const d = new Date(Date.now() - 3 * 3600 * 1000);
    return { dia: (d.getUTCDay() + 6) % 7, hora: d.getUTCHours() + d.getUTCMinutes() / 60 };
  }
  // Lista de horarios: los días cerrados seguidos van juntos ("Sábado y domingo")
  function pintarHorarios(hoy) {
    const grupos = [];
    H.forEach((h, i) => {
      const ult = grupos[grupos.length - 1];
      if (ult && !h.abre.length && !H[i - 1].abre.length) ult.dias.push(i);
      else grupos.push({ dias: [i], texto: h.texto });
    });
    $("#horarios").innerHTML = grupos.map((g) => {
      const nombre = g.dias.map((i, k) => k ? H[i].dia.toLowerCase() : H[i].dia).join(" y ");
      return `<li${g.dias.includes(hoy) ? ' class="hoy"' : ""}><span>${esc(nombre)}</span><span>${esc(g.texto)}</span></li>`;
    }).join("");
  }
  const hs = (n) => (n % 1 ? Math.floor(n) + ":" + String(Math.round((n % 1) * 60)).padStart(2, "0") : n) + " hs";
  function estadoAhora() {
    const { dia, hora } = ahoraArgentina();
    const tramo = H[dia].abre.find(([a, b]) => hora >= a && hora < b);
    if (tramo) return { abierto: true, texto: "Abierto ahora · hasta las " + hs(tramo[1]) };
    for (let k = 0; k < 8; k++) {
      const d = (dia + k) % 7;
      const prox = H[d].abre.find(([a]) => k > 0 || a > hora);
      if (prox) {
        const cuando = k === 0 ? "hoy" : k === 1 ? "mañana" : "el " + H[d].dia.toLowerCase();
        return { abierto: false, texto: "Cerrado ahora · abre " + cuando + " a las " + hs(prox[0]) };
      }
    }
    return { abierto: false, texto: "Cerrado ahora" };
  }
  function actualizarEstado() {
    const e = estadoAhora();
    $$("[data-estado]").forEach((el) => { el.textContent = e.texto; el.classList.toggle("abierto", e.abierto); el.hidden = false; });
    pintarHorarios(ahoraArgentina().dia);
  }
  actualizarEstado();
  setInterval(actualizarEstado, 60 * 1000);

  /* ---------------------------------------------- portada: la foto cambia sola */
  // Tres fotos con el logo de ABC a la vista. Se cargan después de la página; con movimiento reducido, queda la primera.
  const portada = $("[data-portada]");
  if (portada && !quieto.matches) {
    window.addEventListener("load", () => {
      const nombres = ["recepcion", "mostrador", "box-recepcion"];
      const marco = portada.parentElement;
      const capas = nombres.slice(1).map((n) => {
        const img = portada.cloneNode();
        img.removeAttribute("data-portada"); img.removeAttribute("fetchpriority");
        img.srcset = `img/${n}-480.webp 480w, img/${n}-768.webp 768w`; img.src = `img/${n}-768.webp`;
        img.alt = ""; img.className = "portada__capa"; img.setAttribute("aria-hidden", "true");
        marco.insertBefore(img, portada.nextSibling);
        return img;
      });
      let i = 0;
      setInterval(() => {
        if (document.hidden) return;
        i = (i + 1) % nombres.length;
        capas.forEach((c, k) => c.classList.toggle("visible", k === i - 1));
      }, 6000);
    });
  }

  /* ---------------------------------------------- entradas al bajar */
  // Si el script falla, todo se ve igual (las entradas solo actúan con html.anima)
  const aparecen = $$(".aparece");
  if ("IntersectionObserver" in window && !quieto.matches) {
    document.documentElement.classList.add("anima");
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (!en.isIntersecting) return;
        const hermanos = $$(".aparece", en.target.parentElement).filter((el) => el.parentElement === en.target.parentElement && !el.classList.contains("visto"));
        en.target.style.transitionDelay = Math.min(hermanos.indexOf(en.target), 5) * 70 + "ms";
        en.target.classList.add("visto");
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    aparecen.forEach((el) => io.observe(el));
  } else {
    aparecen.forEach((el) => el.classList.add("visto"));
  }
})();

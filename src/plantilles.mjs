// L'HTML de les pàgines: capçalera i peu comuns (pagina), la pàgina d'inici i la d'excursions.

// Comptador de visites (balcoemporda.goatcounter.com), compartit per les tres webs: per això el camí inclou el domini.
// No fa servir galetes i no compta les visites a localhost.
const comptador = `<script>window.goatcounter = { path: () => location.host + location.pathname.replace(/index\\.html$/, "") };</script>
<script data-goatcounter="https://balcoemporda.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>`;

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// "2024-09-22" → "diumenge, 22 de setembre de 2024" (a migdia, perquè el fus horari no canviï el dia)
const dataLlarga = (iso) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("ca", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Madrid" });
const diaMes = (iso) => {
  const d = new Date(`${iso}T12:00:00`);
  return {
    dia: d.toLocaleDateString("ca", { day: "numeric", timeZone: "Europe/Madrid" }),
    mes: d.toLocaleDateString("ca", { month: "short", timeZone: "Europe/Madrid" }).replace(".", ""),
    any: d.getFullYear(),
  };
};
const paragrafs = (d) => (Array.isArray(d) ? d : [d]);

export function pagina({ titol, descripcio, cos, inici = false, actual = "excursions" }) {
  // A la pàgina d'inici, els enllaços del menú són àncores; a les altres, porten a l'inici
  const a = inici ? "" : "index.html";
  return `<!DOCTYPE html>
<html lang="ca">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titol)}</title>
<meta name="description" content="${esc(descripcio)}">
<meta property="og:title" content="${esc(titol)}">
<meta property="og:description" content="${esc(descripcio)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ca_ES">
<meta property="og:image" content="https://balcoemporda.cat/img/compartir.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#006ba3">
<link rel="icon" href="img/logo-aebe.png" type="image/png">
<link rel="stylesheet" href="css/site.css">
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"SportsOrganization","name":"Associació Excursionista Balcó de l'Empordà","sport":"Excursionisme","email":"aebalcoemporda@gmail.com","address":{"@type":"PostalAddress","addressLocality":"Palau-saverdera","addressRegion":"Girona","addressCountry":"ES"},"sameAs":["https://www.instagram.com/balcodelemporda_associacio/","https://www.facebook.com/Assoc.ExcursionistaBalcoEmporda/"]}
</script>
${comptador}
</head>
<body class="flex min-h-screen flex-col bg-pedra text-roca-950 antialiased">
<a href="#contingut" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2">Salta al contingut</a>

<header class="sticky top-0 z-40 border-b border-cel-100 bg-white/90 backdrop-blur">
  <div class="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
    <a href="index.html" class="flex items-center gap-3">
      <img src="img/logo-aebe.png" alt="" class="size-11">
      <span class="font-display text-base font-bold leading-tight text-roca-900 sm:text-lg">Balcó de l'Empordà</span>
    </a>
    <nav class="ml-auto flex items-center gap-1 text-sm font-medium" aria-label="Principal">
      <a href="${a}#qui-som" class="hidden rounded-md px-3 py-2 text-roca-800 hover:bg-cel-50 md:block">Qui som</a>
      <a href="${a}#activitats" class="hidden rounded-md px-3 py-2 text-roca-800 hover:bg-cel-50 sm:block">Activitats</a>
      <a href="excursions.html" class="rounded-md px-3 py-2 ${inici || actual !== "excursions" ? "text-roca-800 hover:bg-cel-50" : "bg-cel-100 text-roca-900"}">Excursions</a>
      <a href="${a}#contacte" class="rounded-md px-3 py-2 text-roca-800 hover:bg-cel-50">Contacte</a>
    </nav>
  </div>
</header>

<main id="contingut" class="flex-1">
${cos}
</main>

<footer class="mt-20 bg-roca-950 text-roca-100">
  <div class="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center">
    <img src="img/logo-aebe.png" alt="" class="size-16">
    <div class="text-sm">
      <p class="font-display text-lg font-bold text-white">Associació Excursionista Balcó de l'Empordà</p>
      <p class="mt-1 text-roca-300">Palau-saverdera · Inscrita al Registre d'associacions de la Generalitat de Catalunya amb el núm. 67143</p>
    </div>
    <p class="text-sm text-roca-400 sm:ml-auto sm:text-right">© ${new Date().getFullYear()}<span class="mt-1 block text-xs">Comptem les visites de manera anònima, sense galetes.</span></p>
  </div>
</footer>
</body>
</html>
`;
}

// ---- Pàgina d'inici ----
// propera: la propera excursió quan es genera la pàgina (o null). properes: totes les futures, perquè el navegador
// pugui triar la que toca si la pàgina no s'ha tornat a generar després de la data d'una excursió.
export function inici({ propera, properes }) {
  const cos = `
<section class="relative overflow-hidden bg-cel-700 text-white">
  <svg class="absolute inset-x-0 bottom-0 h-40 w-full sm:h-56" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
    <path fill="#d4d0cf" d="M0 220 L0 120 L90 100 L170 112 L260 92 L360 108 L450 96 L560 110 L680 90 L790 104 L900 94 L1010 110 L1120 96 L1240 108 L1340 98 L1440 106 L1440 220 Z"/>
    <path fill="#7dbc87" d="M0 220 L0 140 C 300 128, 700 150, 1000 136 S 1300 128, 1440 138 L1440 220 Z"/>
    <path fill="#ee8a10" d="M0 220 L0 168 C 320 150, 760 186, 1080 164 S 1340 156, 1440 166 L1440 220 Z"/>
    <path fill="#faf8f5" d="M0 220 L0 202 C 360 188, 820 222, 1180 200 S 1380 196, 1440 202 L1440 220 Z"/>
  </svg>
  <div class="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-32 pt-16 sm:pb-40 sm:pt-24 md:grid-cols-[1fr_auto]">
    <div>
      <p class="text-sm font-semibold uppercase tracking-widest text-taronja-200">Palau-saverdera · Alt Empordà</p>
      <h1 class="mt-3 font-display text-4xl font-bold sm:text-6xl">Associació Excursionista Balcó de l'Empordà</h1>
      <p class="mt-5 max-w-2xl text-lg text-cel-50 sm:text-xl">Coneixença del territori i esport a l'entorn natural, des de la serra de Verdera.</p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a href="#activitats" class="rounded-full bg-taronja-600 px-6 py-3 font-semibold text-white shadow hover:bg-taronja-700">Què fem</a>
        <a href="#contacte" class="rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10">Fes-te'n soci</a>
      </div>
    </div>
    <img src="img/logo-aebe.png" alt="Logo de l'Associació Excursionista Balcó de l'Empordà" class="hidden size-56 rounded-full bg-white/95 p-3 shadow-2xl md:block lg:size-64">
  </div>
</section>

<section id="qui-som" class="relative mx-auto -mt-16 max-w-4xl scroll-mt-24 px-4">
  <div class="rounded-2xl bg-white p-8 shadow-sm sm:p-10">
    <h2 class="font-display text-3xl font-bold text-roca-900">Qui som</h2>
    <p class="mt-4 text-lg text-roca-800">L'Associació Excursionista Balcó de l'Empordà és una entitat sense ànim de lucre de Palau-saverdera. Els nostres objectius principals són fomentar la coneixença del territori i la pràctica esportiva i recreativa a l'entorn natural.</p>
    <p class="mt-4 text-roca-800">L'excursionisme és la nostra activitat principal, però som una entitat multiesportiva: senderisme, cursa per muntanya, orientació, bicicleta, escalada... Organitzem les activitats de muntanya del poble i sortides per a tots els nivells, i també volem donar a conèixer i conservar les riqueses naturals, culturals i humanes del nostre entorn.</p>
  </div>
</section>

<!-- Anunci de la cursa: s'amaga sol l'endemà. Per a una altra edició, canvia les imatges, el text alternatiu i la data -->
<section id="anunci-trail" class="mx-auto mt-12 max-w-6xl px-4">
  <a href="https://trail.balcoemporda.cat/" class="block overflow-hidden rounded-2xl shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
    <picture>
      <source media="(max-width: 639px)" srcset="img/banner-trail-2027-mobil.webp" width="950" height="534">
      <img src="img/banner-trail-2027.webp" width="1600" height="534" class="h-auto w-full" alt="Trail Balcó de l'Empordà, a Palau-saverdera el 21 de febrer del 2027: Trail, Exprés, Marxa i Mini. Ves a la web de la cursa">
    </picture>
  </a>
</section>
<script>if (new Date() > new Date("2027-02-21T23:59:59")) document.getElementById("anunci-trail").hidden = true;</script>

<section id="activitats" class="mx-auto mt-20 max-w-6xl scroll-mt-24 px-4">
  <h2 class="font-display text-3xl font-bold text-roca-900">Activitats</h2>
  <div class="mt-8 grid gap-6 md:grid-cols-3">

    <a href="https://trail.balcoemporda.cat/" class="group flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-2 ring-taronja-200 transition hover:-translate-y-0.5 hover:shadow-md">
      <img src="img/logo-cursa.svg" alt="" class="size-20">
      <p class="mt-4 text-xs font-semibold uppercase tracking-wide text-taronja-700">Febrer</p>
      <h3 class="mt-1 font-display text-xl font-bold text-roca-900">Trail Balcó de l'Empordà</h3>
      <p class="mt-2 flex-1 text-roca-800">La nostra cursa de muntanya per la serra de Verdera i Sant Pere de Rodes: Trail, Exprés, Mini, Marxa i curses infantils.</p>
      <span class="mt-4 font-semibold text-taronja-700 group-hover:underline">Web de la cursa →</span>
    </a>

    <div class="flex flex-col rounded-2xl bg-white p-6 shadow-sm">
      <svg class="size-20 text-roca-700" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="38" fill="#0b0d10"/><path d="M50 18a16 16 0 1 0 12 26 18 18 0 0 1-12-26Z" fill="#ffdba5"/><path d="M6 60 L26 44 L38 52 L54 38 L74 56 L74 62 Q40 84 6 62 Z" fill="#434a52"/></svg>
      <p class="mt-4 text-xs font-semibold uppercase tracking-wide text-taronja-700">Agost · Festa Major</p>
      <h3 class="mt-1 font-display text-xl font-bold text-roca-900">Baixada nocturna</h3>
      <p class="mt-2 flex-1 text-roca-800">El clàssic de la Festa Major de Palau-saverdera: sortim de l'ermita de Sant Onofre quan és negre nit i baixem tots junts fins al poble.</p>
    </div>

    <a href="excursions.html" class="group flex flex-col rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <svg class="size-20" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="38" fill="#def3ff"/><path d="M10 58 L30 30 L40 42 L52 24 L70 58 Z" fill="#434a52"/><path d="M47 31 L52 24 L57 31 Z" fill="#fff"/><path d="M18 64 C30 56 30 50 40 48 S54 42 52 30" fill="none" stroke="#cf6a06" stroke-width="3" stroke-dasharray="4 4" stroke-linecap="round"/></svg>
      <p class="mt-4 text-xs font-semibold uppercase tracking-wide text-taronja-700">Tot l'any</p>
      <h3 class="mt-1 font-display text-xl font-bold text-roca-900">Sortides i excursions</h3>
      <p class="mt-2 text-roca-800">Sortides guiades per a tots els nivells, a l'entorn de Palau-saverdera i més enllà: del Cap de Creus al Bassegoda, el Matagalls o Núria.</p>
      <div id="propera" class="mt-4 flex-1 rounded-xl bg-cel-50 p-4 text-sm">
        ${
          propera
            ? `<p class="text-xs font-semibold uppercase tracking-wide text-roca-500">Propera excursió</p>
        <p class="mt-1 font-semibold text-roca-900"><span data-camp="titol">${esc(propera.titol)}</span></p>
        <p class="text-roca-700" data-camp="data">${esc(dataLlarga(propera.dia))}</p>`
            : `<p class="text-roca-700">Aviat anunciarem la propera excursió.</p>`
        }
      </div>
      <span class="mt-4 font-semibold text-taronja-700 group-hover:underline">Totes les excursions →</span>
    </a>

  </div>
</section>

<section id="contacte" class="mx-auto mt-20 max-w-6xl scroll-mt-24 px-4">
  <div class="flex flex-col gap-8 rounded-2xl bg-cel-100 p-8 sm:p-10 md:flex-row md:items-center">
    <div class="flex-1">
      <h2 class="font-display text-3xl font-bold text-roca-900">Contacte</h2>
      <p class="mt-3 text-roca-800">Vols fer-te'n soci, proposar una sortida o col·laborar amb nosaltres? Escriu-nos o segueix-nos a les xarxes.</p>
    </div>
    <div class="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
      <a href="mailto:aebalcoemporda@gmail.com" class="rounded-full bg-taronja-600 px-6 py-3 text-center font-semibold text-white shadow hover:bg-taronja-700">aebalcoemporda@gmail.com</a>
      <a href="https://www.instagram.com/balcodelemporda_associacio/" class="rounded-full border border-roca-700 px-6 py-3 text-center font-semibold text-roca-900 hover:bg-white">Instagram</a>
      <a href="https://www.facebook.com/Assoc.ExcursionistaBalcoEmporda/" class="rounded-full border border-roca-700 px-6 py-3 text-center font-semibold text-roca-900 hover:bg-white">Facebook</a>
    </div>
  </div>
</section>
<script>
// Si ha passat la data de la propera excursió i la web encara no s'ha tornat a generar, mostra la següent
(() => {
  const avui = new Date().toLocaleDateString("sv-SE");
  const llista = ${JSON.stringify(properes.map((e) => ({ dia: e.dia, titol: e.titol, data: dataLlarga(e.dia) }))).replace(/</g, "\\u003c")};
  if (!llista.length || llista[0].dia >= avui) return;
  const seg = llista.find((e) => e.dia >= avui);
  const caixa = document.getElementById("propera");
  if (!seg) { caixa.innerHTML = '<p class="text-roca-700">Aviat anunciarem la propera excursió.</p>'; return; }
  caixa.querySelector('[data-camp="titol"]').textContent = seg.titol;
  caixa.querySelector('[data-camp="data"]').textContent = seg.data;
})();
</script>`;
  return pagina({
    inici: true,
    titol: "Associació Excursionista Balcó de l'Empordà · Palau-saverdera",
    descripcio: "Associació sense ànim de lucre de Palau-saverdera: coneixença del territori i esport a l'entorn natural. Organitzem el Trail Balcó de l'Empordà, la Baixada nocturna de Festa Major i sortides per a tots els nivells.",
    cos,
  });
}

// ---- Pàgina d'excursions ----
const num = (n) => n.toLocaleString("ca");
const targetaExcursio = (e) => {
  const { dia, mes, any } = diaMes(e.dia);
  // Fitxa: dificultat, distància, desnivell i durada (només les que hi siguin)
  const fitxa = [
    e.dificultat && ["Dificultat", e.dificultat],
    e.distanciaKm && ["Distància", `${num(e.distanciaKm)} km`],
    e.desnivell !== undefined && ["Desnivell", `+${num(e.desnivell)} m`],
    e.durada && ["Durada", e.durada],
  ].filter(Boolean);
  return `<article data-dia="${esc(e.dia)}" class="flex gap-5 rounded-2xl bg-white p-6 shadow-sm">
      <div class="flex w-16 shrink-0 flex-col items-center self-start rounded-xl bg-cel-700 py-2 text-white">
        <span class="font-display text-2xl font-bold leading-none">${esc(dia)}</span>
        <span class="mt-1 text-xs font-semibold uppercase tracking-wide text-taronja-200">${esc(mes)}</span>
        <span class="text-xs text-roca-300">${any}</span>
      </div>
      <div class="min-w-0 flex-1">
        <h3 class="font-display text-xl font-bold text-roca-900">${esc(e.titol)}</h3>
        <p class="mt-0.5 text-sm text-roca-600">${esc(dataLlarga(e.dia))}</p>
        ${
          e.trobades?.length
            ? `<ul class="mt-3 space-y-1 text-sm">
          ${e.trobades
            .map(
              (t) => `<li class="flex gap-2"><span class="w-12 shrink-0 font-semibold tabular-nums text-taronja-700">${esc(t.hora)}</span><span class="text-roca-800">${esc(t.lloc)}${t.mapa ? ` · <a href="${esc(t.mapa)}" class="text-taronja-700 hover:underline">mapa</a>` : ""}</span></li>`
            )
            .join("\n          ")}
        </ul>`
            : ""
        }
        ${
          fitxa.length
            ? `<dl class="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">${fitxa.map(([k, v]) => `<div><dt class="inline text-roca-500">${k}:</dt> <dd class="inline font-medium text-roca-900">${esc(v)}</dd></div>`).join("")}</dl>`
            : ""
        }
        ${e.descripcio ? paragrafs(e.descripcio).map((p) => `<p class="mt-3 text-roca-800">${esc(p)}</p>`).join("\n        ") : ""}
        ${e.ruta ? `<a href="${esc(e.ruta)}" class="mt-3 inline-block text-sm font-semibold text-taronja-700 hover:underline">Veure la ruta →</a>` : ""}
      </div>
    </article>`;
};

// Separador d'any a la llista d'excursions fetes
const pastillaAny = (any) =>
  `<div data-any="${esc(any)}" class="flex items-center gap-3 pt-2"><span class="rounded-full bg-taronja-600 px-4 py-1 text-sm font-bold tracking-wide text-white shadow-sm">${esc(any)}</span><span class="h-px flex-1 bg-cel-200"></span></div>`;

export function excursionsPagina({ properes, fetes }) {
  const cos = `
<section class="bg-cel-700 text-white">
  <div class="mx-auto max-w-4xl px-4 pb-24 pt-14">
    <h1 class="font-display text-4xl font-bold sm:text-5xl">Excursions</h1>
    <p class="mt-3 max-w-2xl text-cel-50">Sortides guiades per a tots els nivells. Per apuntar-t'hi, confirma-ho per correu a <a href="mailto:aebalcoemporda@gmail.com" class="font-semibold text-taronja-200 hover:underline">aebalcoemporda@gmail.com</a> o pel grup de WhatsApp.</p>
  </div>
</section>
<div class="relative mx-auto -mt-12 max-w-4xl space-y-12 px-4">
  <section>
    <h2 class="sr-only">Properes excursions</h2>
    <div id="properes" class="space-y-6">
      ${properes.map(targetaExcursio).join("\n      ")}
    </div>
    <p id="sense-properes" class="rounded-2xl bg-white p-6 text-roca-700 shadow-sm"${properes.length ? " hidden" : ""}>Ara mateix no hi ha cap excursió programada. Aviat n'anunciarem una de nova!</p>
  </section>
  <section${fetes.length ? "" : " hidden"} id="seccio-fetes">
    <h2 class="font-display text-2xl font-bold text-roca-900">Excursions fetes</h2>
    <div id="fetes" class="mt-6 space-y-6 opacity-80">
      ${fetes.map((e, i) => (i === 0 || fetes[i - 1].dia.slice(0, 4) !== e.dia.slice(0, 4) ? pastillaAny(e.dia.slice(0, 4)) + "\n      " : "") + targetaExcursio(e)).join("\n      ")}
    </div>
  </section>
</div>
<script>
// Si la web no s'ha tornat a generar després de la data d'una excursió, la passa a «fetes»
(() => {
  const avui = new Date().toLocaleDateString("sv-SE");
  const properes = document.getElementById("properes"), fetes = document.getElementById("fetes");
  const passades = [...properes.children].filter((a) => a.dataset.dia < avui);
  for (const a of passades.reverse()) fetes.prepend(a);
  if (passades.length) {
    document.getElementById("seccio-fetes").hidden = false;
    // Torna a posar les pastilles d'any, ara que hi ha excursions noves a dalt
    const model = fetes.querySelector("[data-any]");
    fetes.querySelectorAll("[data-any]").forEach((p) => p.remove());
    let anterior = "";
    for (const a of [...fetes.children]) {
      const any = a.dataset.dia.slice(0, 4);
      if (any === anterior) continue;
      anterior = any;
      const p = model ? model.cloneNode(true) : document.createElement("div");
      p.dataset.any = any;
      (p.querySelector("span") ?? p).textContent = any;
      a.before(p);
    }
  }
  if (!properes.children.length) document.getElementById("sense-properes").hidden = false;
})();
</script>`;
  return pagina({
    titol: "Excursions · Associació Excursionista Balcó de l'Empordà",
    descripcio: "Properes excursions i sortides de l'Associació Excursionista Balcó de l'Empordà, de Palau-saverdera.",
    cos,
  });
}

// ---- Pàgina per a les adreces que no existeixen ----
export function noTrobada() {
  const boto = (href, text, principal = false) =>
    `<a href="${href}" class="rounded-full px-5 py-2.5 font-semibold ${principal ? "bg-roca-900 text-white hover:bg-roca-800" : "border border-roca-300 bg-white text-roca-900 hover:bg-cel-50"}">${text}</a>`;
  const cos = `
<section class="mx-auto max-w-2xl px-4 pt-20 text-center sm:pt-28">
  <img src="img/logo-aebe.png" alt="" class="mx-auto size-32">
  <p class="mt-8 font-semibold text-roca-600">Error 404</p>
  <h1 class="mt-2 font-display text-4xl font-extrabold text-roca-900 sm:text-5xl">Aquest camí no porta enlloc</h1>
  <p class="mt-4 text-lg text-roca-800">La pàgina que busques no existeix o ha canviat de lloc. Si vens d'un enllaç antic, és possible que fos de la web d'abans.</p>
  <div class="mt-8 flex flex-wrap justify-center gap-3">
    ${boto("index.html", "Torna a l'inici", true)}
    ${boto("excursions.html", "Excursions")}
    ${boto("https://trail.balcoemporda.cat/", "Trail")}
    ${boto("https://kids.balcoemporda.cat/", "Kids")}
  </div>
</section>`;
  return pagina({ titol: "Pàgina no trobada · Balcó de l'Empordà", descripcio: "Aquesta pàgina no existeix.", cos, actual: "" });
}

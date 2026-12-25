// Genera dist/: copia public/, llegeix data/excursions.json i escriu index.html i excursions.html.
// El CSS el compila després Tailwind (vegeu package.json).
import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { inici, excursionsPagina, noTrobada } from "./plantilles.mjs";

const arrel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(arrel, "dist");

const { excursions } = JSON.parse(await readFile(path.join(arrel, "data", "excursions.json"), "utf8"));

// Errors que farien la pàgina incoherent: millor aturar la generació que publicar-la
const errors = [];
for (const [i, e] of excursions.entries()) {
  const on = `excursions.json › ${e.titol ?? `excursió ${i + 1}`}`;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.dia ?? "") || Number.isNaN(new Date(`${e.dia}T12:00:00`).getTime())) errors.push(`${on}: data «${e.dia}» incorrecta (ha de ser AAAA-MM-DD)`);
  if (!e.titol) errors.push(`${on}: falta el títol`);
  for (const t of e.trobades ?? []) if (!/^\d{2}:\d{2}$/.test(t.hora ?? "") || !t.lloc) errors.push(`${on}: cada trobada necessita hora (HH:MM) i lloc`);
}
if (errors.length) {
  console.error("No s'ha generat la web. Errors a les dades:\n- " + errors.join("\n- "));
  process.exit(1);
}

// Avui, a l'hora de Catalunya. Les excursions d'avui encara compten com a properes.
const avui = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Madrid" });
const properes = excursions.filter((e) => e.dia >= avui).sort((a, b) => a.dia.localeCompare(b.dia));
const fetes = excursions.filter((e) => e.dia < avui).sort((a, b) => b.dia.localeCompare(a.dia));

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(path.join(arrel, "public"), dist, { recursive: true });

const pagines = {
  "index.html": inici({ propera: properes[0] ?? null, properes }),
  "excursions.html": excursionsPagina({ properes, fetes }),
};
// Els enllaços a altres webs s'obren en una pestanya nova
const pestanyaNova = (html) => html.replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"');
for (const [nom, html] of Object.entries(pagines)) await writeFile(path.join(dist, nom), pestanyaNova(html), "utf8");

// GitHub Pages ensenya 404.html a qualsevol adreça que no existeix, també dins de carpetes (/una/altra): cal que els enllaços i les imatges surtin de l'arrel
const desDeLArrel = (html) => html.replace(/ (href|src)="(?!https?:|mailto:|#|\/)/g, ' $1="/');
await writeFile(path.join(dist, "404.html"), pestanyaNova(desDeLArrel(noTrobada())), "utf8");

// Per als cercadors: sitemap.xml amb les pàgines públiques i robots.txt, que diu on és
const web = "https://balcoemporda.cat/";
const mapa = Object.keys(pagines).map((p) => `  <url><loc>${web}${p === "index.html" ? "" : p}</loc></url>`).join("\n");
await writeFile(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${mapa}\n</urlset>\n`, "utf8");
await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${web}sitemap.xml\n`, "utf8");

console.log(`Generades ${Object.keys(pagines).length} pàgines a dist/ (${properes.length} excursions properes, ${fetes.length} fetes)`);

// Genera dist/: copia public/ i la pàgina src/index.html. El CSS el compila després Tailwind (vegeu package.json).
import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const arrel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(arrel, "dist");

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(path.join(arrel, "public"), dist, { recursive: true });

// L'any del peu de pàgina s'actualitza sol
const html = (await readFile(path.join(arrel, "src", "index.html"), "utf8")).replaceAll("{{any}}", String(new Date().getFullYear()));
// Els enllaços a altres webs s'obren en una pestanya nova
await writeFile(path.join(dist, "index.html"), html.replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"'), "utf8");
console.log("Generada dist/index.html");

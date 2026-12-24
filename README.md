# Associació Excursionista Balcó de l'Empordà — pàgina de l'associació

Pàgina de presentació de l'associació i llista d'excursions, publicada a https://balcoemporda.cat/ des del repositori `enmoreta/assWeb`. La web de la cursa és un altre repositori (`raceWeb`), que és a https://trail.balcoemporda.cat/.

Mateixes eines i colors que la web de la cursa: un petit generador en Node, Tailwind 4 i GitHub Pages.

| Fitxer | Contingut |
| --- | --- |
| `data/excursions.json` | Les excursions: una entrada per excursió |
| `esquemes/excursions.schema.json` | Esquema de `excursions.json`: l'editor suggereix els camps i marca els errors |
| `src/plantilles.mjs` | L'HTML: capçalera i peu, pàgina d'inici (qui som, activitats, contacte) i pàgina d'excursions |
| `src/build.mjs` | Llegeix les excursions, les comprova i genera `dist/index.html` i `dist/excursions.html` |
| `src/input.css` | Tailwind amb els colors del logo: `cel` (blau), `taronja` i `roca` (negre i grisos) |
| `public/img/` | Logo de l'associació i de la cursa |

## Excursions

Per anunciar una excursió, afegeix-la a `data/excursions.json` (l'ordre no importa) i publica. Exemple, a partir del missatge que s'envia als socis:

```json
{
  "dia": "2026-03-21",
  "titol": "Valleta",
  "dificultat": "Fàcil",
  "distanciaKm": 8,
  "desnivell": 180,
  "durada": "2 h 30 min, incloent aturades",
  "ruta": "https://ca.wikiloc.com/rutes-senderisme/circular-des-del-veinat-de-la-valleta-50226233",
  "trobades": [
    { "hora": "08:30", "lloc": "Centre Cívic de Palau-saverdera" },
    { "hora": "09:00", "lloc": "Punt de sortida, a la Valleta", "mapa": "https://maps.app.goo.gl/abRGNTNxt8SQAbzZ7" }
  ],
  "descripcio": "Paràgraf opcional. Si n'hi ha més d'un, posa'ls en una llista: [\"Primer.\", \"Segon.\"]"
}
```

Obligatoris: `dia` (AAAA-MM-DD) i `titol`. La resta és opcional; si hi ha trobades, cadascuna porta `hora` (HH:MM) i `lloc`. Per a les excursions antigues n'hi ha prou amb `{ "dia": "2023-10-22", "titol": "Puig de l'Àliga" }`. Entre excursió i excursió hi va una coma.

- **Pàgina Excursions** (`excursions.html`): a dalt les properes, de la més pròxima a la més llunyana; a sota, les ja fetes, de la més recent a la més antiga.
- **Pàgina d'inici**: a la targeta «Sortides i excursions», la data i el títol de la propera, i l'enllaç a totes.
- Quan passa la data d'una excursió, el navegador la mou sol a «fetes» (i a l'inici mostra la següent), encara que no s'hagi tornat a publicar. Les excursions no cal esborrar-les mai: queden com a historial.
- Si una data o una hora està mal escrita, el generador s'atura i diu quina excursió cal arreglar; la web publicada no canvia.

## Treballar-hi

```powershell
cd C:\Codi\BalcoEmporda; npm install
```

```powershell
cd C:\Codi\BalcoEmporda; npm run dev
```

La pàgina es pot provar a http://localhost:5181 (la de la cursa fa servir el 5180, i es poden tenir les dues engegades). Per aturar el servidor, `Ctrl+C`.

Per publicar, el mateix que a la cursa: `pull` abans de començar; després `status`, `add .`, `commit`, `pull --rebase` i `push`. Cada push a `main` la publica amb `.github/workflows/pages.yml`.

## Imatge per compartir

La imatge que surt en compartir la web (WhatsApp, Facebook…) és `public/img/compartir.png` (1200×630). Per canviar-la, edita `eines/compartir.html` i torna-la a generar:

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless --hide-scrollbars --user-data-dir="$env:TEMP\edge-og" --window-size=1200,630 --force-device-scale-factor=1 --screenshot="C:\Codi\BalcoEmporda\public\img\compartir.png" "file:///C:/Codi/BalcoEmporda/eines/compartir.html"
```

## Cercadors

En generar la web també es fan `sitemap.xml`, amb les pàgines públiques, i `robots.txt`, que diu als cercadors on és. Les pàgines noves s'hi afegeixen soles.

## Estadístiques de visites

Les tres webs (associació, Trail i Kids) envien les visites al mateix compte de GoatCounter: https://balcoemporda.goatcounter.com. Cada pàgina hi surt amb el seu domini al davant (per exemple `trail.balcoemporda.cat/mini.html`), i es pot filtrar per domini. El codi és a la constant `comptador` de `src/plantilles.mjs`.

No fa servir galetes, i les visites a `localhost` no es compten. Perquè un navegador no compti (el de qui fa la web, per exemple), s'hi ha d'obrir un cop cada web amb `#toggle-goatcounter` al final de l'adreça.

## Domini

El repositori ha de ser un repositori normal (com `assWeb`), **no** `enmoreta.github.io`: si el domini es posés al repositori `enmoreta.github.io`, totes les altres webs del compte (la de la cursa i la de verbs) passarien a penjar de `balcoemporda.cat/...`.

Un sol domini, `balcoemporda.cat`, serveix per a les tres webs. Està registrat a Dinahosting amb l'oferta de domini.cat per a entitats, i s'ha de renovar cada any.

**Renovació:** la renovació automàtica està desactivada, com demana domini.cat, perquè cada any cal un codi promocional nou. Abans que caduqui, s'ha d'escriure a entitats@domini.cat amb el nom del domini per demanar el codi, i renovar-lo a mà a Dinahosting amb aquest codi. Si caduca, deixen de funcionar les tres webs.

Registres DNS (a Dinahosting):

| Nom | Tipus | Valor | Per a |
| --- | --- | --- | --- |
| `@` (arrel) | A | `185.199.108.153` | aquesta pàgina |
| `@` (arrel) | A | `185.199.109.153` | aquesta pàgina |
| `@` (arrel) | A | `185.199.110.153` | aquesta pàgina |
| `@` (arrel) | A | `185.199.111.153` | aquesta pàgina |
| `www` | CNAME | `enmoreta.github.io` | aquesta pàgina (redirigeix a l'arrel) |
| `trail` | CNAME | `enmoreta.github.io` | la web de la cursa |
| `kids` | CNAME | `enmoreta.github.io` | la web de la Kids |
| `_github-pages-challenge-enmoreta` | TXT | el codi que dona GitHub | verificació del domini (no s'ha d'esborrar) |

A GitHub, cada repositori té el seu domini a **Settings › Pages › Custom domain** (`assWeb`: `balcoemporda.cat`; `raceWeb`: `trail.balcoemporda.cat`; `kidsWeb`: `kids.balcoemporda.cat`), amb **Enforce HTTPS** marcat. El domini està verificat al compte, a **Settings › Pages › Verified domains**. Les adreces antigues de `enmoreta.github.io` es redirigeixen soles al domini.

## Pendent de revisar amb la junta

- **Textos:** surten dels estatuts i del projecte `G:\AEBalcoEmporda\web\AEBEWebApp`, que no es va publicar. Cal revisar-los.
- **Activitats:** Trail, Baixada nocturna i excursions. Falta saber si n'hi ha d'altres per destacar (pedra seca, quina...).
- **Excursions fetes:** la Valleta, el Matagalls i Sant Pere de Rodes 2021 tenen fitxa completa (dels correus a `G:\AEBalcoEmporda`). La resta, de 2022 ençà, només data i lloc, tretes del resum `G:\AEBalcoEmporda\Fitó\2026\PresentacioAEBE2027.docx`; no hi ha les anul·lades ni les jornades de treball, neteja o xerrades. Al resum el Matagalls és el 28/09/2024 i al correu el 22/09/2024: cal confirmar-ho.
- **Fes-te'n soci:** ara només porta al contacte. Si hi ha quota o un formulari d'alta, es pot afegir.
- **Fotos:** no n'hi ha cap. Una foto de capçalera (Verdera, la cursa o la baixada) la faria molt més viva.

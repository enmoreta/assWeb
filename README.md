# Associació Excursionista Balcó de l'Empordà — pàgina de presentació

Pàgina d'una sola plana de l'associació, pensada per a `balcoemporda.cat`. La web de la cursa és un altre repositori (`raceWeb`), que anirà a `trail.balcoemporda.cat`.

Mateixes eines i colors que la web de la cursa: HTML, Tailwind 4 i GitHub Pages.

| Fitxer | Contingut |
| --- | --- |
| `src/index.html` | Tota la pàgina: qui som, activitats, contacte |
| `src/input.css` | Tailwind amb els colors `terra` i `verdera` |
| `src/build.mjs` | Copia `public/` i la pàgina a `dist/` |
| `public/img/` | Logo de l'associació i de la cursa |

## Treballar-hi

```powershell
cd C:\Codi\BalcoEmporda; npm install
```

```powershell
cd C:\Codi\BalcoEmporda; npm run dev
```

La pàgina es pot provar a http://localhost:5181 (la de la cursa fa servir el 5180, i es poden tenir les dues engegades). Per aturar el servidor, `Ctrl+C`.

Per publicar, el mateix que a la cursa: `status`, `add .`, `commit`, `pull --rebase` i `push`. Cada push a `main` la publica amb `.github/workflows/pages.yml`.

## Domini

El repositori ha de ser un repositori normal (per exemple `enmoreta/balcoemporda`), **no** `enmoreta.github.io`: si el domini es posés al repositori `enmoreta.github.io`, totes les altres webs del compte (la de la cursa i la de verbs) passarien a penjar de `balcoemporda.cat/...`.

Un sol domini, `balcoemporda.cat`, serveix per a les dues webs. Registres DNS (al registrador):

| Nom | Tipus | Valor | Per a |
| --- | --- | --- | --- |
| `@` (arrel) | A | `185.199.108.153` | aquesta pàgina |
| `@` (arrel) | A | `185.199.109.153` | aquesta pàgina |
| `@` (arrel) | A | `185.199.110.153` | aquesta pàgina |
| `@` (arrel) | A | `185.199.111.153` | aquesta pàgina |
| `www` | CNAME | `enmoreta.github.io` | aquesta pàgina (redirigeix a l'arrel) |
| `trail` | CNAME | `enmoreta.github.io` | la web de la cursa |

Després:

1. En aquest repositori, a **Settings › Pages**: Source **GitHub Actions** i Custom domain `balcoemporda.cat`.
2. Al repositori `raceWeb`, a **Settings › Pages › Custom domain**: `trail.balcoemporda.cat`.
3. Quan totes dues comprovacions surtin en verd, marca **Enforce HTTPS** a totes dues.
4. A la configuració del compte de GitHub, **Settings › Pages › Verified domains**: verifica `balcoemporda.cat` (cobreix també els subdominis).
5. A `src/index.html`, canvia l'enllaç de la cursa (`https://enmoreta.github.io/raceWeb/`) per `https://trail.balcoemporda.cat/`. Fins aleshores, l'enllaç antic també funciona: GitHub el redirigeix al domini nou.

## Pendent de revisar amb la junta

- **Textos:** surten dels estatuts i del projecte `G:\AEBalcoEmporda\web\AEBEWebApp`, que no es va publicar. Cal revisar-los.
- **Activitats:** Trail, Baixada nocturna i sortides. Falta saber si n'hi ha d'altres per destacar (pujada a Sant Pere de Rodes, pedra seca, quina...).
- **Fes-te'n soci:** ara només porta al contacte. Si hi ha quota o un formulari d'alta, es pot afegir.
- **Fotos:** no n'hi ha cap. Una foto de capçalera (Verdera, la cursa o la baixada) la faria molt més viva.

# @corte.tactico — Balthazar Regner

Landing page y portfolio técnico de videoanálisis y táctica de hockey sobre césped, construido con **React + Vite + TypeScript + Tailwind CSS**, modo claro/oscuro automático según el sistema y estética **Blueprint Técnico**.

## Scripts

```bash
npm install
npm run dev      # Servidor local de desarrollo
npm run check    # Verificación de tipos TypeScript (tsc -b)
npm run build    # Type-check + build de producción en dist/
npm run preview  # Vista previa local del build de producción
```

## Edición de contenido

- **Herramientas propias (proyectos):** se gestionan desde `src/data/proyectos.json`.
- **Desgloses tácticos:** se gestionan desde `src/data/desgloses.json` (se activan cambiando `SHOW_BREAKDOWNS = true` en `src/config/features.ts`).

Para sumar un nuevo desglose en `src/data/desgloses.json`, agregá un objeto al array siguiendo la estructura existente:

- `category`: `"Táctica" | "Córner Corto" | "Salidas" | "Defensa" | "Lectura de juego"`
- `diagramId`: `"pc-drag-flick" | "outlet-transfer" | "press-halfcourt" | "circle-entry-leads" | "tactic-overload" | "pc-defense-structure" | "defensive-rest-defense" | "outlet-aerial-space"`
- `accent`: `"pass"` (`#38BDF8`), `"space"` (`#22C55E`) o `"press"` (`#EF4444`)

## Subir a GitHub

> Si `git` todavía no está instalado en el `PATH` de Windows, instalalo desde [git-scm.com/download/win](https://git-scm.com/download/win) o ejecutando `winget install --id Git.Git -e`.

Una vez disponible `git`:

```bash
git init -b main
git add .
git commit -m "feat: initial @corte.tactico portfolio"
gh repo create Portfolio --public --source=. --remote=origin --push
```

*(También podés crear el repositorio manualmente en GitHub y luego correr `git remote add origin <URL>` y `git push -u origin main`.)*

## Despliegue

### GitHub Pages (automático)
Incluye [.github/workflows/ci.yml](.github/workflows/ci.yml) y [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml) con `VITE_BASE_PATH` dinámico desde `actions/configure-pages@v5`, por lo que funciona tanto en `/<repo>/` como en dominio personalizado.
1. En GitHub, andá a **Settings → Pages → Source** y seleccioná **GitHub Actions**.
2. Cada push a `main` ejecuta el build y publica automáticamente (también podés dispararlo manualmente desde **Actions → Deploy to GitHub Pages → Run workflow**).

### Vercel
Incluye [vercel.json](vercel.json) preconfigurado.
1. Importá el repositorio desde [vercel.com/new](https://vercel.com/new).
2. Vercel detecta automáticamente Vite (`npm run build`, salida `dist`).
3. Hacé clic en **Deploy**.

### Netlify
Incluye [netlify.toml](netlify.toml) preconfigurado con **Node 22** y redirect SPA.
1. Importá el repositorio desde [app.netlify.com/start](https://app.netlify.com/start).
2. Confirmá el build (`npm run build`, publish `dist`).
3. Hacé clic en **Deploy site**.

## Formulario de contacto

El formulario envía las consultas por correo mediante **FormSubmit AJAX**, configurado en `src/config/contact.ts`, por lo que funciona desde cualquier hosting estático (**GitHub Pages**, **Vercel** o **Netlify**) sin backend ni API key. En el primer envío real, FormSubmit manda un correo de activación de 1 clic a la casilla configurada.

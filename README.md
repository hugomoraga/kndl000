# CENIZAS

Sitio público de Kundala (antes KNDL 000): poemas, imágenes, rastros, código y dispositivos.

Este repositorio contiene un blog minimalista basado en [Jekyll](https://jekyllrb.com/) y Markdown preparado para GitHub Pages.

> 📁 Ver [ESTRUCTURA.md](ESTRUCTURA.md) para entender la organización del proyecto.

## Rizoma

Rizoma vive en su propio repositorio Astro y se publica en
<https://rizoma.quicio.org/>. Este repo no lo embebe: un generator de Jekyll
lee el checkout de Rizoma en build time y arma:

- `/rizoma/`: índice de exploraciones y enlaces a Rizoma.
- el bloque de últimas exploraciones del home.
- redirects de las URLs viejas del embed.

Las fichas de obras muestran **“En Rizoma”** con las exploraciones, secciones y
anexos que las citan.

El checkout se toma de `RIZOMA_DIR` (por defecto `../rizoma`; en CI,
`rizoma-src`). Para desarrollo local:

```bash
npm run serve:rizoma
```

La documentación editorial, los ADR y el taller de Rizoma viven en el repo de
Rizoma, no acá.

## Uso Local

### Dependencias del sistema

- **Ruby** (versión fijada en `.ruby-version`) + Bundler

### Pasos

1. Clona el repositorio y entra en la carpeta.
2. Inicializa los submódulos: `git submodule update --init --recursive`.
3. Instala las dependencias de Ruby: `bundle install`.
4. (Opcional) Instala dependencias npm: `npm install` — declara `@kndl/umbral-vision` para consumidores externos al blog.
5. Inicia el servidor local: `bundle exec jekyll serve`.

> **Sobre Umbral Vision**: vive como submodule git en `assets/js/umbral-vision/` pinned al tag [`v0.1.0`](https://github.com/hugomoraga/umbral-vision/releases/tag/v0.1.0) del repo [`hugomoraga/umbral-vision`](https://github.com/hugomoraga/umbral-vision). El blog lo consume directo desde ese path. Para actualizar: `git -C assets/js/umbral-vision pull --tags` + bumpear `package.json` y bumpear el gitlink.

## Admin CMS

Accede al panel de administración en `/admin/` para gestionar el contenido usando [Sveltia CMS](https://github.com/sveltia/sveltia-cms).

### Cómo usar

1. Navega a `https://kundala000.com/admin/`.
2. Haz clic en **"Sign In with Token"**.
3. Genera un [Personal Access Token (PAT)](https://github.com/settings/tokens/new?scopes=repo&description=CENIZAS+CMS) con scope `repo`.
4. Pega el token y entra.
5. Las 11 colecciones aparecen en la barra lateral. Edita, crea o elimina contenido.

> El token se guarda en `localStorage`. Se borra al hacer logout.

### Colecciones disponibles

Las 11 colecciones configuradas en `admin/config.yml`:
- ✶ Diario (`_posts`)
- ⁂ Poemas (`_poems`)
- 🜏 Melange Reports (`_melange_reports`)
- ⏚ Vestigios (`_vestigios`)
- ◉ Imágenes (`_images`)
- ⟡ Rastros (`_fragmentos`)
- ◊ Código (`_codigos`)
- ⎔ Dispositivos (`_dispositivos`)
- 🎵 Spotify Playlists (`_spotify_playlists`)
- 🎛️ YouTube Setlists (`_youtube_setlists`)
- 🎧 Música Personal (`_personal_music`)

## Despliegue

El sitio se construye automáticamente usando **GitHub Actions** cuando haces push a la rama `main`.

### Configuración de GitHub Pages

1. Ve a **Settings** → **Pages** en tu repositorio
2. En **Source**, selecciona **GitHub Actions** (no "Deploy from a branch")
3. El workflow `.github/workflows/jekyll.yml` construirá y desplegará el sitio automáticamente

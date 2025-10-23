# Portal de Formación en Ciberseguridad (11ty + Netlify)

Proyecto base para un sitio estático con **Eleventy (11ty)**, preparado para desplegar en **Netlify**.

## Requisitos
- Node.js LTS (18+). En macOS con `nvm`:
  ```bash
  brew install nvm
  mkdir -p ~/.nvm
  echo 'export NVM_DIR="$HOME/.nvm"' >> ~/.zshrc
  echo '[ -s "/opt/homebrew/opt/nvm/nvm.sh" ] && . "/opt/homebrew/opt/nvm/nvm.sh"' >> ~/.zshrc
  source ~/.zshrc
  nvm install --lts
  nvm use --lts
  ```

## Desarrollo local
```bash
npm install
npm run dev
```
Abre http://localhost:8080

## Estructura
```
content/
  index.njk                # Inicio
  cursos.njk               # Listado de cursos
  centros.njk              # Listado de centros
  cursos/*.md              # Fichas de curso
  centros/*.md             # Fichas de centro
  paginas/*.md             # Páginas informativas (acerca, legal, etc.)
_includes/layouts/         # Plantillas Nunjucks
_data/site.json            # Datos globales (SEO, navegación)
assets/                    # Estáticos (CSS, imágenes)
netlify.toml               # Config de build y redirects
.eleventy.js               # Config de Eleventy
```

## Deploy en Netlify (con GitHub)
1. Crea un repositorio en GitHub y sube el código:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: portal ciberseguridad 11ty"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/ciberseguridad-11ty.git
   git push -u origin main
   ```
2. En Netlify: **Add new site → Import from Git** → elige el repo.
   - Build command: `npm run build`
   - Publish directory: `_site`
3. Asigna un dominio personalizado en **Domain settings** (DNS o Netlify DNS).
4. Cada push a `main` publica automáticamente el sitio.

## Añadir contenido
- Duplica un archivo en `content/cursos/*.md` o `content/centros/*.md`.
- Actualiza el frontmatter YAML (títulos, niveles, etc.).
- El slug de URLs se controla vía `permalink` o se genera con el filtro `slug`.

## SEO rápido
- Edita `_data/site.json` (título, descripción, baseUrl).
- Crea `content/paginas/aviso-legal.md` y `content/paginas/politica-privacidad.md` si corresponde.
- Crea `robots.txt` y `sitemap.xml` más adelante si lo necesitas.

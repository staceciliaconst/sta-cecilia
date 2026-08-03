# Landing Construcción — Guía rápida de personalización

Sitio 100% vanilla (HTML + CSS + JS). No requiere build ni dependencias.
Subilo tal cual a cualquier hosting estático (Netlify, GitHub Pages, Hostinger, etc.).

## ✏️ Qué reemplazar (buscá los ⚠️ en el código)

1. **Datos de contacto** → `script.js`, objeto `CONFIG` (arriba de todo).
   Cambiás el número UNA vez y se aplica a todos los botones de WhatsApp/llamada.

2. **Nombre de la empresa** → `index.html`, buscá `[NOMBRE EMPRESA]` y `[NOMBRE]EMPRESA`.

3. **SEO / dominio** → `index.html` `<head>`: title, description, canonical,
   Open Graph, y el bloque `Schema.org` (dirección, coordenadas, redes).
   También `robots.txt` y `sitemap.xml` (dominio real).

4. **Fotos** → carpeta `img/`. Se conectan así:
   - Hero: `style.css` → `.hero__bg` (agregá `url('img/hero.jpg')` como primera capa).
   - Galería: `index.html` → cada `<figure>` tiene `data-img=""`; poné la ruta.
   - Antes/Después: `style.css` → `.compare__before` / `.compare__after`.

5. **Mapa** → `index.html`, el `<iframe>` del footer (pegá tu embed de Google Maps).

6. **Testimonios / estadísticas** → texto directo en `index.html`.

## Rendimiento y SEO ya incluidos
HTML semántico · Schema.org LocalBusiness · Open Graph · lazy-load del mapa ·
prefers-reduced-motion · foco visible · responsive (iPhone SE → 4K) · favicon SVG.

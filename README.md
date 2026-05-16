# InsighFlow Solutions — Sitio web

Sitio bilingüe (ES/EN) para la consultora **InsighFlow Solutions**. Estático, sin build, listo para desplegar en cualquier hosting que sirva archivos.

> Una sola grafía en todo el proyecto: **InsighFlow** (sin "t"). Si encuentras "InsightFlow" en cualquier asset, corrígelo.

---

## Stack y justificación

**Elegido:** HTML + CSS + JavaScript estático.

- **Cero build, cero dependencias en producción.** El sitio se puede abrir desde el sistema de archivos y desplegar en cualquier hosting (Vercel, Netlify, GitHub Pages, S3 + CDN, etc.) sin pipeline.
- **Rendimiento por defecto.** Sin runtime de framework, sólo dos scripts pequeños y CSS modular. Las imágenes son SVG.
- **Mantenibilidad clara para personas no técnicas.** Editar un párrafo es abrir un `.html` y cambiar texto, sin tener que reconstruir.
- **Trade-off conocido:** la duplicación entre `es/` y `en/` se compensa con simplicidad. Si en el futuro el contenido crece mucho, recomendamos migrar a Astro reutilizando la misma estructura de tokens CSS.

---

## Estructura del repositorio

```
insighflow-solutions/
├── index.html                  # Redirige a /es/ o /en/ según preferencia/navigador
├── robots.txt
├── sitemap.xml
├── README.md
├── brand/                      # Identidad
│   ├── logo-horizontal.svg
│   ├── logo-horizontal-dark.svg
│   ├── isotype.svg
│   ├── isotype-dark.svg
│   ├── favicon.svg
│   ├── og-image.svg
│   └── BRAND.md                # Guía de marca: paleta, tipografía, tokens, uso de logo
├── assets/
│   ├── css/
│   │   ├── tokens.css          # Variables (color, tipografía, espacios, radios, sombras)
│   │   ├── base.css            # Reset + tipografía + layout primitives
│   │   ├── components.css      # Header, hero, cards, timeline, FAQ, forms, footer
│   │   └── main.css            # Importa los anteriores (único enlace en cada HTML)
│   ├── js/
│   │   ├── main.js             # Nav móvil + persistencia de idioma
│   │   └── form.js             # Validación cliente + envío al endpoint configurado
│   └── img/                    # (Reservado para imágenes futuras)
├── es/
│   ├── index.html              # Home one-page (hero, seis servicios incl. IA, enfoque, portafolio…)
│   ├── portafolio/
│   │   ├── atlas.html
│   │   ├── nimbus.html
│   │   ├── vega.html
│   │   └── orion.html
│   └── legal/
│       ├── privacidad.html
│       ├── cookies.html
│       └── aviso-legal.html
├── en/                         # Espejo en inglés
│   ├── index.html
│   ├── portfolio/{atlas,nimbus,vega,orion}.html
│   └── legal/{privacy,cookies,notice}.html
└── content/                    # Carpeta reservada para extraer textos a markdown/JSON si crece
```

---

## Editar textos

- **Página principal:** `es/index.html` y `en/index.html`. Una sola página por idioma con todas las secciones (hero, problema/solución, **seis áreas de servicio** —datos, procesos, automatización, software, indicadores, **IA aplicada**—, enfoque, por qué InsighFlow, portafolio, modelos, FAQ, sobre, contacto). Las secciones se identifican por anclas (`#servicios`, `#enfoque`, etc.).
- **Casos del portafolio:** cada caso es un archivo independiente con la misma plantilla. Contexto, restricción, solución, stack y resultados.
- **Legales:** tres archivos por idioma. Antes de publicar comercialmente, completa los datos fiscales en el aviso legal y revisa la dirección de contacto en privacidad.

> Los casos del portafolio se publican con un aviso ético claro: son **ilustrativos**, no representan clientes reales. Cuando incorpores casos reales, sustituye el contenido y elimina el bloque `.disclaimer` de esa página.

---

## Editar colores y tipografía

Todos los tokens viven en `assets/css/tokens.css`. Cambia ahí los valores y se actualizan en todo el sitio:

```css
--brand-600: #0E5E6F;   /* Color primario */
--accent-500: #F0A04B;  /* Acento "insight" */
--ff-display: "Space Grotesk", ...;
```

Las fuentes se cargan desde Google Fonts (`Inter` y `Space Grotesk`, ambas OFL). Si tu organización requiere auto-hospedar fuentes, sustituye el `<link>` de Google por `@font-face` apuntando a `/assets/fonts/`.

---

## Formulario de contacto

El formulario está implementado con validación cliente (`assets/js/form.js`) y estados de loading / success / error. **No hay backend propio**: se delega en un proveedor.

### Activarlo

1. Abre `es/index.html` y `en/index.html`.
2. Localiza el `<form data-if-form data-endpoint="">`.
3. Sustituye `data-endpoint=""` por la URL de tu proveedor. Opciones recomendadas:
   - **Formspree:** `https://formspree.io/f/XXXXXXXX`
   - **Netlify Forms:** añade `name="contact" netlify` al `<form>` y elimina el `data-endpoint`. Netlify intercepta el POST automáticamente.
   - **Getform / Web3Forms:** equivalente a Formspree.
4. Si el endpoint queda vacío, el sitio muestra un aviso de "modo demo" tras enviar, sin transmitir datos.

### Variables de entorno

Para no exponer el endpoint en el HTML público (algunos proveedores permiten endpoint privado), puedes definirlo en variables de entorno del proveedor de hosting:

- **Vercel/Netlify:** define `PUBLIC_FORM_ENDPOINT` y reemplaza en build, o usa un proxy serverless (`/api/contact`) y apunta `data-endpoint="/api/contact"`.

---

## Despliegue

### Opción A — Vercel

```bash
# Desde la raíz del repo
npx vercel
# Acepta los defaults; el framework detectado es "Other / Static".
```

Vercel sirve los archivos tal cual. La redirección de `/` a `/es/` o `/en/` ocurre en cliente (`index.html`).

### Opción B — Netlify

```bash
npx netlify deploy --dir=. --prod
```

Si quieres redirección 302 server-side por idioma del navegador, añade `_redirects`:

```
/  /es/  302  Language=es
/  /en/  302  Language=en
/  /es/  302
```

### Opción C — GitHub Pages

1. Crea un repositorio y empuja el contenido.
2. En *Settings → Pages*, selecciona la rama y `/ (root)`.
3. Si publicas en `usuario.github.io/insighflow-solutions/`, ajusta las rutas absolutas (`/es/`, `/en/`, `/brand/...`) a relativas o configura un dominio raíz. La forma más simple es usar un dominio propio.

### Opción D — Cualquier servidor estático

```bash
# Servir localmente para probar
python3 -m http.server 4173
# Abre http://localhost:4173/
```

Cualquier servidor que sirva archivos estáticos funciona (nginx, Caddy, S3 + CloudFront, Cloudflare Pages…). El sitio no necesita reescritura de URLs.

---

## SEO incluido

- `<title>` y `<meta name="description">` por página.
- `link rel="canonical"` y `link rel="alternate" hreflang` en cada página, incluyendo `x-default` apuntando a `/es/`.
- OpenGraph + Twitter Card en las homes.
- `robots.txt` y `sitemap.xml` en raíz, con anotaciones `xhtml:link` para los pares ES/EN.
- JSON-LD `Organization` + `WebSite` en las homes.

Antes de publicar, sustituye el dominio real en las URLs absolutas que aparecen en JSON-LD y OpenGraph (actualmente son relativas).

---

## Accesibilidad

- Estructura semántica con `header`, `main`, `nav`, `section`, `footer`.
- `skip-link` al inicio de cada página.
- `aria-current="true"` en el idioma activo.
- Formularios con `<label>` asociado a cada input, mensajes de error en `role="alert"` y estado en `role="status" aria-live="polite"`.
- Foco visible (`:focus-visible` con anillo de color de marca).
- `prefers-reduced-motion` respetado.
- Contraste verificado: ink/paper ≥ 15:1, brand-600/paper ≥ 7:1.

Recomendamos pasar Lighthouse y axe DevTools antes del lanzamiento.

---

## Activos generados con IA

Ninguno. Todos los SVG (logos, isotype, favicon, OG image, ilustraciones de casos, gráfico de flujo del hero) son rutas vectoriales hechas a mano en este repositorio. Si en el futuro se añaden ilustraciones generativas, deben marcarse aquí y con `alt` descriptivo.

---

## Checklist de aceptación

- [x] Navegación completa ES/EN sin textos faltantes.
- [x] Enlaces internos funcionando (anclas y páginas).
- [x] Selector de idioma persistente (header + footer).
- [x] Hero con propuesta + 2 CTAs.
- [x] Problema → solución.
- [x] Servicios en 5 pilares (incluyendo organización y limpieza de datos como pilar visible).
- [x] Metodología con fases numeradas, plazos orientativos y entregables.
- [x] Portafolio uniforme con aviso ético "ilustrativo".
- [x] FAQ cubriendo propiedad, mantenimiento, plazos, seguridad, qué necesitamos.
- [x] Modelos de colaboración sin precios inventados ("solicitar propuesta").
- [x] Confianza: NDA, accesos mínimos, backups, tratamiento de datos.
- [x] Legales coherentes con el formulario.
- [x] Responsive 320 px–1440 px+.
- [x] Accesibilidad: roles/labels, foco visible, alt en imágenes, jerarquía H1–H3.
- [x] Imágenes optimizadas (SVG), JS mínimo.
- [x] SEO base + OpenGraph + robots + sitemap + JSON-LD.
- [x] Formulario con validación y estados.
- [x] Sin lorem ipsum.

---

## Soporte y siguientes pasos

1. Sustituir endpoint del formulario.
2. Completar datos legales en `*/legal/aviso-legal.html` y `*/legal/notice.html`.
3. Sustituir el dominio en URLs absolutas (JSON-LD, sitemap si se desea absoluto).
4. Sustituir casos del portafolio por proyectos reales con autorización; eliminar el aviso `.disclaimer` cuando dejen de ser ilustrativos.
5. (Opcional) Auto-hospedar las fuentes de Google si la política de datos lo requiere.

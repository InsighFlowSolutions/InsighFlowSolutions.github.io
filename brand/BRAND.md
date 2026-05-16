# InsighFlow Solutions — Guía de marca / Brand guide

> Una sola grafía: **InsighFlow** (sin "t"). Si encuentras "InsightFlow" en cualquier asset, corrígelo.

## 1. Concepto

Flujo + claridad. La curva representa procesos que entran desordenados y se elevan hacia un punto de **insight** (nodo ámbar). El isotipo es un arco simple con un punto focal, evitando el cliché del robot/IA.

Tono visual: analítico, sereno, profesional. Acentos cálidos para señalar el momento de claridad o decisión.

## 2. Logo

- `logo-horizontal.svg` — uso principal sobre fondos claros.
- `logo-horizontal-dark.svg` — uso principal sobre fondos oscuros.
- `isotype.svg` / `isotype-dark.svg` — compacto para avatares, app icons, redes.
- `favicon.svg` — 64×64, simplificado.
- `og-image.svg` — 1200×630, redes y previsualizaciones.

**Zona de respeto:** equivalente a la altura de la "I" mayúscula del wordmark (≈ 24 px en versión horizontal a tamaño natural).

**Tamaño mínimo:**
- Horizontal: 120 px de ancho en pantalla.
- Isotype: 24 px.

**Qué no hacer:** no rotar, no recolorear fuera de paleta, no añadir sombras o degradados extra, no aplastar el ratio.

## 3. Paleta

| Token            | Hex      | Uso                                                  |
| ---------------- | -------- | ---------------------------------------------------- |
| `--brand-700`    | #0B4A57  | Hover/active primario, encabezados sobre claro       |
| `--brand-600`    | #0E5E6F  | **Primario** — botones, links, énfasis               |
| `--brand-500`    | #128293  | Degradados, estados focus                            |
| `--brand-100`    | #D6EEF1  | Fondos suaves, badges                                |
| `--accent-500`   | #F0A04B  | **Secundario** — acento de insight, KPIs             |
| `--accent-600`   | #D9883A  | Hover del acento                                     |
| `--ink`          | #0B1320  | Texto principal                                      |
| `--slate`        | #475569  | Texto secundario                                     |
| `--mist`         | #E5E7EB  | Bordes, divisores                                    |
| `--paper`        | #FBFBF7  | Fondo principal cálido                               |
| `--white`        | #FFFFFF  | Tarjetas elevadas                                    |
| `--success`      | #16A34A  | Confirmaciones                                       |
| `--warning`      | #D97706  | Avisos                                               |
| `--danger`       | #DC2626  | Errores                                              |

Contraste verificado AA: ink sobre paper (≥ 15:1), brand-600 sobre paper (≥ 7:1), paper sobre brand-600 (≥ 7:1).

## 4. Tipografía

- **Display / titulares:** Space Grotesk (400, 500, 700) — Google Fonts, OFL.
- **UI / texto:** Inter (400, 500, 600) — Google Fonts, OFL.

Escala (rem, base 16 px):

| Token         | Tamaño   | Uso                          |
| ------------- | -------- | ---------------------------- |
| `--fs-display`| 3.5rem   | Hero H1 (desktop)            |
| `--fs-h1`     | 2.5rem   | H1 secciones                 |
| `--fs-h2`     | 1.875rem | H2                           |
| `--fs-h3`     | 1.375rem | H3, títulos de card          |
| `--fs-body`   | 1rem     | Texto                        |
| `--fs-sm`     | 0.875rem | Metadatos, labels            |
| `--fs-xs`     | 0.75rem  | Etiquetas, breadcrumbs       |

Line-height: 1.15 en display/H1, 1.3 en H2/H3, 1.6 en body.

## 5. Sistema espacial (8pt)

`--sp-1` 4 · `--sp-2` 8 · `--sp-3` 12 · `--sp-4` 16 · `--sp-5` 24 · `--sp-6` 32 · `--sp-7` 48 · `--sp-8` 64 · `--sp-9` 96 · `--sp-10` 128 (px).

## 6. Rejilla y contenedores

- Rejilla de 12 columnas, gutter 24 px (desktop) / 16 px (móvil).
- Contenedor: `max-width: 1200px`, padding lateral fluido (`clamp(16px, 4vw, 32px)`).

## 7. Radios y elevación

- Radios: `--r-sm` 6 · `--r-md` 12 · `--r-lg` 20 · `--r-pill` 999.
- Sombras: `--sh-1` (cards), `--sh-2` (hover/elevadas), `--sh-focus` (anillo de foco accesible).

## 8. Iconografía

Stroke lineal, 1.5 px, end-caps redondeados. Tamaño base 24 px. Color heredado de `currentColor`.

## 9. Activos generados con IA

Los SVG de marca (`isotype`, `logo-horizontal`, `favicon`, `og-image`) fueron dibujados a mano (rutas vectoriales). No se utilizaron generadores de imagen por IA. Si en el futuro se incorporan ilustraciones generativas, marcarlas en el README y en los `alt`.

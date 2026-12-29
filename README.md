# VASKO

> **Proyecto archivado.** El sitio se dio de baja en diciembre de 2026 y este repositorio queda como registro.

Pedales y amplificadores hechos a mano por Juan Ignacio Inzaugarat. Era una landing de una sola página, en
español, con el portfolio de trabajos y los links de contacto
([Instagram](https://www.instagram.com/vaskoamps_effects) y
[YouTube](https://www.youtube.com/channel/UCBYa0-4bTeXqrDwh1k218NQ)).

Dominio: `vaskohandmade.com` (ya no está en línea).

## Cómo se veía

Capturas del sitio original (2017-2018), tomadas en producción el 28 de diciembre de 2026 con Chromium
1440×900 (escritorio) y 390×844 (móvil).

| Escritorio | Móvil |
| --- | --- |
| <img src="docs/screenshots/00-desktop-pagina-completa.jpg" alt="Página completa en escritorio" width="480"> | <img src="docs/screenshots/11-mobile-pagina-completa.jpg" alt="Página completa en móvil" width="200"> |

En la captura de página completa de escritorio el video de YouTube no aparece, porque los iframes no se
renderizan en ese modo; sí se ve en la captura de la sección.

**Inicio:** slider a pantalla completa con dos fotos (amplificador Blues Mojo y reverb Belton).

![Inicio](docs/screenshots/01-desktop-inicio.jpg)

**About me ("CircuitoS MusicaleS"):** propuesta y los tres servicios: pedales, amplificadores y rehousing.

![About me](docs/screenshots/02-desktop-about.jpg)

**Portfolio:** 12 trabajos con filtros (All, Pedals, Amps, Rehousing) en grilla tipo masonry.

![Portfolio](docs/screenshots/03-desktop-portfolio.jpg)

Filtro "Amps" activo y efecto al pasar el mouse sobre un trabajo:

![Filtro y hover](docs/screenshots/07-desktop-filtro-amps-hover.jpg)

Cada foto se abría en un lightbox con navegación:

![Lightbox](docs/screenshots/08-desktop-lightbox.jpg)

**Cita** de Luis Alberto Spinetta con fondo parallax:

![Cita](docs/screenshots/04-desktop-cita.jpg)

**Qué me inspira:** texto del autor y video "Vasko 18W":

![Qué me inspira](docs/screenshots/05-desktop-que-me-inspira.jpg)

**Footer:** nombre, email de contacto y redes:

![Footer](docs/screenshots/06-desktop-footer.jpg)

**Página 404:**

![404](docs/screenshots/12-desktop-404.jpg)

| Móvil: inicio | Móvil: menú lateral |
| --- | --- |
| <img src="docs/screenshots/09-mobile-inicio.jpg" alt="Inicio en móvil" width="240"> | <img src="docs/screenshots/10-mobile-menu.jpg" alt="Menú lateral en móvil" width="240"> |

## Código

El código de este repositorio es la última versión del sitio, migrada a [Astro](https://astro.build)
con el mismo diseño. La versión original era HTML estático con jQuery, Bootstrap 3 y Revolution Slider.

Para verlo localmente (Node 22.23.4 o superior):

```sh
npm install
npm run dev      # http://localhost:4321
```

| Ruta | Qué hay |
| --- | --- |
| `src/pages/` | `index.astro` (one-page) y `404.astro` |
| `src/components/` | Una sección por componente: Header, Hero, About, Portfolio, Quote, Inspiration, Footer, SectionNav |
| `src/data/portfolio.ts` | Trabajos del portfolio (título, alt, categoría, imagen) |
| `src/assets/` | Imágenes; Astro genera versiones WebP optimizadas en el build |
| `src/icons/` | Íconos SVG |
| `src/styles/global.css` | Tokens de diseño y estilos base |

## Historial

- **2017:** primera versión del sitio.
- **2018:** última actualización de la versión original.
- **2026:** migración a Astro y baja del sitio.

## Licencia

[MIT](LICENSE.txt).

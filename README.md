[![Build & deploy](https://github.com/nisevi/vaskohandmade/actions/workflows/deploy.yml/badge.svg)](https://github.com/nisevi/vaskohandmade/actions/workflows/deploy.yml)

# VASKO

Pedales y amplificadores hechos a mano. Sitio: <https://vaskohandmade.com>

## Desarrollo

Requiere Node 22.23.4 o superior (lo exige Astro, ver `engines` en `package.json`). CI y `.nvmrc` usan Node 24.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check + build estático en dist/
npm run preview  # sirve dist/ localmente
```

### Estructura

| Ruta | Qué hay |
| --- | --- |
| `src/pages/` | `index.astro` (one-page) y `404.astro` |
| `src/components/` | Una sección por componente: Header, Hero, About, Portfolio, Quote, Inspiration, Footer, SectionNav |
| `src/data/portfolio.ts` | Trabajos del portfolio (título, alt, categoría, imagen) |
| `src/assets/` | Imágenes originales; Astro genera versiones WebP optimizadas y responsive en el build |
| `src/icons/` | Íconos SVG (extraídos de la fuente Flaticon original) |
| `src/styles/global.css` | Tokens de diseño y estilos base |

**Agregar un trabajo al portfolio:** copiar la foto a `src/assets/portfolio/` con un nombre descriptivo
(se mantiene en la URL final, sirve para SEO), importarla en `src/data/portfolio.ts` y sumar una entrada a `works`.

## Arquitectura

Todo en la cuenta AWS personal, región `us-east-1`:

1. **Route 53** (zona `vaskohandmade.com`): registros alias `A`/`AAAA` del apex hacia CloudFront;
   `www` es un `CNAME` al apex.
2. **CloudFront** (`EBS2T6IUF97JC`): atiende `vaskohandmade.com` y `www.vaskohandmade.com` con el
   certificado ACM `*.vaskohandmade.com`, redirige HTTP a HTTPS y sirve `index.html` como raíz.
   Los errores 403/404 de S3 se responden con `/404.html`.
3. **S3** (bucket privado `vaskohandmade`): CloudFront lo lee por el endpoint REST con una Origin Access
   Identity; el bucket no es público.
4. El bucket está versionado: las versiones anteriores pasan a Glacier a los 30 días y se eliminan a los 60.

## Deploy continuo

GitHub Actions (`.github/workflows/deploy.yml`):

- **Pull requests:** `npm ci` + `npm run build` (incluye `astro check`).
- **Push a `master`:** build, sync a S3 y invalidación de CloudFront.
  - `_astro/*` (assets con hash) se sube con `Cache-Control: immutable` de 1 año.
  - HTML y el resto se sube con `max-age=0, must-revalidate`.

La autenticación con AWS es por **OIDC**: no hay access keys guardadas en GitHub. El job asume un rol IAM
que solo confía en `repo:nisevi/vaskohandmade:ref:refs/heads/master`.

Variables del repositorio (Settings → Secrets and variables → Actions → Variables):

| Variable | Ejemplo |
| --- | --- |
| `AWS_DEPLOY_ROLE_ARN` | `arn:aws:iam::<cuenta>:role/vaskohandmade-github-deploy` |
| `AWS_REGION` | región del bucket |
| `S3_BUCKET` | `vaskohandmade` |
| `CLOUDFRONT_DISTRIBUTION_ID` | `E...` |

## Dominio

| Dato | Valor |
| --- | --- |
| Dominio | `vaskohandmade.com` |
| Registrador | Amazon Registrar, Inc. (Route 53 Domains) |
| Registrado | 2017-10-13 |
| Vence | 2027-10-13 |
| Renovación automática | Activada; se renovó todos los años de 2018 a 2026, cada septiembre |
| Bloqueo de transferencia | Activado (`clientTransferProhibited`) |
| Privacidad WHOIS | Activada |
| Nameservers | `ns-423.awsdns-52.com`, `ns-935.awsdns-52.net`, `ns-1455.awsdns-53.org`, `ns-1718.awsdns-22.co.uk` |

Recursos de AWS:

| Recurso | Identificador |
| --- | --- |
| Hosted zone Route 53 | `Z3BD2LDGMANC5I` |
| CloudFront | `EBS2T6IUF97JC` (`d3n79bq6maezlm.cloudfront.net`) |
| Origin Access Identity | `E1KC9G5WRYUV5L` |
| Certificado ACM | `*.vaskohandmade.com` (`3d94d260-7f7b-4607-be7a-4495ea18393d`) |
| Bucket S3 | `vaskohandmade` |

### Pendientes de la infra

Detectados el 28 de diciembre de 2026, sin corregir todavía:

- **Soft 404:** CloudFront responde las páginas inexistentes con `/404.html` pero con status 200.
- **`www` no redirige** al dominio raíz: sirve el mismo contenido.
- CloudFront tiene la **compresión apagada** y acepta **TLS 1.1** como mínimo.
- El bucket tiene una **configuración de website sin uso** que redirige a `vaskohandmande.com` (con un typo).
  No afecta al sitio porque CloudFront lee el bucket por REST.

## Sitio original (2017-2018)

Antes de la migración a Astro, el sitio era HTML estático con jQuery 2.2, Bootstrap 3, Revolution Slider 5,
Isotope, Magnific Popup y Jarallax, deployado con CircleCI (`aws s3 sync` con un usuario IAM con access key).
El último deploy de esa versión fue el 17 de marzo de 2018. El usuario IAM `circleci` se eliminó el
28 de diciembre de 2026.

El código original quedó en el historial de git. Para verlo localmente:

```sh
git worktree add ../vasko-original 65a6eba
python3 -m http.server 8000 --directory ../vasko-original/website
# abrir http://localhost:8000
```

### Cómo se veía

Capturas tomadas del sitio en producción el 28 de diciembre de 2026, con Chromium 1440×900 (escritorio)
y 390×844 (móvil).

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

En esa versión, el menú móvil se abría y se cerraba en el mismo toque, porque dos handlers de `script.js`
alternaban la clase `show-menu`. La captura del menú se tomó forzándolo abierto.

## Historial

- **2017-10-13:** registro del dominio y primer commit.
- **2018-03-17:** último commit y último deploy de la versión original.
- **2018 a 2026:** renovación automática del dominio cada septiembre.
- **2026-12-28:** documentación del estado original con capturas; eliminación del usuario IAM `circleci`
  y de CircleCI en GitHub; migración a Astro con deploy por GitHub Actions + OIDC.

## Licencia

[MIT](LICENSE.txt).

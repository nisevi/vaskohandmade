# VASKO

> **Proyecto archivado.** Este repositorio documenta cómo era el sitio <https://vaskohandmade.com> antes de darlo de baja.
> El código de `website/` es exactamente lo que estaba publicado: se verificó que los 209 archivos del bucket S3
> coinciden en nombre y tamaño con `website/` en `master`.

Sitio institucional de **Vasko**, taller de pedales de efectos y amplificadores valvulares hechos a mano por
Juan Ignacio Inzaugarat. Era una landing de una sola página, en español, con el portfolio de trabajos
y los links de contacto ([Instagram](https://www.instagram.com/vaskoamps_effects) y
[YouTube](https://www.youtube.com/channel/UCBYa0-4bTeXqrDwh1k218NQ)).

## Cómo se veía

Capturas tomadas del sitio en producción el 28 de diciembre de 2026, con Chromium 1440×900 (escritorio)
y 390×844 (móvil).

| Escritorio | Móvil |
| --- | --- |
| <img src="docs/screenshots/00-desktop-pagina-completa.jpg" alt="Página completa en escritorio" width="480"> | <img src="docs/screenshots/11-mobile-pagina-completa.jpg" alt="Página completa en móvil" width="200"> |

En la captura de página completa de escritorio el video de YouTube no aparece, porque los iframes no se
renderizan en ese modo; sí se ve en la captura de la sección.

### Secciones (escritorio)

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

### Móvil

| Inicio | Menú lateral |
| --- | --- |
| <img src="docs/screenshots/09-mobile-inicio.jpg" alt="Inicio en móvil" width="240"> | <img src="docs/screenshots/10-mobile-menu.jpg" alt="Menú lateral en móvil" width="240"> |

### Trabajos del portfolio

| Trabajo | Categoría |
| --- | --- |
| Reverb con módulo Belton | Pedals |
| Amplificador basado Fender Champ | Amps |
| Overdrive símil Zendrive | Pedals |
| Booster símil Super HardOn | Pedals |
| Amplificador valvular 40w | Amps |
| Rehousing Fender Superchamp (foto vertical) | Rehousing |
| Fuzz símil Big Muff Violet Ram | Pedals |
| Amplificador valvular símil Marshall 1974x | Amps |
| Distorsión High gain símil Triple Wreck | Pedals |
| Booster símil RC Booster | Pedals |
| Amplificador Blues Mojo 7w Valvular | Amps |
| Rehousing Fender Superchamp (foto horizontal) | Rehousing |

Las fotos originales están en `website/assets/custom/images/vasko/portfolio/`.

## Verlo localmente

Es HTML estático, sin build:

```sh
python3 -m http.server 8000 --directory website
# abrir http://localhost:8000
```

Los estilos fuente están en `website/assets/custom/scss/`, compilados a mano a `style.css`.

## Stack

- HTML, SCSS y JavaScript con jQuery 2.2.
- Bootstrap 3, Font Awesome 4 y una fuente de íconos de Flaticon.
- Plugins: Revolution Slider 5 (slider), Isotope + imagesLoaded (portfolio), Magnific Popup (lightbox),
  Jarallax (parallax), jQuery Sticky (header) y Progress Tracker (indicador lateral de secciones).
- Fuentes Roboto y Roboto Slab desde Google Fonts.
- Google Analytics Universal (`UA-61029734-5`), que dejó de registrar datos en julio de 2023.

## Dominio

| Dato | Valor |
| --- | --- |
| Dominio | `vaskohandmade.com` |
| Registrador | Amazon Registrar, Inc. (Route 53 Domains) |
| Registrado | 2017-10-13 |
| Vence | 2027-10-13 |
| Renovación automática | Activada al momento de archivar; se renovó todos los años de 2018 a 2026, cada septiembre |
| Bloqueo de transferencia | Activado (`clientTransferProhibited`) |
| Privacidad WHOIS | Activada |
| Nameservers | `ns-423.awsdns-52.com`, `ns-935.awsdns-52.net`, `ns-1455.awsdns-53.org`, `ns-1718.awsdns-22.co.uk` |

Registros DNS (zona `Z3BD2LDGMANC5I`):

| Nombre | Tipo | Valor |
| --- | --- | --- |
| `vaskohandmade.com` | A / AAAA (alias) | CloudFront `d3n79bq6maezlm.cloudfront.net` |
| `www.vaskohandmade.com` | CNAME | `vaskohandmade.com` |
| `_8e06…a0.vaskohandmade.com` | CNAME | Validación del certificado ACM |

## Infraestructura en AWS

Todo en la cuenta AWS personal, región `us-east-1`.

```mermaid
flowchart LR
  U[Navegador] -->|DNS| R53[Route 53<br/>vaskohandmade.com]
  R53 -->|alias A/AAAA| CF[CloudFront<br/>EBS2T6IUF97JC<br/>apex + www, HTTPS]
  CF -->|REST + Origin Access Identity| S3[(S3 privado<br/>vaskohandmade<br/>versionado)]
  S3 -.->|versiones viejas| GL[Glacier a los 30 días,<br/>borrado a los 60]
```

| Recurso | Identificador | Configuración |
| --- | --- | --- |
| Bucket S3 | `vaskohandmade` | Privado, versionado. Lifecycle: versiones no actuales a Glacier a los 30 días y borradas a los 60; uploads incompletos se abortan a los 7 días |
| Origin Access Identity | `E1KC9G5WRYUV5L` | Única identidad con `s3:GetObject` sobre el bucket |
| CloudFront | `EBS2T6IUF97JC` (`d3n79bq6maezlm.cloudfront.net`) | Alias `vaskohandmade.com` y `www.vaskohandmade.com`; raíz `index.html`; HTTP redirige a HTTPS; HTTP/2 e IPv6; TTL por defecto 1 día; errores 400/403/404/405/416 responden `/404.html` |
| Certificado ACM | `*.vaskohandmade.com` (`3d94d260-7f7b-4607-be7a-4495ea18393d`) | Validado por DNS |
| Hosted zone Route 53 | `Z3BD2LDGMANC5I` | Ver tabla de registros |

### Deploy

Se hacía con CircleCI: en cada push a `master` corría `aws s3 sync website/ s3://vaskohandmade/ --delete`
con las credenciales del usuario IAM `circleci`. No invalidaba la caché de CloudFront. El último deploy fue
el 17 de marzo de 2018. El diagrama original del proceso está en [`continuous-deployment.png`](continuous-deployment.png).

El usuario IAM `circleci` (y su access key) se eliminó el 28 de diciembre de 2026, así que ese pipeline ya
no puede deployar. Por eso se quitó `.circleci/config.yml` del repo; queda en el historial de git.

## Problemas conocidos al archivar

Quedan registrados para quien quiera retomar algo de este código:

- **Menú móvil:** al tocar el botón de hamburguesa el menú se abre y se cierra en el mismo toque, porque dos
  handlers en `script.js` alternan la clase `show-menu` (el del botón y el que cierra al tocar el contenido).
- **Soft 404:** CloudFront responde las páginas inexistentes con `/404.html` pero con status 200.
- **`www` no redirige** al dominio raíz: sirve el mismo contenido.
- CloudFront tiene la **compresión apagada** y acepta **TLS 1.1** como mínimo.
- El bucket tiene una **configuración de website sin uso** que redirige a `vaskohandmande.com` (con un typo).
  No afecta al sitio porque CloudFront lee el bucket por REST.
- Hay tres versiones de jQuery en `vendor/` y archivos PHP de Revolution Slider que se publicaban sin usarse.

## Baja del sitio (checklist)

Pendiente de ejecutar. Orden sugerido:

1. [ ] Deshabilitar la distribución CloudFront `EBS2T6IUF97JC`, esperar a que quede `Deployed` y eliminarla.
2. [ ] Eliminar la Origin Access Identity `E1KC9G5WRYUV5L`.
3. [ ] Eliminar el certificado ACM `*.vaskohandmade.com`.
4. [ ] Vaciar el bucket `vaskohandmade`, incluyendo **todas las versiones y delete markers** (está versionado), y eliminarlo.
5. [ ] Decidir qué hacer con el dominio:
   - **Conservarlo** (evita que lo use un tercero): dejar la renovación automática y la hosted zone.
   - **Liberarlo:** borrar los registros y la hosted zone `Z3BD2LDGMANC5I`, y desactivar la renovación automática
     antes de septiembre de 2027 (AWS la cobra unas cinco semanas antes del vencimiento del 2027-10-13).
6. [ ] Archivar este repositorio en GitHub (Settings → Archive) y quitar el `homepageUrl`.

## Historial

- **2017-10-13:** registro del dominio y primer commit.
- **2018-03-17:** último commit y último deploy.
- **2018 a 2026:** renovación automática del dominio cada septiembre.
- **2026-12-28:** documentación del estado final, capturas y eliminación del usuario IAM `circleci`.

## Licencia

[MIT](LICENSE.txt).

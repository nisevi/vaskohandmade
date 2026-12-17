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

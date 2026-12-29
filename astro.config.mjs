// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://vaskohandmade.com',
  // S3 sirve /index.html por carpeta solo con el website endpoint; con 'file'
  // el 404 queda en /404.html y no dependemos de reescrituras.
  build: { format: 'file' },
  trailingSlash: 'never',
});

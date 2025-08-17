import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [react(), tailwind()],
  // Las variables de entorno se cargan automáticamente en Astro
  // No necesitas configuración adicional para variables que empiezan con PUBLIC_
});
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://know.urjamorendha.com',
  integrations: [react()],
  trailingSlash: 'ignore',
});

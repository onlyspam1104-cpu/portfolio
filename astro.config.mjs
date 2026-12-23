import { createHash } from 'node:crypto';
import { defineConfig } from 'astro/config';

// The one inline script Astro doesn't hash for us (BaseLayout's <script is:inline>).
// If that script changes, change it here too, or the browser will refuse to run it.
const jsFlag = "document.documentElement.classList.add('js');";
const sha256 = (s) => `sha256-${createHash('sha256').update(s).digest('base64')}`;

// Unfinished experiments: available while developing, never built into the public site.
const labPages = {
  name: 'lab-pages-dev-only',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command === 'dev') injectRoute({ pattern: '/lab/curious-form', entrypoint: './src/lab/curious-form/page.astro' });
    },
  },
};

export default defineConfig({
  site: 'https://knowurjamorendha.vercel.app',
  integrations: [labPages],
  trailingSlash: 'ignore',
  vite: { build: { sourcemap: false } },
  security: {
    // Content Security Policy: only this site's own scripts run, and the contact form can only
    // send to Web3Forms. frame-ancestors has to be a real header, so it lives in vercel.json.
    csp: {
      directives: [
        "default-src 'self'",
        // Apple's servers, for the album cover and song preview on the About page (Hobbies.astro).
        "img-src 'self' data: blob: https://is1-ssl.mzstatic.com",
        "media-src 'self' https://audio-ssl.itunes.apple.com",
        "font-src 'self' data:",
        "connect-src 'self' https://api.web3forms.com",
        "form-action 'self' https://api.web3forms.com",
        "object-src 'none'",
        "frame-src 'none'",
        "base-uri 'none'",
      ],
      scriptDirective: { hashes: [sha256(jsFlag)] },
      // Components pass sizes and tilts through style="" attributes; <style> blocks stay hashed.
      styleDirective: { resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },
});

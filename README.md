# know.urjamorendha.com

Portfolio site for Urja Morendha. Astro + React islands + TypeScript, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

```
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # static output in dist/
```

- Design tokens: `src/styles/tokens.css`
- Contact details and project list: `src/lib/site.ts`
- Placeholders are marked with the `.placeholder` class so they are easy to find and replace.
- Locked case studies live in the private `portfolio-locked` repository and are encrypted at build time (stage 7).

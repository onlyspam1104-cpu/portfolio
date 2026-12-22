# knowurjamorendha.vercel.app

Portfolio site for Urja Morendha. Astro + TypeScript, published by Vercel on every push to `main`.

```
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # static output in dist/
```

- Design tokens: `src/styles/tokens.css`
- Contact details and project list: `src/lib/site.ts`
- Placeholders are marked with the `.placeholder` class so they are easy to find and replace.
- Security: the content policy is set in `astro.config.mjs`, the other headers in `vercel.json`. This repository is public, so never commit passwords, private keys or NDA work.

# Donavan McGee — Portfolio

Personal portfolio for a software product founder: flagship products **Slotzy** and **Leftly**, how they are built, and professional background.

- React 19 + Vite, React Router
- Dark-first design with a light mode toggle
- Deployed on Netlify (`netlify.toml` handles SPA redirects and security headers)

## Develop

```bash
npm install
npm run dev      # local dev server
npm run lint
npm run build    # production build to dist/
```

## Content

- Product facts live in `src/data/products.js` and must match what the product repositories document.
- Screenshots in `public/images/products/` come from each app's demo mode (sample data only). Never add real customer or financial data.
- Contact details shared by the business card and contact page live in `src/data/site.js`. If the site address changes, also update `index.html`, `public/donavan-mcgee.vcf` and the two `public/portfolio-qr.*` files.

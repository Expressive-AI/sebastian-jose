# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:


## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript and enable type-aware lint rules. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


Production build and performance:

- Build: npm run build:prod (optimizes images, minifies assets, and emits gzip/brotli)
- Headers: public/_headers sets long cache and HSTS
- SPA routing: public/_redirects
- Sitemap/robots: use your domain sebastian-jose.expressiveai.in

Deployment tips:

- Enable HTTPS and redirect HTTP->HTTPS in your host
- If using Netlify, drop the site, _headers and _redirects are picked up automatically
- If using GitHub Pages, CNAME file sets the custom domain

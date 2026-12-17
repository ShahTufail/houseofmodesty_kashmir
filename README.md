# House of Modesty

A React unveiling page for House of Modesty's winter collection, bundled with Webpack.

## Run locally

```sh
npm install
npm run dev
```

Useful scripts:

- `npm run build` creates the production site in `dist/`.
- `npm run preview` serves the production build locally.
- `npm run lint` checks the source with Oxlint.

## Deploy to Cloudflare Workers

The repository includes `wrangler.jsonc` to deploy the static site in `dist` and avoid framework auto-detection. Connect this repository to a Cloudflare Worker using Git integration, then configure:

- **Production branch:** `main`
- **Build command:** `npm run build`
- **Deploy command:** `npm run deploy`
- **Root directory:** repository root

Cloudflare will build and deploy each push to `main`. Add `houseofmodesty.in` and `www.houseofmodesty.in` under the Worker’s **Settings → Domains & Routes** after the first successful deployment.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this project to its `main` branch.
2. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.
3. The workflow at `.github/workflows/deploy.yml` builds and deploys the site on every push to `main`.

The site uses a root-relative asset path, ready for a custom domain. In **Settings → Pages → Custom domain**, enter the domain you purchased and save it. Add the DNS records GitHub recommends at your domain registrar (typically GitHub Pages A records for an apex domain, or a CNAME to `<username>.github.io` for a subdomain). For this Actions deployment, add a `public/CNAME` file containing the exact domain before launch. Wait for DNS to propagate, then enable **Enforce HTTPS**.

## Add your brand identity

- The header and footer logo is cropped from the front of the supplied brand card at `public/brand-logo.png`. Replace it with a high-resolution logo when available.
- Replace `public/brand-mark.svg` with your square favicon/brand mark.
- Update the brand name, collection titles, launch time, and Instagram profile together in `src/config/brand.js`. The launch is currently set to **20 December 2026 at 12:00 PM IST**.
- Adjust the ivory-and-gold brand palette in the CSS variables at the top of `src/index.css`.
- Before launch, the site shows only the closed gift-box artwork in `public/winter-reveal-box.svg`. The collection illustration in `public/winter-collection.svg` and collection-specific text are rendered only after the configured launch time.
- Replace those two SVGs with approved brand artwork when ready. Keep the release artwork in the launched branch of `src/components/RevealCard.jsx` and the launch-gated content in `src/pages/HomePage.jsx`.
- `public/instagram-qr.png` is a fresh, high-resolution QR for the Instagram URL in `src/config/brand.js`. The card's printed QR crop did not pass checksum validation, so it was replaced with a verified code.
- Pages are split into reusable components under `src/components/`, route views under `src/pages/`, and the shared shell in `src/layouts/`.

## Before launch

- Update the title and description in `index.html` when final brand copy is ready.

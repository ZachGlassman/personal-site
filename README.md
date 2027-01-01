# personal-site

My personal website with basic contact information and links.

[![Netlify Status](https://api.netlify.com/api/v1/badges/edeed704-072e-4864-88de-6a64e6031277/deploy-status)](https://app.netlify.com/sites/vibrant-beaver-8c9ce5/deploys)

## Stack

Plain static HTML, CSS, and vanilla JavaScript with no framework or runtime dependencies:

- `index.html` — main landing page with Open Graph / Twitter metadata and JSON-LD
- `notes.html` & `notes/` — archive of 10 LaTeX class note PDFs (487 pages) brought over from the original site
- `404.html` — custom dark-themed error page matching the main site
- `styles.css` — shared stylesheet (responsive layout, accessible contrast, reduced-motion styles)
- `app.js` — interactive harmonic canvas background and footer year helper
- `favicon.svg` & `og-image.png` — site icon and `1200×630` social preview image
- `robots.txt` & `sitemap.xml` — crawler metadata

## Netlify

`netlify.toml` is configured for a plain static deploy:

- Copies the static files directly into `public/` and publishes that directory
- Configures strict security headers (including `Content-Security-Policy` and `Strict-Transport-Security`) and revalidating cache headers for unhashed assets
- Pins `HUGO_VERSION` only as a temporary workaround because Netlify's dashboard build image still requests Hugo until cleared in site settings

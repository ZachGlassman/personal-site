# personal-site

My personal website with some basic information about me.

[![Netlify Status](https://api.netlify.com/api/v1/badges/edeed704-072e-4864-88de-6a64e6031277/deploy-status)](https://app.netlify.com/sites/vibrant-beaver-8c9ce5/deploys)

## Stack

This site is a single, static `index.html` file with inline CSS and no framework/runtime dependencies.

## Netlify

This repo includes `netlify.toml` configured to avoid the common deploy error:

- `publish = "public"`
- No Hugo or other framework build step is used
- The build copies the deployable static files into `public/`
- Security and cache headers are configured for the current Netlify deployment format
- `public/` is generated during builds and ignored by Git

That means deploys succeed even if Netlify expects a `public` deploy directory.

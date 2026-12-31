# personal-site

My personal website with some basic information about me.

[![Netlify Status](https://api.netlify.com/api/v1/badges/edeed704-072e-4864-88de-6a64e6031277/deploy-status)](https://app.netlify.com/sites/vibrant-beaver-8c9ce5/deploys)

## Stack

This site is a single, static `index.html` file with inline CSS and no framework/runtime dependencies.

## Netlify

This repo includes `netlify.toml` configured for a plain static deploy:

- Netlify publishes from the repository root
- The build command is explicitly empty, and `HUGO_VERSION` is unset, so no Hugo or other framework build runs
- Security and cache headers are configured for the current Netlify deployment format

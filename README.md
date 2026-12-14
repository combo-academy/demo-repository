# Northstar Studio

A responsive static landing page for a fictional creative studio, styled with Tailwind CSS v4.

## Requirements

- Node.js **22** LTS (required for Tailwind CSS v4: `^22.18.0 || >=24.11.0`)
- npm

## Develop

```sh
npm install
npm run watch
```

Open `index.html` in a browser. The watch command rebuilds `styles.css` when the HTML or Tailwind input changes.

## Build

```sh
npm run build
```

The site is static: publish the `.output/public` directory together. Google Fonts and the hero image currently load from external URLs. Replace the fictional brand, sample `hello@northstar.example` email address, and image before publishing for a real business.

## Test
```sh
# Install dependencies (sync with lockfile)
npm ci

# Run Nuxt build (Tailwind CSS v4 compiles at build time)
npm run build

# Preview the built site locally
npx serve .output/public
```

### GitHub Actions CI Workflow (test locally)
The workflow can be simulated locally:

```sh
# Same as .github/workflows/static.yml
node-version: '22'
npm ci
npm run build
# Artifact: .nuxt (and .output/public)
```

> Note: Node **22** is required for Tailwind CSS v4 compatibility (`^22.18.0 || >=24.11.0`).
```

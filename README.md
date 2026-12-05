# AssistifySteve

Portfolio website for **AssistifySteve** — a Virtual Assistant, Vibe Coder, and AI Web Developer focused on AI-assisted web development and day-to-day IT support for small businesses and solo providers.

> **Simplify. Organize. Automate. Assistified.**

## Features

- **Material 3 Expressive UI**: Generous rounded surfaces, tonal containers, `DM Sans` + `Plus Jakarta Sans` typography, and spring-based Motion animations.
- **Light / Dark / System Theme Switcher**: Circular header button that cycles through Light, Dark, and System color modes with automatic wordmark switching and `localStorage` persistence.
- **Interactive Operational Flow Preview**: Clickable workflow nodes (`Web & UI`, `Vibe Coding`, `IT Support`) inside the hero showcase card.
- **Complete Service & Toolchain Overview**: Dedicated sections for About, Services, 4-step Process, Capability Areas, and a 21-item Tools & Platforms grid.
- **Client-Fit Quiz**: 3-question in-browser recommendation tool with validation and reset (no data stored or transmitted).
- **Contact & Demo Inquiry Form**: Direct email and website links alongside a validated local demo message form.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** (configured with relative `./` base path for seamless GitHub Pages subpath hosting)
- **Tailwind CSS v4**
- **Motion** (`motion/react`)
- **Lucide React**

## Local Development

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start local dev server (http://localhost:3000)
npm run dev

# Run TypeScript check and unit tests
npm run lint
npm test

# Build production static files into ./dist
npm run build
```

## Deploying to GitHub Pages

This repository includes a pre-configured GitHub Actions workflow at `.github/workflows/deploy.yml` that builds the project using `npm install --legacy-peer-deps` and deploys `./dist` to GitHub Pages.

1. Push this repository to GitHub on the `main` branch.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` (or manual run from the **Actions** tab) will automatically install dependencies, run checks, build `./dist`, and publish your site.
5. *(Optional)* To use a custom domain such as `assistifysteve.webvi.be`, add it under **Settings → Pages → Custom domain** and configure your DNS records accordingly.

## Contact

- **Email**: [steve@webvi.be](mailto:steve@webvi.be) · [pascua.stephen.va@gmail.com](mailto:pascua.stephen.va@gmail.com)
- **Websites**: [webvi.be](https://webvi.be) · [assistifysteve.webvi.be](https://assistifysteve.webvi.be)

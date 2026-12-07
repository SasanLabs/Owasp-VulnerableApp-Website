<p align="center">
  <!-- <img src="public/assets/owasp.png" alt="OWASP" width="140" /> -->
  <img src="public/assets/vulnerableapp.png" alt="VulnerableApp" width="300">
</p>

<h1 align="center">OWASP VulnerableApp Website</h1>

<p align="center">
  The official landing page for <a href="https://sasanlabs.github.io/Owasp-VulnerableApp-Website/">OWASP VulnerableApp</a> —
  a platform of intentionally vulnerable labs for testing and benchmarking SAST and DAST security scanners.
</p>

<p align="center">
  <a href="https://github.com/SasanLabs/Owasp-VulnerableApp-Website/actions/workflows/deploy.yml">
    <img src="https://github.com/SasanLabs/Owasp-VulnerableApp-Website/actions/workflows/deploy.yml/badge.svg" alt="Build and deploy" />
  </a>
  <a href="https://github.com/SasanLabs/Owasp-VulnerableApp-Website/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/license-Apache--2.0-blue.svg" alt="Apache 2.0 License" />
  </a>
  <a href="https://github.com/SasanLabs/Owasp-VulnerableApp-Website/stargazers">
    <img src="https://img.shields.io/github/stars/SasanLabs/Owasp-VulnerableApp-Website" alt="Stars" />
  </a>
  <a href="https://github.com/SasanLabs/Owasp-VulnerableApp-Website/issues">
    <img src="https://img.shields.io/github/issues/SasanLabs/Owasp-VulnerableApp-Website" alt="Open issues" />
  </a>
</p>

<p align="center">
  <a href="https://github.com/SasanLabs/Owasp-VulnerableApp-Website"><strong>Live site »</strong></a>
  <a>Update this link on readme when website is deployed</a>
</p>

---

## About

VulnerableApp is an [OWASP project](https://owasp.org/www-project-vulnerableapp/) used by security teams, scanner authors, students and researchers to benchmark SAST/DAST tools against known, reproducible vulnerabilities. This repository is its public-facing landing page: where people learn what the project is, see its architecture, and find out how to run it.

The site is a static build with no backend — it introduces the project and links out to the actual labs, docs and GitHub repositories.

Design built from the project's Figma wireframes.
Figma file `<https://www.figma.com/design/nAkU7mEUYNVpJSJb3lNIxR/VulnerableApp-Designs?m=auto&t=O8ibGdzf5xsktXuX-1>`

## Features

- 🌓 **Dark and light themes**, with a toggle that remembers the visitor's choice and follows their system preference on first visit
- 📱 **Fully responsive**, with dedicated layouts for desktop, tablet and mobile
- 🧩 **Component-based content** — labs, features, vulnerability categories and use cases are data-driven, so adding a new card means adding a data entry, not copy-pasting markup
- ⚡ **Zero-JS by default** — pages are static HTML/CSS; JavaScript is used only for small interactions (theme toggle, mobile menu, carousel, copy-to-clipboard)
- ♿ **Accessible** — labeled icon buttons, visible focus states, reduced-motion support, and live-region announcements for copy actions
- 🚀 **Automated deploys** — every push to `main` builds and publishes the site via GitHub Actions, with no manual steps

## Tech stack

| | |
|---|---|
| **Framework** | [Astro](https://astro.build) (static output, no server runtime) |
| **Styling** | Plain CSS with custom properties for theming |
| **Scripting** | Vanilla JavaScript (no framework runtime shipped to the browser) |
| **Hosting** | [GitHub Pages](https://pages.github.com/) |
| **CI/CD** | [GitHub Actions](https://github.com/features/actions) |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) `>= 22.23.4`
- npm (bundled with Node)

### Installation

```bash
git clone https://github.com/SasanLabs/Owasp-VulnerableApp-Website.git
cd Owasp-VulnerableApp-Website
npm install
```

### Development

```bash
npm run dev
```

Opens the dev server at `http://localhost:4321` with hot reload.

### Production build

```bash
npm run build      # outputs the static site to dist/
npm run preview    # serve the production build locally
```

| Command | Action |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start the local dev server |
| `npm run build` | Build the static site to `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

Standard [Astro project structure](https://docs.astro.build/en/basics/project-structure/):

```
Owasp-VulnerableApp-Website/
├── .github/workflows/   # Build & deploy automation
├── public/               # Static files (images, favicon) — used as-is
├── src/
│   ├── pages/            # Each file here = one page (index.astro = homepage)
│   ├── layouts/          # Shared page shell (<head>, global structure)
│   ├── components/       # Reusable UI, grouped by where it's used
│   ├── assets/           # Images imported in code (bundled with hashed names)
│   ├── data/              # Page content as data (easy to edit, no markup needed)
│   ├── scripts/          # Client-side JS
│   ├── styles/           # Global CSS & theme variables
│   └── config.js          # External links in one place
├── astro.config.mjs      # Site & deployment config
└── package.json
```

A new page goes in `pages/`, new UI goes in `components/`, new content goes in `data/`.

## Deployment

The site deploys automatically via **GitHub Actions** (`.github/workflows/deploy.yml`) on every push to `main`:

1. Installs dependencies and runs `npm run build`
2. Uploads the `dist/` output as a Pages artifact
3. Deploys it to GitHub Pages

No manual build or upload is required. To enable it on a fresh fork, set **Settings → Pages → Source → GitHub Actions**.

The site is served as a GitHub Pages *project* site at:
➡️ **https://sasanlabs.github.io/Owasp-VulnerableApp-Website/**

If the project later moves to a custom domain, add a `public/CNAME` file and update `base` in `astro.config.mjs` accordingly.

## Contributing

Contributions are welcome! This is a community-maintained OWASP project.

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-change`
3. Make your changes and test locally with `npm run dev`
4. Commit using a clear, descriptive message
5. Push and open a pull request against `main`

Please open an issue first for larger changes, so the approach can be discussed before significant work is done.

### Reporting issues

Found a bug, broken link, or accessibility issue? [Open an issue](https://github.com/SasanLabs/Owasp-VulnerableApp-Website/issues/new) with steps to reproduce and, if relevant, a screenshot.

## Related projects

- [OWASP VulnerableApp](https://github.com/SasanLabs/VulnerableApp) — the core vulnerable application and lab suite this site promotes
- [OWASP Project Page](https://owasp.org/www-project-vulnerableapp/) — the project's listing on owasp.org

## License

This project is licensed under the **Apache License 2.0** — see [`LICENSE`](./LICENSE) for details.

## Acknowledgements

- [OWASP Foundation](https://owasp.org/) for hosting the project
- [SasanLabs](https://github.com/SasanLabs) for maintaining VulnerableApp
- All [contributors](https://github.com/SasanLabs/Owasp-VulnerableApp-Website/graphs/contributors) to this repository

---

<!-- <p align="center">Built with ❤️ for the application security community.</p> -->

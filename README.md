# DocuMind — Official Product Website

Marketing website for **DocuMind**, an offline-first AI-powered desktop study assistant for Windows built by [Shoumil Mandal](https://itsmeshoum.vercel.app/).

> Learn anywhere. Stay offline.

## Overview

This is a standalone static marketing website built with:

- **React 19** + **Vite 6**
- **Modern custom CSS** with design tokens (`src/styles/tokens.css`)
- **Motion for React** (`motion`) with `prefers-reduced-motion` support
- **Lucide React** icons
- **Locally bundled Inter Variable font** (`@fontsource-variable/inter`)

No backend, database, authentication, analytics, or cookies are used. All interactive previews run strictly on curated local sample data.

## Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

The production bundle is generated in `dist/`.

## Release Configuration

Download links, SHA256 checksum, file size, and version metadata are centralized in [`src/config/release.js`](src/config/release.js).

Current release: **Windows x64 · v1.0.0 · 145.68 MiB** (`DocuMind-Setup.exe`).

To publish a future release, update only `version`, `installerFilename`, `installerSize`, `installerUrl`, `releaseUrl`, and `sha256` inside `src/config/release.js`.

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── DownloadSection.{jsx,css}
│   │   ├── FAQ.{jsx,css}
│   │   ├── Features.{jsx,css}
│   │   ├── Footer.{jsx,css}
│   │   ├── Hero.{jsx,css}
│   │   ├── HowItWorks.{jsx,css}
│   │   ├── Navbar.{jsx,css}
│   │   ├── PrivacySection.{jsx,css}
│   │   ├── ProductShowcase.{jsx,css}
│   │   ├── ScreenshotSection.{jsx,css}
│   │   ├── SystemRequirements.{jsx,css}
│   │   └── WindowsIcon.jsx
│   ├── config/
│   │   └── release.js
│   ├── data/
│   │   └── content.js
│   ├── styles/
│   │   ├── global.css
│   │   └── tokens.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vercel.json
└── vite.config.js
```

## Deploying to Vercel

This project includes a minimal `vercel.json` configuration for Vite.

1. Push this directory to a Git repository (separate from the desktop application).
2. Import the repository in Vercel.
3. Keep the default Vite settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy.

## Links

- GitHub: https://github.com/shoum217-cpu/DocuMind
- Portfolio: https://itsmeshoum.vercel.app/
- LinkedIn: https://www.linkedin.com/in/shoumil-mandal-742750379/

# Peyman.Pro — Personal Portfolio & Resume

[![Live Site](https://img.shields.io/badge/Live-peyman.pro-AE944F?style=flat-square)](https://peyman.pro/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](./LICENSE)

Personal portfolio and interactive resume website for **Peyman** (**XAMT.Pro**) — Full-Stack Software Engineer & Backend Team Lead with 15+ years of experience in `.NET`, distributed systems, banking/fintech platforms, and modern web development.

Live website: **[https://peyman.pro/](https://peyman.pro/)**

---

## Features

- **Bilingual Support (English & Persian / Farsi):** Instant switching between English (`en`, LTR) and Persian (`fa`, RTL), updating `html[lang]`, text direction, localized content, downloadable PDF resumes, and `Vazirmatn` typography.
- **Light & Dark Themes:** Theme toggle powered by CSS custom properties (`theme-light.scss` and `theme-dark.scss`) and theme-aware SVG brand logos.
- **Horizontal Projects Carousel & Detail Modal:** Smooth scrollable project showcase (`Projects.jsx`) with keyboard support and an interactive image gallery modal (`ProjectDetailsModal.jsx` + `@rcaferati/react-awesome-slider`).
- **Expandable Markdown Content:** Rich Markdown rendering (`react-markdown` + `remark-breaks`) with localized *Read More / Read Less* toggles (`ExpandableMarkdown.jsx`) for project descriptions and career highlights.
- **Offline Icon Registry:** All icons are bundled locally via `@iconify/react/offline` (`src/icons/icons.js`) with zero external icon CDN requests.
- **Interactive Skills & Career Timeline:** Clickable skill tiles linking to official documentation and a vertical career timeline (`react-vertical-timeline-component`) with main tech and tag badges.
- **About & XAMT.Pro Brand Showcase:** Polaroid-style profile cards, direct EN/FA PDF resume downloads, and social profile links.
- **SEO & Accessibility Ready:** Semantic HTML landmarks, Open Graph & Twitter Card metadata, JSON-LD `Person` structured data, `robots.txt`, `sitemap.xml`, and `manifest.json`.

---

## Tech Stack

| Category              | Technologies                                                                                                                                         |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Core**              | React 18, Vite 8                                                                                                                                     |
| **Styling**           | Sass (SCSS), Bootstrap 4, React-Bootstrap, Vazirmatn font                                                                                            |
| **UI Components**     | `@rcaferati/react-awesome-slider`, `react-vertical-timeline-component`, `react-simple-typewriter`, `react-switch`, `react-markdown`, `remark-breaks` |
| **Icons**             | `@iconify/react/offline`, `@iconify-icons/*`                                                                                                         |
| **Quality & Testing** | ESLint 10 (flat config), Vitest 5, React Testing Library, jsdom                                                                                      |

---

## Project Structure

```text
Peyman.Pro/
├── index.html                  # Entry HTML with SEO meta tags & JSON-LD schema
├── vite.config.mjs             # Vite & Vitest configuration
├── eslint.config.mjs           # ESLint flat configuration
├── public/
│   ├── download/               # English & Persian PDF resumes
│   ├── images/
│   │   ├── about/              # Profile & XAMT.Pro brand photos
│   │   └── projects/           # Project covers & gallery screenshots
│   ├── favicon.ico / .svg
│   ├── manifest.json
│   ├── og-image.jpg            # Open Graph preview image (1200x630)
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── main.jsx                # React root, Bootstrap & Vazirmatn CSS imports
    ├── App.jsx                 # Root layout, language & theme state
    ├── App.scss                # Core styles & dark-mode overrides
    ├── assets/logo/            # Light/dark SVG logos
    ├── components/
    │   ├── Header.jsx          # Hero banner, typewriter titles & theme switch
    │   ├── Language.jsx        # EN / FA language switcher
    │   ├── About.jsx           # Bio, PDF resume download & XAMT.Pro showcase
    │   ├── Projects.jsx        # Horizontal projects carousel
    │   ├── ProjectDetailsModal.jsx # Project gallery & tech stack modal
    │   ├── Skills.jsx          # Skills grid with official links
    │   ├── Experience.jsx      # Career timeline with expandable highlights
    │   ├── ExpandableMarkdown.jsx # Collapsible Markdown renderer
    │   ├── Footer.jsx          # Social links & copyright
    │   └── LinkedinCorner.jsx  # Top-left LinkedIn corner ribbon
    ├── data/
    │   ├── shared_data.json        # Shared name, titles, social links & skills
    │   ├── primaryLanguage.json    # English (en) content
    │   └── secondaryLanguage.json  # Persian (fa) content
    ├── icons/
    │   ├── icons.js            # Offline Iconify icon registrations
    │   └── index.jsx           # AppIcon wrapper component
    └── styles/
        ├── theme-light.scss    # Light theme CSS variables
        └── theme-dark.scss     # Dark theme CSS variables
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (recommended: Node.js 20 or 22)
- **npm** 9+

### Installation & Development

```bash
# Install dependencies
npm install

# Start the Vite development server
npm run dev
```

### Available Scripts

| Command           | Description                                                      |
| ----------------- | ---------------------------------------------------------------- |
| `npm run dev`     | Start the local Vite development server with HMR                 |
| `npm run build`   | Build the production bundle into `dist/`                         |
| `npm run preview` | Preview the production build locally                             |
| `npm run lint`    | Run ESLint across the project                                    |
| `npm test`        | Run tests with Vitest (use `npx vitest run` for a single CI run) |

---

## Customization

- **Content & Localization:** Edit `src/data/shared_data.json`, `src/data/primaryLanguage.json` (English), and `src/data/secondaryLanguage.json` (Persian).
- **Icons:** Register new offline icons in `src/icons/icons.js` and reference them by key in the JSON data or via `<AppIcon name="..." />`.
- **Themes:** Adjust CSS custom properties in `src/styles/theme-light.scss` and `src/styles/theme-dark.scss`.
- **Resumes & Images:** Replace PDFs in `public/download/` and images in `public/images/`.

---

## Credits & License


Released under the [MIT License](./LICENSE).

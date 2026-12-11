<div align="center">

<p align="right">
  <a href="./README.md">🇧🇷 Versão em Português</a> · <strong>🇺🇸 English</strong>
</p>

<a href="https://sitenuvemup.netlify.app/" target="_blank" rel="noreferrer">
  <img src="./.github/assets/readme-banner.png" alt="Site NuvemUP — Desktop and Mobile Interface" width="100%" />
</a>

<br />
<br />

# Site NuvemUP | Design Engineer Case Study

**Web experience and interactive cloud infrastructure configurator built for businesses running mission-critical ERPs without a dedicated IT team.**

<p>
  <a href="https://sitenuvemup.netlify.app/" target="_blank" rel="noreferrer">
    <img src="https://img.shields.io/badge/View_Live_Demo_%E2%86%97-B5FF7B?style=for-the-badge&logo=netlify&logoColor=070A16" alt="View Live Demo" />
  </a>
  <a href="https://nuvemup.com/" target="_blank" rel="noreferrer">
    <img src="https://img.shields.io/badge/Official_Site_(nuvemup.com)_%E2%86%97-00E5FF?style=for-the-badge&logo=googlechrome&logoColor=070A16" alt="Official Site NuvemUP" />
  </a>
</p>

<p>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-070A16?style=for-the-badge&logo=react&logoColor=00E5FF" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.8-070A16?style=for-the-badge&logo=typescript&logoColor=3178C6" alt="TypeScript" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-070A16?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS v4" /></a>
  <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-8-070A16?style=for-the-badge&logo=vite&logoColor=B5FF7B" alt="Vite" /></a>
  <a href="https://motion.dev/"><img src="https://img.shields.io/badge/Motion-12-070A16?style=for-the-badge&logo=framer&logoColor=FFFFFF" alt="Motion" /></a>
  <a href="https://www.figma.com/"><img src="https://img.shields.io/badge/Figma-Design_System-070A16?style=for-the-badge&logo=figma&logoColor=B5FF7B" alt="Figma" /></a>
</p>

<p>
  <a href="#the-product--problem-statement">Product</a> ·
  <a href="#live-walkthrough">Preview</a> ·
  <a href="#from-figma-to-code">From Figma to Code</a> ·
  <a href="#stack--performance">Stack & Performance</a> ·
  <a href="#legal-notice">Legal Notice</a>
</p>

</div>

> **Legal Notice:** This project was developed under an employment contract (CLT) for **Alterdata Software**. All intellectual property rights, trademarks, and visual assets belong to Alterdata Software. This repository is published solely for design and front-end portfolio exhibition purposes.

---

## The Product & Problem Statement

**NuvemUP** is a managed cloud server platform tailored for accounting firms, retail businesses, and SMBs that need to run Windows/Linux ERP software remotely without maintaining on-premise hardware or internal IT staff.

**What the interface solves:**
- **Eliminates technical jargon:** reframes raw infrastructure specs into clear business outcomes (end-to-end encryption, ISO 27001 compliance, remote access, and automated backups).
- **Replaces FX volatility with pricing clarity:** combines fixed-tier plans with an **Interactive BRL Configurator** that calculates vCPU, RAM, NVMe SSD, concurrent users, OS, and SQL Server licensing in real time.
- **Demonstrates value above the fold:** features a pointer- and keyboard-accessible *Before vs. After* comparison slider contrasting legacy on-premise servers against managed cloud infrastructure.

---

## Live Walkthrough

Smooth scroll flow, interactive *Before vs. After* comparator, and real-time custom server pricing calculation:

<div align="center">
  <img src="./.github/assets/nuvemup-demo.gif" alt="Walkthrough of NuvemUP landing page, interactive comparator, and live server configurator" width="100%" />
</div>

---

## From Figma to Code

Designed end-to-end in **Figma** (`1440px` layout grid, color tokens, hover states, and interactive prototypes) and translated directly into production React components while preserving typographic rhythm, visual hierarchy, and micro-interaction fidelity.

<div align="center">
  <img src="./.github/assets/design-to-code.png" alt="Mapping Figma Design System tokens to production React components" width="100%" />
</div>

### Color Palette

| Token | Hex | UI Application |
| :--- | :--- | :--- |
| **Abyss Navy** | `#070A16` | Primary dark canvas engineered for low glare and sustained readability |
| **Surface Navy** | `#0A1128` | Elevated surfaces, pricing cards, sticky navbar, and configurator panels |
| **Neon Lime** | `#B5FF7B` | Primary CTAs, headline accents, and active state indicators |
| **Cyan Pulse** | `#00E5FF` | Directional hover gradients, memory sliders, and subtle border highlights |

### Typography & UI Engineering Decisions

- **Single cohesive typeface:** **Urbanist** (`400–800`) mapped globally via Tailwind CSS v4 `@theme` (`--font-sans` and `--font-display`) in `src/index.css`.
- **Strict legibility floor (`≥ 14px`):** every caption, form label, badge, and footer note stays at or above `14px` (`0.875rem`), ensuring comfortable reading and preventing unintended iOS auto-zoom.
- **Tabular numerals (`tabular-nums`):** applied across live resource counters and BRL pricing readouts to eliminate horizontal layout jitter during slider interaction.
- **Aspect-responsive Hero:** on widescreen viewports (`1440px+`), the hero scales smoothly via `lg:h-[clamp(580px,46vw,780px)]` with `object-cover object-top` and directional feather masks so the portrait stays cleanly framed without crowding the left-aligned copy.
- **Motion & Hover Craft:** cards and buttons transition on `cubic-bezier(0.2, 0.8, 0.2, 1)` (`0.5s`) with lime-to-cyan gradient expansion, wrapped in `<MotionConfig reducedMotion="user">` to honor system accessibility preferences.

<div align="center">
  <img src="./.github/assets/configurator-demo.gif" alt="Interactive walkthrough of NuvemUP Custom Server Configurator" width="100%" />
</div>

---

## Stack & Performance

### Core Stack & Tooling

- **UI & State:** React 19 + TypeScript with modular functional components and lightweight query-string routing (`?view=configurador`, `?view=login`).
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with centralized semantic tokens in `src/index.css` and zero duplicate CSS rules.
- **Animation:** Motion (`motion/react`) configured for user-reduced-motion compliance.
- **Design & Architecture:** End-to-end Figma Design System paired with a pure, UI-decoupled catalog-matching and pricing engine verified by unit tests (`node:test`).
- **Accessibility & Asset Hygiene:** Full keyboard navigation (`ArrowLeft`/`ArrowRight` on the comparison slider, `Escape` dismissal on mobile drawer), unused asset pruning, and fast static delivery.

### Repository Structure

```text
nuvemup-web-experience/
├── .github/
│   ├── assets/                        # README showcase visuals, Figma-to-Code map & GIF
│   └── workflows/ci.yml               # Lint, unit test & production build pipeline
├── public/
│   ├── assets/
│   │   ├── images/                    # Optimized WebP photography & primary brand logo
│   │   └── logos/                     # Integrated ERP partner logos
│   ├── _redirects                     # Netlify SPA fallback routing rule
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── configurator/              # Modular configurator subcomponents (sliders, summary, modals)
│   │   ├── Navbar.tsx                 # 1440px sticky navigation & accessible mobile drawer
│   │   ├── HeroSection.tsx            # Aspect-responsive hero with directional masks
│   │   ├── BenefitsSection.tsx        # Value proposition grid & reliability showcase
│   │   ├── ComparisonSection.tsx      # Pointer + keyboard Before/After slider
│   │   ├── PlansSection.tsx           # Tiered pricing cards & custom configurator entry
│   │   ├── ServerConfiguratorView.tsx # Real-time BRL estimator & URL state orchestration
│   │   ├── IntegrationsSection.tsx    # Continuous ERP compatibility marquee
│   │   ├── SecuritySection.tsx        # Compliance & ISO 27001 certification section
│   │   ├── FaqSection.tsx             # Accessible FAQ accordion
│   │   ├── BottomCtaSection.tsx       # Bottom conversion section
│   │   ├── ParallaxReveal.tsx         # Motion reveal wrapper respecting reduced motion
│   │   ├── Footer.tsx                 # Institutional footer
│   │   └── LoginView.tsx              # Client Portal login view
│   ├── data/
│   │   ├── nuvemupContent.ts          # Content model & form validation utilities
│   │   ├── serverConfigurator.ts      # Pure VM catalog matching & BRL pricing engine
│   │   └── nuvemupContent.test.ts     # Unit tests for catalog matching & BRL pricing
│   ├── App.tsx                        # Lazy-loaded view orchestration & smooth scrolling
│   └── index.css                      # Tailwind v4 tokens & Urbanist font setup
├── eslint.config.js                   # ESLint 9 flat config for React & TypeScript
├── LICENSE                            # Intellectual property notice (Alterdata Software)
├── netlify.toml                       # Netlify build & SPA redirect configuration
├── README.md                          # Portuguese Case Study
├── README.en.md                       # English Case Study
└── package.json
```

### Running Locally

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev

# Type-check, run unit tests, and build production bundle
npm run lint
npm test
npm run build
```

---

## Legal Notice

> **Legal Notice:** This project was developed under an employment contract (CLT) for **Alterdata Software**. All intellectual property rights, trademarks, and visual assets belong to Alterdata Software. This repository is published solely for design and front-end portfolio exhibition purposes.

See [`LICENSE`](./LICENSE) for full intellectual property terms.

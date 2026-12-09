# Web Showcase — 12 Projects, One Gallery

> A single, **GitHub Pages–hosted** gallery that bundles **9 React/Vite/TypeScript
> apps** and **3 static HTML/CSS/SCSS templates** into one hardened, deployable
> monorepo. Every sub-project ships its own `robots.txt`; the repo ships a root
> `robots.txt`, `sitemap.xml`, an MIT `LICENSE`, and a full CI/CD + auto-update
> workflow set.

The showcase UI lists every project with its **tech stack** (frameworks,
libraries — including the exact **Google Fonts** used and the CDN sources), lets
you filter by type/category and search, and opens any project in an in-page
iframe viewer.

---

## Table of contents

1. [Live demo & deployment](#live-demo--deployment)
2. [The 12 projects](#the-12-projects)
3. [Repository layout](#repository-layout)
4. [How the two project types are bundled](#how-the-two-project-types-are-bundled)
5. [Tech-stack display](#tech-stack-display)
6. [Hardening summary](#hardening-summary)
7. [CDN & asset policy](#cdn--asset-policy)
8. [GitHub Actions workflows](#github-actions-workflows)
9. [Local development](#local-development)
10. [Testing](#testing)
11. [Consolidation notes (which duplicates were merged)](#consolidation-notes)
12. [License](#license)

---

## Live demo & deployment

The repository is **pre-built** — `projects/` already contains the static output
of every React app, so you can deploy it with zero build step:

1. Push this repo to GitHub.
2. In **Settings → Pages → Build and deployment → Source**, choose
   **GitHub Actions** (recommended) — the included `deploy.yml` rebuilds and
   publishes on every push to `main`.
   - _Alternative:_ choose **Deploy from a branch → `main` / root** for an
     instant publish of the pre-built `projects/` (no Actions required).

The `deploy.yml` regenerates the manifest, recompiles the showcase SCSS, rebuilds
all nine React apps, generates a correct `sitemap.xml` with the real Pages URL,
and publishes only the deployable files (`index.html`, `assets/`, `projects/`,
`robots.txt`, `sitemap.xml`, `LICENSE`, `.nojekyll`).

> The `.nojekyll` file disables Jekyll so `assets/` and `projects/` starting with
> underscores are served verbatim.

---

## The 12 projects

| #   | Project                     | Type          | Stack highlights                                                                  | Fonts                          |
| --- | --------------------------- | ------------- | --------------------------------------------------------------------------------- | ------------------------------ |
| 1   | Apex Prime Fitness          | React/Vite/TS | React 19, Vite 6, TypeScript, Tailwind CSS v4, Framer Motion, Lucide              | Inter                          |
| 2   | Ink & Rose Tattoo Studio    | React/Vite/TS | React 19, Vite 6, Tailwind CSS v4, Lucide                                         | Playfair Display, Lato         |
| 3   | Lumina Luxe Spa             | React/Vite/TS | React 19, Vite 6, Tailwind CSS v4, Lucide                                         | Cormorant Garamond, Outfit     |
| 4   | VibeFlow Music              | React/Vite/TS | React 19, Vite 6, Tailwind CSS v4, Lucide                                         | Outfit                         |
| 5   | Pulse Pads Studio           | React/Vite/TS | React 19, Vite 6, Tailwind CSS v4, Framer Motion, **Web Audio API**, Lucide       | Inter                          |
| 6   | Freelance Developer Landing | React/Vite/TS | React 19, Vite 6, Tailwind CSS v4, Framer Motion, Lucide                          | Inter                          |
| 7   | Virtual Vesak Celebration   | React/Vite/TS | React 19, Vite 6, Tailwind CSS v4, Motion, Lenis, DOMPurify, clsx, tailwind-merge | Inter                          |
| 8   | Lumière & Saveur            | React/Vite/TS | React 19, Vite 6, Tailwind CSS v4, Framer Motion, Lucide                          | Playfair Display, Lato         |
| 9   | Lumière Grand Hotel         | React/Vite/TS | React 19, Vite 6, Tailwind CSS v4, Lucide                                         | Cormorant Garamond, Montserrat |
| 10  | DigitalCraft Solutions      | Static HTML   | HTML5, CSS3, JavaScript, **SCSS**, Font Awesome 6                                 | Inter, JetBrains Mono          |
| 11  | Personal Portfolio v2       | Static HTML   | HTML5, CSS3, JavaScript, **SCSS**, Font Awesome 6 (multi-page)                    | Poppins, Roboto Mono           |
| 12  | Software Project Report     | Static HTML   | HTML5, CSS3, JavaScript, **SCSS**, Font Awesome 6, Splide 4                       | Inter                          |

Each project is served from `projects/<slug>/`. The exact per-project stack
(versions included) is generated into `assets/projects.json` and
`assets/js/projects.data.js` by `scripts/manifest.mjs` and rendered as chips on
each card.

---

## Repository layout

```
portfolio-showcase/
├── index.html                      # Showcase landing page
├── assets/
│   ├── css/main.css                # Compiled from scss/main.scss
│   ├── scss/main.scss              # Showcase styles (SCSS source)
│   ├── js/showcase.js              # Gallery UI (cards, filters, modal viewer)
│   ├── js/projects.data.js         # Generated project manifest (runtime data)
│   ├── projects.json               # Generated project manifest (JSON)
│   └── img/ vendor/                # Showcase assets
├── projects/                       # SERVED OUTPUT — built static sites
│   ├── apex-prime-fitness/         #   (9 built React apps + 3 static projects)
│   ├── …/index.html, assets/, robots.txt
├── sources/                        # Original React/Vite/TS sources (for rebuilds)
│   └── <slug>/{src, components, package.json, vite.config.ts, …}
├── scripts/
│   ├── build-all.mjs               # install + vite build every app → projects/
│   ├── manifest.mjs                # detect tech stack → projects.{json,js}
│   ├── sitemap.mjs                 # generate sitemap.xml (real Pages URL in CI)
│   └── audit-all.mjs               # npm audit across root + every app
├── .github/
│   ├── workflows/{deploy,ci,codeql,update-dependencies}.yml
│   ├── dependabot.yml
│   └── pull_request_template.md
├── package.json                    # Root: sass, serve, orchestration scripts
├── package-lock.json
├── README.md  LICENSE  robots.txt  sitemap.xml  .nojekyll  .gitignore
```

---

## How the two project types are bundled

**React/Vite/TypeScript apps (`sources/<slug>/`)**
Each is a self-contained Vite project. `scripts/build-all.mjs` runs
`npm install --legacy-peer-deps` (React 19 peer-dep friendliness) then
`vite build`, and copies the resulting `dist/` into `projects/<slug>/`. Every
`vite.config.ts` sets `base: './'` so the built bundle uses **relative asset
paths** — this is the key trick that lets each app resolve correctly at _any_
GitHub Pages sub-path (`/<repo>/projects/<slug>/`) without knowing the repo name.

**Static HTML/CSS/JS projects (`projects/<slug>/`)**
Already static — copied in directly and improved in place: SCSS sources added
(or recompiled), broken images self-hosted, CDN links normalized, favicon
placeholder fixed, accessibility skip-links/alt/focus added.

The showcase `index.html` sits at the repo root and links to each project via
relative paths (`projects/<slug>/`). Cards open a project in an in-page iframe
modal; the “Open ↗” button opens it in a new tab.

---

## Tech-stack display

`scripts/manifest.mjs` reads each project's `package.json` (for React apps) and
the curated static-project metadata, deduplicates labels (preferring
“Tailwind CSS v4” over the generic “Tailwind CSS”), and emits:

- `assets/projects.json` — for tooling/CI, and
- `assets/js/projects.data.js` — `window.__PROJECTS__` so the gallery works even
  when opened directly from `file://` (no `fetch` needed).

Each card renders the headline stack as monospace chips, plus dedicated chips for
**Google Fonts** and **CDN sources** (Cloudflare cdnjs, Google Fonts,
self-hosted). Hover a chip to see the resolved version.

---

## Hardening summary

What was fixed across the bundle (the issues you flagged and more):

- **Broken / missing dependencies**
  - `apex-prime-fitness` shipped with an **empty `dependencies` block** —
    reconstructed (React, ReactDOM, Lucide, Framer Motion, Tailwind v4, plugin).
  - `pulse-pads-studio` imported `framer-motion` but declared `motion` — dep
    corrected to match the imports.
  - Every React app now has `@vitejs/plugin-react`, `@tailwindcss/vite`,
    `@types/react`, `@types/react-dom`, TypeScript, and Vite pinned consistently.
- **Removed brand icons restored.** `lucide-react` v0.5x deleted brand/logo
  icons (Facebook, Instagram, Twitter, LinkedIn, YouTube…), which broke the
  build of every app that imported them. A shared inline-SVG `brandIcons.tsx`
  is generated per app and the imports rewritten — no runtime CDN, always renders.
- **Tailwind Play CDN → compiled Tailwind v4.** The three plain React apps
  (apex-prime, lumiere-saveur, lumiere-grand-hotel) used the runtime Play CDN +
  `aistudiocdn.com` importmaps. They were converted to a proper
  `@tailwindcss/vite` build with the inline theme ported to `tailwind.config.js`
  via `@config` (zero semantic change to utility classes).
- **Broken images.** `digitalcraft-solutions` hot-linked three Unsplash photos
  with expiring `ixid` tokens — downloaded and self-hosted under `assets/img/`.
  `software-project-report`’s Splide + Font Awesome were on jsdelivr/beta —
  Splide self-hosted, Font Awesome pinned to stable 6.5.2 on cdnjs.
- **Favicon placeholder** (`{your site favicon}`) replaced with an inline SVG.
- **Security:** `.env.local` files (which contained Gemini API keys in the
  originals) and AI-Studio `metadata.json` / `netlify.toml` artifacts removed
  from every source. No secrets are committed. CodeQL + `npm audit` run in CI.
  The `virtual-vesak-celebration` Gemini dependency is declared but unused by
  the client bundle, so no API key is needed on Pages.
- **Accessibility:** skip-to-content links, `alt` text on every image, visible
  `:focus-visible` rings, `prefers-reduced-motion` support, ARIA labels on the
  modal viewer, keyboard (`Esc`) close, and semantic landmarks added to the
  static projects and the showcase itself.
- **Responsiveness:** every project already used viewport meta + responsive
  frameworks (Tailwind / fluid CSS); the showcase grid is
  `auto-fill, minmax(300px, 1fr)` with mobile breakpoints and the modal wraps
  on narrow screens.

---

## CDN & asset policy

- **Cloudflare cdnjs** is used for all CDN-served libraries where available
  (Font Awesome 6.5.2). Where cdnjs does not host a library (Splide), it is
  **self-hosted** under the project’s `assets/vendor/` — more robust than any
  third-party CDN and immune to upstream outages.
- **Google Fonts** are kept (the showcase explicitly surfaces which fonts each
  project uses) with `preconnect` hints for performance.
- The three Play-CDN React apps were migrated **off** the runtime Tailwind CDN
  to a compiled build, eliminating an external runtime dependency.
- Every React app builds with `base: './'` so no absolute host is baked in.

---

## GitHub Actions workflows

| Workflow                  | Trigger                 | Purpose                                                                        |
| ------------------------- | ----------------------- | ------------------------------------------------------------------------------ |
| `deploy.yml`              | push to `main`, manual  | manifest → SCSS → build all apps → sitemap → publish to GitHub Pages           |
| `ci.yml`                  | push/PR                 | build all apps (must pass), per-app `tsc --noEmit` (non-blocking), `npm audit` |
| `codeql.yml`              | push/PR + weekly Monday | CodeQL `security-extended` analysis                                            |
| `update-dependencies.yml` | weekly Monday + manual  | `npm update` root + every app, rebuild to verify, commit & open a PR           |

**Dependabot** (`.github/dependabot.yml`) opens weekly update PRs for the root,
every `sources/*` workspace, and GitHub Actions versions.

---

## Local development

Requires Node.js ≥ 20.

```bash
npm ci                 # install root tooling (sass, serve)
npm run manifest       # generate assets/projects.json + assets/js/projects.data.js
npm run sass           # compile assets/scss/main.scss → assets/css/main.css
npm run build:apps     # install + vite build all 9 React apps → projects/
npm run build          # = manifest + sass + build:apps
npm run serve          # local static server at http://localhost:4173
npm run audit          # npm audit across root + every app
```

To rebuild a single app:

```bash
cd sources/<slug>
npm install --legacy-peer-deps
npm run build           # outputs dist/
# then copy dist/ over projects/<slug>/
```

To recompile a static project’s SCSS (e.g. digitalcraft):

```bash
npx sass projects/digitalcraft-solutions/assets/scss/style.scss \
          projects/digitalcraft-solutions/style.css --style=compressed --no-source-map
```

---

## Testing

- `npm run build:apps` verifies all **9/9** React apps compile to a static
  bundle with an `index.html`.
- `scripts/audit-all.mjs` runs `npm audit --audit-level=high` everywhere.
- CI (`ci.yml`) rebuilds the whole site and smoke-checks the staged `_site/`.
- Manual: `npm run serve` then open `http://localhost:4173/` — the gallery loads,
  every card opens in the iframe viewer, and each `projects/<slug>/` renders.

---

## Consolidation notes

The source bundle contained 17 zips. **5 version-duplicates were merged**,
keeping the improved build of each:

- `apex-fitness` → **`apex-prime-fitness`** (the “prime” update)
- `Free-Personal-Portfolio-Website-Template` → **`…-V2`**
- `ink-&-rose` (plain React, Play CDN, Gemini AI) → **`ink-rose-…-template-main`**
  (compiled Tailwind v4, eslint, workflows)
- `lumina-luxe-spa` (plain React) → **`lumina-luxe-spa-…-template-main`**
- `vibeflow` (plain React, Gemini AI) → **`vibeflow-music-app-…-template-main`**

The Gemini-AI plain versions were dropped because a client-side API key cannot
be used securely on GitHub Pages; the template-main versions are the
production-ready builds. The three remaining plain React apps (apex-prime,
lumiere-saveur, lumiere-grand-hotel) had no template-main counterpart, so they
were kept and upgraded (Play CDN → compiled Tailwind v4).

---

## License

[MIT](./LICENSE) © 2026 Web Showcase Contributors.

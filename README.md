# Kevin Chen's Portfolio

Personal portfolio site for myself.

Built with React, Vite, and TypeScript. The site is designed as a clean,
editorial-style portfolio centered on backend engineering, applied machine
learning, research, and music.

The site uses hash-based routes so project pages work cleanly on GitHub Pages:

- `#/projects/alphadomi`
- `#/projects/community-programs`
- `#/projects/music-map-of-china`

## Local development

```bash
git clone https://github.com/kevinpchen/kevinpchen.github.io
cd kevinpchen.github.io
npm ci
npm run dev
```

Vite will print a local URL, usually `http://localhost:5173/`.

## Build

```bash
npm run build
```

The build runs a strict TypeScript check before producing `dist/`. To check types
without building, run `npm run typecheck`.

To preview the production build locally:

```bash
npm run preview
```

## Checks

Install the test browser once, then run the browser checks:

```bash
npx playwright install chromium
npm test
```

The checks start a local server on port 4175 and cover keyboard navigation,
project routes, browser history, repository failures and retries, deferred awards
images, reduced motion, and layouts from 320px to 1440px. GitHub responses are
mocked so the checks do not depend on API availability.

To use an existing Google Chrome installation instead of downloading Chromium:

```bash
PLAYWRIGHT_CHANNEL=chrome npm test
```

## Source layout

- `src/data/portfolio.ts`: project stories, experience, and music content.
- `src/data/repositories.ts`: curated repositories, fallbacks, and identity matching.
- `src/data/imageDimensions.ts`: intrinsic sizes for portfolio images; update when replacing an image.
- `src/pages/`: home and project page markup.
- `src/components/`: shared navigation, images, and scroll effects.
- `src/hooks/`: route history, repository requests, and motion preferences.
- `src/lib/`: route parsing and shared viewport updates.
- `src/styles.css`: shared design tokens, component styles, and responsive rules.

## Deployment

This repository is deployed with GitHub Pages through the workflow in
`.github/workflows/deploy.yml`. Type checking, the production build, and browser
checks must pass before deployment.

## Assets

Images and media used by the portfolio live in:

```txt
public/media
```

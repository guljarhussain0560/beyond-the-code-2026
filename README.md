# Beyond the Code — My 2026 Wrapped

An interactive, cinematic year-in-review web application by **Guljar Hussain** capturing a 2026 journey across machine learning research, software engineering, university life, agentic AI, international AI evaluation, and personal resilience.

## Competition Context

Created for the **Handshake AI Skills Studio Year in Review Challenge 2026**.

## Features

- **Opening Experience:** Oversized animated `2026` typography, orbital ring geometry, staggered text reveal, and direct chapter entry.
- **Seven Chronological Memory Chapters:**
  1. **The Researcher (Jan–Feb 2026):** SDNE rainfall forecasting research across Silchar, Imphal, Lengpui, and Shillong with an interactive station selector, responsive SVG comparison chart, and expandable lessons.
  2. **Building Beyond Boundaries (Feb–May 2026):** Showcase of AI Music Analyser, AI Courtroom, and Music Vibes alongside an interactive engineering capability constellation.
  3. **The First Big Test (Mar–Apr 2026):** Terminal-inspired hiring assessment timeline and interactive lesson reveal.
  4. **Four Years, One Journey (May 2026):** Assam University, Silchar B.Tech CSE timeline, abstract graduation geometry, and expandable "Beyond the Classroom" reflection.
  5. **Entering the Agentic AI Era (May–Jul 2026):** Sarvam Agentic Document Analytics, ongoing AI Ticketing System, and a deterministic frontend simulation of an agentic document-processing pipeline.
  6. **Skills Without Borders (Aug–Sep 2026):** Global network visual, AI evaluation experience areas, and an original interactive Python edge-case evaluation challenge.
  7. **The Comeback (Nov–Dec 2026):** Darkness-to-sunrise transition, symbolic journey path, sequential resilience statements, and 2027 goals reveal.
- **Year at a Glance:** Editorial bento-grid summary and technology constellation.
- **Downloadable Social Recap Card:** Browser-local `1080 × 1350` PNG export powered by `html-to-image` with loading, error, and retry states.
- **Sharing Controls:** Native Web Share API with clipboard copy fallback and LinkedIn share link.
- **Navigation & Accessibility:** Desktop fixed vertical timeline rail, mobile top progress bar and prev/next controls, keyboard navigation (`Home` / `End`), skip-to-content link, and full `prefers-reduced-motion` support.

## Technology Stack

- React 18 + TypeScript
- Vite 6
- Tailwind CSS v4
- Framer Motion
- Lucide React
- `html-to-image`
- Vitest + React Testing Library (automated testing)

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

## Additional Scripts

```bash
npm run typecheck
npm test
```

## Deployment

### Vercel

1. Push this repository to GitHub (or import the project directory in Vercel).
2. In the Vercel dashboard, select **Add New Project** and choose the repository.
3. Confirm the build settings (also defined in `vercel.json`):
   - **Framework Preset:** Vite
   - **Install Command:** `npm ci`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy. No environment variables or backend services are required.
5. **Post-deployment SEO step:** Once you have your production URL (e.g., `https://your-domain.vercel.app`), update the `og:image` and `twitter:image` meta tags in `index.html` to use the absolute production URL (`https://your-domain.vercel.app/project-cover.png`) for reliable social link previews.

### Netlify

1. Connect the repository in Netlify (or drag-and-drop the `dist` folder).
2. Confirm the build settings (also defined in `netlify.toml`):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
3. Deploy.

## Customizing Personal Content

All personal narrative text, chapter metadata, research values, and technology lists are centralized in typed data files:

- `src/data/profile.ts`
- `src/data/chapters.ts`
- `src/data/technologies.ts`

## Accessibility

- Semantic HTML5 landmarks (`<main>`, `<section>`, `<header>`, `<nav>`, `<footer>`) and heading hierarchy.
- Skip-to-content link and visible keyboard focus indicators (`:focus-visible`).
- ARIA live regions (`aria-live="polite"`) for interactive demos, challenge feedback, and recap export status.
- Full `prefers-reduced-motion` support via `useReducedMotion` and `<MotionConfig reducedMotion="user">`.

## Testing

Automated unit and integration tests in `tests/app.test.tsx` verify chapter rendering, research data accuracy, interactive workflow demo execution and replay, evaluation challenge feedback, expandable sections, and clipboard sharing. Run with `npm test`.

## AI-Assisted Creation Disclosure

This application was designed and implemented with AI-assisted software engineering tools, using only factual personal milestones and data supplied by the creator.

## Known Limitations

- The Agentic AI document-processing demo is a deterministic local simulation using static sample data rather than a live LLM API.
- `public/project-cover.svg` is provided as a vector `1920 × 1080` project cover; PNG conversion (`public/project-cover.png`) depends on an SVG-to-PNG rasterizer in the local environment.
- Social link crawlers (Open Graph / Twitter) work best when `og:image` in `index.html` is updated to an absolute HTTPS URL after deployment.

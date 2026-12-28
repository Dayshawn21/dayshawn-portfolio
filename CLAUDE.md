# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

AI Blueprint workflow instructions (shared across AI coding tools) live in AGENTS.md:

@AGENTS.md

## Commands

Requires Node.js 22.15+ (Node 24 recommended). On Windows, use `npm.cmd` if PowerShell blocks `npm`.

```sh
npm ci                    # install
npm run dev               # Vite dev server on 127.0.0.1 (client-rendered, no prerender)
npm run typecheck         # tsc --noEmit
npm run build             # typecheck + vite build + scripts/prerender.mjs -> dist/
npm run preview           # serve dist/
npm run preview:offline   # after build: writes self-contained .preview/index.html
npm run check:live        # taste-skill checks (copy-lint, layout, perf) against www.dayshawnterry.com
```

There is no test runner or linter configured. Verify changes with `npm run typecheck` and `npm run build`.

After a push to `master`, a local `.git/hooks/pre-push` hook (not versioned) starts `scripts/check-live.mjs` in the background. It waits for Vercel's GitHub status on the pushed commit, runs the design-taste-frontend skill's checks against the live site, and writes `.taste-skill/live-checks/latest.md`, including what changed since the previous run. It needs that skill installed locally and an authenticated `gh`; without them it exits quietly. The hook never blocks a push.

Project automations in `.claude/`: a PostToolUse hook type-checks after edits to `src/**/*.ts(x)`, and a PreToolUse hook blocks writes to the resume PDF. `/add-project` adds a project entry, `/ship-check` runs the pre-release checks, and the `content-guard` agent reviews copy changes against `PRODUCT.md`. `.mcp.json` provides Playwright (browser checks) and context7 (library docs).

## Architecture

A one-page static React 19 + TypeScript portfolio built with Vite. There is no router, backend, or CSS framework.

- **Content and rendering are separate.** All copy, links, projects, experience, and skills live in typed data in `src/content.ts`. `src/App.tsx` renders it generically. To add a project, add an entry to the `projects` array; components render it automatically. Use empty `pipeline`/`decisions` arrays when those sections don't apply.
- **Prerender + hydrate.** `npm run build` runs `scripts/prerender.mjs`, which SSR-loads `src/entry-server.tsx` through Vite and injects `renderToString(<App />)` into `<div id="root"></div>` in `dist/index.html`. `src/main.tsx` calls `hydrateRoot` when the root already has children and `createRoot` otherwise (as in dev). Keep `App` output deterministic between server and client: no `window`/`document` access during render; put that in effects (see `src/useActiveSection.ts`).
- **Social image.** The prerender script also rasterizes `public/social-card.svg` to `dist/social-card.png` (1200×630) with `@resvg/resvg-js`. The optional env var `PORTFOLIO_SITE_ORIGIN` (HTTPS origin, no path) rewrites only the social-image URL for private hosted previews. The canonical URL stays `https://www.dayshawnterry.com/`.
- **Offline preview.** `scripts/offline-preview.mjs` inlines the built JS, CSS, fonts, favicon, and resume (as data URIs) into `.preview/index.html`. It finds the resume by string-matching `'/Dayshawn_Terry_Resume.pdf'` in both the HTML and the JS bundle so hydration still matches. If you change `profile.resume` in `content.ts`, update this script too. This file is a local review artifact, not the deploy bundle.
- **Styling.** All styles are in `src/styles.css`, using design tokens as CSS custom properties. The design system is documented in `DESIGN.md` and `.impeccable/design.json`; keep them in sync with token or typography changes. Motion must respect `prefers-reduced-motion`.
- **Fonts** are self-hosted through `@fontsource-variable` (Source Sans 3 for body, Source Serif 4 for headings).

## Content and product constraints

From `PRODUCT.md` and `README.md`:

- Audience: recruiters and engineering hiring managers. Present employment as professional **frontend** experience; do not recast it as full-stack. Lineform, Front Desk Board (React client plus a C# / ASP.NET Core API), Claim Denial Helper (Next.js client plus a Python / FastAPI API), and Bug Triage Agent (React client plus a Python / FastAPI API and scheduled agent) are the independent full-stack projects.
- Independent projects: Lineform (featured; repo Sports-Baseline, formerly called SportApp), front-desk-board (fictional data only), claim-denial-helper (synthetic Medicare claim data only; public demo replays saved runs), and triage-agent (made-up tickets only; the public demo calls Claude on a schedule). Sports Analyst Agent and the AWS photography demo were removed on November 22, 2026. Projects from the old portfolio are intentionally excluded.
- Make no predictive-success or profitability claims, and add no testimonials, internal company screenshots, or private source code.
- `public/Dayshawn_Terry_Resume.pdf` must stay byte-for-byte identical to the supplied original. Replace it only with a new original.
- Accessibility requirements: semantic landmarks, visible focus, keyboard navigation, reduced motion, and WCAG AA contrast.

## Hosting

Production runs on Vercel: project `dayshawn-portfolio` (team `dayshawn21s-projects`) builds the `master` branch of `github.com/Dayshawn21/dayshawn-portfolio` using `vercel.json` (`npm ci`, `npm run build`, output `dist`). Pushing to `master` deploys to production; other branches get preview deployments.

`www.dayshawnterry.com` is the primary domain; `dayshawnterry.com` 308-redirects to it. DNS already points at Vercel and needs no changes. The 2021 Vercel project `portfolio` is kept as a fallback and no longer has the custom domains.

Pushing to `master`, changing Vercel project settings, and moving domains all require explicit user direction. `.openai/hosting.json` is an older OpenAI-hosted preview identity and is not the production host.

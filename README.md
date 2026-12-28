# Dayshawn Terry's portfolio

A static React 19, TypeScript and Vite portfolio with self-hosted Archivo. The homepage and four independent engineering case studies ship as prerendered HTML.

## Run locally

Requires Node.js 22.15+ (Node 24 recommended) and npm.

```sh
npm ci
npm run dev
```

The development server prints its local address. On Windows, `npm.cmd` can be used in place of `npm` if PowerShell blocks the npm script.

```sh
npm run typecheck
npm run build
npm run preview
```

The production output is `dist/`. Serve it from an HTTP server; root-relative assets are intended for the site root. Project URLs use /projects/<id>/index.html with directory indexes. The build generates a sitemap and one social image per page.

## Open the offline preview

After building, run `npm run preview:offline` and open `.preview/index.html` in a browser. Each generated page embeds the application, fonts, favicon, and unchanged resume, so it can be reviewed without running a server. Its scripts and rendered links are adapted together for the embedded resume. This is a local review artifact, not the deployment bundle. Regenerate it after rebuilding.

## Update content

- Edit `src/content.ts` for profile details, project information, case-study copy, experience, and skills.
- Add a completed project to the `projects` array. Give it a unique `id`, accurate links, technologies, role, summary, and case-study evidence. Follow the Project type for the architecture stages, decisions, outcomes, limitations and next steps. Update exploration separately as discovery progresses. The site renders added projects automatically.
- Replace `public/Dayshawn_Terry_Resume.pdf` to update the download. The current copy is byte-for-byte identical to the supplied original.
- Adjust reusable visual tokens and responsive rules in `src/styles.css`; refer to `DESIGN.md` and `.impeccable/design.json` for the implemented system.
- Edit `public/social-card.svg` to change sharing artwork. The build creates `dist/social-card.png` at 1200 × 630.

## Hosting and the existing domain

The private Sites identity is recorded in `.openai/hosting.json`. Reuse that identity; do not create another Site for this project. No credentials are stored in this checkout.

Hosted preview upload requires explicit authorization because the deployment includes source and the unmodified resume. The existing `dayshawnterry.com` deployment and DNS have not been changed.

Use the Sites source workflow to synchronize the exact source commit and package `dist/`. Preserve private access during preview. An optional `PORTFOLIO_SITE_ORIGIN` HTTPS origin changes the generated social-image URL for a private hosted preview; the canonical URL remains `https://www.dayshawnterry.com/`.

After preview review, connect the existing domain through the chosen hosting provider, follow its returned DNS instructions, verify HTTPS and the `www`/apex redirect, and check contact, resume, and project links again. Keep the old deployment and its DNS record values until the replacement is verified; they provide the rollback path. Rebuild without the preview-origin override for the final domain.

## Verification

Run `npm run build` and then `npm run test:browser`. Install Chromium once with `npx playwright install chromium` if necessary. The test starts its own preview on port 4187 and checks the sitemap routes, keyboard interactions, internal anchors, resume bytes, browser errors and automated accessibility. Set CAPTURE=1 to write images under .preview/screens. External availability is checked separately.

## Content sources

- [Claim Denial Helper evaluation](https://github.com/Dayshawn21/claim-denial-helper/blob/master/eval/heldout-results.md)
- [Front Desk Board](https://github.com/Dayshawn21/front-desk-board)
- [Bug Triage Agent](https://github.com/Dayshawn21/triage-agent), public README and demo inspected December 28, 2026.

- User-supplied Dayshawn Terry CV, approved December 12, 2026.
- [Lineform explanation](https://sportapp-web-7v3r.onrender.com/#/how-it-works), public deployed copy inspected October 16, 2026.
- [Lineform repository](https://github.com/Dayshawn21/Sports-Baseline), public README and manifests; may lag the live application.

Old portfolio projects are intentionally excluded. No predictive-success claims, testimonials, internal company screenshots, or private company source code are included.

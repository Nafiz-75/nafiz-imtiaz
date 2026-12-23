# Nafiz Imtiaz — Analyst portfolio

    npm install
    npm run dev            # http://localhost:5173
    npm run build          # static site in dist/
    npm run preview        # serve dist/
    npm run qa             # browser checks (after a build)
    npm run test:content   # publishing rules

## Publish a project
1. Put the report image and PDF in `public/projects/<slug>/`.
2. In `content/projects/<slug>.md` set `status: published`, `cover`, `coverKind: report`, `finding`,
   and at least one of `repository`, `dashboard`, `reportPdf`.
3. Write the case study below the closing `---`: decision and finding, evidence, data and methods, recommendation.
4. `npm run build`. An incomplete published entry stops the build with a list of what is missing.

`status` is `planned`, `in-progress`, `published` or `hidden`.

## Settings
- Contact links, design portfolio link and CV: `src/data/site.js`. Put an analyst résumé in `public/` and set `cv`.
- Canonical links, social image and sitemap: build with `SITE_URL=https://your-url npm run build`.
- Certificates show IDs only; add document links after you approve public copies.

## Deploy (GitHub Pages)
Source lives on `main`; the built site is served from the `gh-pages` branch.

    SITE_URL=https://nafiz-75.github.io/nafiz-imtiaz npm run build

Then commit the contents of `dist/` (plus an empty `.nojekyll`) to `gh-pages`.

Live: https://nafiz-75.github.io/nafiz-imtiaz/

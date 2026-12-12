# Personal Portfolio

My personal website, built with Next.js and Tailwind CSS and deployed to GitHub Pages at [jonginevro.github.io](https://jonginevro.github.io).

## Layout

| Path | What it is |
| --- | --- |
| `app/` | The current site. Copy (experience, projects, skills) lives in `app/content.ts`. |
| `archive/` | Every past version of the site, served at [/archive](https://jonginevro.github.io/archive/). |
| `.github/workflows/deploy.yml` | Builds the site, pulls in the project sub-sites, and publishes to the `gh-pages` branch. |

## Past versions

| Version | Year | Notes |
| --- | --- | --- |
| [v1](archive/v1) | 2021 | Hand-written multi-page HTML site |
| [v2](archive/v2) | 2022 | Single long page with projects and an experience timeline |
| [v3](archive/v3) | 2023 | Single-page intro with a particle background |
| [v4](archive/v4) | 2025 | First Next.js site (static build; source is in this repo's history) |

The full history of v1–v3 came over from the old `portfolio-archive` repo, so `git log` goes back to 2021.

## Deployment

Every push to `main` runs the deploy workflow, which publishes:

- `/` — this Next.js app (static export)
- `/homebase/` — built from [homebase-v2](https://github.com/jonginevro/homebase-v2)
- `/momentum/` — copied from [nba-momentum-charts](https://github.com/jonginevro/nba-momentum-charts)
- `/breakout-board/` — redirect to [footballtoolkit.com/breakouts](https://footballtoolkit.com/breakouts/)
- `/archive/` — the `archive/` folder

## Local development

```bash
npm install
npm run dev
```

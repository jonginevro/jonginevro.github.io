# Personal Portfolio

My personal website, built with Next.js and Tailwind CSS and deployed to GitHub Pages at [jonginevro.github.io](https://jonginevro.github.io).

## Layout

| Path | What it is |
| --- | --- |
| `app/` | The current site. |
| `archive/` | Every past version of the site. |
| `.github/workflows/deploy.yml` | Builds the site and publishes to the `gh-pages` branch. |

## Past versions

| Version | Year | Notes |
| --- | --- | --- |
| [V1](archive/v1) | 2021 | Multi-page HTML site, built in the summer of 2021 |
| [V2](archive/v2) | 2022 | One long page with projects, experience and screenshots |
| [V3](archive/v3) | 2023 | Single-page intro over an animated particle background |
| [V4](archive/v4) | 2025 | React and Tailwind, before the recent redesign |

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

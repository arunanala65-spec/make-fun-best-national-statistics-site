# AngkaNusa — Indonesia in numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/arunanala65-spec/make-fun-best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/arunanala65-spec/make-fun-best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

AngkaNusa is an original national statistics site for Indonesia: headline indicators
(population, GDP growth, inflation, unemployment, poverty, HDI, trade, life expectancy),
an explorer for all 38 provinces with search, island filter and sorting, a two-province
compare tool, an economy indicator explorer, and a sources page where every figure
carries its source, year and definition — plus a CSV download of the whole dataset.
Charts are inline SVG drawn from `app/data.js`, so the site runs offline from its own
files with no network request, on desktop and on a phone.

Referral: https://make.fun/r/ce51ph37

## What's new in v2

- All 38 provinces in a searchable, filterable, sortable explorer (v1 listed 8)
- Compare any two provinces side by side, with population ratio and national share
- Economy indicator explorer: switch between growth, inflation, GDP per capita
  and foreign visitors without leaving the page
- Every chart and card now carries its source and year; a Sources page lists
  each indicator's definition and publication frequency
- Download the full dataset as CSV, generated in the browser
- "What changed in 2024" highlights and an internet-users series (2019-2024)

## Run it

Serve the site locally (Node 22+, no dependencies):

```
node serve.ts
```

then open http://localhost:8080 — pages live at `#/`, `#/ekonomi`, `#/kependudukan`,
`#/sosial`, `#/perdagangan`, `#/banding` and `#/sumber`.

Build the submission output (copies `app/` and `screenshots/` and writes `dossier.json`):

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/` — the site: `index.html`, `main.js` (hash router), `views.js` (pages),
  `tools.js` (province explorer, compare, indicator explorer, CSV download),
  `charts.js` (SVG charts), `data.js` (the figures, each with source and year),
  `style.css` (responsive layout)
- `main.ts` — submission program (copies `app/` + `screenshots/`, writes `dossier.json`)
- `vendor/makefun-frontend.ts` — the make.fun dossier library, copied unchanged from the kit
- `shots.json` — which views the screenshots in `screenshots/` show
- `serve.ts` — tiny local static server for previewing the site

## License

MIT — see `LICENSE`.

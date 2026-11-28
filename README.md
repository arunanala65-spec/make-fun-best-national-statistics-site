# AngkaNusa — Indonesia in numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/arunanala65-spec/make-fun-best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/arunanala65-spec/make-fun-best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

AngkaNusa is an original national statistics site for Indonesia: headline indicators
(population, GDP growth, inflation, unemployment, poverty, HDI, trade, life expectancy)
plus four topic pages — Economy, Population, Society & welfare, and Trade — reached by
hash-router links. Every figure is real published data held in `app/data.js`; charts are
inline SVG drawn from that data (`app/charts.js`), so the site runs offline from its own
files with no network request, on desktop and on a phone.

Referral: https://make.fun/r/ce51ph37

## Run it

Serve the site locally (Node 22+, no dependencies):

```
node serve.ts
```

then open http://localhost:8080 — pages live at `#/`, `#/ekonomi`, `#/kependudukan`,
`#/sosial` and `#/perdagangan`.

Build the submission output (copies `app/` and `screenshots/` and writes `dossier.json`):

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/` — the site: `index.html`, `main.js` (hash router), `views.js` (pages),
  `charts.js` (SVG charts), `data.js` (the figures), `style.css` (responsive layout)
- `main.ts` — submission program (copies `app/` + `screenshots/`, writes `dossier.json`)
- `vendor/makefun-frontend.ts` — the make.fun dossier library, copied unchanged from the kit
- `shots.json` — which views the screenshots in `screenshots/` show
- `serve.ts` — tiny local static server for previewing the site

## License

MIT — see `LICENSE`.

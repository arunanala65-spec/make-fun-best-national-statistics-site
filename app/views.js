// AngkaNusa pages: HTML for each route, built from data.js and charts.js.
// Every figure carries its source and year; every control named here is
// wired up in tools.js after the page renders.

import { barChart, groupedBars, lineChart, shareBars } from './charts.js';
import * as d from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const card = (h) => `<article class="card">
<p class="card-label">${escape(h.label)} <span class="card-year">${escape(h.year)}</span></p>
<p class="card-value">${escape(h.value)}</p>
<p class="card-delta">${escape(h.delta)}</p>
<p class="card-note">${escape(h.note)}</p>
<p class="card-source">Source: ${escape(h.source)}</p>
</article>`;

const panel = (title, body, source) => `<section class="panel"><h2>${escape(title)}</h2>${body}${source ? `<p class="source">Source: ${escape(source)}</p>` : ''}</section>`;

const chartPanel = (key, color) => {
  const s = d.series[key];
  const chart = s.kind === 'line' ? lineChart(s.rows, { color, unit: s.unit }) : barChart(s.rows, { color, unit: s.unit });
  return panel(s.title, chart, s.source);
};

export function overview() {
  const changes = d.changes2024.map((c) => `<article class="change"><h3>${escape(c.title)}</h3><p>${escape(c.text)}</p></article>`).join('');
  return `<div class="hero">
<p class="hero-kicker">Indonesia · 38 provinces · figures to 2025</p>
<h1>Indonesia in numbers</h1>
<p class="lede">The world's fourth most populous country in one place: economy, people,
society and trade — every figure with its source and year. Updated ${escape(d.updated)}.</p>
<div class="hero-stats">
<span><strong>285.7M</strong> people (2025 est.)</span>
<span><strong>5.03%</strong> GDP growth (2024)</span>
<span><strong>1.57%</strong> inflation (2024)</span>
<span><strong>US$264.7B</strong> exports (2024)</span>
</div>
</div>
<div class="grid">${d.headline.map(card).join('')}</div>
${panel('What changed in 2024', `<div class="changes">${changes}</div>`)}
${chartPanel('growth')}
${chartPanel('population', '#1d4ed8')}
${panel('Quick facts', `<ul class="facts">${d.quickFacts.map((f) => `<li>${escape(f)}</li>`).join('')}</ul>`)}
<p class="more">Explore by topic:
<a href="#/ekonomi">Economy</a> · <a href="#/kependudukan">Population &amp; provinces</a> ·
<a href="#/sosial">Society &amp; welfare</a> · <a href="#/perdagangan">Trade</a> ·
<a href="#/banding">Compare provinces</a> · <a href="#/sumber">Sources &amp; data</a></p>`;
}

export function economy() {
  return `<h1>Economy</h1>
<p class="lede">Indonesia grew 5.03% in 2024, with inflation at its lowest since 1999
and GDP per capita just below US$5,000. Pick an indicator to explore it:</p>
<div class="controls" role="group" aria-label="Indicator explorer">
<button type="button" data-series="growth">GDP growth</button>
<button type="button" data-series="inflation">Inflation</button>
<button type="button" data-series="gdpPerCapita">GDP per capita</button>
<button type="button" data-series="tourists">Foreign visitors</button>
</div>
<section class="panel"><h2 id="explorer-title">GDP growth (% year on year)</h2>
<div id="explorer-chart"></div>
<p class="source" id="explorer-source"></p></section>
${panel('GDP by sector, 2024 (share of total, %)', shareBars(d.sectors), 'BPS national accounts, 2024')}
${panel('GDP by expenditure, 2024 (share of total, %)', shareBars(d.expenditure, { color: '#7c3aed' }), 'BPS national accounts, 2024')}
<p class="note">Household consumption is about 54% of GDP by expenditure. The 2020
contraction (-2.07%) was the first since the 1998 Asian financial crisis; growth has
held near 5% every year since 2022. Inflation at 1.57% sits inside Bank Indonesia's
1.5-3.5% target band — the figure to watch if you are pricing, lending or planning
wages in rupiah.</p>`;
}

export function populationPage() {
  const islandOptions = ['', ...new Set(d.provinces.map((p) => p.island))].map((i) => `<option value="${escape(i)}">${i ? escape(i) : 'All island groups'}</option>`).join('');
  return `<h1>Population &amp; provinces</h1>
<p class="lede">285.7 million people in 2025, growing about 0.8% a year. More than half
live on Java, the world's most populous island. Search and sort all 38 provinces:</p>
<div class="controls">
<label>Search <input id="prov-search" type="search" placeholder="e.g. Java, Papua, Bali"></label>
<label>Island group <select id="prov-island">${islandOptions}</select></label>
<span class="sort-group">Sort:
<button type="button" data-sort="pop" class="active">Population</button>
<button type="button" data-sort="growth">Growth</button>
<button type="button" data-sort="name">Name</button></span>
</div>
<p class="note" id="prov-count"></p>
<section class="panel"><h2>All 38 provinces, 2024</h2>
<table>
<thead><tr><th>Province</th><th>Population (million)</th><th>Growth 2024</th><th>Island group</th></tr></thead>
<tbody id="prov-body"></tbody></table>
<p class="source">Source: BPS provincial estimates, 2024. West Java alone, at 50.35 million
people, would rank among the world's 30 largest countries.</p></section>
${chartPanel('population', '#1d4ed8')}
${panel('Age structure, 2024 (share, %)', shareBars(d.ageGroups, { color: '#1d4ed8' }), 'BPS population projection, 2024')}
${panel('Population by island group (share, %)', shareBars(d.islands, { color: '#0e7490' }), 'BPS population projection, 2024')}
<p class="note">The dependency ratio is 44.4 per 100 working-age people — the
demographic bonus window runs to about 2040. <a href="#/banding">Compare any two provinces</a>.</p>`;
}

export function social() {
  const facts = d.socialFacts.map((f) => `<article class="card">
<p class="card-label">${escape(f.label)}</p>
<p class="card-value small">${escape(f.value)}</p>
<p class="card-note">${escape(f.note)}</p>
<p class="card-source">Source: ${escape(f.source)}</p></article>`).join('');
  return `<h1>Society &amp; welfare</h1>
<p class="lede">Unemployment and poverty are both at record lows, and the Human
Development Index reached 75.02 in 2024.</p>
<div class="grid">${facts}</div>
${chartPanel('unemployment', '#be185d')}
${chartPanel('poverty', '#b91c1c')}
${chartPanel('hdi', '#15803d')}
${chartPanel('internet', '#0e7490')}
<p class="note">The poverty line in September 2024 was Rp595,242 per person per month.
Informal work still accounts for about 57% of employment — the number behind the
headline unemployment rate. Source: BPS Sakernas &amp; Susenas, 2024.</p>`;
}

export function tradePage() {
  const rows = d.partners.map((p) => `<tr><td>${escape(p.name)}</td><td>${p.exports.toFixed(1)}</td><td>${p.imports.toFixed(1)}</td><td>${(p.exports - p.imports).toFixed(1)}</td></tr>`).join('');
  return `<h1>Trade</h1>
<p class="lede">Indonesia ran a US$31.0 billion trade surplus in 2024, its fourth
straight annual surplus since 2020.</p>
${panel('Exports and imports, 2019-2024', groupedBars(d.trade), 'BPS trade statistics, 2024')}
${panel('Top export commodities, 2024 (US$ billion)', shareBars(d.exportCommodities, { color: '#b45309', unit: '' }), 'BPS trade statistics, 2024')}
<section class="panel"><h2>Main trading partners, 2024 (US$ billion)</h2>
<table>
<thead><tr><th>Partner</th><th>Exports</th><th>Imports</th><th>Balance</th></tr></thead>
<tbody>${rows}</tbody></table>
<p class="source">Source: BPS trade statistics, 2024. China is both the largest export
market and the largest source of imports.</p></section>
${chartPanel('tourists', '#0e7490')}
<p class="note">Tourism earned about US$16.7 billion in 2024 from 13.9 million foreign
visitors. Source: BPS tourism statistics, 2024.</p>`;
}

export function comparePage() {
  return `<h1>Compare provinces</h1>
<p class="lede">Pick any two of Indonesia's 38 provinces and see them side by side —
population, growth and share of the national total.</p>
<div class="controls">
<label>Province A <select id="cmp-a"></select></label>
<label>Province B <select id="cmp-b"></select></label>
</div>
<section class="panel"><h2>Population, 2024</h2><div id="cmp-out"></div></section>
<p class="note">Figures: BPS provincial estimates, 2024. National total 283.5 million (2024).
<a href="#/kependudukan">Back to the full province explorer</a>.</p>`;
}

export function sourcesPage() {
  const rows = d.indicatorCatalog.map((i) => `<tr><td><strong>${escape(i.name)}</strong></td><td>${escape(i.latest)}</td><td>${escape(i.source)}</td><td>${escape(i.frequency)}</td></tr>`).join('');
  const defs = d.indicatorCatalog.map((i) => `<article class="change"><h3>${escape(i.name)}</h3><p>${escape(i.definition)}</p></article>`).join('');
  return `<h1>Sources &amp; data</h1>
<p class="lede">Every figure on AngkaNusa, where it comes from and how often it is
published. Take the data with you:</p>
<p><button type="button" id="csv-download" class="download">Download all data (CSV)</button></p>
<section class="panel"><h2>Indicator catalog</h2>
<table>
<thead><tr><th>Indicator</th><th>Latest figure</th><th>Source</th><th>Frequency</th></tr></thead>
<tbody>${rows}</tbody></table></section>
${panel('What each indicator means', `<div class="changes">${defs}</div>`)}
<p class="note">AngkaNusa is an independent site. Figures follow official Indonesian
releases (BPS, Bank Indonesia and ministries) as published for each year; 2025 rows
are the latest published estimates. The CSV holds the same catalog plus all
38 provinces, generated in your browser from this site's own files.</p>`;
}

export function missing() {
  return `<h1>Page not found</h1>
<p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}

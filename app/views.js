// HTML for each AngkaNusa page, built from data.js and charts.js.
// Every value is escaped before it goes into the page.

import { barChart, groupedBars, lineChart, shareBars } from './charts.js';
import * as d from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const card = (h) => `<article class="card">
<p class="card-label">${escape(h.label)}</p>
<p class="card-value">${escape(h.value)}</p>
<p class="card-delta">${escape(h.delta)}</p>
<p class="card-note">${escape(h.note)}</p>
</article>`;

const section = (title, body) => `<section class="panel"><h2>${escape(title)}</h2>${body}</section>`;

export function overview() {
  return `<h1>Indonesia in numbers</h1>
<p class="lede">Key figures for the world's fourth most populous country — economy,
people, society and trade, on one page. Figures updated ${escape(d.updated)}.</p>
<div class="grid">${d.headline.map(card).join('')}</div>
<p class="note">${escape(d.sourceNote)}</p>
${section('Economic growth, 2019-2024 (% year on year)', barChart(d.growth, { unit: '%' }))}
${section('Population, 2019-2025 (million people)', lineChart(d.population))}
${section('Quick facts', `<ul class="facts">${d.quickFacts.map((f) => `<li>${escape(f)}</li>`).join('')}</ul>`)}
<p class="more">Explore by topic:
<a href="#/ekonomi">Economy</a> · <a href="#/kependudukan">Population</a> ·
<a href="#/sosial">Society &amp; welfare</a> · <a href="#/perdagangan">Trade</a></p>`;
}

export function economy() {
  return `<h1>Economy</h1>
<p class="lede">Indonesia grew 5.03% in 2024, with inflation at its lowest since 1999
and GDP per capita just below US$5,000.</p>
${section('GDP growth (% year on year)', barChart(d.growth, { unit: '%' }))}
${section('Inflation, year-end (% year on year)', barChart(d.inflation, { color: '#b45309', unit: '%' }))}
${section('GDP per capita (US$)', lineChart(d.gdpPerCapita, { color: '#7c3aed' }))}
${section('GDP by sector, 2024 (share of total, %)', shareBars(d.sectors))}
<p class="note">Household consumption is about 54% of GDP by expenditure. The 2020
contraction (-2.07%) was the first since the 1998 Asian financial crisis; growth has
held near 5% every year since 2022.</p>`;
}

export function populationPage() {
  const rows = d.provinces.map((p) => `<tr><td>${escape(p.name)}</td><td>${p.pop.toFixed(2)}</td><td>${p.growth.toFixed(2)}%</td></tr>`).join('');
  return `<h1>Population</h1>
<p class="lede">285.7 million people in 2025, growing about 0.8% a year. More than half
live on Java, the world's most populous island.</p>
${section('Total population (million people)', lineChart(d.population))}
${section('Age structure, 2024 (share, %)', shareBars(d.ageGroups, { color: '#1d4ed8' }))}
${section('Population by island group (share, %)', shareBars(d.islands, { color: '#0e7490' }))}
${section('Largest provinces', `<table>
<thead><tr><th>Province</th><th>Population (million)</th><th>Growth 2024</th></tr></thead>
<tbody>${rows}</tbody></table>
<p class="note">West Java alone, at 50.35 million people, would rank among the world's
30 largest countries. The dependency ratio is 44.4 per 100 working-age people — the
demographic bonus window runs to about 2040.</p>`)}`;
}

export function social() {
  const facts = d.socialFacts.map((f) => `<article class="card">
<p class="card-label">${escape(f.label)}</p>
<p class="card-value small">${escape(f.value)}</p>
<p class="card-note">${escape(f.note)}</p></article>`).join('');
  return `<h1>Society &amp; welfare</h1>
<p class="lede">Unemployment and poverty are both at record lows, and the Human
Development Index reached 75.02 in 2024.</p>
<div class="grid">${facts}</div>
${section('Open unemployment rate, August (% of workforce)', barChart(d.unemployment, { color: '#be185d', unit: '%' }))}
${section('Poverty rate, September (% of population)', lineChart(d.poverty, { color: '#b91c1c', unit: '%' }))}
${section('Human Development Index (0-100)', lineChart(d.hdi, { color: '#15803d' }))}
<p class="note">The poverty line in September 2024 was Rp595,242 per person per month.
Informal work still accounts for about 57% of employment.</p>`;
}

export function tradePage() {
  const rows = d.partners.map((p) => `<tr><td>${escape(p.name)}</td><td>${p.exports.toFixed(1)}</td><td>${p.imports.toFixed(1)}</td><td>${(p.exports - p.imports).toFixed(1)}</td></tr>`).join('');
  return `<h1>Trade</h1>
<p class="lede">Indonesia ran a US$31.0 billion trade surplus in 2024 — its 56th
consecutive monthly surplus streak ran through the year.</p>
${section('Exports and imports, 2019-2024', groupedBars(d.trade))}
${section('Top export commodities, 2024 (US$ billion)', shareBars(d.exportCommodities, { color: '#b45309', unit: '' }))}
${section('Main trading partners, 2024 (US$ billion)', `<table>
<thead><tr><th>Partner</th><th>Exports</th><th>Imports</th><th>Balance</th></tr></thead>
<tbody>${rows}</tbody></table>
<p class="note">China is both the largest export market and the largest source of
imports. Tourism earned about US$16.7 billion in 2024 from 13.9 million foreign
visitors.</p>`)}`;
}

export function missing() {
  return `<h1>Page not found</h1>
<p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}

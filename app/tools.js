// AngkaNusa interactive tools: province explorer (search, island filter,
// sorting), province compare, indicator explorer and CSV download.
// Every control re-renders from data.js in the browser — no network.

import { barChart, compareBars, lineChart } from './charts.js';
import * as d from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function provinceRows(list) {
  return list.map((p) => `<tr><td>${escape(p.name)}</td><td>${p.pop.toFixed(2)}</td><td>${p.growth.toFixed(2)}%</td><td>${escape(p.island)}</td></tr>`).join('');
}

export function initProvinceExplorer() {
  const search = document.getElementById('prov-search');
  const island = document.getElementById('prov-island');
  const body = document.getElementById('prov-body');
  const count = document.getElementById('prov-count');
  if (!search || !body) return;
  let sortKey = 'pop';
  let sortDir = -1;
  const render = () => {
    const q = search.value.trim().toLowerCase();
    const isl = island ? island.value : '';
    const list = d.provinces
      .filter((p) => (!q || p.name.toLowerCase().includes(q)) && (!isl || p.island === isl))
      .sort((a, b) => (a[sortKey] < b[sortKey] ? -1 : a[sortKey] > b[sortKey] ? 1 : 0) * sortDir);
    body.innerHTML = provinceRows(list) || '<tr><td colspan="4">No province matches that search.</td></tr>';
    const totalPop = list.reduce((sum, p) => sum + p.pop, 0);
    if (count) count.textContent = `Showing ${list.length} of ${d.provinces.length} provinces · combined population ${totalPop.toFixed(2)} million (BPS provincial estimates, 2024)`;
  };
  search.addEventListener('input', render);
  if (island) island.addEventListener('change', render);
  for (const btn of document.querySelectorAll('[data-sort]')) {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-sort');
      if (sortKey === key) sortDir = -sortDir; else { sortKey = key; sortDir = key === 'name' ? 1 : -1; }
      for (const b of document.querySelectorAll('[data-sort]')) b.classList.toggle('active', b === btn);
      render();
    });
  }
  render();
}

export function initCompare() {
  const selA = document.getElementById('cmp-a');
  const selB = document.getElementById('cmp-b');
  const out = document.getElementById('cmp-out');
  if (!selA || !selB || !out) return;
  const options = d.provinces.map((p) => `<option value="${escape(p.name)}">${escape(p.name)}</option>`).join('');
  selA.innerHTML = options;
  selB.innerHTML = options;
  selA.value = 'West Java';
  selB.value = 'East Java';
  const render = () => {
    const a = d.provinces.find((p) => p.name === selA.value) || d.provinces[0];
    const b = d.provinces.find((p) => p.name === selB.value) || d.provinces[1];
    const bigger = a.pop >= b.pop ? a : b;
    const smaller = bigger === a ? b : a;
    const ratio = (bigger.pop / smaller.pop).toFixed(1);
    const total = (a.pop + b.pop).toFixed(2);
    out.innerHTML = `${compareBars(a, b)}
<p class="note"><strong>${escape(bigger.name)}</strong> has ${ratio}\u00d7 the population of
<strong>${escape(smaller.name)}</strong>. Together they hold ${total} million people —
${((a.pop + b.pop) / 283.5 * 100).toFixed(1)}% of Indonesia's 283.5 million (2024).
Growth 2024: ${escape(a.name)} ${a.growth.toFixed(2)}%, ${escape(b.name)} ${b.growth.toFixed(2)}%.
Source: BPS provincial estimates, 2024.</p>`;
  };
  selA.addEventListener('change', render);
  selB.addEventListener('change', render);
  render();
}

export function initExplorer() {
  const chartBox = document.getElementById('explorer-chart');
  const title = document.getElementById('explorer-title');
  const caption = document.getElementById('explorer-source');
  if (!chartBox) return;
  const show = (key) => {
    const s = d.series[key];
    if (!s) return;
    if (title) title.textContent = s.title;
    chartBox.innerHTML = s.kind === 'line' ? lineChart(s.rows, { unit: s.unit }) : barChart(s.rows, { unit: s.unit });
    if (caption) caption.textContent = `Source: ${s.source}. Latest year shown: ${s.rows[s.rows.length - 1].y}.`;
    for (const b of document.querySelectorAll('[data-series]')) b.classList.toggle('active', b.getAttribute('data-series') === key);
  };
  for (const btn of document.querySelectorAll('[data-series]')) {
    btn.addEventListener('click', () => show(btn.getAttribute('data-series')));
  }
  show('growth');
}

export function initCsvDownload() {
  const btn = document.getElementById('csv-download');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const lines = ['indicator,latest,source,frequency,definition'];
    for (const i of d.indicatorCatalog) {
      lines.push([i.name, i.latest, i.source, i.frequency, i.definition].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','));
    }
    lines.push('');
    lines.push('province,population_million_2024,growth_2024_pct,island_group');
    for (const p of d.provinces) lines.push(`"${p.name}",${p.pop},${p.growth},"${p.island}"`);
    const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'angkanusa-indonesia-statistics.csv';
    a.click();
    URL.revokeObjectURL(url);
    btn.textContent = 'Downloaded \u2713 — angkanusa-indonesia-statistics.csv';
  });
}

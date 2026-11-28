// Inline SVG charts built from data.js arrays. No library, no network:
// every chart is a string of SVG the view drops into the page.

const fmt = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 2 });

export function barChart(rows, { color = '#0f766e', unit = '', width = 640, height = 260 } = {}) {
  const values = rows.map((r) => r.value);
  const max = Math.max(...values);
  const min = Math.min(0, ...values);
  const plotH = height - 44;
  const slot = width / rows.length;
  const barW = Math.min(56, slot * 0.62);
  const y = (v) => 8 + ((max - v) / (max - min || 1)) * plotH;
  const zeroY = y(0);
  const bars = rows.map((r, i) => {
    const top = y(Math.max(r.value, 0));
    const h = Math.abs(y(r.value) - zeroY);
    const x = i * slot + (slot - barW) / 2;
    const fill = r.value < 0 ? '#b91c1c' : color;
    return `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${fill}"/>
<text x="${(x + barW / 2).toFixed(1)}" y="${(top - 5).toFixed(1)}" class="chart-value">${fmt(r.value)}${unit}</text>
<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" class="chart-label">${r.year ?? r.name}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">
<line x1="0" y1="${zeroY.toFixed(1)}" x2="${width}" y2="${zeroY.toFixed(1)}" stroke="#cbd5e1"/>
${bars}</svg>`;
}

export function lineChart(rows, { color = '#1d4ed8', unit = '', width = 640, height = 260 } = {}) {
  const values = rows.map((r) => r.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const x = (i) => 34 + (i / (rows.length - 1)) * (width - 56);
  const y = (v) => 18 + ((max - v) / span) * (height - 62);
  const points = rows.map((r, i) => `${x(i).toFixed(1)},${y(r.value).toFixed(1)}`).join(' ');
  const dots = rows.map((r, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(r.value).toFixed(1)}" r="4" fill="${color}"/>
<text x="${x(i).toFixed(1)}" y="${(y(r.value) - 10).toFixed(1)}" class="chart-value">${fmt(r.value)}${unit}</text>
<text x="${x(i).toFixed(1)}" y="${height - 8}" class="chart-label">${r.year}</text>`).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">
<polyline points="${points}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round"/>
${dots}</svg>`;
}

export function shareBars(rows, { color = '#0f766e', unit = '%' } = {}) {
  const max = Math.max(...rows.map((r) => r.share ?? r.value));
  return rows.map((r) => {
    const v = r.share ?? r.value;
    const pct = ((v / max) * 100).toFixed(1);
    return `<div class="share-row">
<span class="share-name">${r.name}</span>
<span class="share-track"><span class="share-fill" style="width:${pct}%;background:${color}"></span></span>
<span class="share-value">${fmt(v)}${unit}</span>
</div>`;
  }).join('');
}

export function groupedBars(rows, { width = 640, height = 280 } = {}) {
  const max = Math.max(...rows.flatMap((r) => [r.exports, r.imports]));
  const plotH = height - 48;
  const slot = width / rows.length;
  const barW = Math.min(26, slot * 0.3);
  const y = (v) => 22 + ((max - v) / max) * plotH;
  const bars = rows.map((r, i) => {
    const cx = i * slot + slot / 2;
    const ex = cx - barW - 2;
    const im = cx + 2;
    return `<rect x="${ex.toFixed(1)}" y="${y(r.exports).toFixed(1)}" width="${barW}" height="${(y(0) - y(r.exports)).toFixed(1)}" rx="3" fill="#0f766e"/>
<rect x="${im.toFixed(1)}" y="${y(r.imports).toFixed(1)}" width="${barW}" height="${(y(0) - y(r.imports)).toFixed(1)}" rx="3" fill="#d97706"/>
<text x="${(ex + barW / 2).toFixed(1)}" y="${(y(r.exports) - 5).toFixed(1)}" class="chart-value">${fmt(r.exports)}</text>
<text x="${(im + barW / 2).toFixed(1)}" y="${(y(r.imports) - 5).toFixed(1)}" class="chart-value">${fmt(r.imports)}</text>
<text x="${cx.toFixed(1)}" y="${height - 8}" class="chart-label">${r.year}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">
<line x1="0" y1="${y(0).toFixed(1)}" x2="${width}" y2="${y(0).toFixed(1)}" stroke="#cbd5e1"/>
${bars}</svg>
<p class="legend"><span class="swatch" style="background:#0f766e"></span> Exports
<span class="swatch" style="background:#d97706"></span> Imports (US$ billion)</p>`;
}

// AngkaNusa charts: inline SVG built from data.js arrays. No library, no
// network — every chart is a string of SVG the view drops into the page,
// with gridlines, value labels and year labels so it reads on its own.

const fmt = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 2 });

function gridLines(width, height, y, values) {
  return values.map((v) => `<line x1="0" y1="${y(v).toFixed(1)}" x2="${width}" y2="${y(v).toFixed(1)}" stroke="#e2e8f0" stroke-dasharray="3 4"/>`).join('');
}

export function barChart(rows, { color = '#0f766e', unit = '', width = 660, height = 270 } = {}) {
  const values = rows.map((r) => r.v);
  const max = Math.max(...values);
  const min = Math.min(0, ...values);
  const plotH = height - 48;
  const slot = width / rows.length;
  const barW = Math.min(58, slot * 0.6);
  const y = (v) => 10 + ((max - v) / (max - min || 1)) * plotH;
  const zeroY = y(0);
  const mid = (max + min) / 2;
  const bars = rows.map((r, i) => {
    const top = y(Math.max(r.v, 0));
    const h = Math.max(Math.abs(y(r.v) - zeroY), 2);
    const x = i * slot + (slot - barW) / 2;
    const fill = r.v < 0 ? '#b91c1c' : (i === rows.length - 1 ? '#d97706' : color);
    const labelY = r.v < 0 ? y(r.v) + 16 : top - 6;
    return `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${fill}"/>
<text x="${(x + barW / 2).toFixed(1)}" y="${labelY.toFixed(1)}" class="chart-value">${fmt(r.v)}${unit}</text>
<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" class="chart-label">${r.y}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">
${gridLines(width, height, y, [max, mid])}
<line x1="0" y1="${zeroY.toFixed(1)}" x2="${width}" y2="${zeroY.toFixed(1)}" stroke="#94a3b8" stroke-width="1.5"/>
${bars}</svg>`;
}

export function lineChart(rows, { color = '#1d4ed8', unit = '', width = 660, height = 270 } = {}) {
  const values = rows.map((r) => r.v);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pad = span * 0.12;
  const lo = min - pad;
  const hi = max + pad;
  const x = (i) => 36 + (i / (rows.length - 1)) * (width - 60);
  const y = (v) => 16 + ((hi - v) / (hi - lo)) * (height - 60);
  const points = rows.map((r, i) => `${x(i).toFixed(1)},${y(r.v).toFixed(1)}`).join(' ');
  const area = `${x(0).toFixed(1)},${y(lo).toFixed(1)} ${points} ${x(rows.length - 1).toFixed(1)},${y(lo).toFixed(1)}`;
  const dots = rows.map((r, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(r.v).toFixed(1)}" r="4.5" fill="#fff" stroke="${color}" stroke-width="3"/>
<text x="${x(i).toFixed(1)}" y="${(y(r.v) - 11).toFixed(1)}" class="chart-value">${fmt(r.v)}${unit}</text>
<text x="${x(i).toFixed(1)}" y="${height - 8}" class="chart-label">${r.y}</text>`).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">
${gridLines(width, height, y, [max, (max + min) / 2, min])}
<polygon points="${area}" fill="${color}" opacity="0.10"/>
<polyline points="${points}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
${dots}</svg>`;
}

export function shareBars(rows, { color = '#0f766e', unit = '%' } = {}) {
  const max = Math.max(...rows.map((r) => Math.abs(r.share ?? r.value)));
  return rows.map((r) => {
    const v = r.share ?? r.value;
    const pct = ((Math.abs(v) / max) * 100).toFixed(1);
    const fill = v < 0 ? '#b91c1c' : color;
    return `<div class="share-row">
<span class="share-name">${r.name}</span>
<span class="share-track"><span class="share-fill" style="width:${pct}%;background:${fill}"></span></span>
<span class="share-value">${fmt(v)}${unit}</span>
</div>`;
  }).join('');
}

export function groupedBars(rows, { width = 660, height = 290 } = {}) {
  const max = Math.max(...rows.flatMap((r) => [r.exports, r.imports]));
  const plotH = height - 52;
  const slot = width / rows.length;
  const barW = Math.min(27, slot * 0.3);
  const y = (v) => 24 + ((max - v) / max) * plotH;
  const bars = rows.map((r, i) => {
    const cx = i * slot + slot / 2;
    const ex = cx - barW - 2;
    const im = cx + 2;
    return `<rect x="${ex.toFixed(1)}" y="${y(r.exports).toFixed(1)}" width="${barW}" height="${(y(0) - y(r.exports)).toFixed(1)}" rx="4" fill="#0f766e"/>
<rect x="${im.toFixed(1)}" y="${y(r.imports).toFixed(1)}" width="${barW}" height="${(y(0) - y(r.imports)).toFixed(1)}" rx="4" fill="#d97706"/>
<text x="${(ex + barW / 2).toFixed(1)}" y="${(y(r.exports) - 5).toFixed(1)}" class="chart-value">${fmt(r.exports)}</text>
<text x="${(im + barW / 2).toFixed(1)}" y="${(y(r.imports) - 5).toFixed(1)}" class="chart-value">${fmt(r.imports)}</text>
<text x="${cx.toFixed(1)}" y="${height - 8}" class="chart-label">${r.y}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">
${gridLines(width, height, y, [max, max / 2])}
<line x1="0" y1="${y(0).toFixed(1)}" x2="${width}" y2="${y(0).toFixed(1)}" stroke="#94a3b8" stroke-width="1.5"/>
${bars}</svg>
<p class="legend"><span class="swatch" style="background:#0f766e"></span> Exports
<span class="swatch" style="background:#d97706"></span> Imports (US$ billion)</p>`;
}

// Two horizontal bars for the province compare tool.
export function compareBars(a, b, { unit = ' million' } = {}) {
  const max = Math.max(a.pop, b.pop);
  const row = (p, color) => `<div class="share-row">
<span class="share-name">${p.name}</span>
<span class="share-track"><span class="share-fill" style="width:${((p.pop / max) * 100).toFixed(1)}%;background:${color}"></span></span>
<span class="share-value">${p.pop.toFixed(2)}${unit}</span>
</div>`;
  return row(a, '#0f766e') + row(b, '#d97706');
}

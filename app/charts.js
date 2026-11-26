// AngkaNusa v2 — charts: grafik SVG buatan tangan dengan gradient, gridline,
// label sumbu dan nilai, serta tooltip lewat atribut data-tip (ditangani main.js).
// Tanpa library: satu file, satu pekerjaan, muat pertama tetap kecil.

export const PALETTE = {
  teal: '#0d9488', tealDark: '#0f766e', blue: '#2563eb', indigo: '#4f46e5',
  amber: '#d97706', rose: '#e11d48', green: '#16a34a', slate: '#64748b',
  grid: '#e2e8f0', axis: '#94a3b8', text: '#334155',
};

export function fmtID(n, digits = 2) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function fmtInt(n) {
  return Math.round(n).toLocaleString('id-ID');
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function niceTicks(min, max, count = 4) {
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  const raw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = lo; v <= hi + step * 0.001; v += step) ticks.push(Math.round(v * 1000) / 1000);
  return { lo, hi, ticks };
}

function yLabel(v, unit) {
  if (unit === 'jt') return v >= 100 ? fmtInt(v) : fmtID(v, 1);
  if (unit === 'rpT') return fmtInt(v);
  if (unit === 'persen') return fmtID(v, v % 1 === 0 ? 0 : 2).replace(',00', '') + '%';
  return String(v);
}

// Grafik garis + area gradient, gridline, label sumbu, titik, tooltip.
export function lineChart({ labels, values, unit = '', color = PALETTE.teal, height = 260, id = 'lc', yLabelEvery = 1 }) {
  const W = 720, H = height, PL = 56, PR = 16, PT = 18, PB = 34;
  const iw = W - PL - PR, ih = H - PT - PB;
  const min = Math.min(...values), max = Math.max(...values);
  const pad = (max - min) * 0.12 || 1;
  const { lo, hi, ticks } = niceTicks(min - pad, max + pad, 4);
  const X = (i) => PL + (i / (values.length - 1)) * iw;
  const Y = (v) => PT + ih - ((v - lo) / (hi - lo)) * ih;
  const gid = `${id}-g`;
  let grid = '';
  for (const t of ticks) {
    grid += `<line x1="${PL}" y1="${Y(t)}" x2="${W - PR}" y2="${Y(t)}" stroke="${PALETTE.grid}" stroke-width="1"/><text x="${PL - 8}" y="${Y(t) + 4}" text-anchor="end" font-size="11" fill="${PALETTE.axis}">${yLabel(t, unit)}</text>`;
  }
  let xlabels = '';
  labels.forEach((lb, i) => {
    if (i % yLabelEvery !== 0 && i !== labels.length - 1) return;
    xlabels += `<text x="${X(i)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="${PALETTE.axis}">${esc(lb)}</text>`;
  });
  const pts = values.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  const area = `M${PL},${PT + ih} L${values.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' L')} L${W - PR},${PT + ih} Z`;
  let dots = '';
  values.forEach((v, i) => {
    const tip = `${esc(labels[i])}: ${yLabel(v, unit)}${unit === 'jt' ? ' juta' : unit === 'rpT' ? ' Rp triliun' : ''}`;
    dots += `<circle cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="4.5" fill="#fff" stroke="${color}" stroke-width="2.5" data-tip="${tip}"><title>${tip}</title></circle>`;
    if (i === 0 || i === values.length - 1) {
      dots += `<text x="${X(i).toFixed(1)}" y="${(Y(v) - 11).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${color}">${yLabel(v, unit)}</text>`;
    }
  });
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Grafik garis">
<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" stop-color="${color}" stop-opacity="0.32"/><stop offset="100%" stop-color="${color}" stop-opacity="0.03"/>
</linearGradient></defs>
${grid}
<path d="${area}" fill="url(#${gid})"/>
<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
${dots}${xlabels}
<line x1="${PL}" y1="${PT + ih}" x2="${W - PR}" y2="${PT + ih}" stroke="${PALETTE.axis}" stroke-width="1.5"/>
</svg>`;
}

// Grafik batang vertikal dengan gradient, label nilai, gridline, tooltip.
export function barChart({ labels, values, unit = '', color = PALETTE.blue, height = 260, id = 'bc' }) {
  const W = 720, H = height, PL = 56, PR = 16, PT = 24, PB = 34;
  const iw = W - PL - PR, ih = H - PT - PB;
  const max = Math.max(...values, 0);
  const min = Math.min(...values, 0);
  const { lo, hi, ticks } = niceTicks(min, max, 4);
  const Y = (v) => PT + ih - ((v - lo) / (hi - lo)) * ih;
  const slot = iw / values.length;
  const bw = Math.min(46, slot * 0.62);
  const gid = `${id}-g`;
  let grid = '';
  for (const t of ticks) {
    grid += `<line x1="${PL}" y1="${Y(t)}" x2="${W - PR}" y2="${Y(t)}" stroke="${PALETTE.grid}" stroke-width="1"/><text x="${PL - 8}" y="${Y(t) + 4}" text-anchor="end" font-size="11" fill="${PALETTE.axis}">${yLabel(t, unit)}</text>`;
  }
  let bars = '';
  values.forEach((v, i) => {
    const x = PL + i * slot + (slot - bw) / 2;
    const yTop = Y(Math.max(v, 0));
    const yBase = Y(0);
    const h = Math.max(1, yBase - yTop);
    const tip = `${esc(labels[i])}: ${yLabel(v, unit)}${unit === 'jt' ? ' juta' : unit === 'rpT' ? ' Rp triliun' : ''}`;
    bars += `<rect x="${x.toFixed(1)}" y="${yTop.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="url(#${gid})" data-tip="${tip}"><title>${tip}</title></rect>`;
    bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${(yTop - 7).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${color}">${yLabel(v, unit)}</text>`;
    bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="${PALETTE.axis}">${esc(labels[i])}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Grafik batang">
<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" stop-color="${color}" stop-opacity="0.95"/><stop offset="100%" stop-color="${color}" stop-opacity="0.55"/>
</linearGradient></defs>
${grid}${bars}
<line x1="${PL}" y1="${Y(0)}" x2="${W - PR}" y2="${Y(0)}" stroke="${PALETTE.axis}" stroke-width="1.5"/>
</svg>`;
}

// Grafik batang horizontal dengan label nilai di ujung batang.
export function hbarChart({ labels, values, unit = '', color = PALETTE.indigo, height = 240, id = 'hb' }) {
  const W = 720, H = height, PL = 190, PR = 70, PT = 10, PB = 10;
  const ih = H - PT - PB;
  const max = Math.max(...values);
  const slot = ih / values.length;
  const bh = Math.min(26, slot * 0.6);
  const gid = `${id}-g`;
  let rows = '';
  values.forEach((v, i) => {
    const y = PT + i * slot + (slot - bh) / 2;
    const w = ((v / max) * (W - PL - PR)).toFixed(1);
    const tip = `${esc(labels[i])}: ${yLabel(v, unit)}${unit === 'persen' ? ' persen' : ''}`;
    rows += `<text x="${PL - 10}" y="${(y + bh / 2 + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="${PALETTE.text}">${esc(labels[i])}</text>`;
    rows += `<rect x="${PL}" y="${y.toFixed(1)}" width="${w}" height="${bh.toFixed(1)}" rx="4" fill="url(#${gid})" data-tip="${tip}"><title>${tip}</title></rect>`;
    rows += `<text x="${(PL + Number(w) + 8).toFixed(1)}" y="${(y + bh / 2 + 4).toFixed(1)}" font-size="12" font-weight="700" fill="${color}">${yLabel(v, unit)}${unit === 'persen' ? '%' : ''}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Grafik batang horizontal">
<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="0">
<stop offset="0%" stop-color="${color}" stop-opacity="0.95"/><stop offset="100%" stop-color="${color}" stop-opacity="0.6"/>
</linearGradient></defs>
${rows}
</svg>`;
}

// Donat dengan label tengah, legenda bernilai, hover menyorot segmen.
export function donutChart({ parts, colors, height = 240, id = 'dn', center = '' }) {
  const W = 720, H = height, CX = 150, CY = H / 2, R = 92, RI = 58;
  const total = parts.reduce((s, p) => s + p.value, 0);
  let a0 = -Math.PI / 2;
  let arcs = '';
  parts.forEach((p, i) => {
    const a1 = a0 + (p.value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = CX + R * Math.cos(a0), y0 = CY + R * Math.sin(a0);
    const x1 = CX + R * Math.cos(a1), y1 = CY + R * Math.sin(a1);
    const xi1 = CX + RI * Math.cos(a1), yi1 = CY + RI * Math.sin(a1);
    const xi0 = CX + RI * Math.cos(a0), yi0 = CY + RI * Math.sin(a0);
    const tip = `${esc(p.label)}: ${fmtID(p.value, 1)} persen`;
    arcs += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${R},${R} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${RI},${RI} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${colors[i % colors.length]}" data-tip="${tip}" opacity="0.92"><title>${tip}</title></path>`;
    a0 = a1;
  });
  let legend = '';
  parts.forEach((p, i) => {
    const y = 30 + i * 38;
    legend += `<rect x="290" y="${y - 12}" width="14" height="14" rx="3" fill="${colors[i % colors.length]}"/><text x="312" y="${y}" font-size="13" fill="${PALETTE.text}">${esc(p.label)}</text><text x="700" y="${y}" text-anchor="end" font-size="13" font-weight="700" fill="#0f172a">${fmtID(p.value, 1)}%</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Grafik donat">
${arcs}
<text x="${CX}" y="${CY - 4}" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">${esc(center)}</text>
<text x="${CX}" y="${CY + 18}" text-anchor="middle" font-size="12" fill="${PALETTE.axis}">dari penduduk</text>
${legend}
</svg>`;
}

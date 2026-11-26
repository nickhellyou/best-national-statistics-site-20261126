// AngkaNusa v2 — map: peta skematik provinsi Indonesia (SVG).
// Bentuk disederhanakan, posisi relatif sesuai geografi: Sumatra miring di
// barat, Jawa memanjang di selatan, Kalimantan di tengah, Sulawesi di timur,
// Bali-NTB-NTT di tenggara Jawa, Papua di ujung timur. 20 provinsi berdata
// diwarnai choropleth menurut kepadatan (4 tingkat hijau kebiruan); wilayah
// lain tampil abu-abu tanpa data. Hover menampilkan nama, penduduk dan
// kepadatan; klik memilih provinsi (untuk filter tabel dan banding).

import { PROVINCES, kepadatan, pangsa } from './data.js';

// id, nama, polygon (viewBox 0 0 1000 470), posisi label [x, y].
export const MAP_SHAPES = [
  { id: 'aceh', points: '58,72 92,44 138,52 158,78 122,106 74,102', label: [102, 80] },
  { id: 'sumut', points: '122,106 158,78 188,100 202,136 166,162 130,142', label: [160, 126] },
  { id: 'sumbar', points: '166,162 202,136 226,160 216,196 180,202', label: [196, 174] },
  { id: 'riau', points: '202,136 236,110 276,130 266,170 226,160', label: [240, 142] },
  { id: 'sumsel', points: '216,196 226,160 266,170 300,200 286,240 236,236', label: [256, 206] },
  { id: 'lampung', points: '286,240 300,200 330,220 326,260 296,276', label: [308, 240] },
  { id: 'banten', points: '344,302 384,296 394,320 374,338 350,332', label: [368, 320] },
  { id: 'jabar', points: '394,300 470,295 480,320 460,338 400,336 394,320', label: [436, 320] },
  { id: 'jateng', points: '480,295 556,295 561,322 546,338 486,336 480,320', label: [520, 320] },
  { id: 'diy', points: '546,326 560,326 562,340 548,342', label: [554, 356] },
  { id: 'jatim', points: '561,295 650,292 666,315 640,338 566,336 561,322', label: [610, 320] },
  { id: 'bali', points: '668,318 700,312 709,330 680,340', label: [688, 354] },
  { id: 'ntb', points: '713,312 760,308 771,328 721,340', label: [740, 354] },
  { id: 'ntt', points: '776,310 860,305 881,325 800,342', label: [828, 354] },
  { id: 'kalbar', points: '470,80 540,70 566,110 546,170 490,176 465,130', label: [512, 126] },
  { id: 'kaltim', points: '620,80 700,65 726,105 706,160 640,156 636,150', label: [678, 116] },
  { id: 'kalsel', points: '546,170 600,186 640,156 662,190 620,216 566,206', label: [600, 196] },
  { id: 'sulteng', points: '800,150 850,140 871,175 840,206 805,190', label: [836, 174] },
  { id: 'sulsel', points: '805,190 840,206 861,240 830,276 795,260 790,220', label: [822, 240] },
  // DKI terakhir: digambar paling atas supaya poligon kecilnya tetap bisa diklik.
  { id: 'dki', points: '394,298 412,298 414,316 396,320', label: [404, 288] },
];

// Wilayah lain (tanpa data 20 besar): bentuk abu-abu supaya peta utuh.
const OTHER_SHAPES = [
  { points: '566,110 620,95 636,150 600,186 546,170', name: 'Kalimantan Tengah' },
  { points: '268,172 296,196 288,222 258,205', name: 'Jambi' },
  { points: '178,200 200,205 205,235 185,240', name: 'Bengkulu' },
  { points: '860,130 910,125 921,155 876,166', name: 'Gorontalo' },
  { points: '906,105 946,100 951,130 916,140', name: 'Sulawesi Utara' },
  { points: '861,240 901,235 911,265 871,271', name: 'Sulawesi Tenggara' },
  { points: '790,190 812,182 818,212 792,216', name: 'Sulawesi Barat' },
  { points: '880,180 990,170 996,230 900,242', name: 'Papua' },
];

const OTHER_DOTS = [
  { cx: 300, cy: 140, r: 5, name: 'Kep. Riau' },
  { cx: 316, cy: 152, r: 4, name: 'Kep. Riau' },
  { cx: 320, cy: 242, r: 5, name: 'Kep. Bangka Belitung' },
  { cx: 336, cy: 252, r: 4, name: 'Kep. Bangka Belitung' },
  { cx: 880, cy: 300, r: 6, name: 'Maluku' },
  { cx: 906, cy: 312, r: 5, name: 'Maluku' },
  { cx: 860, cy: 330, r: 5, name: 'Maluku Utara' },
];

// Warna choropleth menurut kepadatan (jiwa/km2).
export function densityColor(d) {
  if (d >= 1000) return '#0f766e';
  if (d >= 200) return '#0d9488';
  if (d >= 100) return '#5eead4';
  return '#ccfbf1';
}

export function densityBand(d) {
  if (d >= 1000) return 'Sangat padat (1.000+)';
  if (d >= 200) return 'Padat (200-999)';
  if (d >= 100) return 'Sedang (100-199)';
  return 'Jarang (di bawah 100)';
}

function fmtID(n, digits = 2) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

// Nama singkat untuk label peta.
const SHORT = {
  aceh: 'Aceh', sumut: 'Sumut', sumbar: 'Sumbar', riau: 'Riau', sumsel: 'Sumsel',
  lampung: 'Lampung', banten: 'Banten', dki: 'DKI', jabar: 'Jabar', jateng: 'Jateng',
  diy: 'DIY', jatim: 'Jatim', bali: 'Bali', ntb: 'NTB', ntt: 'NTT', kalbar: 'Kalbar',
  kaltim: 'Kaltim', kalsel: 'Kalsel', sulteng: 'Sulteng', sulsel: 'Sulsel',
};

// Render peta ke dalam elemen. onPick(id) dipanggil saat provinsi diklik.
export function renderMap(el, onPick) {
  const byId = {};
  for (const p of PROVINCES) byId[p.id] = p;
  let shapes = '';
  for (const s of MAP_SHAPES) {
    const p = byId[s.id];
    const d = kepadatan(p);
    const tip = `${p.nama}: ${fmtID(p.penduduk, 2)} juta jiwa, ${d.toLocaleString('id-ID')} jiwa/km2, pangsa ${fmtID(pangsa(p), 1)} persen`;
    shapes += `<polygon class="prov" data-prov="${s.id}" points="${s.points}" fill="${densityColor(d)}" stroke="#ffffff" stroke-width="1.5" data-tip="${tip}"><title>${tip}</title></polygon>`;
    shapes += `<text class="prov-label" x="${s.label[0]}" y="${s.label[1]}" data-prov="${s.id}">${SHORT[s.id]}</text>`;
  }
  for (const o of OTHER_SHAPES) {
    shapes += `<polygon points="${o.points}" fill="#e2e8f0" stroke="#ffffff" stroke-width="1.5" data-tip="${o.name} (di luar 20 besar)"><title>${o.name} (di luar 20 besar)</title></polygon>`;
  }
  for (const o of OTHER_DOTS) {
    shapes += `<circle cx="${o.cx}" cy="${o.cy}" r="${o.r}" fill="#e2e8f0" stroke="#ffffff" stroke-width="1" data-tip="${o.name} (di luar 20 besar)"><title>${o.name} (di luar 20 besar)</title></circle>`;
  }
  el.innerHTML = `<svg viewBox="0 0 1000 470" width="100%" role="img" aria-label="Peta provinsi Indonesia">
<rect x="0" y="0" width="1000" height="470" fill="#f0fdfa" rx="12"/>
${shapes}
</svg>
<div class="map-legend"><span><i style="background:#0f766e"></i>Sangat padat (1.000+)</span><span><i style="background:#0d9488"></i>Padat (200-999)</span><span><i style="background:#5eead4"></i>Sedang (100-199)</span><span><i style="background:#ccfbf1"></i>Jarang (&lt;100)</span><span><i style="background:#e2e8f0"></i>Di luar 20 besar</span></div>
<p class="map-note">Peta skematik, bentuk provinsi disederhanakan. Arahkan kursor untuk detail, klik provinsi untuk memfilter tabel dan memilih pembanding. Satuan kepadatan: jiwa/km2, data BPS 2024.</p>`;
  el.querySelectorAll('.prov').forEach((poly) => {
    poly.addEventListener('click', () => onPick(poly.dataset.prov));
  });
}

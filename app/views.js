// AngkaNusa v2 — views: tujuh halaman, masing-masing satu fungsi render.
// Setiap halaman memakai angka BPS asli dengan sumber + tahun, dan setiap
// kontrol (selector, toggle, cari, urut, peta, banding) benar-benar bekerja.

import {
  YEARS, SOURCES, POPULATION, GDP, GROWTH, INFLATION, INFLATION_MONTHLY_2024,
  INFLATION_PARTS, TPT, POVERTY, LABOUR_2024, JOBS_BY_SECTOR, GDP_BY_SECTOR,
  TRADE_2024, AGE_2024, TOP_PROVINCES, PROVINCES, TOTAL_POPULATION_2024,
  SOCIAL_2024, RELEASES, kepadatan, pangsa, pertumbuhanPenduduk,
} from './data.js';
import { lineChart, barChart, hbarChart, donutChart, fmtID, fmtInt, PALETTE } from './charts.js';
import { renderMap, densityBand } from './map.js';

function kpi(label, value, sub) {
  return `<div class="kpi"><div class="kpi-label">${label}</div><div class="kpi-value">${value}</div><div class="kpi-sub">${sub}</div></div>`;
}

function source(text) {
  return `<p class="source">Sumber: ${text}</p>`;
}

function yearOptions(selected) {
  return YEARS.map((y) => `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`).join('');
}

function yearSelect(id, selected) {
  return `<select id="${id}" class="select" aria-label="Pilih tahun">${yearOptions(selected)}</select>`;
}

// Blok banding dua tahun: tabel indikator + selisih.
function compareYearsBlock(idA, idB, rows, note) {
  const a = Number(document.getElementById(idA)?.value ?? rows._a);
  const b = Number(document.getElementById(idB)?.value ?? rows._b);
  let trs = '';
  for (const r of rows.list) {
    const va = r.value(a), vb = r.value(b);
    const d = vb - va;
    const dp = va !== 0 ? (d / Math.abs(va)) * 100 : 0;
    const sign = d > 0 ? '+' : d < 0 ? '−' : '';
    trs += `<tr><td>${r.label}</td><td>${r.fmt(va)}</td><td>${r.fmt(vb)}</td><td class="${d > 0 ? 'up' : d < 0 ? 'down' : ''}">${sign}${r.fmt(Math.abs(d))} (${sign}${fmtID(Math.abs(dp), 1)}%)</td></tr>`;
  }
  return `<div class="compare">
<h3>Bandingkan tahun ke tahun</h3>
<div class="compare-controls">
<label>Tahun A ${yearSelect(idA, a)}</label>
<label>Tahun B ${yearSelect(idB, b)}</label>
</div>
<table class="tbl"><thead><tr><th>Indikator</th><th>${a}</th><th>${b}</th><th>Selisih B − A</th></tr></thead>
<tbody>${trs}</tbody></table>
<p class="source">${note}</p></div>`;
}

function bindCompare(idA, idB, rerender) {
  document.getElementById(idA).addEventListener('change', rerender);
  document.getElementById(idB).addEventListener('change', rerender);
}

export function renderHome() {
  const pop = lineChart({ labels: YEARS.map(String), values: POPULATION, unit: 'jt', color: PALETTE.teal, id: 'home-pop' });
  const gdp = barChart({ labels: YEARS.map(String), values: GDP, unit: 'rpT', color: PALETTE.blue, id: 'home-gdp' });
  const cards = [
    ['Penduduk', 'Beranda', '#/', '281,6 juta jiwa (2024)'],
    ['Penduduk', 'Penduduk', '#/penduduk', 'Tren 2015-2024 dan struktur umur'],
    ['Ekonomi', 'Ekonomi', '#/ekonomi', 'PDB, pertumbuhan, perdagangan'],
    ['Harga', 'Harga', '#/harga', 'Inflasi tahunan dan bulanan 2024'],
    ['Tenaga Kerja', 'Tenaga Kerja', '#/kerja', 'Pengangguran dan lapangan kerja'],
    ['Daerah', 'Daerah', '#/daerah', 'Peta, 20 provinsi, banding provinsi'],
    ['Sosial', 'Sosial', '#/sosial', 'Kemiskinan, IPM, pendidikan, kesehatan'],
  ];
  const sections = cards.slice(1).map((c) => `<a class="section-card" href="${c[2]}"><div class="section-tag">${c[0]}</div><div class="section-title">${c[1]}</div><div class="section-desc">${c[3]}</div></a>`).join('');
  const releases = RELEASES.map((r) => `<li><span class="rel-date">${r.tanggal}</span><span class="rel-title">${r.judul}</span><span class="rel-src">${r.sumber}</span></li>`).join('');
  return `<section class="hero">
<h1>AngkaNusa</h1>
<p class="hero-sub">Statistik Indonesia 2015-2024: penduduk, ekonomi, harga, tenaga kerja, daerah dan sosial. Angka resmi BPS, lengkap dengan sumber dan tahun.</p>
<div class="kpi-grid">
${kpi('Penduduk 2024', '281,6 jt', 'BPS, pertengahan tahun')}
${kpi('PDB 2024', 'Rp22.139 T', 'Harga berlaku, BPS')}
${kpi('Pertumbuhan 2024', '5,03%', 'y-on-y, BPS')}
${kpi('Inflasi Des 2024', '1,57%', 'y-on-y, BPS')}
${kpi('TPT Agu 2024', '4,91%', 'BPS, Sakernas')}
${kpi('Kemiskinan Sep 2024', '8,57%', 'BPS, September')}
</div></section>
<section class="panel"><h2>Penduduk 2015-2024 (juta jiwa)</h2>${pop}${source(SOURCES.penduduk)}</section>
<section class="panel"><h2>PDB 2015-2024 (Rp triliun, harga berlaku)</h2>${gdp}${source(SOURCES.pdb)}</section>
<section class="panel"><h2>Jelajahi berdasarkan topik</h2><div class="section-grid">${sections}</div></section>
<section class="panel"><h2>Rilis BPS terbaru</h2><ul class="releases">${releases}</ul></section>`;
}

export function renderPenduduk() {
  const state = { year: 2024, a: 2015, b: 2024 };
  const root = document.createElement('div');
  function draw() {
    const i = YEARS.indexOf(state.year);
    const growth = pertumbuhanPenduduk(state.year);
    const workAge = state.year === 2024 ? '68,5%' : 'lihat Sosial';
    root.innerHTML = `<h1>Penduduk</h1>
<p class="lede">Jumlah dan struktur penduduk Indonesia, 2015-2024.</p>
<div class="controls"><label>Tahun ${yearSelect('pd-year', state.year)}</label></div>
<div class="kpi-grid">
${kpi('Penduduk ' + state.year, fmtID(POPULATION[i], 2) + ' jt', 'BPS, pertengahan tahun')}
${kpi('Tumbuh vs tahun lalu', growth === null ? '—' : (growth > 0 ? '+' : '') + fmtID(growth, 2) + '%', 'Dihitung dari seri BPS')}
${kpi('Usia kerja 15-64', workAge, state.year === 2024 ? 'BPS 2024' : 'Struktur umur tersedia 2024')}
${kpi('Penduduk 2015', '255,46 jt', 'Awal seri')}
</div>
<section class="panel"><h2>Penduduk 2015-2024 (juta jiwa)</h2>${lineChart({ labels: YEARS.map(String), values: POPULATION, unit: 'jt', color: PALETTE.teal, id: 'pd-line' })}${source(SOURCES.penduduk)}</section>
<section class="panel"><h2>Struktur umur 2024</h2>${donutChart({ parts: AGE_2024.map((a) => ({ label: a.kelompok, value: a.nilai })), colors: [PALETTE.teal, PALETTE.blue, PALETTE.indigo, PALETTE.amber, PALETTE.rose], center: '68,5%', id: 'pd-donut' })}${source('BPS 2024. Usia kerja (15-64 tahun) 68,5 persen dari penduduk.')}</section>
<section class="panel"><h2>Lima provinsi berpenduduk terbanyak 2024</h2>${hbarChart({ labels: TOP_PROVINCES.map((p) => p.provinsi), values: TOP_PROVINCES.map((p) => p.nilai), unit: 'jt', color: PALETTE.tealDark, height: 220, id: 'pd-top' })}${source(SOURCES.provinsi)}</section>
<div id="pd-compare"></div>`;
    document.getElementById('pd-year').addEventListener('change', (e) => { state.year = Number(e.target.value); draw(); });
    const cmp = document.getElementById('pd-compare');
    cmp.innerHTML = compareYearsBlock('pd-a', 'pd-b', {
      _a: state.a, _b: state.b,
      list: [
        { label: 'Penduduk (juta jiwa)', value: (y) => POPULATION[YEARS.indexOf(y)], fmt: (v) => fmtID(v, 2) },
        { label: 'Pertumbuhan penduduk (%/tahun)', value: (y) => pertumbuhanPenduduk(y) ?? 0, fmt: (v) => fmtID(v, 2) + '%' },
      ],
    }, 'Pertumbuhan dihitung dari seri penduduk BPS pertengahan tahun.');
    const rerender = () => { state.a = Number(document.getElementById('pd-a').value); state.b = Number(document.getElementById('pd-b').value); draw(); };
    bindCompare('pd-a', 'pd-b', rerender);
  }
  draw();
  return root;
}

export function renderEkonomi() {
  const state = { year: 2024, mode: 'batang', a: 2015, b: 2024 };
  const root = document.createElement('div');
  function draw() {
    const i = YEARS.indexOf(state.year);
    const perCapita = (y) => (GDP[YEARS.indexOf(y)] / POPULATION[YEARS.indexOf(y)]);
    const gdpChart = state.mode === 'batang'
      ? barChart({ labels: YEARS.map(String), values: GDP, unit: 'rpT', color: PALETTE.blue, id: 'ek-gdp' })
      : lineChart({ labels: YEARS.map(String), values: GDP, unit: 'rpT', color: PALETTE.blue, id: 'ek-gdp' });
    root.innerHTML = `<h1>Ekonomi</h1>
<p class="lede">PDB, pertumbuhan dan perdagangan Indonesia, 2015-2024.</p>
<div class="controls"><label>Tahun ${yearSelect('ek-year', state.year)}</label></div>
<div class="kpi-grid">
${kpi('PDB ' + state.year, 'Rp' + fmtInt(GDP[i]) + ' T', 'Harga berlaku, BPS')}
${kpi('Pertumbuhan ' + state.year, fmtID(GROWTH[i], 2) + '%', 'y-on-y, BPS')}
${kpi('PDB per kapita ' + state.year, 'Rp' + fmtID(perCapita(state.year), 1) + ' jt', 'Dihitung dari PDB dan penduduk')}
${kpi('Ekspor 2024', 'US$' + fmtID(TRADE_2024.ekspor, 2) + ' M', 'BPS, neraca perdagangan')}
</div>
<section class="panel"><h2>PDB 2015-2024 (Rp triliun)</h2>
<div class="controls"><button class="toggle${state.mode === 'batang' ? ' on' : ''}" data-mode="batang">Batang</button><button class="toggle${state.mode === 'garis' ? ' on' : ''}" data-mode="garis">Garis</button></div>
${gdpChart}${source(SOURCES.pdb)}</section>
<section class="panel"><h2>Pertumbuhan PDB 2015-2024 (persen y-on-y)</h2>${lineChart({ labels: YEARS.map(String), values: GROWTH, unit: 'persen', color: PALETTE.green, id: 'ek-growth' })}${source(SOURCES.tumbuh + '. Penurunan 2020 (-2,07%) adalah dampak pandemi COVID-19.')}</section>
<section class="panel"><h2>PDB menurut lapangan usaha 2024 (persen)</h2>${hbarChart({ labels: GDP_BY_SECTOR.map((s) => s.sektor), values: GDP_BY_SECTOR.map((s) => s.nilai), unit: 'persen', color: PALETTE.indigo, height: 260, id: 'ek-sector' })}${source('BPS 2024.')}</section>
<section class="panel"><h2>Perdagangan 2024</h2><div class="kpi-grid">
${kpi('Ekspor', 'US$' + fmtID(TRADE_2024.ekspor, 2) + ' M', 'BPS 2024')}
${kpi('Impor', 'US$' + fmtID(TRADE_2024.impor, 2) + ' M', 'BPS 2024')}
${kpi('Surplus', 'US$' + fmtID(TRADE_2024.surplus, 2) + ' M', 'Ekspor dikurangi impor')}
</div>${source(SOURCES.dagang)}</section>
<div id="ek-compare"></div>`;
    document.getElementById('ek-year').addEventListener('change', (e) => { state.year = Number(e.target.value); draw(); });
    root.querySelectorAll('.toggle').forEach((b) => b.addEventListener('click', () => { state.mode = b.dataset.mode; draw(); }));
    const cmp = document.getElementById('ek-compare');
    cmp.innerHTML = compareYearsBlock('ek-a', 'ek-b', {
      _a: state.a, _b: state.b,
      list: [
        { label: 'PDB (Rp triliun)', value: (y) => GDP[YEARS.indexOf(y)], fmt: (v) => fmtInt(v) },
        { label: 'Pertumbuhan PDB (% y-on-y)', value: (y) => GROWTH[YEARS.indexOf(y)], fmt: (v) => fmtID(v, 2) + '%' },
        { label: 'PDB per kapita (Rp juta)', value: (y) => perCapita(y), fmt: (v) => fmtID(v, 1) },
      ],
    }, 'PDB per kapita dihitung dari PDB harga berlaku dibagi penduduk pertengahan tahun.');
    const rerender = () => { state.a = Number(document.getElementById('ek-a').value); state.b = Number(document.getElementById('ek-b').value); draw(); };
    bindCompare('ek-a', 'ek-b', rerender);
  }
  draw();
  return root;
}

export function renderHarga() {
  const months = INFLATION_MONTHLY_2024;
  const parts = INFLATION_PARTS.map((p) => `<tr><td>${p.komponen}</td><td>${fmtID(p.nilai, 2)}%</td><td>${p.ket}</td></tr>`).join('');
  return `<h1>Harga</h1>
<p class="lede">Inflasi Indonesia: tahunan 2015-2024 dan bulanan 2024.</p>
<div class="kpi-grid">
${kpi('Inflasi Des 2024', '1,57%', 'y-on-y, BPS')}
${kpi('Tertinggi 2015-2024', '5,51%', 'Desember 2022')}
${kpi('Inflasi inti Des 2024', '2,26%', 'y-on-y, BPS')}
${kpi('Inflasi Okt 2025', '2,86%', 'y-on-y, rilis 03 Nov 2025')}
</div>
<section class="panel"><h2>Inflasi tahunan 2015-2024 (persen y-on-y)</h2>${lineChart({ labels: YEARS.map(String), values: INFLATION, unit: 'persen', color: PALETTE.amber, id: 'hg-line' })}${source(SOURCES.inflasi + '. Lonjakan 2022 (5,51%) mengikuti penyesuaian harga BBM.')}</section>
<section class="panel"><h2>Inflasi bulanan 2024 (persen y-on-y)</h2>${barChart({ labels: months.map((m) => m.bulan), values: months.map((m) => m.nilai), unit: 'persen', color: PALETTE.amber, id: 'hg-month' })}${source(SOURCES.inflasiBulanan)}</section>
<section class="panel"><h2>Komponen inflasi Desember 2024</h2>
<table class="tbl"><thead><tr><th>Komponen</th><th>Inflasi y-on-y</th><th>Keterangan</th></tr></thead><tbody>${parts}</tbody></table>
${source('BPS, Desember 2024.')}</section>`;
}

export function renderKerja() {
  const state = { year: 2024 };
  const root = document.createElement('div');
  function draw() {
    const i = YEARS.indexOf(state.year);
    root.innerHTML = `<h1>Tenaga Kerja</h1>
<p class="lede">Pengangguran dan lapangan pekerjaan Indonesia, 2015-2024.</p>
<div class="controls"><label>Tahun ${yearSelect('kj-year', state.year)}</label></div>
<div class="kpi-grid">
${kpi('TPT ' + state.year, fmtID(TPT[i], 2) + '%', 'Agustus, BPS')}
${kpi('Angkatan kerja Agu 2024', fmtID(LABOUR_2024.angkatanKerja, 2) + ' jt', 'BPS, Sakernas')}
${kpi('Bekerja Agu 2024', fmtID(LABOUR_2024.bekerja, 2) + ' jt', 'BPS, Sakernas')}
${kpi('Menganggur Agu 2024', fmtID(LABOUR_2024.menganggur, 2) + ' jt', 'BPS, Sakernas')}
</div>
<section class="panel"><h2>Tingkat Pengangguran Terbuka 2015-2024 (persen, Agustus)</h2>${lineChart({ labels: YEARS.map(String), values: TPT, unit: 'persen', color: PALETTE.rose, id: 'kj-line' })}${source(SOURCES.tpt + '. Lonjakan 2020 (7,07%) adalah dampak pandemi COVID-19.')}</section>
<section class="panel"><h2>Lapangan pekerjaan utama Agustus 2024 (persen dari yang bekerja)</h2>${hbarChart({ labels: JOBS_BY_SECTOR.map((s) => s.sektor), values: JOBS_BY_SECTOR.map((s) => s.nilai), unit: 'persen', color: PALETTE.green, height: 260, id: 'kj-sector' })}${source('BPS, Sakernas Agustus 2024.')}</section>`;
    document.getElementById('kj-year').addEventListener('change', (e) => { state.year = Number(e.target.value); draw(); });
  }
  draw();
  return root;
}

export function renderDaerah() {
  const state = { q: '', sort: 'penduduk', dir: -1, picked: null, cmpA: 'jabar', cmpB: 'jatim' };
  const root = document.createElement('div');
  function rows() {
    let list = PROVINCES.map((p) => ({ ...p, d: kepadatan(p), s: pangsa(p) }));
    if (state.q) list = list.filter((p) => p.nama.toLowerCase().includes(state.q));
    if (state.picked) list = [...list.filter((p) => p.id === state.picked), ...list.filter((p) => p.id !== state.picked)];
    const key = state.sort;
    list.sort((a, b) => {
      if (key === 'nama') return state.dir * a.nama.localeCompare(b.nama, 'id');
      return state.dir * (a[key] - b[key]);
    });
    if (state.picked) {
      const top = list.find((p) => p.id === state.picked);
      list = [top, ...list.filter((p) => p.id !== state.picked)];
    }
    return list;
  }
  function tableHTML() {
    const list = rows();
    const th = (label, key) => `<th data-sort="${key}" class="${state.sort === key ? 'sorted' : ''}">${label}${state.sort === key ? (state.dir === 1 ? ' ▲' : ' ▼') : ''}</th>`;
    const trs = list.map((p) => `<tr${p.id === state.picked ? ' class="picked"' : ''}><td>${p.nama}</td><td>${fmtID(p.penduduk, 2)}</td><td>${fmtInt(p.luas)}</td><td>${fmtInt(p.d)}</td><td>${fmtID(p.s, 1)}%</td></tr>`).join('');
    return `<p class="tbl-count">${list.length} dari 20 provinsi${state.q ? ` cocok dengan “${state.q}”` : ''}${state.picked ? ` — dipilih: ${PROVINCES.find((p) => p.id === state.picked).nama}` : ''}</p>
<table class="tbl"><thead><tr>${th('Provinsi', 'nama')}${th('Penduduk (jt)', 'penduduk')}${th('Luas (km2)', 'luas')}${th('Kepadatan (jiwa/km2)', 'd')}${th('Pangsa (%)', 's')}</tr></thead>
<tbody>${trs}</tbody></table>`;
  }
  function compareHTML() {
    const A = PROVINCES.find((p) => p.id === state.cmpA);
    const B = PROVINCES.find((p) => p.id === state.cmpB);
    const opt = (sel) => PROVINCES.map((p) => `<option value="${p.id}"${p.id === sel ? ' selected' : ''}>${p.nama}</option>`).join('');
    const maxPop = Math.max(A.penduduk, B.penduduk);
    const card = (p, other) => {
      const w = (p.penduduk / maxPop) * 100;
      const ratio = p.penduduk / other.penduduk;
      return `<div class="cmp-card"><h4>${p.nama}</h4>
<div class="cmp-bar"><div style="width:${w.toFixed(1)}%"></div></div>
<dl><dt>Penduduk</dt><dd>${fmtID(p.penduduk, 2)} juta jiwa</dd>
<dt>Kepadatan</dt><dd>${fmtInt(kepadatan(p))} jiwa/km2 (${densityBand(kepadatan(p))})</dd>
<dt>Pangsa nasional</dt><dd>${fmtID(pangsa(p), 1)}%</dd>
<dt>Luas</dt><dd>${fmtInt(p.luas)} km2</dd>
<dt>vs pembanding</dt><dd>${ratio >= 1 ? fmtID(ratio, 2) + ' kali lebih banyak penduduk' : 'penduduknya ' + fmtID(1 / ratio, 2) + ' kali lebih sedikit'}</dd></dl></div>`;
    };
    return `<div class="compare"><h3>Bandingkan dua provinsi</h3>
<div class="compare-controls"><label>Provinsi A <select id="da-cmp-a" class="select">${opt(state.cmpA)}</select></label>
<label>Provinsi B <select id="da-cmp-b" class="select">${opt(state.cmpB)}</select></label></div>
<div class="cmp-grid">${card(A, B)}${card(B, A)}</div>
<p class="source">Batang menunjukkan penduduk relatif terhadap yang lebih besar. ${source(SOURCES.provinsi)}</p></div>`;
  }
  function draw(keepMap) {
    const dens = PROVINCES.map((p) => kepadatan(p));
    const maxD = PROVINCES.reduce((m, p) => (kepadatan(p) > kepadatan(m) ? p : m), PROVINCES[0]);
    const minD = PROVINCES.reduce((m, p) => (kepadatan(p) < kepadatan(m) ? p : m), PROVINCES[0]);
    root.innerHTML = `<h1>Daerah</h1>
<p class="lede">Peta dan tabel 20 provinsi berpenduduk terbanyak, 2024. Klik provinsi di peta untuk memilih dan membandingkan.</p>
<div class="kpi-grid">
${kpi('Terpadat', maxD.nama, fmtInt(kepadatan(maxD)) + ' jiwa/km2')}
${kpi('Terjarang', minD.nama, fmtInt(kepadatan(minD)) + ' jiwa/km2')}
${kpi('Provinsi terbanyak', 'Jawa Barat', '50,35 juta jiwa, 17,9% nasional')}
${kpi('Provinsi ditampilkan', '20 provinsi', 'dari 38 provinsi di Indonesia')}
</div>
<section class="panel"><h2>Peta kepadatan penduduk 2024</h2><div id="da-map"></div>
<div class="controls"><span id="da-picked">${state.picked ? 'Dipilih: ' + PROVINCES.find((p) => p.id === state.picked).nama + ' — klik provinsi lain untuk banding, atau ' : 'Klik provinsi di peta untuk memilih. '}</span><button id="da-reset" class="toggle">Reset pilihan</button></div></section>
<section class="panel"><h2>Tabel provinsi 2024</h2>
<div class="controls"><label>Cari provinsi <input id="da-search" class="input" type="search" placeholder="misal: jawa" value="${state.q}"></label></div>
<div id="da-table">${tableHTML()}</div>
${source(SOURCES.provinsi + '. Kepadatan = penduduk dibagi luas wilayah; pangsa = penduduk provinsi dibagi 281,60 juta.')}</section>
<div id="da-compare">${compareHTML()}</div>`;
    renderMap(document.getElementById('da-map'), (id) => {
      if (!state.cmpA || state.cmpA === id) state.cmpA = id;
      else if (state.cmpB === id) state.cmpA = id;
      else state.cmpB = id;
      state.picked = id;
      draw(true);
    });
    document.getElementById('da-reset').addEventListener('click', () => { state.picked = null; state.q = ''; draw(true); });
    const search = document.getElementById('da-search');
    search.addEventListener('input', () => {
      state.q = search.value.trim().toLowerCase();
      document.getElementById('da-table').innerHTML = tableHTML();
      bindTable();
    });
    bindTable();
    document.getElementById('da-cmp-a').addEventListener('change', (e) => { state.cmpA = e.target.value; draw(true); });
    document.getElementById('da-cmp-b').addEventListener('change', (e) => { state.cmpB = e.target.value; draw(true); });
  }
  function bindTable() {
    root.querySelectorAll('th[data-sort]').forEach((th) => th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (state.sort === key) state.dir *= -1;
      else { state.sort = key; state.dir = key === 'nama' ? 1 : -1; }
      document.getElementById('da-table').innerHTML = tableHTML();
      bindTable();
    }));
  }
  draw(false);
  return root;
}

export function renderSosial() {
  const s = SOCIAL_2024;
  return `<h1>Sosial</h1>
<p class="lede">Kemiskinan, pembangunan manusia, pendidikan dan kesehatan, 2024.</p>
<div class="kpi-grid">
${kpi('Kemiskinan Sep 2024', '8,57%', 'BPS, September')}
${kpi('IPM 2024', fmtID(s.ipm, 2), 'BPS, 0-100')}
${kpi('Gini Sep 2024', fmtID(s.gini, 3), 'BPS, 0-1')}
${kpi('Stunting 2024', fmtID(s.stunting, 1) + '%', 'SSGI 2024')}
</div>
<section class="panel"><h2>Penduduk miskin 2015-2024 (persen, September)</h2>${lineChart({ labels: YEARS.map(String), values: POVERTY, unit: 'persen', color: PALETTE.tealDark, id: 'so-line' })}${source(SOURCES.miskin + '. Kenaikan 2020 (10,19%) adalah dampak pandemi COVID-19.')}</section>
<section class="panel"><h2>Pendidikan dan kesehatan 2024</h2><div class="kpi-grid">
${kpi('Rata-rata lama sekolah', fmtID(s.rls, 2) + ' thn', 'BPS 2024')}
${kpi('Harapan lama sekolah', fmtID(s.hls, 2) + ' thn', 'BPS 2024')}
${kpi('Angka melek huruf', fmtID(s.literasi, 1) + '%', 'BPS 2024')}
${kpi('Umur harapan hidup', fmtID(s.ahh, 1) + ' thn', 'BPS 2024')}
${kpi('Kematian bayi', fmtID(s.akb, 1) + ' /1.000', 'BPS 2024')}
${kpi('Garis kemiskinan Sep 2024', 'Rp' + fmtInt(s.garisKemiskinan), 'per kapita per bulan, BPS')}
</div>${source(SOURCES.sosial + '. Garis kemiskinan September 2024 Rp595.242 per kapita per bulan.')}</section>`;
}

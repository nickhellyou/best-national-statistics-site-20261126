// AngkaNusa v2 — main: router hash dan tooltip global.
// Rute: #/ (Beranda), #/penduduk, #/ekonomi, #/harga, #/kerja, #/daerah, #/sosial.
// Tooltip: satu div #tip; elemen ber-data-tip menampilkannya saat hover.

import {
  renderHome, renderPenduduk, renderEkonomi, renderHarga,
  renderKerja, renderDaerah, renderSosial,
} from './views.js';

const ROUTES = {
  '': { fn: renderHome, label: 'Beranda' },
  penduduk: { fn: renderPenduduk, label: 'Penduduk' },
  ekonomi: { fn: renderEkonomi, label: 'Ekonomi' },
  harga: { fn: renderHarga, label: 'Harga' },
  kerja: { fn: renderKerja, label: 'Tenaga Kerja' },
  daerah: { fn: renderDaerah, label: 'Daerah' },
  sosial: { fn: renderSosial, label: 'Sosial' },
};

const app = document.getElementById('app');
const tip = document.getElementById('tip');

function route() {
  const hash = window.location.hash.replace(/^#\/?/, '').split('/')[0];
  const r = ROUTES[hash] || ROUTES[''];
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === (ROUTES[hash] ? hash : ''));
  });
  const out = r.fn();
  if (typeof out === 'string') app.innerHTML = out;
  else { app.innerHTML = ''; app.appendChild(out); }
  window.scrollTo(0, 0);
}

document.addEventListener('mouseover', (e) => {
  const t = e.target.closest('[data-tip]');
  if (!t) { tip.hidden = true; return; }
  tip.textContent = t.dataset.tip;
  tip.hidden = false;
});
document.addEventListener('mousemove', (e) => {
  if (tip.hidden) return;
  const pad = 14;
  let x = e.clientX + pad, y = e.clientY + pad;
  const r = tip.getBoundingClientRect();
  if (x + r.width > window.innerWidth - 8) x = e.clientX - r.width - pad;
  if (y + r.height > window.innerHeight - 8) y = e.clientY - r.height - pad;
  tip.style.left = `${x}px`;
  tip.style.top = `${y}px`;
});
document.addEventListener('mouseout', (e) => {
  if (!e.relatedTarget || !e.relatedTarget.closest || !e.relatedTarget.closest('[data-tip]')) tip.hidden = true;
});

window.addEventListener('hashchange', route);
route();

# AngkaNusa v2 — Statistik Indonesia 2015-2024

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/nickhellyou/best-national-statistics-site-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/nickhellyou/best-national-statistics-site-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Situs statistik nasional: penduduk, ekonomi, harga, tenaga kerja, daerah dan
sosial. Angka resmi BPS, setiap angka disertai sumber dan tahun.

## Yang baru di v2 (dibanding v1)

- **Peta provinsi** di halaman Daerah: peta skematik SVG 20 provinsi berdata,
  choropleth menurut kepadatan, hover menampilkan penduduk dan kepadatan,
  klik memilih provinsi untuk filter tabel dan pembanding.
- **Grafik lebih kaya**: gradient, gridline dengan label sumbu, label nilai,
  tooltip saat hover, palet lebih hidup.
- **Banding dua provinsi** berdampingan di Daerah (dropdown + klik peta),
  dan **banding tahun ke tahun** di Penduduk dan Ekonomi (PDB, pertumbuhan,
  PDB per kapita, penduduk) dengan kolom selisih.
- Tetap 7 halaman yang sama, data BPS asli 2015-2024, statis, deterministik,
  tanpa request jaringan, semua aset lokal.

## Struktur

- `app/index.html` — kerangka: header, navigasi, `#app`, footer, tooltip.
- `app/main.js` — router hash + tooltip global.
- `app/data.js` — angka BPS 2015-2024 + sumber.
- `app/charts.js` — grafik SVG (garis, batang, batang horizontal, donat).
- `app/map.js` — peta skematik provinsi + choropleth.
- `app/views.js` — tujuh halaman + fitur banding.
- `app/style.css` — gaya, responsif untuk ponsel.
- `main.ts` — hand-in: salin app/ dan screenshots/ ke output + dossier.json.
- `vendor/makefun-frontend.ts` — library kit, tidak diubah.
- `screenshots/` — 4 tangkapan layar situs yang sedang berjalan.

## Menjalankan lokal

Sajikan `app/` dengan server statis apa pun, misalnya:

```
python3 -m http.server 8080 --directory app
```

Lalu buka http://localhost:8080. Buat dossier:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Sumber data

BPS, Statistik Indonesia 2025; BPS, Berita Resmi Statistik (PDB, TPT,
inflasi, kemiskinan). Peta provinsi adalah skematik dengan bentuk yang
disederhanakan, bukan peta batas administratif resmi.

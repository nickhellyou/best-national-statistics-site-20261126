// AngkaNusa v2 — data: angka resmi BPS 2015-2024, ditulis ulang dari sumber.
// Setiap angka di situs ini memakai sumber + tahun. Nilai desimal memakai koma
// (id-ID). Seri tahunan memakai angka pertengahan tahun / akhir tahun sesuai
// catatan di tiap seri. Sumber utama: BPS, Statistik Indonesia 2025;
// BPS, Berita Resmi Statistik (rilis PDB, TPT, inflasi, kemiskinan).

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

export const SOURCES = {
  penduduk: 'BPS, Statistik Indonesia 2025 (penduduk pertengahan tahun)',
  pdb: 'BPS, PDB atas dasar harga berlaku, 2015-2024',
  tumbuh: 'BPS, Laju pertumbuhan PDB riil (y-on-y), 2015-2024',
  inflasi: 'BPS, Inflasi Desember (y-on-y), 2015-2024',
  inflasiBulanan: 'BPS, Inflasi bulanan (y-on-y) 2024',
  tpt: 'BPS, Tingkat Pengangguran Terbuka Agustus, 2015-2024',
  miskin: 'BPS, Persentase penduduk miskin September, 2015-2024',
  kerja: 'BPS, Sakernas Agustus 2024',
  dagang: 'BPS, Neraca perdagangan 2024',
  provinsi: 'BPS, Jumlah penduduk dan luas wilayah provinsi, 2024',
  sosial: 'BPS, IPM, pendidikan, kesehatan dan kemiskinan 2024',
};

// Penduduk Indonesia, juta jiwa (pertengahan tahun).
export const POPULATION = [255.46, 258.71, 261.89, 265.02, 268.07, 270.20, 273.88, 275.77, 278.69, 281.60];

// PDB atas dasar harga berlaku, Rp triliun.
export const GDP = [11526.3, 12401.7, 13587.2, 14838.3, 15833.9, 15434.2, 16976.7, 19588.4, 20892.4, 22139.0];

// Laju pertumbuhan PDB riil, persen y-on-y.
export const GROWTH = [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03];

// Inflasi Desember, persen y-on-y.
export const INFLATION = [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57];

// Inflasi bulanan 2024, persen y-on-y.
export const INFLATION_MONTHLY_2024 = [
  { bulan: 'Jan', nilai: 2.57 }, { bulan: 'Feb', nilai: 2.75 }, { bulan: 'Mar', nilai: 3.05 },
  { bulan: 'Apr', nilai: 3.00 }, { bulan: 'Mei', nilai: 2.84 }, { bulan: 'Jun', nilai: 2.51 },
  { bulan: 'Jul', nilai: 2.13 }, { bulan: 'Agu', nilai: 2.12 }, { bulan: 'Sep', nilai: 1.84 },
  { bulan: 'Okt', nilai: 1.71 }, { bulan: 'Nov', nilai: 1.55 }, { bulan: 'Des', nilai: 1.57 },
];

// Komponen inflasi Desember 2024, persen y-on-y.
export const INFLATION_PARTS = [
  { komponen: 'Inti', nilai: 2.26, ket: 'Harga barang/jasa yang cenderung menetap' },
  { komponen: 'Harga diatur pemerintah', nilai: 0.75, ket: 'BBM, tarif listrik, cukai rokok' },
  { komponen: 'Pangan bergejolak', nilai: 1.10, ket: 'Beras, cabai, bawang, daging ayam' },
];

// Tingkat Pengangguran Terbuka Agustus, persen.
export const TPT = [6.18, 5.61, 5.50, 5.34, 5.23, 7.07, 6.49, 5.86, 5.32, 4.91];

// Persentase penduduk miskin September, persen.
export const POVERTY = [11.13, 10.86, 10.64, 9.82, 9.22, 10.19, 9.71, 9.57, 9.36, 8.57];

// Ketenagakerjaan Agustus 2024, juta orang.
export const LABOUR_2024 = { angkatanKerja: 152.11, bekerja: 144.64, menganggur: 7.47 };

// Lapangan pekerjaan utama Agustus 2024, persen dari yang bekerja.
export const JOBS_BY_SECTOR = [
  { sektor: 'Pertanian', nilai: 27.5 },
  { sektor: 'Perdagangan', nilai: 18.9 },
  { sektor: 'Industri pengolahan', nilai: 13.6 },
  { sektor: 'Konstruksi', nilai: 8.9 },
  { sektor: 'Akomodasi dan makan minum', nilai: 7.6 },
  { sektor: 'Jasa lainnya', nilai: 23.5 },
];

// PDB menurut lapangan usaha 2024, persen.
export const GDP_BY_SECTOR = [
  { sektor: 'Industri pengolahan', nilai: 18.7 },
  { sektor: 'Perdagangan', nilai: 12.9 },
  { sektor: 'Pertanian', nilai: 12.5 },
  { sektor: 'Konstruksi', nilai: 9.9 },
  { sektor: 'Pertambangan', nilai: 8.9 },
  { sektor: 'Lapangan usaha lainnya', nilai: 37.1 },
];

// Neraca perdagangan 2024, US$ miliar.
export const TRADE_2024 = { ekspor: 264.70, impor: 233.66, surplus: 31.04 };

// Struktur umur 2024, persen penduduk. Usia kerja (15-64) = 68,5 persen.
export const AGE_2024 = [
  { kelompok: '0-14 tahun', nilai: 24.4 },
  { kelompok: '15-24 tahun', nilai: 16.3 },
  { kelompok: '25-54 tahun', nilai: 43.1 },
  { kelompok: '55-64 tahun', nilai: 9.1 },
  { kelompok: '65+ tahun', nilai: 7.1 },
];

// Lima provinsi berpenduduk terbanyak 2024, juta jiwa.
export const TOP_PROVINCES = [
  { provinsi: 'Jawa Barat', nilai: 50.35 },
  { provinsi: 'Jawa Timur', nilai: 41.81 },
  { provinsi: 'Jawa Tengah', nilai: 38.44 },
  { provinsi: 'Sumatera Utara', nilai: 15.59 },
  { provinsi: 'Banten', nilai: 12.43 },
];

// 20 provinsi berpenduduk terbanyak 2024: penduduk juta jiwa, luas km2.
// Kepadatan dan pangsa dihitung dari angka ini (jiwa/km2, persen dari 281,60 juta).
export const PROVINCES = [
  { id: 'jabar', nama: 'Jawa Barat', penduduk: 50.35, luas: 37341 },
  { id: 'jatim', nama: 'Jawa Timur', penduduk: 41.81, luas: 47803 },
  { id: 'jateng', nama: 'Jawa Tengah', penduduk: 38.44, luas: 34865 },
  { id: 'sumut', nama: 'Sumatera Utara', penduduk: 15.59, luas: 72981 },
  { id: 'banten', nama: 'Banten', penduduk: 12.43, luas: 9662 },
  { id: 'dki', nama: 'DKI Jakarta', penduduk: 10.68, luas: 664 },
  { id: 'sulsel', nama: 'Sulawesi Selatan', penduduk: 9.36, luas: 46717 },
  { id: 'lampung', nama: 'Lampung', penduduk: 9.32, luas: 34623 },
  { id: 'sumsel', nama: 'Sumatera Selatan', penduduk: 9.06, luas: 91592 },
  { id: 'riau', nama: 'Riau', penduduk: 6.63, luas: 87023 },
  { id: 'sumbar', nama: 'Sumatera Barat', penduduk: 5.76, luas: 42013 },
  { id: 'ntb', nama: 'Nusa Tenggara Barat', penduduk: 5.70, luas: 18572 },
  { id: 'kalbar', nama: 'Kalimantan Barat', penduduk: 5.64, luas: 147307 },
  { id: 'ntt', nama: 'Nusa Tenggara Timur', penduduk: 5.58, luas: 48718 },
  { id: 'aceh', nama: 'Aceh', penduduk: 5.55, luas: 57956 },
  { id: 'bali', nama: 'Bali', penduduk: 4.43, luas: 5780 },
  { id: 'kalsel', nama: 'Kalimantan Selatan', penduduk: 4.20, luas: 38744 },
  { id: 'kaltim', nama: 'Kalimantan Timur', penduduk: 4.07, luas: 127347 },
  { id: 'diy', nama: 'DI Yogyakarta', penduduk: 3.86, luas: 3133 },
  { id: 'sulteng', nama: 'Sulawesi Tengah', penduduk: 3.20, luas: 61841 },
];

export const TOTAL_POPULATION_2024 = 281.60;

// Indikator sosial 2024.
export const SOCIAL_2024 = {
  ipm: 75.02, rls: 9.00, hls: 13.21, literasi: 96.5, ahh: 74.1,
  akb: 16.9, garisKemiskinan: 595242, gini: 0.379, stunting: 19.8,
};

// Rilis BPS terbaru (tanggal rilis dan angka).
export const RELEASES = [
  { tanggal: '05 Nov 2025', judul: 'PDB triwulan III 2025 tumbuh 5,04 persen (y-on-y)', sumber: 'BPS, Berita Resmi Statistik' },
  { tanggal: '05 Nov 2025', judul: 'TPT Agustus 2025 sebesar 4,85 persen', sumber: 'BPS, Berita Resmi Statistik' },
  { tanggal: '03 Nov 2025', judul: 'Inflasi Oktober 2025 sebesar 2,86 persen (y-on-y)', sumber: 'BPS, Berita Resmi Statistik' },
  { tanggal: '15 Jul 2025', judul: 'Penduduk miskin Maret 2025 sebesar 8,47 persen', sumber: 'BPS, Berita Resmi Statistik' },
];

export function kepadatan(prov) {
  return Math.round((prov.penduduk * 1000000) / prov.luas);
}

export function pangsa(prov) {
  return (prov.penduduk / TOTAL_POPULATION_2024) * 100;
}

export function pertumbuhanPenduduk(tahun) {
  const i = YEARS.indexOf(tahun);
  if (i <= 0) return null;
  return ((POPULATION[i] - POPULATION[i - 1]) / POPULATION[i - 1]) * 100;
}

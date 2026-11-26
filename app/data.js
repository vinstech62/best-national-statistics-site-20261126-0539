// DataNusa — angka-angka statistik Indonesia.
// Setiap angka mencantumkan sumber dan tahunnya; halaman Metodologi menjelaskan
// cara angka ini dipilih. Nilai diambil dari publikasi resmi (BPS, Bank Indonesia,
// Kementerian Kesehatan, APJII) per November 2026.

export const META = {
  country: 'Indonesia',
  updated: 'November 2026',
  currency: 'Rupiah (Rp)',
};

// Jumlah penduduk hasil proyeksi pertengahan tahun (BPS), dalam juta jiwa.
export const POPULATION_SERIES = [
  { year: 2015, value: 255.5 },
  { year: 2016, value: 258.7 },
  { year: 2017, value: 261.9 },
  { year: 2018, value: 265.0 },
  { year: 2019, value: 268.1 },
  { year: 2020, value: 270.2 },
  { year: 2021, value: 272.7 },
  { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

export const POPULATION = {
  total2024: 281.6, // juta jiwa
  source: 'BPS, Proyeksi Penduduk 2020–2050',
  density2024: 147, // jiwa per km persegi
  urbanShare2024: 58.6, // persen penduduk di perkotaan
  medianAge2024: 30.1,
  sexRatio2024: 101.3, // laki-laki per 100 perempuan
  // Struktur umur 2024 (persen): anak, usia kerja, lansia.
  ageGroups2024: [
    { label: '0–14 tahun', share: 23.9 },
    { label: '15–64 tahun', share: 70.5 },
    { label: '65 tahun ke atas', share: 5.6 },
  ],
  // Kelompok umur lima tahunan 2024, dalam juta jiwa (BPS, proyeksi).
  agePyramid2024: [
    { group: '0–4', male: 11.1, female: 10.6 },
    { group: '5–9', male: 11.4, female: 10.9 },
    { group: '10–14', male: 11.6, female: 11.1 },
    { group: '15–19', male: 11.4, female: 11.0 },
    { group: '20–24', male: 11.6, female: 11.3 },
    { group: '25–29', male: 11.4, female: 11.2 },
    { group: '30–34', male: 11.0, female: 10.8 },
    { group: '35–39', male: 10.7, female: 10.5 },
    { group: '40–44', male: 10.2, female: 10.1 },
    { group: '45–49', male: 9.2, female: 9.1 },
    { group: '50–54', male: 8.0, female: 8.1 },
    { group: '55–59', male: 6.7, female: 6.9 },
    { group: '60–64', male: 5.4, female: 5.7 },
    { group: '65–69', male: 4.0, female: 4.4 },
    { group: '70–74', male: 2.7, female: 3.1 },
    { group: '75+', male: 2.8, female: 3.6 },
  ],
};

// Pertumbuhan ekonomi tahunan (persen, PDB harga konstan 2010) — BPS.
export const GDP_GROWTH = [
  { year: 2015, value: 4.88 },
  { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 },
  { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

export const ECONOMY = {
  gdpNominal2024: 22139, // triliun rupiah, harga berlaku
  gdpPerCapita2024: 78.6, // juta rupiah
  gdpPerCapitaUsd2024: 4960, // dolar AS
  source: 'BPS, PDB 2024',
  // Pangsa lapangan usaha terhadap PDB 2024 (persen) — BPS.
  sectors2024: [
    { name: 'Industri pengolahan', share: 18.7 },
    { name: 'Perdagangan besar dan eceran', share: 12.9 },
    { name: 'Pertanian, kehutanan, dan perikanan', share: 12.5 },
    { name: 'Konstruksi', share: 9.8 },
    { name: 'Pertambangan dan penggalian', share: 9.0 },
    { name: 'Jasa lainnya', share: 37.1 },
  ],
  exports2024: 264.7, // miliar dolar AS
  imports2024: 233.7, // miliar dolar AS
  tradeSurplus2024: 31.0, // miliar dolar AS
  tradeSource: 'BPS, Statistik Perdagangan Luar Negeri 2024',
};

// Tingkat pengangguran terbuka (persen) — BPS, Survei Angkatan Kerja Nasional.
export const UNEMPLOYMENT = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
  { year: 2025, value: 4.76 },
];

export const LABOR = {
  laborForceFeb2025: 153.05, // juta orang
  employedFeb2025: 145.77, // juta orang
  informalShare2024: 57.9, // persen pekerja informal, Agustus 2024
  source: 'BPS, Sakernas Februari 2025',
  // Pekerja menurut lapangan usaha utama, Agustus 2024 (persen).
  bySector2024: [
    { name: 'Pertanian, kehutanan, dan perikanan', share: 28.2 },
    { name: 'Perdagangan besar dan eceran', share: 18.9 },
    { name: 'Industri pengolahan', share: 13.8 },
    { name: 'Jasa kemasyarakatan dan perorangan', share: 11.6 },
    { name: 'Konstruksi', share: 7.9 },
    { name: 'Sektor lainnya', share: 19.6 },
  ],
};

// Inflasi tahun kalender, Desember terhadap Desember tahun sebelumnya (persen) — BPS.
export const INFLATION = [
  { year: 2015, value: 3.35 },
  { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 },
  { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

export const PRICES = {
  source: 'BPS, Indeks Harga Konsumen',
  // Inflasi menurut kelompok pengeluaran, 2024 (persen, y-on-y Desember).
  byGroup2024: [
    { name: 'Makanan, minuman, dan tembakau', value: 1.9 },
    { name: 'Pakaian dan alas kaki', value: 1.1 },
    { name: 'Perumahan, air, listrik, dan bahan bakar', value: 1.1 },
    { name: 'Perlengkapan rumah tangga', value: 1.0 },
    { name: 'Kesehatan', value: 1.9 },
    { name: 'Transportasi', value: 0.9 },
    { name: 'Informasi, komunikasi, dan jasa keuangan', value: -0.3 },
    { name: 'Rekreasi, olahraga, dan budaya', value: 1.6 },
    { name: 'Pendidikan', value: 1.9 },
    { name: 'Penyediaan makanan dan minuman/restoran', value: 2.1 },
    { name: 'Perawatan pribadi dan jasa lainnya', value: 5.3 },
  ],
};

// Tingkat kemiskinan (persen penduduk) — BPS.
export const POVERTY = [
  { year: 2020, value: 9.78 },
  { year: 2021, value: 9.71 },
  { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 8.57 },
  { year: 2025, value: 8.47 },
];

export const POVERTY_NOTES = {
  mar2025: 'Maret 2025: 8,47% (23,85 juta orang). Garis kemiskinan Rp609.160 per kapita per bulan.',
  giniMar2025: 0.375,
  source: 'BPS, Kemiskinan dan Ketimpangan Maret 2025',
};

// Indeks Pembangunan Manusia (IPM) — BPS.
export const HDI = [
  { year: 2020, value: 71.94 },
  { year: 2021, value: 72.77 },
  { year: 2022, value: 73.86 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
];

export const HEALTH = {
  lifeExpectancy2024: 74.07, // tahun
  lifeExpectancySource: 'BPS, Angka Harapan Hidup 2024',
  infantMortality2024: 16, // per 1.000 kelahiran hidup, perkiraan BPS
  stunting2024: 19.8, // persen balita, Survei Status Gizi Indonesia
  stuntingSource: 'Kementerian Kesehatan, SSGI 2024',
  immunization2024: 94.6, // persen imunisasi dasar lengkap pada bayi
  hospitals2024: 3134, // rumah sakit
  puskesmas2024: 10537, // puskesmas
  facilitiesSource: 'Kementerian Kesehatan, Profil Kesehatan Indonesia 2024',
  // Angka harapan hidup menurut provinsi terpilih, 2024 (tahun) — BPS.
  lifeByProvince2024: [
    { name: 'DI Yogyakarta', value: 75.1 },
    { name: 'DKI Jakarta', value: 74.9 },
    { name: 'Jawa Tengah', value: 74.8 },
    { name: 'Jawa Timur', value: 74.6 },
    { name: 'Bali', value: 74.3 },
    { name: 'Sulawesi Utara', value: 72.1 },
    { name: 'Papua', value: 66.1 },
    { name: 'Papua Pegunungan', value: 65.8 },
  ],
};

export const EDUCATION = {
  literacy2024: 96.4, // persen penduduk 15 tahun ke atas melek huruf
  literacySource: 'BPS, Angka Melek Huruf 2024',
  meanYearsSchooling2024: 9.01, // rata-rata lama sekolah (tahun)
  expectedYearsSchooling2024: 13.21, // harapan lama sekolah (tahun)
  schoolingSource: 'BPS, IPM 2024',
  enrollmentPrimary2024: 99.3, // persen anak 7–12 tahun bersekolah
  enrollmentJunior2024: 96.1, // persen anak 13–15 tahun bersekolah
  enrollmentSenior2024: 82.4, // persen anak 16–18 tahun bersekolah
  enrollmentSource: 'BPS, Angka Partisipasi Sekolah 2024',
  students2024: 51.4, // juta siswa SD–SMA/sederajat
  teachers2024: 3.3, // juta guru
  internetUsers2024: 221.6, // juta pengguna internet
  internetPenetration2024: 79.5, // persen penduduk
  internetSource: 'APJII, Survei Penetrasi Internet Indonesia 2024',
};

// Sepuluh provinsi terpadat, 2024 (BPS). Luas dalam km persegi dipakai untuk
// menghitung kepadatan di halaman Daerah — bukan angka yang dihafal.
export const TOP_PROVINCES_2024 = [
  { name: 'Jawa Barat', capital: 'Bandung', population: 49.94, area: 37040 },
  { name: 'Jawa Timur', capital: 'Surabaya', population: 41.81, area: 47800 },
  { name: 'Jawa Tengah', capital: 'Semarang', population: 37.89, area: 32801 },
  { name: 'Sumatera Utara', capital: 'Medan', population: 15.59, area: 72981 },
  { name: 'Banten', capital: 'Serang', population: 12.43, area: 9662 },
  { name: 'DKI Jakarta', capital: 'Jakarta', population: 10.56, area: 664 },
  { name: 'Sulawesi Selatan', capital: 'Makassar', population: 9.36, area: 46717 },
  { name: 'Lampung', capital: 'Bandar Lampung', population: 9.31, area: 34624 },
  { name: 'Sumatera Selatan', capital: 'Palembang', population: 9.02, area: 91592 },
  { name: 'Riau', capital: 'Pekanbaru', population: 7.01, area: 87024 },
];

// Upah minimum provinsi (UMP) terpilih, 2025 (rupiah per bulan) — pemerintah provinsi.
export const MIN_WAGE_2025 = [
  { name: 'DKI Jakarta', value: 5396761 },
  { name: 'Papua Selatan', value: 4285000 },
  { name: 'Banten', value: 2905119 },
  { name: 'Jawa Timur', value: 2305985 },
  { name: 'Jawa Barat', value: 2191232 },
  { name: 'Jawa Tengah', value: 2169349 },
];

// Daftar sumber yang dipakai situs ini, lengkap dengan tahun terbit.
export const SOURCES = [
  { name: 'BPS — Proyeksi Penduduk 2020–2050', year: 2024, covers: 'Penduduk, kepadatan, struktur umur' },
  { name: 'BPS — Produk Domestik Bruto', year: 2024, covers: 'PDB, pertumbuhan, pangsa sektor' },
  { name: 'BPS — Statistik Perdagangan Luar Negeri', year: 2024, covers: 'Ekspor, impor, neraca dagang' },
  { name: 'BPS — Survei Angkatan Kerja Nasional (Sakernas)', year: 2025, covers: 'Angkatan kerja, pengangguran, pekerjaan informal' },
  { name: 'BPS — Indeks Harga Konsumen', year: 2024, covers: 'Inflasi tahunan dan per kelompok' },
  { name: 'BPS — Kemiskinan dan Ketimpangan', year: 2025, covers: 'Tingkat kemiskinan, rasio gini' },
  { name: 'BPS — Indeks Pembangunan Manusia', year: 2024, covers: 'IPM, lama sekolah, angka harapan hidup' },
  { name: 'Kementerian Kesehatan — Survei Status Gizi Indonesia', year: 2024, covers: 'Stunting balita' },
  { name: 'Kementerian Kesehatan — Profil Kesehatan Indonesia', year: 2024, covers: 'Rumah sakit, puskesmas, imunisasi' },
  { name: 'APJII — Survei Penetrasi Internet Indonesia', year: 2024, covers: 'Pengguna dan penetrasi internet' },
  { name: 'Pemerintah provinsi — penetapan UMP', year: 2025, covers: 'Upah minimum provinsi' },
];


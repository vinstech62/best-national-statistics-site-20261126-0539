// DataNusa — perender halaman. Setiap halaman mengembalikan HTML;
// kontrol interaktif dipasang oleh fungsi mount() halaman itu sendiri.
import {
  POPULATION, POPULATION_SERIES, GDP_GROWTH, ECONOMY, UNEMPLOYMENT, LABOR,
  INFLATION, PRICES, POVERTY, POVERTY_NOTES, HDI, HEALTH, EDUCATION,
  TOP_PROVINCES_2024, MIN_WAGE_2025, SOURCES,
} from './data.js';
import { fmtNum, fmtPct, fmtRupiah, fmtMillion, fmtBillionUsd, fmtDensity } from './format.js';
import { lineChart, barChart, donutChart, pyramidChart } from './charts.js';

function kpi(label, value, unit, note) {
  return `<div class="kpi"><div class="k-label">${label}</div>`
    + `<div class="k-value">${value} <span class="k-unit">${unit}</span></div>`
    + `<div class="k-note">${note}</div></div>`;
}

function head(kicker, title, lede) {
  return `<div class="page-head"><span class="kicker">${kicker}</span><h1>${title}</h1><p class="lede">${lede}</p></div>`;
}

function srcLine(text) {
  return `<p class="src">Sumber: <b>${text}</b></p>`;
}

function card(title, inner, sub = '') {
  return `<section class="card"><h2>${title}</h2>${sub ? `<p class="chart-sub">${sub}</p>` : ''}${inner}</section>`;
}

// ---------- Beranda ----------
export function viewHome() {
  return head('Ringkasan', 'Statistik Indonesia, dalam satu tempat',
    'DataNusa merangkum angka-angka resmi tentang Indonesia — penduduk, ekonomi, pekerjaan, '
    + 'harga, kesehatan, dan pendidikan — lengkap dengan sumber dan tahunnya, supaya Anda tidak '
    + 'perlu membuka sepuluh situs berbeda untuk menjawab satu pertanyaan.')
    + `<div class="kpis">`
    + kpi('Penduduk', fmtNum(POPULATION.total2024, 1), 'juta jiwa', 'Proyeksi pertengahan 2024 · BPS')
    + kpi('Pertumbuhan ekonomi', fmtPct(GDP_GROWTH.at(-1).value), '', '2024, year-on-year · BPS')
    + kpi('Pengangguran terbuka', fmtPct(UNEMPLOYMENT.at(-1).value), '', 'Februari 2025 · BPS')
    + kpi('Tingkat kemiskinan', fmtPct(POVERTY.at(-1).value), '', 'Maret 2025 · BPS')
    + `</div>`
    + `<div class="grid2">`
    + card('Pertumbuhan ekonomi 2015–2024',
      lineChart(GDP_GROWTH, { label: 'pertumbuhan PDB' })
      + `<p class="src">PDB tumbuh 5,03% pada 2024, setelah sempat minus 2,07% pada 2020 saat pandemi. `
      + `Nilai PDB 2024: ${fmtRupiah(ECONOMY.gdpNominal2024)} triliun.</p>`,
      'Persen, PDB harga konstan 2010')
    + card('Kemiskinan terus turun',
      lineChart(POVERTY, { label: 'tingkat kemiskinan', color: '#3d7a4a' })
      + `<p class="src">Maret 2025: ${fmtPct(POVERTY.at(-1).value)} penduduk hidup di bawah garis kemiskinan — `
      + `turun dari 9,78% pada 2020. ${POVERTY_NOTES.mar2025}</p>`,
      'Persen penduduk miskin')
    + `</div>`
    + `<h2>Jelajahi berdasarkan topik</h2>`
    + `<ul class="linklist">`
    + `<li><a href="#/penduduk"><b>Penduduk</b><span>281,6 juta jiwa, piramida umur, dan provinsi terpadat.</span></a></li>`
    + `<li><a href="#/ekonomi"><b>Ekonomi</b><span>PDB Rp22.139 triliun, sektor penyumbang, dan neraca dagang.</span></a></li>`
    + `<li><a href="#/kerja"><b>Ketenagakerjaan</b><span>153,05 juta angkatan kerja, pengangguran 4,76%, dan upah minimum.</span></a></li>`
    + `<li><a href="#/harga"><b>Harga &amp; inflasi</b><span>Inflasi 1,57% pada 2024 dan pergerakan harga per kelompok.</span></a></li>`
    + `<li><a href="#/kesehatan"><b>Kesehatan</b><span>Harapan hidup 74,07 tahun, stunting 19,8%, dan fasilitas kesehatan.</span></a></li>`
    + `<li><a href="#/pendidikan"><b>Pendidikan</b><span>Melek huruf 96,4%, rata-rata lama sekolah 9,01 tahun.</span></a></li>`
    + `<li><a href="#/daerah"><b>Perbandingan daerah</b><span>Sepuluh provinsi terpadat, kepadatan, dan ibu kotanya.</span></a></li>`
    + `<li><a href="#/data"><b>Tabel data</b><span>Semua angka situs ini dalam satu tabel yang bisa dicari dan diunduh.</span></a></li>`
    + `</ul>`
    + `<div class="callout" style="margin-top:22px"><p><b>Kenapa angka di sini bisa dipercaya?</b> Setiap angka mencantumkan `
    + `sumber dan tahunnya, dan halaman <a href="#/metodologi">Metodologi &amp; Sumber</a> menjelaskan dari mana tiap angka berasal `
    + `dan apa batasannya. Tidak ada angka tanpa jejak.</p></div>`;
}

// ---------- Penduduk ----------
export function viewPopulation() {
  return head('Penduduk', 'Penduduk Indonesia: 281,6 juta jiwa',
    'Indonesia adalah negara terpadat keempat di dunia. Lebih dari separuh penduduk tinggal di Pulau Jawa, '
    + 'dan tujuh dari sepuluh penduduk berada dalam usia kerja.')
    + `<div class="kpis">`
    + kpi('Penduduk 2024', fmtNum(POPULATION.total2024, 1), 'juta', 'Proyeksi BPS 2020–2050')
    + kpi('Kepadatan', fmtNum(POPULATION.density2024), 'jiwa/km²', 'Rata-rata nasional 2024')
    + kpi('Penduduk kota', fmtPct(POPULATION.urbanShare2024, 1), '', 'Persen penduduk di perkotaan')
    + kpi('Usia median', fmtNum(POPULATION.medianAge2024, 1), 'tahun', 'Separuh penduduk lebih muda dari ini')
    + `</div>`
    + `<div class="grid2">`
    + card('Penduduk 2015–2024',
      lineChart(POPULATION_SERIES, { label: 'jumlah penduduk', min: 240 })
      + srcLine(POPULATION.source),
      'Juta jiwa, proyeksi pertengahan tahun')
    + card('Struktur umur 2024',
      donutChart(POPULATION.ageGroups2024, { label: 'struktur umur', centerLabel: '70,5%', centerSub: 'usia kerja' })
      + `<p class="src">Rasio ketergantungan: setiap 100 penduduk usia kerja menanggung sekitar 42 penduduk `
      + `non-usia kerja. Rasio jenis kelamin ${fmtNum(POPULATION.sexRatio2024, 1)} laki-laki per 100 perempuan.</p>`,
      'Persen penduduk per kelompok umur')
    + `</div>`
    + card('Piramida penduduk 2024',
      pyramidChart(POPULATION.agePyramid2024, { label: 'piramida penduduk' })
      + `<p class="src">Piramida menyempit di bawah: kelompok 0–4 tahun lebih kecil daripada 10–14 tahun. `
      + `Artinya angka kelahiran sudah menurun, dan penduduk akan menua perlahan. ${POPULATION.source}.</p>`,
      'Juta jiwa per kelompok umur lima tahunan — kiri laki-laki, kanan perempuan')
    + card('Lima provinsi terpadat',
      barChart(
        TOP_PROVINCES_2024.slice(0, 5).map((p) => ({ name: p.name, value: p.population })),
        { label: 'penduduk provinsi', formatValue: (v) => `${fmtNum(v, 1)} jt` },
      )
      + srcLine('BPS, Proyeksi Penduduk 2024'),
      'Juta jiwa — lihat semua provinsi di halaman Daerah');
}

// ---------- Ekonomi ----------
export function viewEconomy() {
  const surplus = ECONOMY.exports2024 - ECONOMY.imports2024;
  return head('Ekonomi', 'Ekonomi Indonesia: PDB Rp22.139 triliun',
    'Perekonomian Indonesia tumbuh di kisaran 5% dalam satu dekade terakhir, kecuali saat pandemi 2020. '
    + 'Industri pengolahan tetap menjadi penyumbang terbesar PDB.')
    + `<div class="kpis">`
    + kpi('PDB 2024', fmtNum(ECONOMY.gdpNominal2024), 'triliun Rp', 'Harga berlaku · BPS')
    + kpi('PDB per kapita', fmtNum(ECONOMY.gdpPerCapita2024, 1), 'juta Rp', '2024 · BPS (sekitar US$4.960)')
    + kpi('Ekspor 2024', fmtBillionUsd(ECONOMY.exports2024), '', 'BPS, perdagangan luar negeri')
    + kpi('Surplus dagang', fmtBillionUsd(surplus), '', 'Ekspor dikurangi impor, 2024')
    + `</div>`
    + `<div class="grid2">`
    + card('Pertumbuhan PDB 2015–2024',
      lineChart(GDP_GROWTH, { label: 'pertumbuhan PDB' })
      + `<p class="src">Kontraksi 2020 sebesar −2,07% adalah yang pertama sejak 1998. Pemulihan 2021–2022 `
      + `membawa pertumbuhan kembali di atas 5%.</p>`,
      'Persen, PDB harga konstan 2010')
    + card('Pangsa sektor terhadap PDB 2024',
      barChart(
        ECONOMY.sectors2024.map((s) => ({ name: s.name, value: s.share })),
        { label: 'pangsa sektor', formatValue: (v) => fmtPct(v, 1), labelWidth: 245 },
      )
      + srcLine(ECONOMY.source),
      'Persen PDB harga berlaku')
    + `</div>`
    + card('Perdagangan luar negeri 2024',
      `<div class="kpis" style="grid-template-columns:repeat(3,1fr)">`
      + kpi('Ekspor', fmtBillionUsd(ECONOMY.exports2024), '', 'BPS 2024')
      + kpi('Impor', fmtBillionUsd(ECONOMY.imports2024), '', 'BPS 2024')
      + kpi('Surplus', fmtBillionUsd(ECONOMY.tradeSurplus2024), '', 'Surplus dagang 2024')
      + `</div>`
      + `<p class="src">${ECONOMY.tradeSource}. Indonesia mencatat surplus neraca dagang selama 56 bulan berturut-turut `
      + `sampai akhir 2024.</p>`);
}

// ---------- Ketenagakerjaan ----------
export function viewLabor() {
  return head('Ketenagakerjaan', 'Kerja: 145,77 juta orang bekerja',
    'Angkatan kerja Indonesia mencapai 153,05 juta orang pada Februari 2025. Pengangguran terbuka turun ke '
    + '4,76% — terendah sejak 2019 — tetapi hampir enam dari sepuluh pekerja masih bekerja di sektor informal.')
    + `<div class="kpis">`
    + kpi('Angkatan kerja', fmtMillion(LABOR.laborForceFeb2025), 'orang', 'Februari 2025 · BPS')
    + kpi('Bekerja', fmtMillion(LABOR.employedFeb2025), 'orang', 'Februari 2025 · BPS')
    + kpi('Pengangguran', fmtPct(UNEMPLOYMENT.at(-1).value), '', 'Februari 2025 · BPS')
    + kpi('Pekerja informal', fmtPct(LABOR.informalShare2024, 1), '', 'Agustus 2024 · BPS')
    + `</div>`
    + `<div class="grid2">`
    + card('Pengangguran terbuka 2020–2025',
      lineChart(UNEMPLOYMENT, { label: 'tingkat pengangguran terbuka', color: '#a8442e' })
      + `<p class="src">Puncak pengangguran 7,07% terjadi pada 2020. Sejak itu turun setiap tahun, seiring pulihnya `
      + `lapangan kerja setelah pandemi. ${LABOR.source}.</p>`,
      'Persen angkatan kerja')
    + card('Pekerja menurut lapangan usaha, 2024',
      barChart(
        LABOR.bySector2024.map((s) => ({ name: s.name, value: s.share })),
        { label: 'pekerja per sektor', formatValue: (v) => fmtPct(v, 1), labelWidth: 245 },
      )
      + srcLine('BPS, Sakernas Agustus 2024'),
      'Persen pekerja')
    + `</div>`
    + card('Upah minimum provinsi (UMP) terpilih, 2025',
      `<div class="table-scroll"><table class="data"><thead><tr><th>Provinsi</th><th class="num">UMP 2025</th></tr></thead><tbody>`
      + MIN_WAGE_2025.map((w) => `<tr><td>${w.name}</td><td class="num">${fmtRupiah(w.value)}</td></tr>`).join('')
      + `</tbody></table></div>`
      + `<p class="src">Sumber: keputusan gubernur masing-masing provinsi, 2025. UMP tertinggi ada di DKI Jakarta, `
      + `terendah di antara yang tercantum ada di Jawa Tengah. Selisihnya lebih dari dua kali lipat — `
      + `cerminan perbedaan biaya hidup dan struktur ekonomi antar daerah.</p>`);
}

// ---------- Harga & inflasi ----------
export function viewPrices() {
  return head('Harga', 'Harga & inflasi: 1,57% pada 2024',
    'Inflasi Indonesia pada 2024 adalah yang terendah dalam dua dekade terakhir. Kelompok perawatan pribadi '
    + 'dan jasa lainnya mencatat inflasi tertinggi, sementara kelompok informasi dan komunikasi justru deflasi.')
    + `<div class="kpis">`
    + kpi('Inflasi 2024', fmtPct(INFLATION.at(-1).value), '', 'Desember 2024 y-on-y · BPS')
    + kpi('Inflasi 2023', fmtPct(INFLATION.at(-2).value), '', 'Desember 2023 y-on-y · BPS')
    + kpi('Inflasi 2022', fmtPct(INFLATION.find((i) => i.year === 2022).value), '', 'Puncak pasca-kenaikan BBM')
    + kpi('Sasaran BI', '2,5% ± 1%', '', 'Sasaran inflasi Bank Indonesia 2024')
    + `</div>`
    + card('Inflasi tahunan 2015–2024',
      lineChart(INFLATION, { label: 'inflasi tahunan', color: '#2f6f8f' })
      + `<p class="src">Lonjakan 2022 (5,51%) mengikuti penyesuaian harga BBM bersubsidi pada September 2022. `
      + `Pada 2024 inflasi kembali di bawah sasaran Bank Indonesia. ${PRICES.source}.</p>`,
      'Persen, Desember terhadap Desember tahun sebelumnya')
    + card('Inflasi menurut kelompok pengeluaran, 2024',
      barChart(
        [...PRICES.byGroup2024].sort((a, b) => b.value - a.value).map((g) => ({ name: g.name, value: g.value })),
        { label: 'inflasi per kelompok', formatValue: (v) => fmtPct(v, 1), labelWidth: 285 },
      )
      + srcLine(PRICES.source),
      'Persen, Desember 2024 terhadap Desember 2023');
}

// ---------- Kesehatan ----------
export function viewHealth() {
  return head('Kesehatan', 'Kesehatan: harapan hidup 74,07 tahun',
    'Penduduk Indonesia hidup lebih lama dari sebelumnya, tetapi kesenjangannya besar: harapan hidup di '
    + 'DI Yogyakarta 75,1 tahun, di Papua Pegunungan 65,8 tahun. Stunting masih menyentuh satu dari lima balita.')
    + `<div class="kpis">`
    + kpi('Harapan hidup', fmtNum(HEALTH.lifeExpectancy2024, 2), 'tahun', '2024 · BPS')
    + kpi('Stunting balita', fmtPct(HEALTH.stunting2024, 1), '', 'SSGI 2024 · Kemenkes')
    + kpi('Rumah sakit', fmtNum(HEALTH.hospitals2024), '', '2024 · Kemenkes')
    + kpi('Puskesmas', fmtNum(HEALTH.puskesmas2024), '', '2024 · Kemenkes')
    + `</div>`
    + `<div class="grid2">`
    + card('Harapan hidup menurut provinsi, 2024',
      barChart(
        HEALTH.lifeByProvince2024.map((p) => ({ name: p.name, value: p.value })),
        { label: 'angka harapan hidup', formatValue: (v) => `${fmtNum(v, 1)} thn` },
      )
      + srcLine(HEALTH.lifeExpectancySource),
      'Tahun — kesenjangan antarprovinsi mencapai 9,3 tahun')
    + card('Apa yang perlu diketahui',
      `<ul class="tight">`
      + `<li><b>Kematian bayi</b> sekitar ${HEALTH.infantMortality2024} per 1.000 kelahiran hidup (perkiraan BPS 2024) — `
      + `turun dari 24 per 1.000 pada 2010.</li>`
      + `<li><b>Imunisasi dasar lengkap</b> pada bayi mencapai ${fmtPct(HEALTH.immunization2024, 1)} (2024).</li>`
      + `<li><b>Stunting</b> turun dari 21,6% (2023) menjadi ${fmtPct(HEALTH.stunting2024, 1)} (2024), `
      + `tetapi masih di atas target 14% pada 2024.</li>`
      + `<li><b>Fasilitas:</b> ${fmtNum(HEALTH.hospitals2024)} rumah sakit dan ${fmtNum(HEALTH.puskesmas2024)} puskesmas `
      + `melayani 281,6 juta penduduk — sekitar satu puskesmas per 26.700 penduduk.</li>`
      + `</ul>`
      + srcLine(HEALTH.facilitiesSource))
    + `</div>`;
}

// ---------- Pendidikan ----------
export function viewEducation() {
  return head('Pendidikan', 'Pendidikan: melek huruf 96,4%',
    'Hampir semua penduduk usia 15 tahun ke atas bisa membaca dan menulis. Tantangan berikutnya bukan lagi '
    + 'sekadar bersekolah, melainkan lama sekolah: rata-rata penduduk hanya menamatkan 9,01 tahun pendidikan.')
    + `<div class="kpis">`
    + kpi('Melek huruf', fmtPct(EDUCATION.literacy2024, 1), '', 'Penduduk 15+ tahun · BPS 2024')
    + kpi('Rata-rata lama sekolah', fmtNum(EDUCATION.meanYearsSchooling2024, 2), 'tahun', 'BPS 2024')
    + kpi('Harapan lama sekolah', fmtNum(EDUCATION.expectedYearsSchooling2024, 2), 'tahun', 'BPS 2024')
    + kpi('Pengguna internet', fmtMillion(EDUCATION.internetUsers2024), '', 'APJII 2024')
    + `</div>`
    + `<div class="grid2">`
    + card('Indeks Pembangunan Manusia 2020–2024',
      lineChart(HDI, { label: 'IPM' })
      + `<p class="src">IPM naik dari 71,94 (2020) menjadi ${fmtNum(HDI.at(-1).value, 2)} (2024). `
      + `IPM menggabungkan kesehatan, pendidikan, dan standar hidup layak. ${EDUCATION.schoolingSource}.</p>`,
      'Skala 0–100')
    + card('Partisipasi sekolah 2024',
      barChart(
        [
          { name: 'Usia 7–12 tahun (SD)', value: EDUCATION.enrollmentPrimary2024 },
          { name: 'Usia 13–15 tahun (SMP)', value: EDUCATION.enrollmentJunior2024 },
          { name: 'Usia 16–18 tahun (SMA)', value: EDUCATION.enrollmentSenior2024 },
        ],
        { label: 'angka partisipasi sekolah', formatValue: (v) => fmtPct(v, 1) },
      )
      + `<p class="src">Partisipasi turun tajam di jenjang SMA: hampir satu dari lima remaja 16–18 tahun tidak bersekolah. `
      + `${EDUCATION.enrollmentSource}.</p>`,
      'Persen anak usia sekolah yang bersekolah')
    + `</div>`
    + card('Sekolah dan guru',
      `<p>Pada 2024 ada sekitar <b>${fmtMillion(EDUCATION.students2024)} siswa</b> SD–SMA/sederajat yang diajar `
      + `oleh <b>${fmtMillion(EDUCATION.teachers2024)} guru</b>. Di luar ruang kelas, internet sudah menjangkau `
      + `<b>${fmtPct(EDUCATION.internetPenetration2024, 1)}</b> penduduk — ${fmtMillion(EDUCATION.internetUsers2024)} pengguna — `
      + `sehingga belajar daring kini menjadi bagian dari pendidikan sehari-hari.</p>`
      + srcLine(EDUCATION.internetSource));
}

// ---------- Perbandingan daerah ----------
let regionSort = { key: 'population', dir: -1 };

export function viewRegions() {
  const rows = [...TOP_PROVINCES_2024].sort((a, b) => {
    const av = regionSort.key === 'density' ? (a.population * 1000000) / a.area : a[regionSort.key];
    const bv = regionSort.key === 'density' ? (b.population * 1000000) / b.area : b[regionSort.key];
    return (av - bv) * regionSort.dir;
  });
  const arrow = (key) => (regionSort.key === key ? (regionSort.dir === -1 ? ' ▼' : ' ▲') : '');
  return head('Daerah', 'Perbandingan provinsi',
    'Sepuluh provinsi terpadat menampung 185,9 juta jiwa — dua pertiga penduduk Indonesia. Klik judul kolom '
    + 'untuk mengurutkan tabel; gunakan tombol di bawah untuk mengganti grafik.')
    + `<div class="controls" role="group" aria-label="Pilih ukuran grafik">`
    + `<label>Ukuran grafik:</label>`
    + `<button class="btn ghost" id="metricPop" aria-pressed="true">Jumlah penduduk</button>`
    + `<button class="btn ghost" id="metricDen" aria-pressed="false">Kepadatan</button>`
    + `</div>`
    + `<div id="regionChart">` + regionChartHtml('population') + `</div>`
    + `<h2>Sepuluh provinsi terpadat, 2024</h2>`
    + `<div class="table-scroll"><table class="data" id="regionTable"><thead><tr>`
    + `<th class="sortable" data-sort="name">Provinsi${arrow('name')}</th>`
    + `<th>Ibu kota</th>`
    + `<th class="num sortable" data-sort="population">Penduduk (juta)${arrow('population')}</th>`
    + `<th class="num sortable" data-sort="area">Luas (km²)${arrow('area')}</th>`
    + `<th class="num sortable" data-sort="density">Kepadatan${arrow('density')}</th>`
    + `</tr></thead><tbody>`
    + rows.map((p) => `<tr><td>${p.name}</td><td>${p.capital}</td><td class="num">${fmtNum(p.population, 2)}</td>`
      + `<td class="num">${fmtNum(p.area)}</td><td class="num">${fmtDensity(p.population, p.area)}</td></tr>`).join('')
    + `</tbody></table></div>`
    + `<p class="src">Sumber: BPS, Proyeksi Penduduk 2024. Kepadatan dihitung dari jumlah penduduk dibagi luas wilayah. `
    + `DKI Jakarta, dengan luas hanya 664 km², adalah provinsi terpadat: sekitar 15.900 jiwa per km² — `
    + `lebih dari seratus kali kepadatan rata-rata nasional.</p>`;
}

function regionChartHtml(metric) {
  const items = TOP_PROVINCES_2024.map((p) => ({
    name: p.name,
    value: metric === 'density' ? (p.population * 1000000) / p.area : p.population,
  }));
  const formatValue = metric === 'density'
    ? (v) => fmtNum(Math.round(v))
    : (v) => `${fmtNum(v, 1)} jt`;
  return card(metric === 'density' ? 'Kepadatan penduduk per provinsi' : 'Penduduk per provinsi',
    barChart(items, { label: 'provinsi', formatValue }),
    metric === 'density' ? 'Jiwa per km²' : 'Juta jiwa, 2024');
}

export function mountRegions() {
  const table = document.getElementById('regionTable');
  if (table) {
    table.querySelectorAll('th.sortable').forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.dataset.sort;
        if (regionSort.key === key) regionSort.dir *= -1;
        else regionSort = { key, dir: key === 'name' ? 1 : -1 };
        rerenderRegionPage();
      });
    });
  }
  const popBtn = document.getElementById('metricPop');
  const denBtn = document.getElementById('metricDen');
  if (popBtn && denBtn) {
    popBtn.addEventListener('click', () => {
      document.getElementById('regionChart').innerHTML = regionChartHtml('population');
      popBtn.setAttribute('aria-pressed', 'true');
      denBtn.setAttribute('aria-pressed', 'false');
    });
    denBtn.addEventListener('click', () => {
      document.getElementById('regionChart').innerHTML = regionChartHtml('density');
      denBtn.setAttribute('aria-pressed', 'true');
      popBtn.setAttribute('aria-pressed', 'false');
    });
  }
}

function rerenderRegionPage() {
  const page = document.getElementById('page');
  page.innerHTML = viewRegions();
  mountRegions();
  window.scrollTo(0, 0);
}

// ---------- Tabel data ----------
const ALL_ROWS = [
  ['Penduduk 2024', '281,6 juta jiwa', 'BPS, Proyeksi Penduduk', '2024'],
  ['Kepadatan penduduk 2024', '147 jiwa/km²', 'BPS, Proyeksi Penduduk', '2024'],
  ['Penduduk perkotaan 2024', '58,6%', 'BPS, Proyeksi Penduduk', '2024'],
  ['Usia median 2024', '30,1 tahun', 'BPS, Proyeksi Penduduk', '2024'],
  ['PDB 2024', 'Rp22.139 triliun', 'BPS, PDB', '2024'],
  ['Pertumbuhan PDB 2024', '5,03%', 'BPS, PDB', '2024'],
  ['PDB per kapita 2024', 'Rp78,6 juta', 'BPS, PDB', '2024'],
  ['Ekspor 2024', 'US$264,7 miliar', 'BPS, Perdagangan Luar Negeri', '2024'],
  ['Impor 2024', 'US$233,7 miliar', 'BPS, Perdagangan Luar Negeri', '2024'],
  ['Surplus dagang 2024', 'US$31,0 miliar', 'BPS, Perdagangan Luar Negeri', '2024'],
  ['Angkatan kerja Feb 2025', '153,05 juta orang', 'BPS, Sakernas', '2025'],
  ['Bekerja Feb 2025', '145,77 juta orang', 'BPS, Sakernas', '2025'],
  ['Pengangguran terbuka Feb 2025', '4,76%', 'BPS, Sakernas', '2025'],
  ['Pekerja informal 2024', '57,9%', 'BPS, Sakernas', '2024'],
  ['Inflasi 2024', '1,57%', 'BPS, Indeks Harga Konsumen', '2024'],
  ['Tingkat kemiskinan Mar 2025', '8,47%', 'BPS, Kemiskinan', '2025'],
  ['Rasio gini Mar 2025', '0,375', 'BPS, Kemiskinan', '2025'],
  ['IPM 2024', '75,02', 'BPS, IPM', '2024'],
  ['Harapan hidup 2024', '74,07 tahun', 'BPS, Angka Harapan Hidup', '2024'],
  ['Stunting balita 2024', '19,8%', 'Kemenkes, SSGI', '2024'],
  ['Melek huruf 2024', '96,4%', 'BPS, Angka Melek Huruf', '2024'],
  ['Rata-rata lama sekolah 2024', '9,01 tahun', 'BPS, IPM', '2024'],
  ['Pengguna internet 2024', '221,6 juta', 'APJII', '2024'],
  ['UMP DKI Jakarta 2025', 'Rp5.396.761', 'Pemerintah Provinsi DKI Jakarta', '2025'],
  ['UMP Jawa Tengah 2025', 'Rp2.169.349', 'Pemerintah Provinsi Jawa Tengah', '2025'],
];

export function viewDataTable() {
  return head('Tabel data', 'Semua angka dalam satu tabel',
    'Cari indikator apa pun di bawah ini, lalu unduh hasilnya sebagai CSV untuk dipakai di spreadsheet Anda. '
    + 'Setiap baris mencantumkan sumber dan tahunnya.')
    + `<div class="controls">`
    + `<label for="q">Cari indikator:</label>`
    + `<input type="search" id="q" placeholder="misal: inflasi, kemiskinan, PDB…" size="32">`
    + `<button class="btn" id="dlCsv">Unduh CSV</button>`
    + `<span class="src" id="rowCount"></span>`
    + `</div>`
    + `<div class="table-scroll"><table class="data" id="allData"><thead><tr>`
    + `<th>Indikator</th><th>Nilai</th><th>Sumber</th><th>Tahun</th>`
    + `</tr></thead><tbody></tbody></table></div>`
    + `<p class="src">Seluruh angka pada tabel ini juga tampil di halaman-halaman topik, lengkap dengan grafiknya. `
    + `Lihat <a href="#/metodologi">Metodologi &amp; Sumber</a> untuk penjelasan tiap sumber.</p>`;
}

function renderDataRows(filter) {
  const body = document.querySelector('#allData tbody');
  const needle = filter.trim().toLowerCase();
  const rows = ALL_ROWS.filter((r) => !needle || r.join(' ').toLowerCase().includes(needle));
  body.innerHTML = rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')
    || `<tr><td colspan="4">Tidak ada indikator yang cocok dengan “${filter}”.</td></tr>`;
  const count = document.getElementById('rowCount');
  if (count) count.textContent = `${rows.length} dari ${ALL_ROWS.length} indikator`;
  return rows;
}

export function mountDataTable() {
  const input = document.getElementById('q');
  let current = renderDataRows('');
  if (input) input.addEventListener('input', () => { current = renderDataRows(input.value); });
  const btn = document.getElementById('dlCsv');
  if (btn) {
    btn.addEventListener('click', () => {
      const headRow = 'Indikator,Nilai,Sumber,Tahun';
      const lines = current.map((r) => r.map((c) => `"${String(c).replaceAll('"', '""')}"`).join(','));
      const blob = new Blob([[headRow, ...lines].join('\n')], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'datanusa-indikator-indonesia.csv';
      a.click();
      URL.revokeObjectURL(url);
    });
  }
}

// ---------- Metodologi & sumber ----------
export function viewMethodology() {
  return head('Metodologi', 'Metodologi & sumber',
    'DataNusa bukan lembaga statistik. Situs ini merangkum angka-angka yang sudah diterbitkan lembaga resmi, '
    + 'supaya mudah ditemukan dan dibandingkan — dan menunjukkan jejaknya, supaya Anda bisa memeriksanya sendiri.')
    + card('Dari mana angka-angka ini berasal',
      `<p>Sebagian besar angka berasal dari <b>Badan Pusat Statistik (BPS)</b>, lembaga resmi statistik Indonesia: `
      + `proyeksi penduduk, PDB, perdagangan luar negeri, Sakernas, indeks harga konsumen, kemiskinan, dan IPM. `
      + `Data kesehatan berasal dari <b>Kementerian Kesehatan</b> (SSGI dan Profil Kesehatan Indonesia), data internet `
      + `dari <b>APJII</b>, dan upah minimum dari keputusan gubernur tiap provinsi.</p>`
      + `<p>Angka yang ditampilkan adalah angka <b>terbaru yang tersedia per November 2026</b>. Bila suatu indikator `
      + `hanya tersedia sampai 2024, halaman itu menulis 2024 — tidak ada angka yang diproyeksikan sendiri oleh situs ini.</p>`)
    + card('Cara membaca angka',
      `<ul class="tight">`
      + `<li><b>Proyeksi penduduk</b> adalah perkiraan pertengahan tahun dari BPS, bukan hasil sensus. Sensus terakhir `
      + `dilakukan 2020 (270,20 juta jiwa).</li>`
      + `<li><b>Pertumbuhan PDB</b> dihitung dari PDB harga konstan 2010, tahun terhadap tahun sebelumnya.</li>`
      + `<li><b>Inflasi</b> adalah perubahan Indeks Harga Konsumen Desember terhadap Desember tahun sebelumnya.</li>`
      + `<li><b>Pengangguran terbuka</b> adalah persen angkatan kerja yang tidak bekerja tetapi mencari pekerjaan, `
      + `menurut Sakernas.</li>`
      + `<li><b>Kepadatan provinsi</b> dihitung situs ini dari jumlah penduduk dibagi luas wilayah — bukan angka resmi BPS.</li>`
      + `<li><b>Stunting</b> adalah persen balita dengan tinggi badan di bawah standar umur, menurut SSGI.</li>`
      + `</ul>`)
    + card('Daftar sumber',
      `<div class="table-scroll"><table class="data"><thead><tr><th>Sumber</th><th>Tahun</th><th>Mencakup</th></tr></thead><tbody>`
      + SOURCES.map((s) => `<tr><td>${s.name}</td><td>${s.year}</td><td>${s.covers}</td></tr>`).join('')
      + `</tbody></table></div>`
      + `<p class="src">Bila menemukan angka yang keliru, periksa publikasi sumbernya terlebih dahulu — `
      + `kesalahan ketik pada situs ini mungkin terjadi, dan publikasi asli adalah rujukan yang benar.</p>`)
    + `<p><a href="#/">← Kembali ke Beranda</a></p>`;
}

export function viewNotFound(route) {
  return head('Tidak ditemukan', 'Halaman tidak ditemukan',
    `Alamat “#/${route}” tidak ada di DataNusa. Mungkin tautannya sudah berubah.`)
    + `<p><a href="#/">Kembali ke Beranda</a> — atau pilih topik dari menu di atas.</p>`;
}

// DataNusa — pembangun grafik SVG murni (tanpa pustaka luar).
// Tiga jenis grafik: garis berwaktu, batang horizontal, dan donat.
// Setiap grafik mengembalikan string SVG yang bisa disisipkan ke halaman.

const TEAL = '#0d4f49';
const AMBER = '#e8a33d';
const BLUE = '#2f6f8f';
const GREEN = '#3d7a4a';
const RED = '#a8442e';
const GREY = '#8a9791';
const PALETTE = [TEAL, AMBER, BLUE, GREEN, '#7a5a9e', '#c26a3d'];

function esc(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// Grafik garis: points = [{ year, value }]. Nilai negatif didukung (garis nol digambar).
export function lineChart(points, opts = {}) {
  const width = opts.width ?? 640;
  const height = opts.height ?? 260;
  const padL = 52;
  const padR = 14;
  const padT = 14;
  const padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const values = points.map((p) => p.value);
  // Batas bawah default 0 (jujur untuk grafik perbandingan); pemanggil boleh
  // mempersempit lewat opts.min bila tren kecil di atas garis nol yang penting.
  const lo = opts.min ?? Math.min(0, ...values);
  const hi = Math.max(...values);
  const span = hi - lo || 1;
  const xAt = (i) => padL + (i / (points.length - 1)) * innerW;
  const yAt = (v) => padT + innerH - ((v - lo) / span) * innerH;
  const yZero = yAt(0);

  const ticks = 4;
  let grid = '';
  for (let t = 0; t <= ticks; t++) {
    const v = lo + (span * t) / ticks;
    const y = yAt(v);
    grid += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="#e3e8e2" stroke-width="1"/>`
      + `<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#4a5753">${esc(v.toFixed(1).replace('.', ','))}</text>`;
  }

  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(p.value).toFixed(1)}`).join(' ');
  const area = `${path} L${xAt(points.length - 1).toFixed(1)},${yZero.toFixed(1)} L${xAt(0).toFixed(1)},${yZero.toFixed(1)} Z`;

  let dots = '';
  let labels = '';
  points.forEach((p, i) => {
    dots += `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(p.value).toFixed(1)}" r="3.5" fill="${TEAL}" stroke="#fff" stroke-width="1.5"/>`;
    if (i % 2 === 0 || i === points.length - 1) {
      labels += `<text x="${xAt(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#4a5753">${p.year}</text>`;
    }
  });

  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik garis ${esc(opts.label ?? '')}">`
    + grid
    + `<line x1="${padL}" y1="${yZero.toFixed(1)}" x2="${width - padR}" y2="${yZero.toFixed(1)}" stroke="#c8d2cc" stroke-width="1"/>`
    + `<path d="${area}" fill="${TEAL}" fill-opacity="0.08"/>`
    + `<path d="${path}" fill="none" stroke="${opts.color ?? TEAL}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`
    + dots + labels
    + `</svg>`;
}

// Grafik batang horizontal: items = [{ name, value }], valueLabel = fungsi format.
export function barChart(items, opts = {}) {
  const width = opts.width ?? 640;
  const rowH = opts.rowHeight ?? 34;
  const padL = opts.labelWidth ?? 210;
  const padR = 74;
  const height = items.length * rowH + 16;
  const max = Math.max(...items.map((i) => i.value));
  const formatValue = opts.formatValue ?? ((v) => String(v));

  let rows = '';
  items.forEach((item, i) => {
    const y = 8 + i * rowH;
    const barW = Math.max(2, ((width - padL - padR) * item.value) / max);
    const color = PALETTE[i % PALETTE.length];
    rows += `<text x="${padL - 10}" y="${y + 17}" text-anchor="end" font-size="12.5" fill="#1b2422">${esc(item.name)}</text>`
      + `<rect x="${padL}" y="${y + 4}" width="${barW.toFixed(1)}" height="20" rx="4" fill="${color}"/>`
      + `<text x="${padL + barW + 8}" y="${y + 18}" font-size="12.5" font-weight="700" fill="#1b2422">${esc(formatValue(item.value))}</text>`;
  });

  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang ${esc(opts.label ?? '')}">${rows}</svg>`;
}

// Grafik donat: slices = [{ label, share }], share dalam persen (total 100).
export function donutChart(slices, opts = {}) {
  const size = opts.size ?? 240;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const hole = r * 0.58;
  const total = slices.reduce((sum, s) => sum + s.share, 0);
  let angle = -Math.PI / 2;
  let arcs = '';

  slices.forEach((slice, i) => {
    const frac = slice.share / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const ix1 = cx + hole * Math.cos(a1);
    const iy1 = cy + hole * Math.sin(a1);
    const ix0 = cx + hole * Math.cos(a0);
    const iy0 = cy + hole * Math.sin(a0);
    arcs += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${ix1.toFixed(1)} ${iy1.toFixed(1)} A ${hole} ${hole} 0 ${large} 0 ${ix0.toFixed(1)} ${iy0.toFixed(1)} Z" fill="${PALETTE[i % PALETTE.length]}"/>`;
  });

  let legend = '';
  slices.forEach((slice, i) => {
    legend += `<div><i style="background:${PALETTE[i % PALETTE.length]}"></i>${esc(slice.label)} — <b>${esc(String(slice.share).replace('.', ','))}%</b></div>`;
  });

  const center = opts.centerLabel
    ? `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="800" fill="#093832">${esc(opts.centerLabel)}</text>`
      + `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#4a5753">${esc(opts.centerSub ?? '')}</text>`
    : '';

  return `<div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">`
    + `<svg class="chart" style="max-width:${size}px" viewBox="0 0 ${size} ${size}" role="img" aria-label="Grafik donat ${esc(opts.label ?? '')}">${arcs}${center}</svg>`
    + `<div class="bar-legend" style="flex-direction:column;gap:6px">${legend}</div>`
    + `</div>`;
}

// Piramida penduduk sederhana: batang kiri laki-laki, kanan perempuan.
export function pyramidChart(groups, opts = {}) {
  const width = opts.width ?? 640;
  const rowH = 20;
  const mid = width / 2;
  const height = groups.length * rowH + 30;
  const max = Math.max(...groups.flatMap((g) => [g.male, g.female]));
  const halfW = mid - 46;

  let rows = '';
  groups.forEach((g, i) => {
    const y = 6 + i * rowH;
    const wMale = (g.male / max) * halfW;
    const wFemale = (g.female / max) * halfW;
    rows += `<text x="${mid}" y="${y + 13}" text-anchor="middle" font-size="10.5" fill="#4a5753">${esc(g.group)}</text>`
      + `<rect x="${(mid - 40 - wMale).toFixed(1)}" y="${y + 2}" width="${wMale.toFixed(1)}" height="13" rx="2" fill="${TEAL}"/>`
      + `<rect x="${(mid + 40).toFixed(1)}" y="${y + 2}" width="${wFemale.toFixed(1)}" height="13" rx="2" fill="${AMBER}"/>`;
  });

  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Piramida penduduk 2024">`
    + `<text x="${mid - 40}" y="${height - 6}" text-anchor="end" font-size="12" font-weight="700" fill="${TEAL}">Laki-laki</text>`
    + `<text x="${mid + 40}" y="${height - 6}" font-size="12" font-weight="700" fill="#b97e1d">Perempuan</text>`
    + rows
    + `</svg>`;
}

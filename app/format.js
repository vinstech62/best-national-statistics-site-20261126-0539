// DataNusa — pemformat angka gaya Indonesia (koma desimal, titik ribuan).

const idLocale = 'id-ID';

// Angka dengan pemisah ribuan gaya Indonesia, misal 281,6 atau 22.139.
export function fmtNum(value, decimals = 0) {
  return Number(value).toLocaleString(idLocale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

// Persen dengan satu desimal dan tanda %, misal 5,03%.
export function fmtPct(value, decimals = 2) {
  return `${fmtNum(value, decimals)}%`;
}

// Rupiah penuh, misal Rp78,6 juta atau Rp5.396.761.
export function fmtRupiah(value) {
  return `Rp${fmtNum(value)}`;
}

// Juta jiwa / juta orang, misal 281,6 juta.
export function fmtMillion(value, unit = 'juta') {
  return `${fmtNum(value, 1)} ${unit}`;
}

// Miliar dolar, misal US$264,7 miliar.
export function fmtBillionUsd(value) {
  return `US$${fmtNum(value, 1)} miliar`;
}

// Kepadatan penduduk, misal 1.348 jiwa/km².
export function fmtDensity(populationMillions, areaKm2) {
  const perKm2 = (populationMillions * 1000000) / areaKm2;
  return `${fmtNum(Math.round(perKm2))} jiwa/km²`;
}

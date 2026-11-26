// DataNusa — perute hash. Satu halaman, banyak alamat:
// #/penduduk, #/ekonomi, dan seterusnya, masing-masing bisa dibuka lewat tautan.
import {
  viewHome, viewPopulation, viewEconomy, viewLabor, viewPrices,
  viewHealth, viewEducation, viewRegions, mountRegions,
  viewDataTable, mountDataTable, viewMethodology, viewNotFound,
} from './views.js';

const ROUTES = {
  '': { render: viewHome },
  'penduduk': { render: viewPopulation },
  'ekonomi': { render: viewEconomy },
  'kerja': { render: viewLabor },
  'harga': { render: viewPrices },
  'kesehatan': { render: viewHealth },
  'pendidikan': { render: viewEducation },
  'daerah': { render: viewRegions, mount: mountRegions },
  'data': { render: viewDataTable, mount: mountDataTable },
  'metodologi': { render: viewMethodology },
};

const page = document.getElementById('page');
const nav = document.getElementById('mainNav');
const menuBtn = document.getElementById('menuBtn');

function currentRoute() {
  const hash = window.location.hash || '#/';
  return hash.replace(/^#\/?/, '').split('/')[0].split('?')[0];
}

function render() {
  const route = currentRoute();
  const entry = ROUTES[route];
  page.innerHTML = entry ? entry.render() : viewNotFound(route);
  if (entry && entry.mount) entry.mount();
  nav.querySelectorAll('a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === route);
  });
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
  document.title = entry
    ? `DataNusa — ${nav.querySelector(`a[data-route="${route}"]`)?.textContent ?? 'Statistik Indonesia'}`
    : 'DataNusa — Halaman tidak ditemukan';
  page.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

window.addEventListener('hashchange', render);
render();

// AngkaNusa router: Indonesian national statistics on hash routes.
// All figures live in data.js, so the site needs no network. After each
// render, the page's interactive tools (tools.js) are wired up.
//
//   #/               overview
//   #/ekonomi        economy + indicator explorer
//   #/kependudukan   population + 38-province explorer
//   #/sosial         society & welfare
//   #/perdagangan    trade
//   #/banding        compare two provinces
//   #/sumber         sources, definitions and CSV download
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { initCompare, initCsvDownload, initExplorer, initProvinceExplorer } from './tools.js';
import { comparePage, economy, missing, overview, populationPage, social, sourcesPage, tradePage } from './views.js';

const app = document.getElementById('app');
app.setAttribute('aria-live', 'polite');

const routes = {
  '': { title: 'Indonesia in numbers', view: overview },
  '/': { title: 'Indonesia in numbers', view: overview },
  '/ekonomi': { title: 'Economy', view: economy, init: initExplorer },
  '/kependudukan': { title: 'Population & provinces', view: populationPage, init: initProvinceExplorer },
  '/sosial': { title: 'Society & welfare', view: social },
  '/perdagangan': { title: 'Trade', view: tradePage },
  '/banding': { title: 'Compare provinces', view: comparePage, init: initCompare },
  '/sumber': { title: 'Sources & data', view: sourcesPage, init: initCsvDownload },
};

function render() {
  window.__shotReady = false;
  const path = location.hash.replace(/^#/, '');
  const route = routes[path];
  document.title = `${route ? route.title : 'Not found'} | AngkaNusa`;
  app.innerHTML = route ? route.view() : missing();
  if (route && route.init) route.init();
  for (const link of document.querySelectorAll('nav a')) {
    link.classList.toggle('active', link.getAttribute('href') === `#${path || '/'}`);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();

// The header nav is plain links, so the site also works with the keyboard:
// Tab reaches every page, Enter follows the link, and the hash router renders it.

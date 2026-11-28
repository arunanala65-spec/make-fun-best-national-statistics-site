// AngkaNusa: Indonesian national statistics on hash routes. All figures live in
// data.js, so the site needs no network.
//
//   #/               overview
//   #/ekonomi        economy
//   #/kependudukan   population
//   #/sosial         society & welfare
//   #/perdagangan    trade
//
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { economy, missing, overview, populationPage, social, tradePage } from './views.js';

const app = document.getElementById('app');

const routes = {
  '': { title: 'Indonesia in numbers', view: overview },
  '/': { title: 'Indonesia in numbers', view: overview },
  '/ekonomi': { title: 'Economy', view: economy },
  '/kependudukan': { title: 'Population', view: populationPage },
  '/sosial': { title: 'Society & welfare', view: social },
  '/perdagangan': { title: 'Trade', view: tradePage },
};

function render() {
  window.__shotReady = false;
  const path = location.hash.replace(/^#/, '');
  const route = routes[path];
  document.title = `${route ? route.title : 'Not found'} | AngkaNusa`;
  app.innerHTML = route ? route.view() : missing();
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

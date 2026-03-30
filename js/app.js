import { state } from './state.js';
import { getRoute } from './router.js';
import { homeView, modularizacaoView, componentesView, microservicosView, codigoView } from './views.js';
import { getAuthStatus } from './services/authService.js';
import { getOrdersSummary } from './services/ordersService.js';
import { getPaymentsStatus } from './services/paymentsService.js';
import { getNotificationsStatus } from './services/notificationsService.js';

const app = document.querySelector('#app');
const navLinks = [...document.querySelectorAll('[data-link]')];

async function loadServices() {
  const responses = await Promise.all([
    getAuthStatus(),
    getOrdersSummary(),
    getPaymentsStatus(),
    getNotificationsStatus(),
  ]);

  state.services = responses;
}

function setActiveLink(route) {
  navLinks.forEach((link) => {
    const href = link.getAttribute('href').replace('#', '');
    link.classList.toggle('active', href === route);
  });
}

function render() {
  const route = getRoute();
  setActiveLink(route);

  if (route === '/modularizacao') {
    app.innerHTML = modularizacaoView();
    return;
  }

  if (route === '/componentes') {
    app.innerHTML = componentesView();
    return;
  }

  if (route === '/microservicos') {
    app.innerHTML = microservicosView(state.services);
    return;
  }

  if (route === '/codigo') {
    app.innerHTML = codigoView();
    return;
  }

  app.innerHTML = homeView(state.services);
}

async function boot() {
  app.innerHTML = '<section class="panel"><p>Carregando exemplos...</p></section>';
  await loadServices();
  render();
}

window.addEventListener('hashchange', render);
boot();

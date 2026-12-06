/* Service Worker - Ernesto Investing AI (W14 PWA Cascarón + Datos Sintéticos) */
const CACHE_NAME = 'eia-shell-w15-v1';
const SHELL_ASSETS = [
  './',
  './index.html',
  './activo.html',
  './comparador.html',
  './watchlist.html',
  './recomendaciones.html',
  './clasificacion.html',
  './regresion.html',
  './optimizador.html',
  './portafolios.html',
  './backtesting.html',
  './estres.html',
  './trading.html',
  './ordenes.html',
  './leaderboard.html',
  './perfil.html',
  './configuracion.html',
  './ayuda.html',
  './acercade.html',
  './404.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/common.js',
  './js/vendor/echarts.min.js',
  './js/activo.js',
  './js/comparador.js',
  './js/recomendaciones.js',
  './js/clasificacion.js',
  './js/regresion.js',
  './js/optimizador.js',
  './js/portafolios.js',
  './js/backtesting.js',
  './js/estres.js',
  './favicon.ico',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './data/01_universo_tickers.json',
  './data/02_precios_sinteticos_504d.json',
  './data/03_ohlcv_sintetico_120d.json',
  './data/04_matriz_correlacion_covarianza.json',
  './data/05_clasificadores_binarios.json',
  './data/06_regresores_precio_30d.json',
  './data/07_optimizador_markowitz_nsga.json',
  './data/08_portafolios_3_niveles_riesgo.json',
  './data/09_backtesting_portafolios.json',
  './data/10_dashboard_mercado.json',
  './data/11_watchlist_alertas_portafolio_demo.json',
  './data/12_leaderboard_liga.json',
  './data/13_patrones_y_parametros.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then(resp => {
        const clone = resp.clone();
        caches.open(CACHE_NAME).then(c => c.put(event.request, clone)).catch(() => {});
        return resp;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }).then(r => r || caches.match('./404.html')))
  );
});

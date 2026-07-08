/* ===================================================
   FLYSAFE — ANÁLISE DE DADOS (GA4 + Meta Pixel)
   Carrega o Google Analytics 4 e o Meta Pixel apenas
   depois do utilizador aceitar cookies analíticos.
   =================================================== */

/* CONFIGURAÇÃO — substituir pelos IDs reais antes de publicar */
const FLYSAFE_ANALYTICS_CONFIG = {
  GA4_MEASUREMENT_ID: 'G-XXXXXXXXXX',   // Google Analytics 4 — Measurement ID
  META_PIXEL_ID: '000000000000000'      // Meta Pixel — Pixel ID
};

/**
 * Carrega o Google Analytics 4 (gtag.js).
 */
function flysafeCarregarGoogleAnalytics() {
  const id = FLYSAFE_ANALYTICS_CONFIG.GA4_MEASUREMENT_ID;
  if (!id || id.indexOf('XXXX') !== -1) return; // ID ainda não configurado

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', id, { anonymize_ip: true });
}

/**
 * Carrega o Meta Pixel (fbevents.js).
 */
function flysafeCarregarMetaPixel() {
  const id = FLYSAFE_ANALYTICS_CONFIG.META_PIXEL_ID;
  if (!id || id.indexOf('000000000000000') !== -1) return; // ID ainda não configurado

  /* eslint-disable */
  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v;
    s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */

  window.fbq('init', id);
  window.fbq('track', 'PageView');

  const noscript = document.createElement('noscript');
  const img = document.createElement('img');
  img.height = 1;
  img.width = 1;
  img.style.display = 'none';
  img.src = 'https://www.facebook.com/tr?id=' + id + '&ev=PageView&noscript=1';
  noscript.appendChild(img);
  document.body.appendChild(noscript);
}

/**
 * Ponto de entrada — chamado pelo cookie-consent.js depois do
 * utilizador aceitar a categoria "Análise".
 */
function flysafeAtivarAnalytics() {
  flysafeCarregarGoogleAnalytics();
  flysafeCarregarMetaPixel();
}

/* Se o consentimento já tinha sido dado numa visita anterior,
   ativa os scripts de imediato, sem esperar nova interação. */
document.addEventListener('DOMContentLoaded', function () {
  try {
    const preferencias = JSON.parse(localStorage.getItem('flysafe_cookie_consent') || 'null');
    if (preferencias && preferencias.analise === true) {
      flysafeAtivarAnalytics();
    }
  } catch (erro) {
    /* localStorage indisponível ou dados corrompidos — não bloqueia o site */
  }
});

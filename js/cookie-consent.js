/* ===================================================
   FLYSAFE — BANNER DE CONSENTIMENTO DE COOKIES
   Mostra o banner na primeira visita, guarda a escolha do
   utilizador em localStorage e ativa o analytics.js quando
   a categoria "Análise" é aceite.
   =================================================== */

document.addEventListener('DOMContentLoaded', function () {
  const CHAVE_CONSENTIMENTO = 'flysafe_cookie_consent';

  function obterPreferenciasGuardadas() {
    try {
      return JSON.parse(localStorage.getItem(CHAVE_CONSENTIMENTO) || 'null');
    } catch (erro) {
      return null;
    }
  }

  function guardarPreferencias(preferencias) {
    try {
      localStorage.setItem(CHAVE_CONSENTIMENTO, JSON.stringify(preferencias));
    } catch (erro) {
      /* localStorage indisponível (modo privado, quota excedida, etc.) */
    }
  }

  // Já existe uma escolha guardada — não mostra o banner novamente
  if (obterPreferenciasGuardadas() !== null) return;

  /* ---------- Construção do banner ---------- */
  const banner = document.createElement('div');
  banner.className = 'flysafe-cookie-banner';
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-label', 'Preferências de cookies');
  banner.innerHTML =
    '<div class="flysafe-cookie-conteudo">' +
      '<p class="flysafe-cookie-texto">' +
        'Usamos cookies essenciais para o funcionamento do site e cookies analíticos para entender como o navega. ' +
        'Pode aceitar todos, rejeitar os não essenciais, ou personalizar a sua escolha. Saiba mais na nossa ' +
        '<a href="' + flysafeCaminhoPrivacidade() + '">Política de Privacidade</a>.' +
      '</p>' +
      '<div class="flysafe-cookie-botoes">' +
        '<button type="button" class="flysafe-cookie-btn flysafe-cookie-btn-outline" data-acao="personalizar">Personalizar</button>' +
        '<button type="button" class="flysafe-cookie-btn flysafe-cookie-btn-outline" data-acao="rejeitar">Rejeitar</button>' +
        '<button type="button" class="flysafe-cookie-btn flysafe-cookie-btn-primario" data-acao="aceitar">Aceitar Tudo</button>' +
      '</div>' +
    '</div>' +
    '<div class="flysafe-cookie-painel" hidden>' +
      '<label class="flysafe-cookie-opcao">' +
        '<input type="checkbox" checked disabled>' +
        '<span><strong>Essenciais</strong> — necessários para o funcionamento do site. Sempre ativos.</span>' +
      '</label>' +
      '<label class="flysafe-cookie-opcao">' +
        '<input type="checkbox" id="flysafe-cookie-analise" checked>' +
        '<span><strong>Análise</strong> — Google Analytics e Meta Pixel, para entender o tráfego do site.</span>' +
      '</label>' +
      '<div class="flysafe-cookie-botoes">' +
        '<button type="button" class="flysafe-cookie-btn flysafe-cookie-btn-primario" data-acao="guardar-personalizado">Guardar Preferências</button>' +
      '</div>' +
    '</div>';

  document.body.appendChild(banner);
  injetarEstilos();

  /* ---------- Lógica dos botões ---------- */
  function fecharBanner() {
    banner.classList.add('flysafe-cookie-saida');
    setTimeout(function () { banner.remove(); }, 300);
  }

  function ativarAnalyticsSeDisponivel() {
    if (typeof flysafeAtivarAnalytics === 'function') {
      flysafeAtivarAnalytics();
    }
  }

  banner.addEventListener('click', function (e) {
    const acao = e.target.getAttribute('data-acao');
    if (!acao) return;

    if (acao === 'aceitar') {
      guardarPreferencias({ essenciais: true, analise: true, data: Date.now() });
      ativarAnalyticsSeDisponivel();
      fecharBanner();
    }

    if (acao === 'rejeitar') {
      guardarPreferencias({ essenciais: true, analise: false, data: Date.now() });
      fecharBanner();
    }

    if (acao === 'personalizar') {
      banner.querySelector('.flysafe-cookie-painel').hidden = false;
      banner.querySelector('.flysafe-cookie-conteudo .flysafe-cookie-botoes').hidden = true;
    }

    if (acao === 'guardar-personalizado') {
      const analiseAtiva = banner.querySelector('#flysafe-cookie-analise').checked;
      guardarPreferencias({ essenciais: true, analise: analiseAtiva, data: Date.now() });
      if (analiseAtiva) ativarAnalyticsSeDisponivel();
      fecharBanner();
    }
  });

  /* ---------- Auxiliares ---------- */

  // Resolve o caminho correto para a Política de Privacidade,
  // já que o site tem páginas na raiz e dentro de /paginas/.
  function flysafeCaminhoPrivacidade() {
    const estaNaRaiz = !window.location.pathname.includes('/paginas/');
    return estaNaRaiz ? 'paginas/privacidade.html' : 'privacidade.html';
  }

  function injetarEstilos() {
    if (document.getElementById('flysafe-cookie-estilos')) return;
    const style = document.createElement('style');
    style.id = 'flysafe-cookie-estilos';
    style.textContent =
      '.flysafe-cookie-banner{position:fixed;left:0;right:0;bottom:0;z-index:1100;' +
      'background:#FFFFFF;border-top:1px solid #E8ECF2;box-shadow:0 -8px 30px rgba(0,33,71,0.12);' +
      'padding:20px 24px;font-family:-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;' +
      'animation:flysafeCookieEntrada .35s ease;}' +
      '.flysafe-cookie-saida{animation:flysafeCookieSaida .3s ease forwards;}' +
      '@keyframes flysafeCookieEntrada{from{transform:translateY(100%);}to{transform:translateY(0);}}' +
      '@keyframes flysafeCookieSaida{from{transform:translateY(0);opacity:1;}to{transform:translateY(100%);opacity:0;}}' +
      '.flysafe-cookie-conteudo{max-width:1160px;margin:0 auto;display:flex;align-items:center;gap:24px;flex-wrap:wrap;}' +
      '.flysafe-cookie-texto{flex:1 1 420px;font-size:.88rem;color:#6B7280;line-height:1.6;margin:0;}' +
      '.flysafe-cookie-texto a{color:#0057B8;font-weight:600;}' +
      '.flysafe-cookie-botoes{display:flex;gap:10px;flex-wrap:wrap;}' +
      '.flysafe-cookie-btn{padding:11px 22px;border-radius:50px;font-size:.88rem;font-weight:600;' +
      'cursor:pointer;border:none;transition:.2s;white-space:nowrap;font-family:inherit;}' +
      '.flysafe-cookie-btn-primario{background:#002147;color:#fff;}' +
      '.flysafe-cookie-btn-primario:hover{background:#0057B8;}' +
      '.flysafe-cookie-btn-outline{background:transparent;color:#002147;border:2px solid #E8ECF2;}' +
      '.flysafe-cookie-btn-outline:hover{border-color:#0057B8;color:#0057B8;}' +
      '.flysafe-cookie-painel{max-width:1160px;margin:16px auto 0;padding-top:16px;border-top:1px solid #E8ECF2;}' +
      '.flysafe-cookie-opcao{display:flex;align-items:flex-start;gap:10px;margin-bottom:12px;font-size:.85rem;color:#6B7280;cursor:pointer;}' +
      '.flysafe-cookie-opcao input{margin-top:3px;flex-shrink:0;}' +
      '.flysafe-cookie-opcao strong{color:#002147;}' +
      '@media (max-width:700px){.flysafe-cookie-conteudo{flex-direction:column;align-items:stretch;}' +
      '.flysafe-cookie-botoes{justify-content:stretch;}.flysafe-cookie-btn{flex:1;}}';
    document.head.appendChild(style);
  }
});

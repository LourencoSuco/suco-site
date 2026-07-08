/* ===================================================
   FLYSAFE — MODO ESCURO (DARK MODE)
   Aplica o tema guardado imediatamente (sem flash visual),
   injeta o botão de alternância na navbar e guarda a
   preferência do utilizador em localStorage.
   =================================================== */

(function () {
  const CHAVE_TEMA = 'flysafe_tema';

  function obterTemaGuardado() {
    try {
      return localStorage.getItem(CHAVE_TEMA);
    } catch (erro) {
      return null;
    }
  }

  function guardarTema(tema) {
    try {
      localStorage.setItem(CHAVE_TEMA, tema);
    } catch (erro) {
      /* localStorage indisponível — a preferência só dura a sessão atual */
    }
  }

  function aplicarTema(tema) {
    if (tema === 'escuro') {
      document.documentElement.setAttribute('data-tema', 'escuro');
    } else {
      document.documentElement.removeAttribute('data-tema');
    }
  }

  // Aplica o tema imediatamente, antes do resto da página carregar,
  // para evitar um "flash" do tema claro seguido de mudança para escuro.
  const temaGuardado = obterTemaGuardado();
  if (temaGuardado) {
    aplicarTema(temaGuardado);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    // Sem preferência guardada — respeita a preferência do sistema operativo
    aplicarTema('escuro');
  }

  document.addEventListener('DOMContentLoaded', function () {
    const navbarInner = document.querySelector('.navbar-inner');
    if (!navbarInner) return;

    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'btn-tema';
    botao.setAttribute('aria-label', 'Alternar entre tema claro e escuro');
    botao.innerHTML =
      '<svg class="icone-sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '<circle cx="12" cy="12" r="4"/>' +
        '<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>' +
      '</svg>' +
      '<svg class="icone-lua" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>' +
      '</svg>';

    // Insere o botão antes do botão hambúrguer (ou no fim, se este não existir)
    const menuToggle = navbarInner.querySelector('.menu-toggle');
    if (menuToggle) {
      navbarInner.insertBefore(botao, menuToggle);
    } else {
      navbarInner.appendChild(botao);
    }

    botao.addEventListener('click', function () {
      const estaEscuro = document.documentElement.getAttribute('data-tema') === 'escuro';
      const novoTema = estaEscuro ? 'claro' : 'escuro';
      aplicarTema(novoTema);
      guardarTema(novoTema);
    });
  });
})();

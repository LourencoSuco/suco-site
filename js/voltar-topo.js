/* ===================================================
   FLYSAFE — BOTÃO VOLTAR AO TOPO
   Injeta um botão flutuante que aparece após rolar a
   página e leva o utilizador de volta ao topo com scroll
   suave ao ser clicado.
   =================================================== */

document.addEventListener('DOMContentLoaded', function () {
  const LIMIAR_VISIBILIDADE = 400; // pixels de scroll a partir dos quais o botão aparece

  const botao = document.createElement('button');
  botao.type = 'button';
  botao.className = 'btn-topo';
  botao.setAttribute('aria-label', 'Voltar ao topo da página');
  botao.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M12 19V5"/><path d="M5 12l7-7 7 7"/>' +
    '</svg>';

  document.body.appendChild(botao);

  function atualizarVisibilidade() {
    if (window.scrollY > LIMIAR_VISIBILIDADE) {
      botao.classList.add('visivel');
    } else {
      botao.classList.remove('visivel');
    }
  }

  function voltarAoTopo() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Verifica o estado inicial (caso a página já carregue com scroll, ex. âncora)
  atualizarVisibilidade();

  window.addEventListener('scroll', atualizarVisibilidade, { passive: true });
  botao.addEventListener('click', voltarAoTopo);
});

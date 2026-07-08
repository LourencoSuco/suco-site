/* ===================================================
   FLYSAFE — MENU DE NAVEGAÇÃO RESPONSIVO
   Controla a abertura/fecho do menu mobile (hambúrguer)
   =================================================== */

document.addEventListener('DOMContentLoaded', function () {
  const botao = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-links');
  const overlay = document.querySelector('.menu-overlay');

  if (!botao || !menu) return;

  function abrirMenu() {
    botao.classList.add('aberto');
    menu.classList.add('aberto');
    if (overlay) overlay.classList.add('aberto');
    botao.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function fecharMenu() {
    botao.classList.remove('aberto');
    menu.classList.remove('aberto');
    if (overlay) overlay.classList.remove('aberto');
    botao.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function alternarMenu() {
    const estaAberto = menu.classList.contains('aberto');
    if (estaAberto) {
      fecharMenu();
    } else {
      abrirMenu();
    }
  }

  botao.addEventListener('click', alternarMenu);

  if (overlay) {
    overlay.addEventListener('click', fecharMenu);
  }

  // Fecha o menu ao clicar num link (navegação para outra página/secção)
  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', fecharMenu);
  });

  // Fecha o menu com a tecla Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') fecharMenu();
  });

  // Fecha o menu automaticamente se a janela voltar a tamanho desktop
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) fecharMenu();
  });
});

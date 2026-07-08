/* ===================================================
   FLYSAFE — CARROSSEL / SLIDER REUTILIZÁVEL
   Transforma qualquer grid marcado com [data-carrossel]
   num carrossel com setas de navegação e indicadores,
   usando scroll nativo com scroll-snap (suave e leve).

   Uso: adicionar o atributo data-carrossel ao elemento
   que contém os cards (ex: <div class="destinos-grid" data-carrossel>).
   =================================================== */

document.addEventListener('DOMContentLoaded', function () {
  const grids = document.querySelectorAll('[data-carrossel]');

  grids.forEach(function (grid) {
    flysafeTransformarEmCarrossel(grid);
  });

  function flysafeTransformarEmCarrossel(grid) {
    const itens = Array.from(grid.children);
    if (itens.length === 0) return;

    // Calculado antes de o grid original ser removido do DOM,
    // enquanto o grid-template-columns ainda é computável.
    const itensVisiveis = flysafeItensVisiveis(grid);

    // ---------- Construção da estrutura ----------
    const wrap = document.createElement('div');
    wrap.className = 'carrossel-wrap';

    const pista = document.createElement('div');
    pista.className = 'carrossel-pista';
    pista.setAttribute('data-itens-desktop', itensVisiveis);
    pista.setAttribute('data-grid-original', grid.className);

    itens.forEach(function (item) { pista.appendChild(item); });

    const setaPrev = flysafeCriarSeta('prev');
    const setaNext = flysafeCriarSeta('next');

    wrap.appendChild(setaPrev);
    wrap.appendChild(pista);
    wrap.appendChild(setaNext);

    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'carrossel-dots';
    const numDots = Math.max(1, itens.length - itensVisiveis + 1);
    for (let i = 0; i < Math.min(itens.length, numDots); i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carrossel-dot' + (i === 0 ? ' ativo' : '');
      dot.setAttribute('aria-label', 'Ir para o grupo ' + (i + 1));
      dot.addEventListener('click', function () { flysafeIrParaItem(pista, itens, i); });
      dotsContainer.appendChild(dot);
    }
    wrap.appendChild(dotsContainer);

    grid.replaceWith(wrap);

    // ---------- Navegação ----------
    function larguraItem() {
      return itens[0].getBoundingClientRect().width + 20; // 20px = gap definido no CSS
    }

    setaPrev.addEventListener('click', function () {
      pista.scrollBy({ left: -larguraItem(), behavior: 'smooth' });
    });

    setaNext.addEventListener('click', function () {
      pista.scrollBy({ left: larguraItem(), behavior: 'smooth' });
    });

    function atualizarEstadoSetas() {
      const inicio = pista.scrollLeft <= 4;
      const fim = pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - 4;
      setaPrev.disabled = inicio;
      setaNext.disabled = fim;

      // Atualiza o dot ativo com base na posição de scroll atual
      const dots = dotsContainer.querySelectorAll('.carrossel-dot');
      if (dots.length > 1) {
        const proporcao = pista.scrollLeft / (pista.scrollWidth - pista.clientWidth || 1);
        const indiceAtivo = Math.round(proporcao * (dots.length - 1));
        dots.forEach(function (d, i) { d.classList.toggle('ativo', i === indiceAtivo); });
      }
    }

    pista.addEventListener('scroll', flysafeDebounce(atualizarEstadoSetas, 80), { passive: true });
    window.addEventListener('resize', flysafeDebounce(atualizarEstadoSetas, 150));
    atualizarEstadoSetas();
  }

  function flysafeIrParaItem(pista, itens, indice) {
    const item = itens[indice];
    if (!item) return;
    pista.scrollTo({ left: item.offsetLeft - pista.offsetLeft, behavior: 'smooth' });
  }

  function flysafeCriarSeta(direcao, simbolo) {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'carrossel-seta carrossel-seta-' + direcao;
    botao.setAttribute('aria-label', direcao === 'prev' ? 'Anterior' : 'Seguinte');
    const path = direcao === 'prev' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6';
    botao.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="' + path + '"/>' +
      '</svg>';
    return botao;
  }

  // Estima quantos itens cabem visíveis de uma vez, para calcular o
  // número de "páginas" de dots — aproximação razoável, não exata.
  function flysafeItensVisiveis(grid) {
    const colunas = window.getComputedStyle(grid).gridTemplateColumns;
    if (!colunas || colunas === 'none') return 1;
    return colunas.split(' ').length || 1;
  }

  function flysafeDebounce(fn, delay) {
    let temporizador;
    return function () {
      clearTimeout(temporizador);
      temporizador = setTimeout(fn, delay);
    };
  }
});

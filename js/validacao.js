/* ===================================================
   FLYSAFE — VALIDAÇÃO DE FORMULÁRIOS (funções próprias)
   Sem bibliotecas externas. Valida os 3 formulários reais
   do site: Pesquisa de Voo, Contactos e Newsletter.
   =================================================== */

/* ---------- Funções de validação reutilizáveis ---------- */

/**
 * Verifica se um valor de texto não está vazio (ignorando espaços).
 */
function flysafeCampoPreenchido(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

/**
 * Valida um endereço de e-mail com uma expressão regular simples
 * mas eficaz: texto@texto.dominio, sem espaços.
 */
function flysafeEmailValido(email) {
  const padrao = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return padrao.test(email.trim());
}

/**
 * Valida um número de telefone angolano. Aceita formatos como:
 * +244 923 456 789, 244923456789, 923456789, 923 456 789.
 * Angola: indicativo +244, número de 9 dígitos a começar por 9.
 */
function flysafeTelefoneAngolanoValido(telefone) {
  const apenasDigitos = telefone.replace(/\D/g, '');
  // Remove o indicativo do país se presente (244)
  const semIndicativo = apenasDigitos.startsWith('244') && apenasDigitos.length > 9
    ? apenasDigitos.slice(3)
    : apenasDigitos;
  return /^9\d{8}$/.test(semIndicativo);
}

/**
 * Valida que uma data (string no formato YYYY-MM-DD do <input type="date">)
 * não é no passado.
 */
function flysafeDataNaoPassada(dataTexto) {
  if (!dataTexto) return false;
  const dataEscolhida = new Date(dataTexto + 'T00:00:00');
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  return dataEscolhida >= hoje;
}

/**
 * Valida que um texto tem pelo menos um número mínimo de caracteres
 * úteis (sem contar espaços extra).
 */
function flysafeTamanhoMinimo(texto, minimo) {
  return texto.trim().length >= minimo;
}

/* ---------- Exibição de erros ---------- */

function flysafeMostrarErro(campo, mensagem) {
  campo.classList.add('campo-invalido');
  campo.setAttribute('aria-invalid', 'true');
  const spanErro = document.querySelector('[data-erro-para="' + campo.id + '"]');
  if (spanErro) spanErro.textContent = mensagem;

  // Caso especial: checkbox dentro de .checkbox-group (ex: aceitar termos)
  const grupo = campo.closest('.checkbox-group');
  if (grupo) grupo.classList.add('campo-invalido');
}

function flysafeLimparErro(campo) {
  campo.classList.remove('campo-invalido');
  campo.removeAttribute('aria-invalid');
  const spanErro = document.querySelector('[data-erro-para="' + campo.id + '"]');
  if (spanErro) spanErro.textContent = '';

  const grupo = campo.closest('.checkbox-group');
  if (grupo) grupo.classList.remove('campo-invalido');
}

/* ---------- Validação de cada formulário ---------- */

/**
 * Valida o formulário de Pesquisa de Voo (homepage).
 * Retorna true se tudo estiver válido.
 */
function flysafeValidarPesquisaVoo(form) {
  let valido = true;

  const origem = form.querySelector('#pesquisa-origem');
  const destino = form.querySelector('#pesquisa-destino');
  const data = form.querySelector('#pesquisa-data');

  [origem, destino, data].forEach(flysafeLimparErro);

  if (!flysafeCampoPreenchido(origem.value)) {
    flysafeMostrarErro(origem, 'Indique a cidade ou aeroporto de origem.');
    valido = false;
  }

  if (!flysafeCampoPreenchido(destino.value)) {
    flysafeMostrarErro(destino, 'Indique o destino da viagem.');
    valido = false;
  } else if (origem.value.trim().toLowerCase() === destino.value.trim().toLowerCase()) {
    flysafeMostrarErro(destino, 'O destino não pode ser igual à origem.');
    valido = false;
  }

  if (!flysafeCampoPreenchido(data.value)) {
    flysafeMostrarErro(data, 'Escolha uma data de partida.');
    valido = false;
  } else if (!flysafeDataNaoPassada(data.value)) {
    flysafeMostrarErro(data, 'A data de partida não pode ser no passado.');
    valido = false;
  }

  return valido;
}

/**
 * Valida o formulário de Contactos.
 */
function flysafeValidarContactos(form) {
  let valido = true;

  const nome = form.querySelector('#contacto-nome');
  const apelido = form.querySelector('#contacto-apelido');
  const email = form.querySelector('#contacto-email');
  const telefone = form.querySelector('#contacto-telefone');
  const assunto = form.querySelector('#contacto-assunto');
  const mensagem = form.querySelector('#contacto-mensagem');

  [nome, apelido, email, telefone, assunto, mensagem].forEach(flysafeLimparErro);

  if (!flysafeCampoPreenchido(nome.value)) {
    flysafeMostrarErro(nome, 'Indique o seu nome próprio.');
    valido = false;
  }

  if (!flysafeCampoPreenchido(apelido.value)) {
    flysafeMostrarErro(apelido, 'Indique o seu apelido.');
    valido = false;
  }

  if (!flysafeCampoPreenchido(email.value)) {
    flysafeMostrarErro(email, 'Indique o seu e-mail.');
    valido = false;
  } else if (!flysafeEmailValido(email.value)) {
    flysafeMostrarErro(email, 'Indique um e-mail válido (ex: nome@exemplo.com).');
    valido = false;
  }

  if (!flysafeCampoPreenchido(telefone.value)) {
    flysafeMostrarErro(telefone, 'Indique o seu número de telefone.');
    valido = false;
  } else if (!flysafeTelefoneAngolanoValido(telefone.value)) {
    flysafeMostrarErro(telefone, 'Indique um número angolano válido (ex: +244 923 456 789).');
    valido = false;
  }

  if (!flysafeCampoPreenchido(assunto.value)) {
    flysafeMostrarErro(assunto, 'Selecione o assunto do seu contacto.');
    valido = false;
  }

  if (!flysafeCampoPreenchido(mensagem.value)) {
    flysafeMostrarErro(mensagem, 'Escreva a sua mensagem.');
    valido = false;
  } else if (!flysafeTamanhoMinimo(mensagem.value, 10)) {
    flysafeMostrarErro(mensagem, 'A mensagem deve ter pelo menos 10 caracteres.');
    valido = false;
  }

  return valido;
}

/**
 * Valida o formulário de Newsletter.
 */
function flysafeValidarNewsletter(form) {
  let valido = true;

  const nome = form.querySelector('#newsletter-nome');
  const email = form.querySelector('#newsletter-email');
  const termos = form.querySelector('#termos-check');

  [nome, email].forEach(flysafeLimparErro);
  flysafeLimparErro(termos);

  if (!flysafeCampoPreenchido(nome.value)) {
    flysafeMostrarErro(nome, 'Indique o seu nome próprio.');
    valido = false;
  }

  if (!flysafeCampoPreenchido(email.value)) {
    flysafeMostrarErro(email, 'Indique o seu e-mail.');
    valido = false;
  } else if (!flysafeEmailValido(email.value)) {
    flysafeMostrarErro(email, 'Indique um e-mail válido.');
    valido = false;
  }

  if (!termos.checked) {
    flysafeMostrarErro(termos, 'É necessário aceitar a Política de Privacidade para subscrever.');
    valido = false;
  }

  return valido;
}

/* ---------- Ligação aos formulários presentes na página ---------- */

document.addEventListener('DOMContentLoaded', function () {
  flysafeLigarFormulario('form-pesquisa-voo', flysafeValidarPesquisaVoo, function (form) {
    // Sem backend real: redireciona para a página de Serviços com os
    // parâmetros de pesquisa, simulando o início de uma reserva.
    const dados = new FormData(form);
    const parametros = new URLSearchParams(dados).toString();
    window.location.href = 'paginas/servicos.html?' + parametros;
  });

  flysafeLigarFormulario('form-contactos', flysafeValidarContactos, function (form) {
    flysafeMostrarSucessoEResetar(form, 'contactos-sucesso');
  });

  flysafeLigarFormulario('form-newsletter', flysafeValidarNewsletter, function (form) {
    flysafeMostrarSucessoEResetar(form, 'newsletter-sucesso');
  });

  /**
   * Liga o evento de submit de um formulário (se existir na página atual)
   * à função de validação correspondente, e só executa onSucesso() se
   * a validação passar.
   */
  function flysafeLigarFormulario(idFormulario, funcaoValidacao, onSucesso) {
    const form = document.getElementById(idFormulario);
    if (!form) return; // este formulário não existe nesta página

    form.addEventListener('submit', function (evento) {
      evento.preventDefault();
      if (funcaoValidacao(form)) {
        onSucesso(form);
      } else {
        // Leva o utilizador até ao primeiro campo inválido
        const primeiroInvalido = form.querySelector('.campo-invalido');
        if (primeiroInvalido) {
          primeiroInvalido.scrollIntoView({ behavior: 'smooth', block: 'center' });
          if (typeof primeiroInvalido.focus === 'function') primeiroInvalido.focus();
        }
      }
    });

    // Remove o erro de um campo assim que o utilizador volta a editá-lo
    form.querySelectorAll('.form-control, input[type="checkbox"]').forEach(function (campo) {
      campo.addEventListener('input', function () { flysafeLimparErro(campo); });
      campo.addEventListener('change', function () { flysafeLimparErro(campo); });
    });
  }

  function flysafeMostrarSucessoEResetar(form, idMensagemSucesso) {
    const mensagem = document.getElementById(idMensagemSucesso);
    if (mensagem) {
      mensagem.hidden = false;
      mensagem.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    form.reset();
  }
});

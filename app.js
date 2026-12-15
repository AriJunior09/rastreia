/**
 * RASTREIA — Aplicação web (fase 1)
 * Login, troca de senha, início e configurações (parâmetros, lojas, vendedores, usuários, histórico).
 */
(function () {
  'use strict';

  /* =========================================================
   *  ESTADO E UTILITÁRIOS
   * ========================================================= */
  const Estado = { usuario: null, base: null };
  const CHAVE_BASE = 'rastreia_base';

  const PERFIS = {
    ADM: 'Administrador',
    CEO: 'CEO',
    MOTORISTA: 'Motorista',
    GERENTE: 'Gerente',
    ESTOQUISTA: 'Estoquista'
  };

  const ICONES = {
    importar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    lixeira: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
    caixa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    sair: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>',
    inicio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>',
    registrar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    lista: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    config: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    chave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    loja: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/></svg>',
    armazem: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 21V8l10-5 10 5v13"/><path d="M6 21v-9h12v9"/><path d="M6 15h12M6 18h12"/></svg>',
    caminhao: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 4h14v12H1z"/><path d="M15 9h4l3 3v4h-7z"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/></svg>',
    certo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    alerta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg>',
    pessoa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg>',
    nuvem: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/><path d="M12 12v5M9.5 14.5L12 12l2.5 2.5"/></svg>',
    seta: '<svg class="seta" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    sino: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    grafico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 16v-5M12 16V8M17 16v-8"/></svg>',
    baixar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/></svg>',
    rota: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/></svg>',
    atualizar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>',
    fechar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
    mais: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'
  };

  const $app = document.getElementById('app');

  function esc(valor) {
    return String(valor === undefined || valor === null ? '' : valor)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function normalizar(texto) {
    return String(texto || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().trim();
  }

  function dataHora(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d)) return iso;
    return d.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  function data(isoDia) {
    if (!isoDia) return '';
    const p = String(isoDia).slice(0, 10).split('-');
    return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : isoDia;
  }

  // Versão do app (aparece no rodapé do menu). Atualizar a cada nova versão.
  const VERSAO_APP = '3.11.0';

  function toast(mensagem, erro) {
    let caixa = document.getElementById('avisos-flutuantes');
    if (!caixa) {
      caixa = document.createElement('div');
      caixa.id = 'avisos-flutuantes';
      document.body.appendChild(caixa);
    }
    const el = document.createElement('div');
    el.className = 'toast' + (erro ? ' erro' : '');
    el.textContent = mensagem;
    caixa.appendChild(el);
    while (caixa.children.length > 2) caixa.firstChild.remove(); // no máximo 2 avisos na tela
    setTimeout(function () { el.remove(); }, erro ? 5000 : 2800);
  }

  function carregandoHtml(texto) {
    return '<div class="carregando"><div class="girando"></div>' + esc(texto || 'Carregando...') + '</div>';
  }

  /** Aplica a cor e o logo da empresa (personalização). */
  function aplicarTema(config) {
    config = config || {};
    const cor = /^#[0-9a-fA-F]{6}$/.test(config.cor_principal || '') ? config.cor_principal : '#1d4ed8';
    const mistura = function (hex, alvo, peso) {
      const n = parseInt(hex.slice(1), 16);
      const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(function (v) { return Math.round(v + (alvo - v) * peso); });
      return '#' + c.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('');
    };
    const raiz = document.documentElement.style;
    raiz.setProperty('--cor-primaria', cor);
    raiz.setProperty('--cor-primaria-escura', mistura(cor, 0, 0.35));
    raiz.setProperty('--cor-primaria-clara', mistura(cor, 255, 0.85));
    const meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.setAttribute('content', mistura(cor, 0, 0.35));
  }

  function logoHtml(classe) {
    const logo = Estado.base && Estado.base.config ? Estado.base.config.empresa_logo : ((lerCacheBase() || {}).config || {}).empresa_logo;
    return logo && /^data:image\//.test(logo) ? '<img class="' + classe + '" src="' + esc(logo) + '" alt="">' : '';
  }

  function salvarCacheBase(base) {
    try { localStorage.setItem(CHAVE_BASE, JSON.stringify(base)); } catch (e) { /* ignora */ }
  }

  function lerCacheBase() {
    try { return JSON.parse(localStorage.getItem(CHAVE_BASE) || 'null'); } catch (e) { return null; }
  }

  function lojaPorId(id) {
    return (Estado.base && Estado.base.lojas || []).find(function (l) { return l.id === id; });
  }

  function nomeLoja(id) {
    if (id === 'TODAS') return 'Todas as lojas';
    const l = lojaPorId(id);
    if (!l) return id || '—';
    if (l.tipo === 'CD') return l.nome;
    let nome = l.nome;
    if (l.gerente) nome += ' – ' + l.gerente;
    if (l.cidade) nome += ' (' + l.cidade + ')';
    return nome;
  }

  function seloLoja(id) {
    if (id === 'TODAS') return '<span class="selo">Todas as lojas</span>';
    const l = lojaPorId(id);
    if (!l) return '<span class="selo">' + esc(id || '—') + '</span>';
    if (l.tipo === 'CD') return '<span class="selo cd">' + ICONES.armazem + esc(l.nome) + '</span>';
    return '<span class="selo loja">' + ICONES.loja + esc(nomeLoja(id)) + '</span>';
  }

  function lojasOrdenadas(filtro) {
    return (Estado.base.lojas || [])
      .filter(filtro || function () { return true; })
      .slice()
      .sort(function (a, b) {
        if (a.tipo !== b.tipo) return a.tipo === 'CD' ? 1 : -1;
        return (Number(a.numero) || 0) - (Number(b.numero) || 0);
      });
  }

  function ehAdm() {
    return Estado.usuario && Estado.usuario.perfil === 'ADM';
  }

  /** Administrador e CEO: importar do USE e excluir arquivos. */
  function ehAdmOuCeo() {
    return Estado.usuario && (Estado.usuario.perfil === 'ADM' || Estado.usuario.perfil === 'CEO');
  }

  async function chamar(acao, dados) {
    try {
      return await Api.chamar(acao, dados);
    } catch (e) {
      if (e.sessaoExpirada) {
        sair(e.message);
        throw e;
      }
      throw e;
    }
  }

  async function recarregarBase() {
    const base = await chamar('dadosBase');
    Estado.base = base;
    Estado.usuario = base.usuario;
    salvarCacheBase(base);
    aplicarTema(base.config);
    return base;
  }

  /* =========================================================
   *  JANELA (MODAL)
   * ========================================================= */
  function abrirJanela(titulo, corpoHtml, opcoes) {
    opcoes = opcoes || {};
    const fundo = document.createElement('div');
    fundo.className = 'janela-fundo';
    fundo.innerHTML =
      '<form class="janela" novalidate>' +
        '<h3>' + esc(titulo) + '</h3>' +
        '<div class="msg-janela"></div>' +
        corpoHtml +
        '<div class="rodape">' +
          (opcoes.extraRodape || '') +
          (opcoes.semCancelar ? '' : '<button type="button" class="botao secundario" data-fechar>' + esc(opcoes.textoCancelar || 'Cancelar') + '</button>') +
          '<button type="submit" class="botao">' + esc(opcoes.textoSalvar || 'Salvar') + '</button>' +
        '</div>' +
      '</form>';
    document.body.appendChild(fundo);
    const form = fundo.querySelector('form');
    const fechar = function () { fundo.remove(); };
    const cancelar = function () { fechar(); if (opcoes.aoCancelar) opcoes.aoCancelar(); };
    if (fundo.querySelector('[data-fechar]')) fundo.querySelector('[data-fechar]').onclick = cancelar;
    fundo.addEventListener('mousedown', function (e) { if (e.target === fundo) cancelar(); });
    form.onsubmit = async function (e) {
      e.preventDefault();
      const botao = form.querySelector('button[type=submit]');
      const msg = form.querySelector('.msg-janela');
      msg.innerHTML = '';
      botao.disabled = true;
      const textoOriginal = botao.textContent;
      botao.textContent = 'Salvando...';
      try {
        await opcoes.aoSalvar(form);
        fechar();
      } catch (erro) {
        msg.innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
        botao.disabled = false;
        botao.textContent = textoOriginal;
      }
    };
    const primeiro = form.querySelector('input:not([type=checkbox]), select, textarea');
    if (primeiro) setTimeout(function () { primeiro.focus(); }, 50);
    if (opcoes.aoAbrir) opcoes.aoAbrir(form, fechar);
    return form;
  }

  /* =========================================================
   *  TELAS SEM LAYOUT (login, troca de senha obrigatória)
   * ========================================================= */
  function telaSemConfig() {
    $app.innerHTML =
      '<div class="tela-login"><div class="caixa-login">' +
        '<div class="marca">' + ICONES.caixa + '<h1>Rastreia</h1></div>' +
        '<div class="mensagem info">O endereço do servidor ainda não foi configurado.<br><br>' +
        'Abra o arquivo <b>config.js</b> e cole a URL do App da Web do Google Apps Script no campo <b>API_URL</b>.</div>' +
      '</div></div>';
  }

  function telaLogin(mensagem) {
    const empresa = (lerCacheBase() || {}).config ? lerCacheBase().config.empresa_nome : '';
    aplicarTema((lerCacheBase() || {}).config);
    $app.innerHTML =
      '<div class="tela-login"><form class="caixa-login" novalidate>' +
        '<div class="marca">' + (logoHtml('logo-login') || ICONES.caixa) +
          '<h1>Rastreia</h1>' +
          '<p class="sub">' + esc(empresa || 'Controle de transferências') + '</p>' +
        '</div>' +
        (mensagem ? '<div class="mensagem erro">' + esc(mensagem) + '</div>' : '') +
        '<div class="msg"></div>' +
        '<div class="campo"><label for="login">Usuário</label>' +
          '<input id="login" name="login" autocomplete="username" autocapitalize="none" required></div>' +
        '<div class="campo"><label for="senha">Senha</label>' +
          '<input id="senha" name="senha" type="password" autocomplete="current-password" required></div>' +
        '<button class="botao largo" type="submit">Entrar</button>' +
      '</form></div>';
    const form = $app.querySelector('form');
    form.login.focus();
    form.onsubmit = async function (e) {
      e.preventDefault();
      const botao = form.querySelector('button');
      const msg = form.querySelector('.msg');
      msg.innerHTML = '';
      botao.disabled = true;
      botao.textContent = 'Entrando...';
      try {
        const r = await Api.chamar('login', { login: form.login.value, senha: form.senha.value });
        Api.salvarToken(r.token);
        Estado.usuario = r.usuario;
        await recarregarBase();
        if (Estado.usuario.trocar_senha) telaTrocarSenhaObrigatoria();
        else { location.hash = '#/inicio'; rotear(); Fila.sincronizar(); }
      } catch (erro) {
        msg.innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
        botao.disabled = false;
        botao.textContent = 'Entrar';
      }
    };
  }

  function formularioSenhaHtml() {
    return '<div class="campo"><label>Senha atual</label><input name="senhaAtual" type="password" autocomplete="current-password" required></div>' +
      '<div class="campo"><label>Nova senha</label><input name="novaSenha" type="password" autocomplete="new-password" required>' +
      '<div class="ajuda">Mínimo de 6 caracteres.</div></div>' +
      '<div class="campo"><label>Repita a nova senha</label><input name="confirmacao" type="password" autocomplete="new-password" required></div>';
  }

  async function enviarTrocaSenha(form) {
    if (form.novaSenha.value !== form.confirmacao.value) throw new Error('A confirmação não confere com a nova senha.');
    await chamar('trocarSenha', { senhaAtual: form.senhaAtual.value, novaSenha: form.novaSenha.value });
    Estado.usuario.trocar_senha = false;
  }

  function telaTrocarSenhaObrigatoria() {
    $app.innerHTML =
      '<div class="tela-login"><form class="caixa-login" novalidate>' +
        '<div class="marca">' + ICONES.chave + '<h1>Crie sua senha</h1>' +
        '<p class="sub">Olá, ' + esc(Estado.usuario.nome) + '. Antes de continuar, troque a senha provisória.</p></div>' +
        '<div class="msg"></div>' + formularioSenhaHtml() +
        '<button class="botao largo" type="submit">Salvar e continuar</button>' +
        '<p style="text-align:center"><a href="#" data-sair>Sair</a></p>' +
      '</form></div>';
    const form = $app.querySelector('form');
    form.querySelector('[data-sair]').onclick = function (e) { e.preventDefault(); sair(); };
    form.onsubmit = async function (e) {
      e.preventDefault();
      const botao = form.querySelector('button');
      const msg = form.querySelector('.msg');
      msg.innerHTML = '';
      botao.disabled = true;
      try {
        await enviarTrocaSenha(form);
        toast('Senha alterada com sucesso.');
        location.hash = '#/inicio';
        rotear();
      } catch (erro) {
        msg.innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
        botao.disabled = false;
      }
    };
  }

  function sair(mensagem) {
    Api.salvarToken('');
    Estado.usuario = null;
    location.hash = '';
    telaLogin(mensagem);
  }

  /* =========================================================
   *  LAYOUT PRINCIPAL
   * ========================================================= */
  function itensMenu() {
    const itens = [
      { rota: '#/inicio', texto: 'Início', icone: 'inicio' },
      { rota: '#/registrar', texto: 'Registrar', icone: 'registrar' },
      { rota: '#/transferencias', texto: 'Transferências', icone: 'lista' },
      { rota: '#/rota', texto: 'Rota do motorista', icone: 'rota' },
      { rota: '#/relatorios', texto: 'Relatórios', icone: 'grafico' }
    ];
    if (ehAdmOuCeo()) itens.push({ rota: '#/importar', texto: 'Importar do USE', icone: 'importar' });
    if (ehAdm()) itens.push({ separador: true }, { rota: '#/config/lojas', texto: 'Configurações', icone: 'config', prefixo: '#/config' });
    itens.push({ separador: true }, { rota: '#/senha', texto: 'Trocar senha', icone: 'chave' });
    return itens;
  }

  function montarLayout(rotaAtual) {
    const empresa = Estado.base && Estado.base.config ? Estado.base.config.empresa_nome : '';
    const u = Estado.usuario;
    const detalhe = PERFIS[u.perfil] + (u.loja_id ? ' · ' + nomeLoja(u.loja_id) : '');
    const menu = itensMenu().map(function (i) {
      if (i.separador) return '<div class="separador"></div>';
      const ativo = rotaAtual === i.rota || (i.prefixo && rotaAtual.indexOf(i.prefixo) === 0);
      return '<a href="' + i.rota + '" class="' + (ativo ? 'ativo' : '') + (i.breve ? ' desabilitado' : '') + '">' +
        ICONES[i.icone] + esc(i.texto) + (i.breve ? '<span class="etiqueta-breve">' + esc(i.breve) + '</span>' : '') + '</a>';
    }).join('');

    $app.innerHTML =
      '<header class="topo">' +
        '<button class="botao-icone botao-menu" aria-label="Abrir menu">' + ICONES.menu + '</button>' +
        '<div class="titulo">' + logoHtml('logo-topo') + 'Rastreia<small>' + esc(empresa) + '</small></div>' +
        '<div class="usuario"><b>' + esc(u.nome) + '</b><br>' + esc(detalhe) + '</div>' +
        '<button class="botao-icone sino" data-sino title="Notificações" aria-label="Notificações">' + ICONES.sino + '<span class="contador oculto"></span></button>' +
        '<button class="botao-icone" data-sair title="Sair" aria-label="Sair">' + ICONES.sair + '</button>' +
        '<div class="painel-sino oculto"></div>' +
      '</header>' +
      '<div id="faixa-fila"></div>' +
      '<div class="layout">' +
        '<nav class="menu">' + menu +
          '<div class="menu-rodape">Desenvolvido por: Ari Junior<br>Versão: ' + VERSAO_APP + '</div></nav>' +
        '<div class="fundo-menu"></div>' +
        '<main class="conteudo"></main>' +
      '</div>' +
      barraInferiorHtml(rotaAtual);

    const nav = $app.querySelector('.menu');
    const fundo = $app.querySelector('.fundo-menu');
    const alternar = function (abrir) { nav.classList.toggle('aberto', abrir); fundo.classList.toggle('aberto', abrir); };
    $app.querySelector('.botao-menu').onclick = function () { alternar(true); };
    const mais = $app.querySelector('[data-mais]');
    if (mais) mais.onclick = function () { alternar(true); };
    fundo.onclick = function () { alternar(false); };
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { alternar(false); }); });
    $app.querySelector('[data-sair]').onclick = function () {
      const n = Fila.lista().length;
      if (confirm(n ? 'Há ' + n + ' registro(s) guardado(s) neste aparelho que ainda não foram enviados. Eles continuam guardados e serão enviados quando você entrar de novo. Deseja sair?' : 'Deseja sair do Rastreia?')) sair();
    };
    atualizarFaixaFila();
    const sino = $app.querySelector('[data-sino]');
    const painel = $app.querySelector('.painel-sino');
    sino.onclick = function (e) {
      e.stopPropagation();
      const abrir = painel.classList.contains('oculto');
      painel.classList.toggle('oculto', !abrir);
      if (abrir) desenharPainelSino();
    };
    painel.onclick = function (e) { e.stopPropagation(); if (e.target.closest('a')) painel.classList.add('oculto'); };
    document.onclick = function () { painel.classList.add('oculto'); };
    atualizarSino(false);
    return $app.querySelector('.conteudo');
  }

  /** Barra fixa embaixo (só no celular): Início, Transferências, Registrar (meio), Rota, Mais. */
  function barraInferiorHtml(rotaAtual) {
    const item = function (rota, texto, icone, classe) {
      return '<a href="' + rota + '" class="' + (classe || '') + (rotaAtual === rota ? ' ativo' : '') + '">' + ICONES[icone] + '<span>' + texto + '</span></a>';
    };
    return '<nav class="barra-inferior">' +
      item('#/inicio', 'Início', 'inicio') +
      item('#/transferencias', 'Lista', 'lista') +
      item('#/registrar', 'Registrar', 'registrar', 'principal') +
      item('#/rota', 'Rota', 'rota') +
      '<button type="button" data-mais>' + ICONES.menu + '<span>Mais</span></button>' +
    '</nav>';
  }

  /* =========================================================
   *  SINO DE NOTIFICAÇÕES
   * ========================================================= */
  function guardarResumo(dados) {
    Estado.resumo = { quando: Date.now(), dados: dados };
    desenharContadorSino();
  }

  async function atualizarSino(forcar) {
    if (!forcar && Estado.resumo && Date.now() - Estado.resumo.quando < 120000) { desenharContadorSino(); return; }
    if (!navigator.onLine) return;
    try { guardarResumo(await Api.chamar('resumoInicio')); } catch (e) { /* o sino fica como estava */ }
  }

  /** Para o administrador: avisa se o backup automático não está rodando (nunca feito ou há mais de 36 h). */
  function avisoBackup() {
    const u = Estado.usuario;
    if (!u || u.perfil !== 'ADM' || !Estado.base || !Estado.base.config) return '';
    const ultimo = Estado.base.config.ultimo_backup;
    if (!ultimo) return 'O backup automático ainda não foi ligado. No Apps Script, rode a função prepararSegurancaEBackup.';
    const horas = (Date.now() - new Date(ultimo).getTime()) / 3600000;
    if (horas > 36) return 'O último backup foi há ' + Math.floor(horas / 24) + ' dia(s). Confira o backup automático no Apps Script.';
    return '';
  }

  function textoUltimoBackup() {
    const ultimo = Estado.base && Estado.base.config && Estado.base.config.ultimo_backup;
    if (!ultimo) return 'ainda não configurado';
    const d = new Date(ultimo);
    return d.toLocaleDateString('pt-BR') + ' às ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  /** Para o administrador: erros técnicos nas últimas 24 h ainda não vistos na tela "Erros do sistema". */
  function avisoErros() {
    const u = Estado.usuario;
    if (!u || u.perfil !== 'ADM' || !Estado.resumo) return 0;
    const n = Number(Estado.resumo.dados.erros_24h) || 0;
    if (!n) return 0;
    let visto = '';
    try { visto = localStorage.getItem('rastreia_erros_vistos') || ''; } catch (e) { /* ignora */ }
    return visto && Date.now() - Date.parse(visto) < 3600000 ? 0 : n;
  }

  function desenharContadorSino() {
    const cont = document.querySelector('[data-sino] .contador');
    if (!cont || !Estado.resumo) return;
    const n = (Estado.resumo.dados.atencao || []).length + (avisoBackup() ? 1 : 0) + (avisoErros() ? 1 : 0);
    cont.textContent = n > 99 ? '99+' : String(n);
    cont.classList.toggle('oculto', n === 0);
    const painel = document.querySelector('.painel-sino');
    if (painel && !painel.classList.contains('oculto')) desenharPainelSino();
  }

  function desenharPainelSino() {
    const painel = document.querySelector('.painel-sino');
    if (!painel) return;
    if (!Estado.resumo) { painel.innerHTML = carregandoHtml('Carregando...'); atualizarSino(true); return; }
    const r = Estado.resumo.dados;
    const itens = r.atencao || [];
    const backup = avisoBackup();
    const nErros = avisoErros();
    painel.innerHTML = (backup ? '<div class="mensagem aviso">' + ICONES.alerta + ' ' + esc(backup) + '</div>' : '') +
      (nErros ? '<a class="mensagem aviso link-erros" href="#/config/erros">' + ICONES.alerta + ' ' + nErros + ' erro(s) técnico(s) nas últimas 24 horas. Ver detalhes</a>' : '') +
      '<div class="painel-titulo"><b>Precisam de atenção</b><span>' + itens.length + '</span></div>' +
      '<p class="descricao pequena">Parados há mais de ' + esc(r.dias_alerta_pendente) + ' dias (' + esc(r.dias_alerta_cd) + ' no CD), com volume faltando ou com ocorrência.</p>' +
      (itens.length ? listaArquivosHtml(itens.slice(0, 15), 'ambos') : '<div class="vazio pequeno">Tudo em dia. Nenhum arquivo precisa de atenção.</div>') +
      (itens.length ? '<a class="botao secundario largo" href="#/transferencias?situacao=ATENCAO">Ver todos na lista</a>' : '');
  }

  /* =========================================================
   *  ROTAS
   * ========================================================= */
  const ROTAS = {
    '#/inicio': paginaInicio,
    '#/registrar': paginaRegistrar,
    '#/pendentes': paginaPendentes,
    '#/transferencias': paginaTransferencias,
    '#/relatorios': paginaRelatorios,
    '#/rota': paginaRota,
    '#/importar': paginaImportar,
    '#/config/aparencia': paginaAparencia,
    '#/config/leitura': paginaLeitura,
    '#/senha': paginaSenha,
    '#/config/parametros': paginaParametros,
    '#/config/lojas': paginaLojas,
    '#/config/vendedores': paginaVendedores,
    '#/config/usuarios': paginaUsuarios,
    '#/config/historico': paginaHistorico,
    '#/config/erros': paginaErros
  };

  function rotear() {
    if (!Estado.usuario) return;
    if (Estado.usuario.trocar_senha) return telaTrocarSenhaObrigatoria();
    let rota = (location.hash || '#/inicio').split('?')[0];
    if (!ROTAS[rota]) rota = '#/inicio';
    if (rota.indexOf('#/config') === 0 && !ehAdm()) rota = '#/inicio';
    if (rota === '#/importar' && !ehAdmOuCeo()) rota = '#/inicio';
    clearInterval(Estado.timerPagina);
    clearInterval(Estado.timerRota);
    Estado.aoVoltar = null;
    Estado.montarRota = null;
    document.body.classList.remove('com-barra-lote');
    const conteudo = montarLayout(rota);
    ROTAS[rota](conteudo);
  }

  window.addEventListener('hashchange', rotear);

  // Rodinha do mouse dentro das listas com rolagem: quando a lista chega no fim (ou no topo),
  // a rolagem continua na página inteira, sem precisar tirar o mouse de cima da lista.
  document.addEventListener('wheel', function (ev) {
    const caixa = ev.target.closest && ev.target.closest('.painel-rolagem');
    if (!caixa || ev.ctrlKey || Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) return;
    const fator = ev.deltaMode === 1 ? 16 : ev.deltaMode === 2 ? window.innerHeight : 1;
    const delta = ev.deltaY * fator;
    const noTopo = caixa.scrollTop <= 0;
    const noFim = caixa.scrollTop + caixa.clientHeight >= caixa.scrollHeight - 1;
    if ((delta < 0 && noTopo) || (delta > 0 && noFim)) {
      ev.preventDefault();
      window.scrollBy(0, delta);
    } else {
      // o que sobrar depois de chegar no limite da lista vai para a página
      const resto = delta > 0 ? delta - (caixa.scrollHeight - caixa.clientHeight - caixa.scrollTop) : delta + caixa.scrollTop;
      if ((delta > 0 && resto > 0) || (delta < 0 && resto < 0)) {
        ev.preventDefault();
        caixa.scrollTop += delta - resto;
        window.scrollBy(0, resto);
      }
    }
  }, { passive: false });

  // Quando a pessoa volta para a aba/app (trocou de janela, desbloqueou o celular), atualiza na hora
  let ultimaVolta = 0;
  const aoVoltarParaTela = function () {
    if (document.visibilityState !== 'visible' || !Estado.aoVoltar || Date.now() - ultimaVolta < 5000) return;
    ultimaVolta = Date.now();
    Estado.aoVoltar();
  };
  document.addEventListener('visibilitychange', aoVoltarParaTela);
  window.addEventListener('focus', aoVoltarParaTela);

  // Sem ninguém mexendo (mouse, teclado, toque, rolagem) por 10 minutos, a atualização automática pausa.
  // No primeiro movimento depois disso, a tela atualiza na hora e volta ao ritmo normal.
  const INATIVO_DEPOIS_MS = 10 * 60 * 1000;
  let ultimaAtividade = Date.now();
  const aoMexer = function () {
    const estavaParado = Date.now() - ultimaAtividade > INATIVO_DEPOIS_MS;
    ultimaAtividade = Date.now();
    if (estavaParado) { ultimaVolta = 0; aoVoltarParaTela(); }
  };
  ['mousemove', 'mousedown', 'keydown', 'touchstart', 'wheel', 'scroll'].forEach(function (ev) {
    window.addEventListener(ev, aoMexer, { passive: true, capture: true });
  });
  /** A tela está sendo usada? (aba visível, com internet e alguém mexeu nos últimos 10 minutos) */
  function telaEmUso() {
    return document.visibilityState === 'visible' && navigator.onLine && Date.now() - ultimaAtividade < INATIVO_DEPOIS_MS;
  }

  /** Assinatura da rota: muda quando o motorista marca algo ou a rota é editada. */
  function assinaturaRota(rota) {
    if (!rota) return '';
    return [rota.estado, rota.indice, rota.ultima_hora, rota.paradas.map(function (p) { return p.loja_id + (p.passou_em || ''); }).join(','), rota.motorista_id].join('|');
  }

  /** Confere a rota de hoje a cada 30 s (consulta leve). Se mudou, chama aoMudar. */
  function vigiarRota(dia, aoMudar, assinaturaAtual) {
    clearInterval(Estado.timerRota);
    let ocupado = false;
    Estado.timerRota = setInterval(async function () {
      if (ocupado || !telaEmUso()) return;
      ocupado = true;
      try {
        const r = await chamar('rotaDoDia', { data: dia });
        if (assinaturaRota(r.rota) !== assinaturaAtual()) aoMudar(r);
      } catch (e) { /* tenta de novo na próxima */ }
      ocupado = false;
    }, 30000);
  }

  /* =========================================================
   *  PÁGINA: INÍCIO
   * ========================================================= */
  const CHAVE_RESUMO = 'rastreia_resumo';

  const SITUACOES = {
    SEPARADA: { texto: 'Aguardando coleta', classe: 'separada', icone: 'caixa' },
    COM_MOTORISTA: { texto: 'Com motorista', classe: 'motorista', icone: 'caminhao' },
    NO_CD: { texto: 'No CD', classe: 'cd', icone: 'armazem' },
    ENTREGUE: { texto: 'Entregue', classe: 'ok', icone: 'certo' }
  };

  function seloSituacao(status) {
    const s = SITUACOES[status] || { texto: status || '—', classe: '', icone: '' };
    return '<span class="selo ' + s.classe + '">' + (s.icone ? ICONES[s.icone] : '') + esc(s.texto) + '</span>';
  }

  function tempoTexto(dias) {
    if (dias <= 0) return 'hoje';
    if (dias === 1) return 'há 1 dia';
    return 'há ' + dias + ' dias';
  }

  function nomeLojaCurto(id) {
    const l = lojaPorId(id);
    if (!l) return id || '—';
    if (l.tipo === 'CD') return l.nome;
    return l.nome + (l.gerente ? ' – ' + l.gerente : '');
  }

  /** Lista de arquivos. lado: 'origem' mostra "De ...", 'destino' mostra "Para ...", 'ambos' mostra os dois. */
  function listaArquivosHtml(itens, lado, vazio, opcoes) {
    opcoes = opcoes || {};
    if (!itens || !itens.length) return '<div class="vazio pequeno">' + esc(vazio || 'Nenhum arquivo.') + '</div>';
    return '<div class="lista-arquivos">' + itens.map(function (t) {
      let rota;
      if (lado === 'origem') rota = 'De ' + esc(nomeLojaCurto(t.origem_id));
      else if (lado === 'destino') rota = 'Para ' + esc(nomeLojaCurto(t.destino_id));
      else rota = esc(nomeLojaCurto(t.origem_id)) + ' → ' + esc(nomeLojaCurto(t.destino_id));
      const marcas = [];
      if (t.vendedor_nome) marcas.push('<span class="selo vendedor">' + ICONES.pessoa + esc(t.vendedor_nome) + '</span>');
      if (t.total_volumes > 1) marcas.push('<span class="selo">' + t.total_volumes + ' volumes</span>');
      if (t.volumes_pendentes > 0) marcas.push('<span class="selo erro">' + t.volumes_pendentes + (t.volumes_pendentes > 1 ? ' volumes faltando' : ' volume faltando') + '</span>');
      if (t.ocorrencia) marcas.push('<span class="selo erro">Ocorrência</span>');
      if (t.atrasado) marcas.push('<span class="selo aviso">Atrasado</span>');
      // Com botão (Coletar/Receber) o selo da situação vai para o lado do botão, alinhado com ele
      const acaoAqui = opcoes.acoesMotorista && t.status === 'COM_MOTORISTA' ? opcoes.acoesMotorista[t.arquivo] : '';
      const acoesMotorista = !!acaoAqui;
      const comBotao = acoesMotorista || !!((opcoes.coletei && opcoes.coletei[t.arquivo]) || (opcoes.recebi && t.status === 'COM_MOTORISTA'));
      const conteudo =
        '<div class="item-topo"><span class="numero-arquivo">Arq. ' + esc(t.arquivo) + '</span>' + (comBotao ? '' : seloSituacao(t.status)) + '</div>' +
        '<div class="item-rota">' + rota + ' <span class="item-tempo">· ' + esc(tempoTexto(t.dias)) + '</span></div>' +
        (marcas.length ? '<div class="lista-chips">' + marcas.join('') + '</div>' : '');
      const classe = 'item-arquivo' + (t.atrasado || t.volumes_pendentes || t.ocorrencia ? ' alerta' : '');
      const link = '#/registrar?arq=' + encodeURIComponent(t.arquivo);
      if (opcoes.selecao) {
        // Lista com caixinhas (seleção de vários arquivos para ações em lote)
        const marcado = opcoes.selecao.has(String(t.arquivo));
        return '<div class="' + classe + ' selecionavel' + (marcado ? ' selecionado' : '') + '" data-item="' + esc(t.arquivo) + '">' +
          '<label class="caixa-selecao"><input type="checkbox" data-sel="' + esc(t.arquivo) + '"' + (marcado ? ' checked' : '') +
            ' aria-label="Selecionar arquivo ' + esc(t.arquivo) + '"></label>' +
          '<a class="item-link" href="' + link + '">' + conteudo + '</a></div>';
      }
      if (acoesMotorista) {
        // Só o botão que faz sentido onde o motorista está: no CD → "Deixar no CD"; na loja de destino → "Entregue"
        return '<div class="' + classe + ' com-acao aqui"><a class="item-link" href="' + link + '">' + conteudo + '</a>' +
          '<div class="item-acao">' + seloSituacao(t.status) +
            (acaoAqui === 'NO_CD'
              ? '<button type="button" class="botao-recebi botao-no-cd" data-acao-rapida="NO_CD" data-arquivo="' + esc(t.arquivo) + '">Deixar no CD' + ICONES.armazem + '</button>'
              : '<button type="button" class="botao-recebi botao-entregue" data-acao-rapida="ENTREGUE" data-arquivo="' + esc(t.arquivo) + '">Entregue' + ICONES.certo + '</button>') +
          '</div></div>';
      }
      if (opcoes.coletei && opcoes.coletei[t.arquivo]) {
        return '<div class="' + classe + ' com-acao aqui"><a class="item-link" href="' + link + '">' + conteudo + '</a>' +
          '<div class="item-acao">' + seloSituacao(t.status) + '<button type="button" class="botao-recebi botao-coletei" data-coletei="' + esc(t.arquivo) + '">Coletar' + ICONES.certo + '</button></div></div>';
      }
      if (opcoes.recebi && t.status === 'COM_MOTORISTA') {
        return '<div class="' + classe + ' com-acao"><a class="item-link" href="' + link + '">' + conteudo + '</a>' +
          '<div class="item-acao">' + seloSituacao(t.status) + '<button type="button" class="botao-recebi" data-recebi="' + esc(t.arquivo) + '">Receber' + ICONES.certo + '</button></div></div>';
      }
      return '<a href="' + link + '" class="' + classe + '">' + conteudo + '</a>';
    }).join('') + '</div>';
  }

  /* Seções que podem ser abertas/fechadas. A escolha fica guardada no aparelho. */
  const CHAVE_BLOCOS = 'rastreia_blocos_fechados';

  function blocosFechados() {
    try { return JSON.parse(localStorage.getItem(CHAVE_BLOCOS) || '{}'); } catch (e) { return {}; }
  }

  function chaveBloco(titulo) {
    return normalizar(String(titulo).replace(/\s*\(\d+\)\s*$/, '')).replace(/[^A-Z0-9]+/g, '-');
  }

  function blocoHtml(titulo, conteudo, extra) {
    const chave = chaveBloco(titulo);
    const fechado = blocosFechados()[chave] === true;
    return '<details class="bloco" data-bloco="' + esc(chave) + '"' + (fechado ? '' : ' open') + '>' +
      '<summary class="bloco-titulo"><h3>' + ICONES.seta + esc(titulo) + '</h3>' + (extra || '') + '</summary>' +
      '<div class="bloco-corpo">' + conteudo + '</div></details>';
  }

  /** Liga o "guardar aberto/fechado" nas seções de um elemento. */
  function ativarBlocos(el) {
    el.querySelectorAll('details.bloco').forEach(function (d) {
      d.addEventListener('toggle', function () {
        const fechados = blocosFechados();
        if (d.open) delete fechados[d.dataset.bloco]; else fechados[d.dataset.bloco] = true;
        try { localStorage.setItem(CHAVE_BLOCOS, JSON.stringify(fechados)); } catch (e) { /* ignora */ }
      });
    });
  }

  function botoesBlocosHtml() {
    return '<div class="botoes-blocos"><button type="button" class="link" data-blocos="abrir">Expandir tudo</button>' +
      '<span>·</span><button type="button" class="link" data-blocos="fechar">Recolher tudo</button></div>';
  }

  function ativarBotoesBlocos(el) {
    el.querySelectorAll('[data-blocos]').forEach(function (b) {
      b.onclick = function () {
        const abrir = b.dataset.blocos === 'abrir';
        el.querySelectorAll('details.bloco').forEach(function (d) { d.open = abrir; });
      };
    });
  }

  function numeroHtml(valor, rotulo, classe, icone) {
    return '<div class="cartao indicador ' + (classe || '') + '">' +
      (icone ? '<span class="indicador-icone">' + ICONES[icone] + '</span>' : '') +
      '<span class="valor">' + valor + '</span><span class="rotulo">' + esc(rotulo) + '</span></div>';
  }

  function avisoFaseHtml() {
    return '<div class="mensagem info">Os números passam a aparecer quando o registro das transferências começar (fase 2).</div>';
  }

  /* ---------- Abertura instantânea: últimos números guardados no aparelho ---------- */
  function lerResumoGuardado() {
    try {
      const c = JSON.parse(localStorage.getItem(CHAVE_RESUMO) || 'null');
      return c && c.usuario_id === Estado.usuario.id ? c : null;
    } catch (e) { return null; }
  }

  function guardarResumoNoAparelho(resumo) {
    try { localStorage.setItem(CHAVE_RESUMO, JSON.stringify({ quando: new Date().toISOString(), usuario_id: Estado.usuario.id, resumo: resumo })); } catch (e) { /* ignora */ }
  }

  /** Puxar a tela para baixo (no topo) atualiza. */
  function ativarPuxarParaAtualizar(el, atualizar) {
    let inicio = null;
    let distancia = 0;
    const indicador = document.createElement('div');
    indicador.className = 'puxar-atualizar';
    indicador.innerHTML = '<div class="girando"></div><span>Puxe para atualizar</span>';
    el.prepend(indicador);
    el.addEventListener('touchstart', function (e) {
      inicio = window.scrollY <= 0 && e.touches.length === 1 ? e.touches[0].clientY : null;
      distancia = 0;
    }, { passive: true });
    el.addEventListener('touchmove', function (e) {
      if (inicio === null) return;
      distancia = Math.max(0, e.touches[0].clientY - inicio);
      if (distancia > 10) {
        indicador.style.height = Math.min(70, distancia * 0.5) + 'px';
        indicador.classList.toggle('pronto', distancia > 110);
        indicador.querySelector('span').textContent = distancia > 110 ? 'Solte para atualizar' : 'Puxe para atualizar';
      }
    }, { passive: true });
    el.addEventListener('touchend', function () {
      if (inicio !== null && distancia > 110) atualizar(true);
      inicio = null;
      indicador.style.height = '0';
      indicador.classList.remove('pronto');
    });
  }

  async function paginaInicio(el) {
    const u = Estado.usuario;
    el.innerHTML =
      '<div class="cabecalho-inicio"><div><h2>Olá, ' + esc(u.nome.split(' ')[0]) + '!</h2>' +
      '<p class="descricao">' + esc(PERFIS[u.perfil]) + (u.loja_id ? ' · ' + esc(nomeLoja(u.loja_id)) : ' · Todas as lojas') + '</p></div>' +
      '<button type="button" class="atualizado" data-atualizar title="Atualizar"></button></div>' +
      '<div class="corpo-inicio"></div>';
    const corpo = el.querySelector('.corpo-inicio');
    const info = el.querySelector('.atualizado');
    let ultimo = null;

    const desenhar = function (resumo) {
      ultimo = resumo;
      if (resumo.tipo === 'LOJA') desenharInicioLoja(corpo, resumo, function () { carregar(true); });
      else desenharInicioGeral(corpo, resumo, function () { carregar(true); });
    };

    const guardado = lerResumoGuardado();
    if (guardado) desenhar(guardado.resumo);
    else corpo.innerHTML = carregandoHtml('Buscando seus arquivos...');

    let carregando = false;
    const carregar = async function (manual) {
      if (carregando) return;
      // Com registros ainda indo para o servidor, a atualização automática espera (senão os botões voltariam)
      if (!manual && (Envio.pendentes() || Adiados.pendentes())) return;
      carregando = true;
      info.innerHTML = '<span class="girando mini"></span>Atualizando...';
      try {
        const resumo = await chamar('resumoInicio');
        guardarResumo(resumo);
        guardarResumoNoAparelho(resumo);
        if (document.body.contains(corpo)) desenhar(resumo);
        info.innerHTML = ICONES.atualizar + 'Atualizado às ' + horaCurta(new Date().toISOString());
        if (manual) toast('Atualizado.');
      } catch (erro) {
        const g = lerResumoGuardado();
        if (erro.offline && g) {
          info.innerHTML = ICONES.nuvem + 'Sem internet · dados de ' + horaCurta(g.quando);
        } else if (!ultimo) {
          corpo.innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
          info.innerHTML = '';
        } else {
          info.innerHTML = ICONES.alerta + 'Não atualizou · toque para tentar';
        }
      }
      carregando = false;
    };
    info.onclick = function () { carregar(true); };
    ativarPuxarParaAtualizar(el, carregar);
    carregar(false);
    // Atualiza sozinho SÓ com a tela em uso (aba visível, com internet e alguém mexeu nos últimos 10 min):
    // os números a cada 2 minutos; a rota do motorista a cada 30 segundos (consulta leve);
    // e na hora quando a pessoa volta para a aba ou para o app.
    Estado.timerPagina = setInterval(function () {
      if (telaEmUso()) carregar(false);
    }, 120000);
    vigiarRota(diaIso(new Date()), function () { carregar(false); }, function () { return assinaturaRota(ultimo && ultimo.rota); });
    Estado.aoVoltar = function () { if (navigator.onLine) carregar(false); };
  }

  /* ---------- Cards compactos com a lista abrindo logo abaixo ---------- */
  function cardMiniHtml(c, selecionado) {
    return '<button type="button" class="card-mini ' + c.cor + (selecionado ? ' selecionado' : '') + (c.numero ? '' : ' zerado') + '" data-card="' + c.id + '" aria-expanded="' + (selecionado ? 'true' : 'false') + '">' +
      '<span class="card-mini-icone">' + ICONES[c.icone] + '</span>' +
      '<span class="card-mini-textos"><span class="card-mini-numero">' + c.numero + '</span>' +
      '<span class="card-mini-titulo">' + esc(c.titulo) + '</span></span>' +
      '<span class="card-mini-seta">' + ICONES.seta + '</span></button>';
  }

  /** Grade de cards; o painel com a lista entra logo depois da linha do card aberto. */
  function gradeCardsHtml(cards, escolhido, painelHtml) {
    const colunas = window.innerWidth >= 900 ? 4 : 2;
    const pos = cards.map(function (c) { return c.id; }).indexOf(escolhido);
    const fimDaLinha = pos < 0 ? -1 : Math.min(cards.length - 1, Math.floor(pos / colunas) * colunas + colunas - 1);
    let html = '<div class="cards-mini">';
    cards.forEach(function (c, i) {
      html += cardMiniHtml(c, c.id === escolhido);
      if (i === fimDaLinha) {
        const seta = ((pos % colunas) + 0.5) * 100 / colunas;
        html += '<div class="painel-card ' + cards[pos].cor + (Estado.animarPainel ? ' animar' : '') + '" style="--seta:' + seta + '%">' + painelHtml + '</div>';
        Estado.animarPainel = false;
      }
    });
    return html + '</div>';
  }

  function painelListaHtml(titulo, itens, total, lado, vazio, linkTodos, opcoes) {
    // Todos os itens que vieram do servidor (até 50), numa área com rolagem própria
    const mostrar = itens || [];
    return '<div class="painel-topo"><b>' + esc(titulo) + '</b><span>' + total + '</span></div>' +
      (opcoes && opcoes.avisoAqui ? '<div class="aviso-aqui">' + ICONES.loja + '<span>' + opcoes.avisoAqui + '</span></div>' : '') +
      (opcoes && opcoes.dica ? '<p class="descricao pequena">' + esc(opcoes.dica) + '</p>' : '') +
      '<div class="painel-rolagem">' + listaArquivosHtml(mostrar, lado, vazio, opcoes) + '</div>' +
      (total > mostrar.length ? '<a class="ver-todos" href="' + linkTodos + '">Ver todos (' + total + ') ›</a>' :
        (total ? '<a class="ver-todos discreto" href="' + linkTodos + '">Abrir na lista ›</a>' : ''));
  }

  function lerCardEscolhido(chave, padrao) {
    try {
      const v = localStorage.getItem(chave);
      return v === null ? padrao : (v === 'nenhum' ? '' : v);
    } catch (e) { return padrao; }
  }

  function ligarCards(corpo, chave, aoMudar) {
    corpo.querySelectorAll('[data-card]').forEach(function (b) {
      b.onclick = function () {
        const fechar = b.classList.contains('selecionado');
        try { localStorage.setItem(chave, fechar ? 'nenhum' : b.dataset.card); } catch (e) { /* ignora */ }
        Estado.animarPainel = !fechar;
        aoMudar(fechar ? '' : b.dataset.card);
        if (!fechar) {
          const painel = corpo.querySelector('.painel-card');
          if (painel) {
            const r = painel.getBoundingClientRect();
            if (r.bottom > window.innerHeight - 80) painel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }
      };
    });
  }

  /* ---------- Rota "inteligente": completa quando importa, uma linha quando não ---------- */
  function rotaImportaParaLoja(rota, lojaId) {
    if (!rota || !lojaId || rota.estado === 'CONCLUIDA') return false;
    let importa = false;
    rota.paradas.forEach(function (p, i) {
      if (p.loja_id !== lojaId) return;
      if (!p.passou_em || (rota.estado === 'NA_PARADA' && rota.indice === i)) importa = true;
    });
    return importa;
  }

  function rotaCompactaHtml(rota, opcoes, extra) {
    return '<details class="rota-compacta"><summary>' + ICONES.rota + '<span>Rota de hoje: <b>' + esc(textoEstadoRota(rota)) + '</b>' +
      (extra ? ' · ' + extra : '') + '</span>' + ICONES.seta + '</summary>' + rotaHtml(rota, opcoes) + '</details>';
  }

  function ligarRotaCompacta(corpo, aoMudar) {
    corpo.querySelectorAll('details.rota-compacta').forEach(function (d) {
      d.addEventListener('toggle', function () { if (d.open) ativarRota(d, aoMudar); });
    });
  }

  /** Aviso para o gerente quando a loja dele está na rota de hoje. */
  function avisoRotaGerente(rota, lojaId, aguardandoColeta) {
    if (!rota || !lojaId) return '';
    const indices = [];
    rota.paradas.forEach(function (p, i) { if (p.loja_id === lojaId) indices.push(i); });
    if (!indices.length) return '';
    const idx = indices.filter(function (i) { return !rota.paradas[i].passou_em; })[0];
    const i = idx === undefined ? indices[indices.length - 1] : idx;
    const p = rota.paradas[i];
    const ehChegada = !!p.chegada;
    let texto, classe = 'rota-aviso';
    if (rota.estado === 'NA_PARADA' && rota.indice === i) {
      texto = '<b>O motorista está na sua loja agora!</b>';
      classe += ' agora';
    } else if (rota.estado === 'CONCLUIDA' && ehChegada) {
      texto = 'O motorista voltou para a sua loja às ' + horaCurta(p.passou_em) + '.';
      classe += ' feito';
    } else if (p.passou_em) {
      texto = 'O motorista já passou na sua loja às ' + horaCurta(p.passou_em) + '.';
      classe += ' feito';
    } else if (ehChegada) {
      texto = rota.estado === 'VOLTANDO' ? '<b>O motorista está voltando para a sua loja!</b>' : 'O motorista volta para a sua loja no fim da rota.';
      if (rota.estado !== 'VOLTANDO') classe += ' feito';
    } else {
      const proxima = (rota.estado === 'A_CAMINHO' || rota.estado === 'NA_PARADA') && rota.indice + 1 === i;
      texto = '<b>' + (proxima ? 'O motorista está vindo para a sua loja!' : 'O motorista passa na sua loja hoje!') + '</b> Deixe as transferências prontas.' +
        (aguardandoColeta ? '<br><small>' + aguardandoColeta + ' arquivo(s) separado(s) esperando por ele.</small>' : '');
    }
    return '<div class="' + classe + '">' + ICONES.caminhao + '<div>' + texto + '</div></div>';
  }

  /** Texto curto para a rota resumida do gerente (ex.: "passou aqui às 11:27"). */
  function resumoRotaParaLoja(rota, lojaId) {
    const passou = rota.paradas.filter(function (p) { return p.loja_id === lojaId && p.passou_em; });
    if (passou.length) return 'passou aqui às ' + horaCurta(passou[passou.length - 1].passou_em);
    if (!rota.paradas.some(function (p) { return p.loja_id === lojaId; })) return 'sua loja não está na rota';
    return '';
  }

  /* ---------- "Recebi": marca como entregue direto da lista ---------- */
  function receberArquivo(t, depois) {
    const vol = t.total_volumes > 1 ? ' com ' + t.total_volumes + ' volumes' : '';
    abrirJanela('Confirmar recebimento',
      '<p>O arquivo <b>' + esc(t.arquivo) + '</b>' + esc(vol) + ', de <b>' + esc(nomeLojaCurto(t.origem_id)) + '</b>, chegou na sua loja?</p>' +
      (t.total_volumes > 1 ? '<p class="descricao pequena">Se chegou só parte dos volumes, use "Registrar" para marcar quais chegaram.</p>' : ''),
      {
        textoSalvar: 'Sim, recebi',
        aoSalvar: async function () {
          const dados = {
            arquivo: t.arquivo, status: 'ENTREGUE', recebi: true, forma_registro: window.matchMedia('(pointer: coarse)').matches ? 'MANUAL' : 'WEB',
            id_cliente: novoIdCliente(), data_hora_cliente: new Date().toISOString(),
            origem_id: t.origem_id, destino_id: t.destino_id, total_volumes: t.total_volumes, volumes: []
          };
          // A tela muda na hora; o envio vai para a fila em segundo plano
          const botao = document.querySelector('[data-recebi="' + t.arquivo + '"]');
          const original = botao ? botao.innerHTML : '';
          const marcar = function () { if (botao) { botao.disabled = true; botao.classList.add('feito', 'enviando'); botao.innerHTML = 'Recebido' + ICONES.certo; } };
          const voltar = function () { if (botao) { botao.disabled = false; botao.classList.remove('feito', 'enviando'); botao.innerHTML = original; } };
          marcar();
          toast('Arq. ' + t.arquivo + ' recebido.');
          Envio.registrar(dados, {
            ok: function () { if (botao) botao.classList.remove('enviando'); },
            offline: function (servidor) { if (botao) botao.classList.remove('enviando'); toast((servidor ? 'O servidor não respondeu' : 'Sem internet') + ': recebimento guardado no aparelho. Será enviado sozinho.'); },
            precisaConfirmar: voltar, confirmou: marcar, erro: voltar,
            fimDaFila: function () { if (depois) depois(); }
          });
        }
      });
  }

  /* ---------- Envio em segundo plano ----------
   * O botão muda NA HORA (ex.: "Coletado ✓") e o registro vai para o servidor numa fila,
   * um de cada vez, enquanto a pessoa continua tocando nos próximos. Só se o servidor
   * recusar (ou pedir confirmação) é que a tela avisa e o botão volta.
   */
  const ESPERAS_REENVIO = [3000, 8000, 20000];
  const Envio = (function () {
    let cadeia = Promise.resolve();
    let pendentes = 0;
    const indicador = function () {
      let el = document.getElementById('enviando-fila');
      if (!pendentes) { if (el) el.remove(); return; }
      if (!el) {
        el = document.createElement('div');
        el.id = 'enviando-fila';
        el.className = 'enviando-fila';
        document.body.appendChild(el);
      }
      el.innerHTML = '<span class="girando mini"></span>Enviando ' + pendentes + ' registro' + (pendentes > 1 ? 's' : '') + '...';
    };
    window.addEventListener('beforeunload', function (e) {
      if (pendentes) { e.preventDefault(); e.returnValue = ''; }
    });
    function registrar(d, cb) {
      cb = cb || {};
      pendentes++;
      indicador();
      cadeia = cadeia.then(async function () {
        try {
          // Erro temporário do Google: tenta de novo sozinho (o registro tem id próprio, então nunca duplica)
          let r;
          for (let tentativa = 0; ; tentativa++) {
            try { r = await chamar('registrar', d); break; } catch (e) {
              if (!(e.temporario && !e.sessaoExpirada && navigator.onLine && tentativa < ESPERAS_REENVIO.length)) throw e;
              await new Promise(function (ok) { setTimeout(ok, ESPERAS_REENVIO[tentativa]); });
            }
          }
          if (r.precisaConfirmar) {
            if (cb.precisaConfirmar) cb.precisaConfirmar();
            confirmarAvisos(r.avisos, function () {
              d.confirmar = true;
              if (cb.confirmou) cb.confirmou();
              registrar(d, cb);
            }, cb.cancelou);
          } else if (cb.ok) cb.ok(r);
        } catch (erro) {
          if (erro.offline || erro.temporario) {
            // Sem internet, ou o Google não respondeu nem depois de tentar de novo: guarda no aparelho e envia depois sozinho
            Fila.adicionar(d);
            if (cb.offline) cb.offline(erro.temporario && !erro.offline);
            else toast(erro.temporario ? 'O servidor não respondeu: registro guardado no aparelho. Será enviado sozinho.' : 'Sem internet: registro guardado no aparelho.');
          } else {
            if (!erro.sessaoExpirada) toast('Arq. ' + d.arquivo + ': ' + erro.message, true);
            if (cb.erro) cb.erro(erro);
          }
        } finally {
          pendentes--;
          indicador();
          if (!pendentes && cb.fimDaFila) cb.fimDaFila();
        }
      });
    }
    return { registrar: registrar, pendentes: function () { return pendentes; } };
  })();

  /** Motorista toca em "Coletar": registra "Com motorista" com todos os volumes, sem janela. */
  function coletarArquivo(t, botao, depois, aoVoltar) { return registrarRapido(t, 'COM_MOTORISTA', botao, 'Coletado', depois, aoVoltar); }

  /** Um toque registra a situação (Com motorista, No CD, Entregue) com todos os volumes, sem janela.
   *  A tela muda na hora; o envio acontece em segundo plano (Envio). */
  function registrarRapido(t, status, botao, textoFeito, depois, aoVoltar, extra) {
    extra = extra || {};
    const cds = lojasOrdenadas(function (l) { return l.tipo === 'CD' && l.ativo; });
    const d = {
      arquivo: t.arquivo, status: status, cd_id: status === 'NO_CD' && cds.length ? cds[0].id : '', forma_registro: window.matchMedia('(pointer: coarse)').matches ? 'MANUAL' : 'WEB',
      id_cliente: novoIdCliente(), data_hora_cliente: new Date().toISOString(),
      origem_id: t.origem_id, destino_id: t.destino_id, total_volumes: t.total_volumes, volumes: [],
      observacao: extra.observacao || ''
    };
    const original = botao.innerHTML;
    const marcar = function () {
      botao.disabled = true;
      botao.classList.add('feito', 'enviando');
      botao.innerHTML = textoFeito + ICONES.certo;
    };
    const voltar = function () {
      botao.disabled = false;
      botao.classList.remove('feito', 'enviando');
      botao.innerHTML = original;
      if (aoVoltar) aoVoltar();
    };
    const enviar = function () {
      if (depois) depois();
      Envio.registrar(d, {
        ok: function () { botao.classList.remove('enviando'); },
        offline: function (servidor) { botao.classList.remove('enviando'); botao.innerHTML = 'Guardado' + ICONES.certo; toast((servidor ? 'O servidor não respondeu' : 'Sem internet') + ': arq. ' + t.arquivo + ' guardado no aparelho. Será enviado sozinho.'); },
        precisaConfirmar: voltar,
        confirmou: marcar,
        erro: voltar
      });
    };
    marcar();
    if (extra.adiar) {
      // Só envia depois do tempo do "Desfazer"; se tocar em Desfazer, nada é gravado
      Adiados.agendar(d, extra.adiar, 'Arq. ' + t.arquivo + ' ' + textoFeito.toLowerCase(), enviar, voltar);
    } else {
      enviar();
    }
  }

  /* ---------- Registros com "Desfazer" (o envio espera alguns segundos) ----------
   * Se a pessoa fechar o app antes do tempo, o registro vai para a fila do aparelho
   * e é enviado na próxima abertura. Nada se perde.
   */
  const Adiados = (function () {
    const lista = {};
    let seq = 0;
    function agendar(d, ms, texto, enviar, desfazer) {
      const id = ++seq;
      const aviso = document.createElement('div');
      aviso.className = 'aviso-desfazer';
      let resta = Math.round(ms / 1000);
      aviso.innerHTML = '<span class="contagem">' + resta + '</span><span class="texto">' + esc(texto) + '</span><button type="button">Desfazer</button>';
      let caixa = document.getElementById('avisos-desfazer');
      if (!caixa) { caixa = document.createElement('div'); caixa.id = 'avisos-desfazer'; document.body.appendChild(caixa); }
      // Com a gaveta aberta, o aviso fica no rodapé dela (sem cobrir os arquivos)
      const gavetaAberta = document.querySelector('.gaveta-fundo .gaveta');
      if (gavetaAberta && caixa.parentNode !== gavetaAberta) gavetaAberta.appendChild(caixa);
      caixa.appendChild(aviso);
      const relogio = setInterval(function () { resta--; aviso.querySelector('.contagem').textContent = Math.max(resta, 0); }, 1000);
      const fim = function () { clearInterval(relogio); clearTimeout(item.timer); aviso.remove(); delete lista[id]; };
      const item = { d: d, timer: setTimeout(function () { fim(); enviar(); }, ms) };
      lista[id] = item;
      aviso.querySelector('button').onclick = function () { fim(); desfazer(); toast(texto.replace(/ (coletado|entregue)$/, '') + ': desfeito.'); };
    }
    // Fechou o app / trocou de página antes do tempo: guarda os registros na fila do aparelho
    window.addEventListener('pagehide', function () {
      Object.keys(lista).forEach(function (id) { clearTimeout(lista[id].timer); Fila.adicionar(lista[id].d); delete lista[id]; });
    });
    return { agendar: agendar, pendentes: function () { return Object.keys(lista).length; } };
  })();

  /* ---------- Gaveta da loja (toca na linha da tabela "Onde o motorista precisa passar") ----------
   * Duas abas: Coletar (separados na loja) e Entregar (no carro, para esta loja).
   * No CD: Coletar (no CD) e Deixar no CD (no carro). O motorista tem os botões em qualquer loja;
   * administrador e CEO só consultam.
   */
  /**
   * Organograma da gaveta da loja.
   * modo 'coletar' (v3.9): a loja é a origem e, ao lado, cada destino com a quantidade de arquivos.
   * modo 'entregar' (v3.11): invertido. Cada origem com uma linha até a loja, que é o destino.
   */
  function organogramaHtml(centroId, itens, modo) {
    const entregar = modo === 'entregar';
    const campo = entregar ? 'origem_id' : 'destino_id';
    const grupos = {};
    itens.forEach(function (t) {
      const g = grupos[t[campo]] || (grupos[t[campo]] = { id: t[campo], qtd: 0, atrasados: 0, carro: 0, cd: 0, origem: 0 });
      g.qtd++;
      if (t.atrasado) g.atrasados++;
      if (t.status === 'COM_MOTORISTA') g.carro++; else if (t.status === 'NO_CD') g.cd++; else if (t.status === 'SEPARADA') g.origem++;
    });
    const lista = Object.keys(grupos).map(function (k) { return grupos[k]; }).sort(function (a, b) {
      return nomeLojaCurto(a.id).localeCompare(nomeLojaCurto(b.id), 'pt-BR', { numeric: true });
    });
    const atrasados = itens.filter(function (t) { return t.atrasado; }).length;
    const plural = function (n, um, varios) { return n + ' ' + (n === 1 ? um : varios); };
    const centroLoja = lojaPorId(centroId);
    const centro = '<div class="orga-origem"><span class="orga-rotulo">' + (entregar ? 'DESTINO' : (centroLoja && centroLoja.tipo === 'CD' ? 'NO CD' : 'ORIGEM')) + '</span>' +
      '<b>' + esc(nomeLojaCurto(centroId)) + '</b>' +
      '<span class="orga-total">' + itens.length + (entregar ? ' para entregar aqui' : ' aguardando coleta') + '</span>' +
      (atrasados ? '<span class="texto-atraso">' + plural(atrasados, 'atrasado', 'atrasados') + '</span>' : '') + '</div>';
    const ramos = '<div class="orga-ramos">' + lista.map(function (g) {
      const qtd = plural(g.qtd, 'arquivo', 'arquivos');
      // na aba Entregar, onde estão os arquivos de cada origem
      const onde = entregar ? [g.carro ? g.carro + ' no carro' : '', g.cd ? g.cd + ' no CD' : '', g.origem ? g.origem + ' na origem' : ''].filter(Boolean).join(' · ') : '';
      const linha = '<span class="orga-linha" aria-hidden="true"><span class="orga-qtd">' + qtd + '</span></span>';
      const cartao = '<span class="orga-cartao"><span class="orga-destino"><b>' + esc(nomeLojaCurto(g.id)) + '</b>' +
          (g.atrasados ? '<span class="texto-atraso">' + plural(g.atrasados, 'atrasado', 'atrasados') + '</span>' : '<span class="orga-em-dia">Em dia</span>') +
          (onde ? '<span class="orga-onde">' + esc(onde) + '</span>' : '') + '</span>' +
        '<span class="orga-qtd-cel">' + g.qtd + ' arq. ›</span><span class="orga-ver">Ver lista ›</span></span>';
      return '<button type="button" class="orga-ramo" data-orga-sel="' + esc(g.id) + '" aria-label="' + esc(nomeLojaCurto(g.id)) + ': ' + qtd + '. Ver lista">' +
        (entregar ? cartao + linha : linha + cartao) + '</button>';
    }).join('') + '</div>';
    return '<div class="orga' + (entregar ? ' invertido' : '') + '">' + (entregar ? ramos + centro : centro + ramos) + '</div>' +
      '<div class="orga-rodape">Total: <b>' + plural(itens.length, 'arquivo', 'arquivos') + '</b> ' + (entregar ? 'de' : 'para') + ' <b>' +
        plural(lista.length, entregar ? 'origem' : 'destino', entregar ? 'origens' : 'destinos') + '</b></div>';
  }

  function abrirGavetaLoja(lojaId, r, aoRegistrar) {
    const u = Estado.usuario;
    const loja = lojaPorId(lojaId);
    if (!loja) return;
    const ehCd = loja.tipo === 'CD';
    const podeAgir = u.perfil === 'MOTORISTA';
    const naParada = !!(r.rota && r.rota.estado === 'NA_PARADA' && r.rota.data === diaIso(new Date()) && r.rota.paradas[r.rota.indice].loja_id === lojaId);
    const doCd = function (t) { return t.status === 'NO_CD' && (!t.local_atual_id || t.local_atual_id === lojaId); };
    const filtroColetar = ehCd ? doCd : function (t) { return t.status === 'SEPARADA' && t.origem_id === lojaId; };
    // v3.10.1: na loja, "Entregar" mostra tudo o que ainda precisa chegar nela (igual à coluna da tabela):
    // no carro (com botão Entregue), no CD e ainda na loja de origem. No CD continua só o que está no carro.
    const filtroEntregar = ehCd ? function (t) { return t.status === 'COM_MOTORISTA'; } : function (t) { return t.destino_id === lojaId && ['SEPARADA', 'COM_MOTORISTA', 'NO_CD'].indexOf(t.status) >= 0; };
    const ORDEM_ENTREGA = { COM_MOTORISTA: 0, NO_CD: 1, SEPARADA: 2 };
    const ordenarEntrega = function (lista) { return lista.slice().sort(function (a, b) { return (ORDEM_ENTREGA[a.status] || 0) - (ORDEM_ENTREGA[b.status] || 0) || (b.dias || 0) - (a.dias || 0); }); };
    const unicos = function (lista) { const vistos = {}; return lista.filter(function (t) { if (vistos[t.arquivo]) return false; vistos[t.arquivo] = true; return true; }); };
    // Mostra na hora com os dados da tela inicial; depois confirma com o servidor (lista completa)
    const dados = {
      coletar: unicos((ehCd ? r.lista_cd : r.lista_coleta || []).filter(filtroColetar)),
      entregar: ordenarEntrega(unicos((r.lista_motorista || []).concat(ehCd ? [] : (r.lista_cd || []).concat(r.lista_coleta || [])).filter(filtroEntregar)))
    };
    const feitos = {};
    let aba = dados.coletar.length || !dados.entregar.length ? 'coletar' : 'entregar';
    let selecionada = ''; // v3.9/v3.11: as abas abrem no organograma; tocar numa loja mostra só os arquivos dela

    document.querySelectorAll('.gaveta-fundo').forEach(function (g) { g.remove(); });
    const fundo = document.createElement('div');
    fundo.className = 'gaveta-fundo';
    fundo.innerHTML = '<div class="gaveta" role="dialog" aria-modal="true" aria-label="' + esc(loja.nome) + '">' +
      '<div class="gaveta-puxador" aria-hidden="true"></div>' +
      '<div class="gaveta-topo"><div><b>' + esc(nomeLojaCurto(lojaId)) + '</b><div class="descricao pequena">' +
        esc([loja.cidade, loja.gerente ? 'Gerente ' + loja.gerente : ''].filter(Boolean).join(' · ')) + '</div></div>' +
        '<button type="button" class="botao-icone" data-fechar-gaveta aria-label="Fechar">' + ICONES.fechar + '</button></div>' +
      '<div class="gaveta-abas"></div><div class="gaveta-lista"></div></div>';
    document.body.appendChild(fundo);
    document.body.classList.add('sem-rolagem');
    const gaveta = fundo.querySelector('.gaveta');
    requestAnimationFrame(function () { fundo.classList.add('aberta'); });

    const fechar = function () {
      // avisos de "Desfazer" ainda contando voltam para a tela principal
      const avisos = fundo.querySelector('#avisos-desfazer');
      if (avisos) document.body.appendChild(avisos);
      fundo.classList.remove('aberta');
      document.body.classList.remove('sem-rolagem');
      setTimeout(function () { fundo.remove(); }, 200);
      document.removeEventListener('keydown', teclaEsc);
    };
    const teclaEsc = function (e) { if (e.key === 'Escape') fechar(); };
    document.addEventListener('keydown', teclaEsc);
    fundo.addEventListener('mousedown', function (e) { if (e.target === fundo) fechar(); });
    fundo.querySelector('[data-fechar-gaveta]').onclick = fechar;
    // Arrastar o puxador para baixo fecha
    let inicioY = null;
    const puxador = fundo.querySelector('.gaveta-puxador');
    [puxador, fundo.querySelector('.gaveta-topo')].forEach(function (alvo) {
      alvo.addEventListener('touchstart', function (e) { inicioY = e.touches[0].clientY; }, { passive: true });
      alvo.addEventListener('touchmove', function (e) {
        if (inicioY === null) return;
        const dy = Math.max(0, e.touches[0].clientY - inicioY);
        gaveta.style.transform = 'translateY(' + dy + 'px)';
      }, { passive: true });
      alvo.addEventListener('touchend', function (e) {
        if (inicioY === null) return;
        const dy = e.changedTouches[0].clientY - inicioY;
        inicioY = null;
        gaveta.style.transform = '';
        if (dy > 90) fechar();
      });
    });

    const nomes = ehCd ? { coletar: '↑ Coletar', entregar: '↓ Deixar no CD' } : { coletar: '↑ Coletar', entregar: '↓ Entregar' };
    const desenhar = function () {
      fundo.querySelector('.gaveta-abas').innerHTML = ['coletar', 'entregar'].map(function (a) {
        return '<button type="button" class="gaveta-aba ' + a + (aba === a ? ' ativa' : '') + '" data-aba="' + a + '">' + nomes[a] + ' (' + dados[a].length + ')</button>';
      }).join('');
      fundo.querySelectorAll('[data-aba]').forEach(function (b) { b.onclick = function () { aba = b.dataset.aba; selecionada = ''; desenhar(); }; });
      const todos = dados[aba];
      const comOrga = aba === 'coletar' || !ehCd; // no CD, "Deixar no CD" continua em lista
      const mostrarOrga = comOrga && !selecionada && todos.length > 0;
      const campoSel = aba === 'coletar' ? 'destino_id' : 'origem_id';
      gaveta.classList.toggle('larga', mostrarOrga);
      const itens = comOrga && selecionada ? todos.filter(function (t) { return t[campoSel] === selecionada; }) : todos;
      const acao = aba === 'coletar' ? 'COM_MOTORISTA' : (ehCd ? 'NO_CD' : 'ENTREGUE');
      const rotulo = aba === 'coletar' ? 'Coletar' : (ehCd ? 'Deixar no CD' : 'Entregue');
      const feito = aba === 'coletar' ? 'Coletado' : (ehCd ? 'No CD' : 'Entregue');
      const lista = fundo.querySelector('.gaveta-lista');
      const acionaveis = aba === 'entregar' && !ehCd ? itens.filter(function (t) { return t.status === 'COM_MOTORISTA'; }) : itens;
      const avisoParada = podeAgir && !naParada && acionaveis.length ? '<div class="mensagem info pequena">' + ICONES.info + ' ' + esc(nomeLojaCurto(lojaId)) + ' não é a parada atual da rota. O registro fica marcado como "fora da parada".</div>' : '';
      if (mostrarOrga) {
        lista.innerHTML = avisoParada + organogramaHtml(lojaId, todos, aba);
        lista.querySelectorAll('[data-orga-sel]').forEach(function (b) {
          b.onclick = function () { selecionada = b.dataset.orgaSel; desenhar(); lista.scrollTop = 0; };
        });
        return;
      }
      let topoDestino = '';
      if (comOrga && selecionada) {
        const de = aba === 'coletar' ? lojaId : selecionada;
        const para = aba === 'coletar' ? selecionada : lojaId;
        const atr = itens.filter(function (t) { return t.atrasado; }).length;
        const vols = itens.reduce(function (a, t) { return a + (Number(t.total_volumes) || 1); }, 0);
        topoDestino = '<button type="button" class="orga-voltar" data-orga-voltar>← ' + (aba === 'coletar' ? 'Todos os destinos' : 'Todas as origens') + '</button>' +
          '<div class="orga-trecho"><b>' + esc(nomeLojaCurto(de)) + ' <span class="orga-trecho-seta">→</span> ' + esc(nomeLojaCurto(para)) + '</b>' +
          '<div class="descricao pequena">' + itens.length + ' arquivo' + (itens.length !== 1 ? 's' : '') + ' · ' + vols + ' volume' + (vols !== 1 ? 's' : '') +
          (atr ? ' · <span class="texto-atraso">' + atr + ' atrasado' + (atr > 1 ? 's' : '') + '</span>' : '') + '</div></div>';
      }
      lista.innerHTML = topoDestino + avisoParada +
        (itens.length ? itens.map(function (t, n) {
          // v3.10.1: na aba Entregar da loja, um título antes de cada grupo (no carro, no CD, na origem)
          const grupoEntrega = aba === 'entregar' && !ehCd;
          const TITULOS = { COM_MOTORISTA: 'No carro do motorista', NO_CD: 'No CD', SEPARADA: 'Ainda na loja de origem' };
          const qtdGrupo = grupoEntrega ? itens.filter(function (x) { return x.status === t.status; }).length : 0;
          const titulo = grupoEntrega && (n === 0 || itens[n - 1].status !== t.status)
            ? '<div class="gaveta-grupo">' + esc(TITULOS[t.status] || t.status) + ' (' + qtdGrupo + ')' +
              (t.status !== 'COM_MOTORISTA' ? '<span>o motorista ainda precisa ' + (t.status === 'NO_CD' ? 'pegar no CD' : 'coletar na origem') + '</span>' : '') + '</div>'
            : '';
          const outra = aba === 'coletar' ? 'Para <b>' + esc(nomeLojaCurto(t.destino_id)) + '</b>' : 'De <b>' + esc(nomeLojaCurto(t.origem_id)) + '</b>' + (ehCd ? ' → ' + esc(nomeLojaCurto(t.destino_id)) : '');
          const vol = Number(t.total_volumes) || 1;
          const chips = [];
          if (t.vendedor_nome) chips.push('<span class="selo vendedor">' + ICONES.pessoa + esc(t.vendedor_nome) + '</span>');
          if (t.volumes_pendentes > 0) chips.push('<span class="selo erro">' + t.volumes_pendentes + ' volume(s) faltando</span>');
          if (t.ocorrencia) chips.push('<span class="selo erro">Ocorrência</span>');
          if (t.atrasado) chips.push('<span class="selo aviso">Atrasado</span>');
          const podeAqui = !(grupoEntrega && t.status !== 'COM_MOTORISTA');
          const botao = podeAgir && podeAqui
            ? (feitos[t.arquivo]
              ? '<button type="button" class="botao-recebi feito" disabled>' + feitos[t.arquivo] + ICONES.certo + '</button>'
              : '<button type="button" class="botao-recebi ' + (aba === 'coletar' ? 'botao-coletei' : (ehCd ? 'botao-no-cd' : 'botao-entregue')) + '" data-gaveta-acao="' + esc(t.arquivo) + '">' + rotulo + (ehCd && aba === 'entregar' ? ICONES.armazem : ICONES.certo) + '</button>')
            : '';
          return titulo + '<div class="gaveta-item"><div class="item-topo"><span class="numero-arquivo">Arq. ' + esc(t.arquivo) + '</span><span class="item-tempo">' + esc(tempoTexto(t.dias)) + '</span></div>' +
            '<div class="item-rota">' + outra + ' · ' + vol + (vol > 1 ? ' volumes' : ' volume') + '</div>' +
            (chips.length ? '<div class="lista-chips">' + chips.join('') + '</div>' : '') +
            (botao ? '<div class="gaveta-acao">' + botao + '</div>' : '') + '</div>';
        }).join('') : '<div class="vazio">' + (aba === 'coletar' ? 'Nada para coletar aqui.' : (ehCd ? 'Nenhum arquivo no carro.' : 'Nenhum arquivo para entregar aqui.')) + '</div>');
      const voltar = lista.querySelector('[data-orga-voltar]');
      if (voltar) voltar.onclick = function () { selecionada = ''; desenhar(); lista.scrollTop = 0; };
      lista.querySelectorAll('[data-gaveta-acao]').forEach(function (b) {
        b.onclick = function () {
          const t = itens.filter(function (x) { return x.arquivo === b.dataset.gavetaAcao; })[0];
          if (!t) return;
          registrarRapido(t, acao, b, feito, function () {
            feitos[t.arquivo] = feito;
            (Estado.coletados = Estado.coletados || {})[t.arquivo] = true;
            if (aoRegistrar) aoRegistrar();
          }, function () {
            delete feitos[t.arquivo];
            if (Estado.coletados) delete Estado.coletados[t.arquivo];
          }, {
            adiar: acao === 'ENTREGUE' ? 12000 : 8000,
            observacao: naParada ? '' : 'Registrado fora da parada da rota.'
          });
          feitos[t.arquivo] = feito; // durante o "Desfazer" o botão continua marcado ao trocar de aba
        };
      });
    };
    desenhar();

    // Lista completa do servidor (a tela inicial traz no máximo 50 de cada)
    Promise.all([
      chamar('listarTransferencias', ehCd ? { situacao: 'NO_CD' } : { origem_id: lojaId, situacao: 'SEPARADA' }),
      chamar('listarTransferencias', ehCd ? { situacao: 'COM_MOTORISTA' } : { destino_id: lojaId, situacao: 'ABERTOS' })
    ]).then(function (res) {
      if (!document.body.contains(fundo)) return;
      dados.coletar = unicos(res[0].itens.filter(filtroColetar));
      dados.entregar = ordenarEntrega(unicos(res[1].itens.filter(filtroEntregar)));
      desenhar();
    }).catch(function () { /* fica com os dados da tela inicial */ });
  }

  /* ---------- Tela inicial do gerente/estoquista ---------- */
  function desenharInicioLoja(corpo, r, atualizar) {
    const rec = r.recebendo;
    const env = r.enviando;
    const loja = r.loja_id;
    const totalVend = rec.vendedores_total !== undefined ? rec.vendedores_total : rec.vendedores.length;
    const cards = [
      { id: 'para-voce', titulo: 'Arquivos para você', numero: rec.total, icone: 'caixa', cor: 'c-indigo',
        lista: rec.lista, lado: 'origem', vazio: 'Nenhum arquivo a caminho da sua loja.', link: '#/transferencias?destino_id=' + loja + '&situacao=ABERTOS',
        dica: [rec.com_motorista ? rec.com_motorista + ' com o motorista' : '', rec.no_cd ? rec.no_cd + ' no CD' : '', rec.na_origem ? rec.na_origem + ' ainda na origem' : ''].filter(Boolean).join(' · '),
        recebi: true },
      { id: 'vendedores', titulo: 'Encomendas de vendedores', numero: totalVend, icone: 'pessoa', cor: 'c-rosa',
        lista: rec.vendedores, lado: 'origem', vazio: 'Nenhuma encomenda de vendedor chegando.', link: '#/transferencias?destino_id=' + loja + '&situacao=COM_VENDEDOR',
        dica: 'Avise o vendedor quando a mercadoria chegar.', recebi: true },
      { id: 'coleta', titulo: 'Aguardando coleta', numero: env.aguardando_coleta, icone: 'caixa', cor: 'c-laranja',
        lista: env.lista_coleta, lado: 'destino', vazio: 'Nenhum arquivo esperando o motorista.', link: '#/transferencias?origem_id=' + loja + '&situacao=SEPARADA',
        dica: 'Separados na sua loja, esperando o motorista.' },
      { id: 'enviando', titulo: 'Sua loja enviando', numero: env.a_caminho, icone: 'caminhao', cor: 'c-azul',
        lista: env.lista_caminho, lado: 'destino', vazio: 'Nenhum arquivo da sua loja a caminho.', link: '#/transferencias?origem_id=' + loja + '&situacao=EM_TRANSITO',
        dica: 'Já saíram da sua loja e ainda não chegaram. ' + env.entregues_7_dias + ' entregue(s) nos últimos 7 dias.' }
    ];
    let escolhido = lerCardEscolhido('rastreia_card_inicio', rec.total ? 'para-voce' : '');

    const desenhar = function () {
      const c = cards.filter(function (x) { return x.id === escolhido; })[0];
      const painel = c ? painelListaHtml(c.titulo, c.lista, c.numero, c.lado, c.vazio, c.link, { dica: c.dica, recebi: c.recebi }) : '';
      const importa = rotaImportaParaLoja(r.rota, loja);
      corpo.innerHTML =
        (importa ? rotaHtml(r.rota, { destaque: loja, aviso: avisoRotaGerente(r.rota, loja, env.aguardando_coleta) }) : '') +
        gradeCardsHtml(cards, escolhido, painel) +
        (r.atencao.length ? blocoHtml('Precisam de atenção (' + r.atencao.length + ')',
          '<p class="descricao pequena">Atrasados (mais de ' + r.dias_alerta_pendente + ' dias parados, ou ' + r.dias_alerta_cd + ' no CD), com volume faltando ou com ocorrência.</p>' +
          listaArquivosHtml(r.atencao, 'ambos'), '<span class="selo erro">' + ICONES.alerta + 'Atenção</span>') : '') +
        (!importa && r.rota ? rotaCompactaHtml(r.rota, { destaque: loja }, resumoRotaParaLoja(r.rota, loja)) : '');
      ativarBlocos(corpo);
      ativarRota(corpo);
      ligarRotaCompacta(corpo);
      ligarCards(corpo, 'rastreia_card_inicio', function (novo) { escolhido = novo; desenhar(); });
      corpo.querySelectorAll('[data-recebi]').forEach(function (b) {
        b.onclick = function () {
          const t = (c ? c.lista : []).filter(function (x) { return x.arquivo === b.dataset.recebi; })[0];
          if (t) receberArquivo(t, atualizar);
        };
      });
    };
    desenhar();
    if (corpo._aoRedimensionar) window.removeEventListener('resize', corpo._aoRedimensionar);
    let colunas = window.innerWidth >= 900 ? 4 : 2;
    corpo._aoRedimensionar = function () {
      const agora = window.innerWidth >= 900 ? 4 : 2;
      if (agora !== colunas && document.body.contains(corpo)) { colunas = agora; desenhar(); }
    };
    window.addEventListener('resize', corpo._aoRedimensionar);
  }

  /* ---------- Tela inicial do administrador, CEO e motorista ---------- */
  function desenharInicioGeral(corpo, r, atualizar) {
    const u = Estado.usuario;
    // Dados novos do servidor: esquece os "Coletado" marcados nesta tela. Se o arquivo voltou
    // para o CD (ex.: não coube no carro), ele aparece de novo com o botão "Coletar".
    Estado.coletados = {};
    const podeMontar = u.perfil === 'ADM' || u.perfil === 'CEO';
    const podeMarcar = ['MOTORISTA', 'ADM', 'CEO'].indexOf(u.perfil) >= 0;
    const cards = [
      { id: 'coleta', titulo: 'Aguardando coleta', numero: r.aguardando_coleta, icone: 'caixa', cor: 'c-laranja',
        lista: r.lista_coleta || [], vazio: 'Nenhum arquivo esperando o motorista nas lojas.', link: '#/transferencias?situacao=SEPARADA' },
      { id: 'vendedores', titulo: 'Encomendas de vendedores', numero: r.vendedores_total || 0, icone: 'pessoa', cor: 'c-rosa',
        lista: r.lista_vendedores || [], vazio: 'Nenhuma encomenda de vendedor em aberto.', link: '#/transferencias?situacao=COM_VENDEDOR',
        dica: 'Pedidas por vendedores e ainda não entregues.' },
      { id: 'cd', titulo: 'No CD', numero: r.no_cd, icone: 'armazem', cor: 'c-marrom',
        lista: r.lista_cd || [], vazio: 'Nada parado no CD.', link: '#/transferencias?situacao=NO_CD' },
      { id: 'motorista', titulo: 'Com motorista', numero: r.com_motorista, icone: 'caminhao', cor: 'c-azul',
        lista: r.lista_motorista || [], vazio: 'Nenhum arquivo em trânsito.', link: '#/transferencias?situacao=COM_MOTORISTA',
        dica: r.entregues_hoje + ' entregue(s) hoje.' }
    ];
    let escolhido = lerCardEscolhido('rastreia_card_geral', r.aguardando_coleta ? 'coleta' : '');

    // Posição de cada loja na rota de hoje (1ª, 2ª...) e se o motorista já passou
    const naRota = {};
    if (r.rota) r.rota.paradas.forEach(function (p, i) {
      if (p.chegada || naRota[p.loja_id]) return;
      naRota[p.loja_id] = { ordem: i + 1, passou: !!p.passou_em };
    });
    const lojas = (r.lojas || []).filter(function (l) { return lojaPorId(l.loja_id); });
    const temMovimento = function (l) { return !!(l.retirar || l.entregar); };
    // Modo "escolher lojas da rota": fica guardado para a atualização automática não desfazer
    const m = Estado.montarRota || (Estado.montarRota = { ativo: false, marcadas: {} });

    // Motorista parado numa loja ou no CD: os arquivos para coletar ali ganham o botão "Coletei".
    // Recalculado a cada desenho, porque a rota muda quando ele toca em "Cheguei na...".
    cards.forEach(function (c) { c.listaOriginal = c.lista; });
    const prepararColeta = function () {
      cards.forEach(function (c) { c.lista = c.listaOriginal; c.coletei = null; c.avisoAqui = ''; c.acoes = null; });
      const localAqui = u.perfil === 'MOTORISTA' && r.rota && r.rota.estado === 'NA_PARADA' && r.rota.data === diaIso(new Date())
        ? r.rota.paradas[r.rota.indice].loja_id : '';
      const lojaAqui = localAqui ? lojaPorId(localAqui) : null;
      if (!lojaAqui) return;
      const ehCd = lojaAqui.tipo === 'CD';
      const feitos = Estado.coletados || {};
      const nomeAqui = (ehCd ? 'no ' : 'na ') + '<b>' + esc(nomeLojaCurto(localAqui)) + '</b>';
      let abrir = '';

      // Card "Com motorista": no CD, "Deixar no CD" em todos; na loja, "Entregue" só nos que são para esta loja
      const cardMot = cards.filter(function (c) { return c.id === 'motorista'; })[0];
      const entregaAqui = function (t) { return !feitos[t.arquivo] && t.status === 'COM_MOTORISTA' && (ehCd || t.destino_id === localAqui); };
      const paraDeixar = cardMot.lista.filter(entregaAqui);
      if (paraDeixar.length) {
        cardMot.lista = paraDeixar.concat(cardMot.lista.filter(function (t) { return !entregaAqui(t); }));
        cardMot.acoes = {};
        paraDeixar.forEach(function (t) { cardMot.acoes[t.arquivo] = ehCd ? 'NO_CD' : 'ENTREGUE'; });
        cardMot.avisoAqui = 'Você está ' + nomeAqui + ': ' + paraDeixar.length + ' arquivo' + (paraDeixar.length > 1 ? 's' : '') +
          (ehCd ? ' no carro. Toque em <b>Deixar no CD</b> nos que vão ficar aqui.' : ' para entregar aqui. Toque em <b>Entregue</b> em cada um.');
        abrir = 'motorista';
      }
      const card = cards.filter(function (c) { return c.id === (ehCd ? 'cd' : 'coleta'); })[0];
      const daqui = function (t) { return !feitos[t.arquivo] && (ehCd ? t.status === 'NO_CD' && (!t.local_atual_id || t.local_atual_id === localAqui) : t.origem_id === localAqui); };
      const aqui = card.lista.filter(daqui);
      if (aqui.length) {
        card.lista = aqui.concat(card.lista.filter(function (t) { return !daqui(t); }));
        card.coletei = {};
        aqui.forEach(function (t) { card.coletei[t.arquivo] = true; });
        card.avisoAqui = 'Você está ' + nomeAqui + ': ' + aqui.length +
          ' arquivo' + (aqui.length > 1 ? 's' : '') + ' para coletar aqui. Toque em <b>Coletar</b> em cada um.';
        if (!abrir) abrir = card.id;
        // Tem as duas coisas: cada aviso lembra da outra
        if (cardMot.acoes) {
          cardMot.avisoAqui += ' Depois, veja <b>' + (ehCd ? 'No CD' : 'Aguardando coleta') + '</b>: ' + aqui.length + ' para coletar.';
          card.avisoAqui += ' Veja também <b>Com motorista</b>: ' + paraDeixar.length + (ehCd ? ' no carro.' : ' para entregar.');
        }
      }
      // Ao chegar numa parada, abre o card certo sozinho (primeiro entregar, depois coletar)
      if (abrir && Estado.paradaAberta !== localAqui + r.rota.ultima_hora) {
        Estado.paradaAberta = localAqui + r.rota.ultima_hora;
        escolhido = abrir;
        try { localStorage.setItem('rastreia_card_geral', abrir); } catch (e) { /* ignora */ } // continua aberto depois de atualizar
        Estado.animarPainel = true;
      }
    };

    const tabelaHtml = function () {
      const cds = lojas.filter(function (l) { return lojaPorId(l.loja_id).tipo === 'CD'; });
      const comuns = lojas.filter(function (l) { return lojaPorId(l.loja_id).tipo !== 'CD'; });
      const total = comuns.reduce(function (a, l) { return { retirar: a.retirar + l.retirar, entregar: a.entregar + l.entregar }; }, { retirar: 0, entregar: 0 });
      const marca = function (l) {
        return m.ativo ? '<input type="checkbox" class="marca-loja" data-loja-rota="' + esc(l.loja_id) + '"' + (m.marcadas[l.loja_id] ? ' checked' : '') + ' aria-label="Incluir na rota">' : '';
      };
      const foraDaRota = function (l) { return !m.ativo && r.rota && temMovimento(l) && !naRota[l.loja_id]; };
      const num = function (n, tipo) { return '<span class="qtd ' + tipo + (n ? ' tem' : '') + '">' + n + '</span>'; };

      const faixaCd = cds.map(function (l) {
        const loja = lojaPorId(l.loja_id);
        return '<div class="faixa-cd' + (l.retirar ? ' tem' : '') + (foraDaRota(l) ? ' fora' : '') + '" data-linha-loja="' + esc(l.loja_id) + '">' + marca(l) + ICONES.armazem +
          '<span>' + esc(loja.nome) + ': <b>' + l.retirar + '</b> para coletar' + (l.retirar && l.retirar === 1 ? '' : '') + '</span>' +
          (foraDaRota(l) ? '<span class="selo-fora">fora da rota</span>' : '') +
          (l.atrasados ? '<span class="texto-atraso">' + l.atrasados + ' atrasado' + (l.atrasados > 1 ? 's' : '') + '</span>' : '') + '</div>';
      }).join('');

      // Com rota no dia: dois grupos — "Na rota de hoje" (na ordem da rota) e "Fora da rota" (com movimento).
      const agrupar = !m.ativo && !!r.rota;
      const daRota = agrupar ? comuns.filter(function (l) { return naRota[l.loja_id]; })
        .sort(function (a, b) { return naRota[a.loja_id].ordem - naRota[b.loja_id].ordem; }) : [];
      const fora = agrupar ? comuns.filter(function (l) { return !naRota[l.loja_id] && temMovimento(l); }) : [];
      const visiveis = m.ativo ? comuns : agrupar ? [] : comuns.filter(temMovimento);
      const semMov = m.ativo ? [] : comuns.filter(function (l) { return !temMovimento(l) && !(agrupar && naRota[l.loja_id]); });
      const linha = function (l, grupo) {
        const loja = lojaPorId(l.loja_id);
        const passou = grupo === 'rota' && naRota[l.loja_id].passou;
        const avisoFora = !grupo && foraDaRota(l);
        return '<div class="linha-loja' + (temMovimento(l) ? '' : ' sem-movimento') + '" data-linha-loja="' + esc(l.loja_id) + '">' +
          '<span class="col-ini">' + marca(l) + '</span>' +
          '<span class="col-nome"><span class="nome-loja">' + esc(nomeLojaCurto(l.loja_id)) +
            (passou ? '<span class="loja-passou" title="O motorista já passou aqui">' + ICONES.certo + '</span>' : '') + '</span>' +
            (loja.cidade ? '<small class="cidade-loja">' + esc(loja.cidade) + '</small>' : '') +
            (avisoFora || l.atrasados ? '<span class="sub-loja">' +
              (avisoFora ? '<span class="selo-fora">fora da rota</span>' : '') +
              (l.atrasados ? '<span class="texto-atraso">' + l.atrasados + ' atrasado' + (l.atrasados > 1 ? 's' : '') + '</span>' : '') + '</span>' : '') +
          '</span>' +
          '<span class="col-num">' + num(l.retirar, 'coletar') + '</span><span class="col-num">' + num(l.entregar, 'entregar') + '</span></div>';
      };
      let grupos = '';
      if (agrupar) {
        grupos += '<div class="grupo-lojas na-rota"><div class="grupo-titulo">' + ICONES.caminhao + 'Na rota de hoje · ' + daRota.length + ' loja' + (daRota.length === 1 ? '' : 's') + '</div>' +
          '<div class="grupo-linhas">' + (daRota.length ? daRota.map(function (l) { return linha(l, 'rota'); }).join('') : '<p class="descricao pequena vazio-lojas">Só o CD está na rota.</p>') + '</div></div>';
        if (fora.length) {
          // A rota atual (sem a chegada) com as lojas de fora no fim, para abrir o editor já pronto
          const atual = r.rota.paradas.filter(function (p) { return !p.chegada; }).map(function (p) { return p.loja_id; });
          const cdsFora = cds.filter(foraDaRota).map(function (l) { return l.loja_id; });
          const novas = atual.concat(fora.map(function (l) { return l.loja_id; })).concat(cdsFora);
          grupos += '<div class="grupo-lojas fora"><div class="grupo-titulo">' + ICONES.alerta + 'Fora da rota · ' + fora.length + ' loja' + (fora.length === 1 ? '' : 's') + ' com movimento</div>' +
            '<div class="grupo-linhas">' + fora.map(function (l) { return linha(l, 'fora'); }).join('') +
            (podeMontar ? '<a class="botao secundario pequeno largo incluir-rota" href="#/rota?lojas=' + novas.map(encodeURIComponent).join(',') + '">' + ICONES.mais + 'Incluir na rota de hoje</a>' : '') +
            '</div></div>';
        }
      }
      const qtdMarcadas = Object.keys(m.marcadas).length;
      let rodape = '';
      if (podeMontar && m.ativo) {
        rodape = '<div class="barra-montar"><button type="button" class="botao secundario" data-cancelar-montar>Cancelar</button>' +
          '<span class="espaco"><b>' + qtdMarcadas + '</b> loja' + (qtdMarcadas === 1 ? '' : 's') + '</span>' +
          '<button type="button" class="botao" data-montar-rota>' + ICONES.rota + 'Montar rota</button></div>';
      } else if (podeMontar) {
        rodape = '<button type="button" class="botao secundario largo" data-abrir-montar>' + ICONES.rota + (r.rota ? 'Editar rota de hoje' : 'Montar rota de hoje') + '</button>';
      }
      return '<section class="cartao tabela-lojas-caixa' + (m.ativo ? ' montando' : '') + '">' +
        '<div class="tabela-lojas-topo"><h3>' + (m.ativo ? 'Escolha as lojas da rota' : 'Onde o motorista precisa passar') + '</h3>' +
          (m.ativo ? '<p class="descricao pequena">Já deixamos marcadas as lojas que têm algo para coletar ou entregar.</p>' : '') + '</div>' +
        faixaCd +
        '<div class="tabela-lojas">' +
          '<div class="linha-loja cabecalho"><span class="col-ini"></span><span class="col-nome">Loja</span>' +
            '<span class="col-num coletar">↑ Coletar</span><span class="col-num entregar">↓ Entregar</span></div>' +
          grupos +
          visiveis.map(function (l) { return linha(l); }).join('') +
          (!visiveis.length && !agrupar ? '<p class="descricao pequena vazio-lojas">Nenhuma loja com arquivo para coletar ou entregar agora.</p>' : '') +
          (semMov.length ? '<div class="linha-loja sem-mov-resumo"><span class="col-ini"></span><span class="col-nome">Sem movimento: ' +
            semMov.map(function (l) { const n = lojaPorId(l.loja_id).numero; return esc(n ? String(n).padStart(2, '0') : nomeLojaCurto(l.loja_id)); }).join(', ') + '</span></div>' : '') +
          '<div class="linha-loja total"><span class="col-ini"></span><span class="col-nome">Total</span><span class="col-num">' + num(total.retirar, 'coletar') + '</span><span class="col-num">' + num(total.entregar, 'entregar') + '</span></div>' +
        '</div>' + rodape +
      '</section>';
    };

    const desenhar = function () {
      prepararColeta();
      const c = cards.filter(function (x) { return x.id === escolhido; })[0];
      const painel = c ? painelListaHtml(c.titulo, c.lista, c.numero, 'ambos', c.vazio, c.link, { dica: c.dica, coletei: c.coletei, avisoAqui: c.avisoAqui, acoesMotorista: c.acoes }) : '';
      let rotaTopo = '';
      if (r.rota && r.rota.estado !== 'CONCLUIDA') rotaTopo = rotaHtml(r.rota, { podeMarcar: podeMarcar });
      else if (r.rota) rotaTopo = rotaCompactaHtml(r.rota, { podeMarcar: podeMarcar });
      else if (podeMontar) rotaTopo = '<a class="rota-vazia" href="#/rota">' + ICONES.rota + '<span>Nenhuma rota para hoje. <b>Montar a rota do motorista ›</b></span></a>';
      corpo.innerHTML =
        rotaTopo +
        gradeCardsHtml(cards, escolhido, painel) +
        (r.atencao.length ? blocoHtml('Precisam de atenção (' + r.atencao.length + ')',
          '<p class="descricao pequena">Atrasados (mais de ' + r.dias_alerta_pendente + ' dias parados, ou ' + r.dias_alerta_cd + ' no CD), com volume faltando ou com ocorrência.</p>' +
          listaArquivosHtml(r.atencao, 'ambos'), '<span class="selo erro">' + ICONES.alerta + 'Atenção</span>') : '') +
        tabelaHtml();
      ativarBlocos(corpo);
      ativarRota(corpo, function (nova) { r.rota = nova; desenhar(); });
      ligarRotaCompacta(corpo, function (nova) { r.rota = nova; desenhar(); });
      ligarCards(corpo, 'rastreia_card_geral', function (novo) { escolhido = novo; desenhar(); });
      // Atualiza os números só quando a fila de envios terminar (e a pessoa parar de tocar)
      const atualizarQuandoTerminar = function () {
        clearTimeout(Estado.timerColeta);
        const tentar = function () {
          if (Envio.pendentes() || Adiados.pendentes()) { Estado.timerColeta = setTimeout(tentar, 1500); return; }
          if (atualizar && document.body.contains(corpo)) atualizar();
        };
        Estado.timerColeta = setTimeout(tentar, 4000);
      };
      corpo.querySelectorAll('[data-acao-rapida]').forEach(function (b) {
        b.onclick = function () {
          const t = (c ? c.lista : []).filter(function (x) { return x.arquivo === b.dataset.arquivo; })[0];
          if (!t || b.classList.contains('feito')) return;
          const outros = b.parentNode.querySelectorAll('button');
          outros.forEach(function (o) { if (o !== b) o.disabled = true; });
          const ehCd = b.dataset.acaoRapida === 'NO_CD';
          outros.forEach(function (o) { if (o !== b) o.classList.add('oculto'); });
          registrarRapido(t, b.dataset.acaoRapida, b, ehCd ? 'No CD' : 'Entregue', function () {
            (Estado.coletados = Estado.coletados || {})[t.arquivo] = true;
            atualizarQuandoTerminar();
          }, function () {
            if (Estado.coletados) delete Estado.coletados[t.arquivo];
            // servidor recusou ou pediu confirmação: o outro botão volta
            outros.forEach(function (o) { if (o !== b) { o.classList.remove('oculto'); o.disabled = false; } });
          });
        };
      });
      corpo.querySelectorAll('[data-coletei]').forEach(function (b) {
        b.onclick = function () {
          const t = (c ? c.lista : []).filter(function (x) { return x.arquivo === b.dataset.coletei; })[0];
          if (!t || b.classList.contains('feito')) return;
          coletarArquivo(t, b, function () {
            delete c.coletei[t.arquivo];
            (Estado.coletados = Estado.coletados || {})[t.arquivo] = true;
            atualizarQuandoTerminar();
          }, function () {
            // servidor recusou: o arquivo continua para coletar
            c.coletei[t.arquivo] = true;
            if (Estado.coletados) delete Estado.coletados[t.arquivo];
          });
        };
      });
      corpo.querySelectorAll('[data-loja-rota]').forEach(function (cx) {
        cx.onchange = function () {
          if (cx.checked) m.marcadas[cx.dataset.lojaRota] = true; else delete m.marcadas[cx.dataset.lojaRota];
          const q = Object.keys(m.marcadas).length;
          const cont = corpo.querySelector('.barra-montar .espaco');
          if (cont) cont.innerHTML = '<b>' + q + '</b> loja' + (q === 1 ? '' : 's');
        };
      });
      corpo.querySelectorAll('[data-linha-loja]').forEach(function (lin) {
        if (!m.ativo) {
          lin.classList.add('clicavel');
          lin.setAttribute('role', 'button');
          lin.tabIndex = 0;
          lin.onclick = function () { abrirGavetaLoja(lin.dataset.linhaLoja, r, atualizarQuandoTerminar); };
          lin.onkeydown = function (e) { if (e.key === 'Enter') lin.onclick(); };
          return;
        }
        lin.onclick = function (ev) {
          if (ev.target.matches('input')) return;
          const cx = lin.querySelector('input[data-loja-rota]');
          if (cx) { cx.checked = !cx.checked; cx.onchange(); }
        };
      });
      const abrirMontar = corpo.querySelector('[data-abrir-montar]');
      if (abrirMontar) abrirMontar.onclick = function () {
        m.ativo = true; m.marcadas = {};
        lojas.forEach(function (l) { if (temMovimento(l)) m.marcadas[l.loja_id] = true; });
        desenhar();
        const cx = corpo.querySelector('.tabela-lojas-caixa');
        if (cx && cx.scrollIntoView) cx.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      const cancelar = corpo.querySelector('[data-cancelar-montar]');
      if (cancelar) cancelar.onclick = function () { m.ativo = false; desenhar(); };
      const montar = corpo.querySelector('[data-montar-rota]');
      if (montar) montar.onclick = function () {
        const ids = lojas.slice().sort(function (a, b) {
          const la = lojaPorId(a.loja_id), lb = lojaPorId(b.loja_id);
          return (la.tipo === 'CD') - (lb.tipo === 'CD') || (Number(la.numero) || 0) - (Number(lb.numero) || 0);
        }).map(function (l) { return l.loja_id; }).filter(function (id) { return m.marcadas[id]; });
        if (ids.length < 2) { toast('Marque pelo menos 2 lojas para montar a rota.', true); return; }
        m.ativo = false;
        location.hash = '#/rota?lojas=' + ids.join(',');
      };
    };
    desenhar();
    if (corpo._aoRedimensionar) window.removeEventListener('resize', corpo._aoRedimensionar);
    let colunas = window.innerWidth >= 900 ? 4 : 2;
    corpo._aoRedimensionar = function () {
      const agora = window.innerWidth >= 900 ? 4 : 2;
      if (agora !== colunas && document.body.contains(corpo)) { colunas = agora; desenhar(); }
    };
    window.addEventListener('resize', corpo._aoRedimensionar);
  }

  /* =========================================================
   *  ROTA DO MOTORISTA (desenho com o veículo)
   * ========================================================= */
  function horaCurta(iso) {
    return iso ? new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : '';
  }

  function nomeParada(id) {
    const l = lojaPorId(id);
    if (!l) return { linha1: id, linha2: '' };
    if (l.tipo === 'CD') return { linha1: 'CD', linha2: '' };
    return { linha1: l.nome, linha2: l.cidade || l.gerente || '' };
  }

  /** "na Loja 03" / "no CD" — o CD é masculino. */
  function ehCdParada(lojaId) { const l = lojaPorId(lojaId); return !!(l && l.tipo === 'CD'); }
  function naParada(lojaId) { return (ehCdParada(lojaId) ? 'no ' : 'na ') + nomeParada(lojaId).linha1; }
  function daParada(lojaId) { return (ehCdParada(lojaId) ? 'do ' : 'da ') + nomeParada(lojaId).linha1; }
  function paraParada(lojaId) { return (ehCdParada(lojaId) ? 'para o ' : 'para a ') + nomeParada(lojaId).linha1; }

  function textoEstadoRota(rota) {
    const p = rota.paradas;
    const id = function (i) { return p[i] ? p[i].loja_id : ''; };
    switch (rota.estado) {
      case 'AGUARDANDO': return 'Aguardando a saída ' + daParada(id(0));
      case 'NA_PARADA': { const t = naParada(id(rota.indice)); return t.charAt(0).toUpperCase() + t.slice(1) + ' desde ' + horaCurta(rota.ultima_hora); }
      case 'A_CAMINHO': return 'A caminho ' + daParada(id(rota.indice + 1));
      case 'VOLTANDO': return 'Voltando ' + paraParada(id(p.length - 1));
      case 'CONCLUIDA': return 'Rota concluída às ' + horaCurta(rota.ultima_hora);
      default: return '';
    }
  }

  /** Posição do veículo na linha, de 0 a 100. */
  function posicaoVeiculo(rota) {
    const n = rota.paradas.length;
    if (n < 2) return 0;
    const passo = 100 / (n - 1);
    if (rota.estado === 'AGUARDANDO') return 0;
    if (rota.estado === 'A_CAMINHO' || rota.estado === 'VOLTANDO') return Math.min(100, (rota.indice + 0.5) * passo);
    return Math.max(0, rota.indice) * passo;
  }

  /**
   * opcoes: { destaque: id da loja do usuário, podeMarcar: mostra os botões do motorista, titulo }
   */
  function rotaHtml(rota, opcoes) {
    opcoes = opcoes || {};
    const n = rota.paradas.length;
    const pos = posicaoVeiculo(rota);
    const hoje = diaIso(new Date());
    const ehHoje = rota.data === hoje;
    const titulo = opcoes.titulo || (ehHoje ? 'Rota de hoje' : 'Rota de ' + data(rota.data));
    const paradas = rota.paradas.map(function (p, i) {
      const nome = nomeParada(p.loja_id);
      const l = lojaPorId(p.loja_id);
      const classes = ['rota-parada'];
      if (p.passou_em) classes.push('passou');
      if (rota.estado === 'NA_PARADA' && rota.indice === i) classes.push('atual');
      if (opcoes.destaque && p.loja_id === opcoes.destaque) classes.push('minha');
      if (l && l.tipo === 'CD') classes.push('cd');
      const marca = i === 0 ? 'Saída' : (p.chegada ? 'Chegada' : (i === n - 1 ? 'Final' : ''));
      if (p.chegada) classes.push('chegada');
      return '<div class="' + classes.join(' ') + '" style="left:' + (n > 1 ? i * 100 / (n - 1) : 0) + '%">' +
        '<span class="ponto"></span>' +
        '<span class="parada-nome">' + (marca ? '<em>' + marca + '</em>' : '') + esc(nome.linha1) + (nome.linha2 ? '<small>' + esc(nome.linha2) + '</small>' : '') + '</span>' +
        (p.passou_em ? '<span class="parada-hora">✓ ' + horaCurta(p.passou_em) + '</span>' : '') +
      '</div>';
    }).join('');
    const classeVeiculo = 'rota-veiculo' + (rota.estado === 'VOLTANDO' ? ' andando voltando' : '') + (rota.estado === 'A_CAMINHO' ? ' andando' : '') +
      (rota.estado === 'CONCLUIDA' ? ' chegou' : '');
    // Último trecho da volta (pontilhado, com o texto "volta")
    const trechoVolta = rota.volta && n > 1 ? '<div class="rota-trecho-volta" style="left:' + ((n - 2) * 100 / (n - 1)) + '%"><span>volta</span></div>' : '';
    let botoes = '';
    if (opcoes.podeMarcar && ehHoje) {
      // Botões de andamento: Cheguei na X → A caminho da Y → Cheguei na Y ...
      const idI = function (i) { return rota.paradas[i].loja_id; };
      const botao = function (tipo, i, texto, principal) {
        return '<button type="button" class="botao ' + (principal ? '' : 'secundario ') + 'botao-rota" data-marcar="' + tipo + '" data-indice="' + i + '">' + texto + '</button>';
      };
      let principal = '';
      if (rota.estado === 'AGUARDANDO') principal = botao('CHEGUEI', 0, ICONES.loja + 'Cheguei ' + esc(naParada(idI(0))), true);
      else if (rota.estado === 'NA_PARADA') {
        const prox = rota.indice + 1;
        principal = botao('A_CAMINHO', prox, ICONES.caminhao + (rota.paradas[prox].chegada ? 'Voltando ' + esc(paraParada(idI(prox))) : 'A caminho ' + esc(daParada(idI(prox)))), true);
      } else if (rota.estado === 'A_CAMINHO' || rota.estado === 'VOLTANDO') {
        const prox = rota.indice + 1;
        principal = botao('CHEGUEI', prox, ICONES.loja + 'Cheguei ' + (rota.paradas[prox].chegada ? 'de volta ' : '') + esc(naParada(idI(prox))), true);
      }
      const desfazer = rota.estado !== 'AGUARDANDO' ? '<button type="button" class="link-desfazer" data-marcar="DESFAZER">Desfazer última marcação</button>' : '';
      if (principal || desfazer) botoes = '<div class="rota-botoes">' + principal + desfazer + '</div>';
    }
    return '<section class="rota-card" data-rota-data="' + esc(rota.data) + '" data-pos="' + pos + '">' +
      (opcoes.aviso || '') +
      '<div class="rota-topo"><span class="rota-titulo">' + ICONES.rota + esc(titulo) + '</span>' +
        '<span class="rota-estado e-' + rota.estado.toLowerCase() + '">' + esc(textoEstadoRota(rota)) + '</span></div>' +
      '<div class="rota-rolagem"><div class="rota-trilha" style="min-width:' + Math.max(200, n * 46) + 'px">' +
        '<div class="rota-linha' + (rota.volta ? ' com-volta' : '') + '" style="' + (rota.volta && n > 1 ? 'right:' + (100 / (n - 1)) + '%' : '') + '"></div>' + trechoVolta +
        '<div class="rota-linha-feita" style="width:' + pos + '%"></div>' +
        paradas +
        '<div class="' + classeVeiculo + '" style="left:' + pos + '%">' + ICONES.caminhao + '</div>' +
      '</div></div>' +
      '<div class="rota-rodape">' + (rota.motorista_nome ? ICONES.pessoa + esc(rota.motorista_nome) : '') +
        (rota.observacao ? '<span>· ' + esc(rota.observacao) + '</span>' : '') + '</div>' +
      botoes +
    '</section>';
  }

  /** Move o veículo suavemente da última posição vista até a nova e liga os botões do motorista. */
  function ativarRota(el, aoMudar) {
    el.querySelectorAll('.rota-card').forEach(function (card) {
      const chave = 'rastreia_rota_pos_' + card.dataset.rotaData;
      const nova = Number(card.dataset.pos);
      const veiculo = card.querySelector('.rota-veiculo');
      let antiga = null;
      try { antiga = localStorage.getItem(chave); } catch (e) { /* ignora */ }
      if (veiculo && antiga !== null && Number(antiga) !== nova) {
        veiculo.style.transition = 'none';
        veiculo.style.left = antiga + '%';
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { veiculo.style.transition = ''; veiculo.style.left = nova + '%'; });
        });
      }
      try { localStorage.setItem(chave, String(nova)); } catch (e) { /* ignora */ }
      // Rola a trilha para o veículo ficar à vista no celular
      const rolagem = card.querySelector('.rota-rolagem');
      if (rolagem && rolagem.scrollWidth > rolagem.clientWidth) {
        rolagem.scrollLeft = Math.max(0, (rolagem.scrollWidth * nova / 100) - rolagem.clientWidth / 2);
      }
      card.querySelectorAll('[data-marcar]').forEach(function (b) {
        b.onclick = async function () {
          b.disabled = true;
          try {
            if (b.dataset.marcar === 'DESFAZER' && !confirm('Desfazer a última marcação da rota?')) { b.disabled = false; return; }
            const r = await chamar('marcarRota', { tipo: b.dataset.marcar, indice: b.dataset.indice === undefined ? '' : Number(b.dataset.indice) });
            toast(b.dataset.marcar === 'DESFAZER' ? 'Última marcação desfeita.' : b.dataset.marcar === 'A_CAMINHO' ? 'Bom caminho!' : 'Chegada marcada.');
            if (aoMudar) aoMudar(r); else rotear();
          } catch (erro) {
            toast(erro.message, true);
            b.disabled = false;
          }
        };
      });
    });
  }

  /* =========================================================
   *  PÁGINA: ROTA DO MOTORISTA (ver e montar)
   * ========================================================= */
  function paginaRota(el) {
    const u = Estado.usuario;
    const podeEditar = u.perfil === 'ADM' || u.perfil === 'CEO';
    const parametros = new URLSearchParams((location.hash.split('?')[1] || ''));
    let dia = parametros.get('data') || diaIso(new Date());
    const mudarDia = function (delta) {
      const d = new Date(dia + 'T12:00:00');
      d.setDate(d.getDate() + delta);
      location.hash = '#/rota?data=' + diaIso(d);
    };
    el.innerHTML =
      '<h2>Rota do motorista</h2><p class="descricao">' + (podeEditar ? 'Monte a rota do dia: a saída, as lojas por onde o motorista passa e a última parada.' : 'Por onde o motorista passa no dia.') + '</p>' +
      '<div class="barra-acoes barra-dia">' +
        '<button type="button" class="botao secundario pequeno" data-dia="-1">◀</button>' +
        '<input type="date" class="campo-dia" value="' + esc(dia) + '">' +
        '<button type="button" class="botao secundario pequeno" data-dia="1">▶</button>' +
        '<button type="button" class="botao secundario pequeno" data-hoje>Hoje</button>' +
      '</div>' +
      '<div class="rota-visao">' + carregandoHtml('Carregando rota...') + '</div>' +
      '<div class="rota-editor"></div>' +
      '<div class="rota-proximas"></div>';
    el.querySelectorAll('[data-dia]').forEach(function (b) { b.onclick = function () { mudarDia(Number(b.dataset.dia)); }; });
    el.querySelector('[data-hoje]').onclick = function () { location.hash = '#/rota'; };
    el.querySelector('.campo-dia').onchange = function (e) { if (e.target.value) location.hash = '#/rota?data=' + e.target.value; };

    const visao = el.querySelector('.rota-visao');
    const editor = el.querySelector('.rota-editor');
    let editorJaUsouSugestao = false;

    let rotaVista = null;
    // Só o desenho da rota (o editor não é mexido, para não apagar o que a pessoa está montando)
    const desenharVisao = function (r) {
      rotaVista = r.rota;
      visao.innerHTML = r.rota ? rotaHtml(r.rota, { podeMarcar: ['MOTORISTA', 'ADM', 'CEO'].indexOf(u.perfil) >= 0, destaque: u.loja_id }) :
        '<div class="vazio">Nenhuma rota para ' + (dia === r.hoje ? 'hoje' : data(dia)) + '.</div>';
      ativarRota(visao, function () { carregar(); });
    };
    vigiarRota(dia, desenharVisao, function () { return assinaturaRota(rotaVista); });
    Estado.aoVoltar = async function () {
      try { desenharVisao(await chamar('rotaDoDia', { data: dia })); } catch (e) { /* ignora */ }
    };

    const carregar = async function () {
      let r, proximas;
      try {
        [r, proximas] = await Promise.all([chamar('rotaDoDia', { data: dia }), chamar('listarRotas', { de: diaIso(new Date()) })]);
      } catch (erro) {
        visao.innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
        return;
      }
      desenharVisao(r);
      el.querySelector('.rota-proximas').innerHTML = proximas.length ? blocoHtml('Próximas rotas (' + proximas.length + ')', '<div class="lista-rotas">' + proximas.map(function (p) {
        return '<a href="#/rota?data=' + esc(p.data) + '" class="item-rota-dia' + (p.data === dia ? ' atual' : '') + '"><b>' + esc(data(p.data)) + '</b>' +
          '<span>' + p.paradas.map(function (id) { return esc(nomeParada(id).linha1); }).join(' → ') + (p.volta !== false && p.paradas.length ? ' → volta à ' + esc(nomeParada(p.paradas[0]).linha1) : '') + '</span>' +
          (p.motorista_nome ? '<small>' + esc(p.motorista_nome) + '</small>' : '') + '</a>';
      }).join('') + '</div>') : '';
      ativarBlocos(el.querySelector('.rota-proximas'));
      if (podeEditar) desenharEditor(r, proximas);
    };

    const desenharEditor = function (r, proximas) {
      let paradas = r.rota ? r.rota.paradas.filter(function (p) { return !p.chegada; }).map(function (p) { return p.loja_id; }) : [];
      const sugeridas = (parametros.get('lojas') || '').split(',').filter(function (id) { return lojaPorId(id); });
      const veioDaTabela = sugeridas.length >= 2 && !editorJaUsouSugestao;
      if (veioDaTabela) { paradas = sugeridas; editorJaUsouSugestao = true; }
      let volta = r.rota ? r.rota.volta !== false : true;
      let motoristaId = r.rota ? r.rota.motorista_id : '';
      let observacao = r.rota ? r.rota.observacao : '';
      const opcoesLoja = function (sel) {
        return lojasOrdenadas(function (l) { return l.ativo || l.id === sel; }).map(function (l) {
          return '<option value="' + esc(l.id) + '"' + (l.id === sel ? ' selected' : '') + '>' + esc(l.tipo === 'CD' ? l.nome : nomeLojaCurto(l.id) + (l.cidade ? ' (' + l.cidade + ')' : '')) + '</option>';
        }).join('');
      };
      const desenhar = function () {
        editor.innerHTML = '<form class="cartao form-rota" novalidate>' +
          '<h3 style="margin-top:0">' + (r.rota ? 'Editar' : 'Montar') + ' a rota de ' + esc(data(dia)) + '</h3><div class="msg">' +
            (veioDaTabela ? '<div class="mensagem info">Lojas trazidas da tabela da tela inicial. Arrume a ordem com ▲ ▼ (a primeira é a saída) e clique em <b>Salvar rota</b>.</div>' : '') + '</div>' +
          '<ol class="lista-paradas">' + paradas.map(function (id, i) {
            return '<li><span class="ordem">' + (i === 0 ? 'Saída' : i === paradas.length - 1 && !volta ? 'Final' : (i + 1) + 'ª') + '</span>' +
              '<select data-parada="' + i + '">' + opcoesLoja(id) + '</select>' +
              '<button type="button" class="botao-icone" data-subir="' + i + '" title="Subir"' + (i === 0 ? ' disabled' : '') + '>▲</button>' +
              '<button type="button" class="botao-icone" data-descer="' + i + '" title="Descer"' + (i === paradas.length - 1 ? ' disabled' : '') + '>▼</button>' +
              '<button type="button" class="botao-icone" data-tirar="' + i + '" title="Remover">✕</button></li>';
          }).join('') + '</ol>' +
          '<div class="barra-acoes"><select class="nova-parada"><option value="">+ Adicionar parada...</option>' + opcoesLoja('') + '</select></div>' +
          '<div class="campo"><label class="check"><input type="checkbox" name="volta"' + (volta ? ' checked' : '') + '> Voltar para a saída no fim' +
            (paradas.length ? ' (' + esc(nomeParada(paradas[0]).linha1) + ')' : '') + '</label>' +
            '<div class="ajuda">O sistema coloca a saída de novo como chegada, no fim da linha. Desmarque se o motorista terminar o dia em outro lugar.</div></div>' +
          '<div class="linha-campos">' +
            '<div class="campo"><label>Motorista <span class="opcional">(opcional)</span></label><select name="motorista"><option value="">—</option>' +
              (r.motoristas || []).map(function (m) { return '<option value="' + esc(m.id) + '"' + (motoristaId === m.id ? ' selected' : '') + '>' + esc(m.nome) + '</option>'; }).join('') + '</select></div>' +
            '<div class="campo"><label>Observação <span class="opcional">(opcional)</span></label><input name="observacao" maxlength="300" value="' + esc(observacao) + '"></div>' +
          '</div>' +
          (proximas.filter(function (p) { return p.data !== dia; }).length ? '<div class="campo"><label>Copiar de outra rota</label><select class="copiar"><option value="">—</option>' +
            proximas.filter(function (p) { return p.data !== dia; }).map(function (p, i) { return '<option value="' + i + '">' + esc(data(p.data)) + ': ' + p.paradas.map(function (id) { return esc(nomeParada(id).linha1); }).join(' → ') + '</option>'; }).join('') + '</select></div>' : '') +
          '<div class="barra-acoes"><button type="submit" class="botao">Salvar rota</button>' +
            (r.rota ? '<button type="button" class="botao secundario" data-apagar>Apagar rota do dia</button>' : '') +
            (r.rota && r.rota.indice >= 0 ? '<button type="button" class="botao secundario" data-recomecar>Zerar andamento</button>' : '') + '</div>' +
          (r.rota && r.rota.indice >= 0 ? '<p class="descricao pequena">"Zerar andamento" apaga as passagens e o "concluída" desta rota; o motorista começa de novo. Os arquivos registrados não mudam.</p>' : '') +
        '</form>';
        const form = editor.querySelector('form');
        form.motorista.onchange = function () { motoristaId = form.motorista.value; };
        form.volta.onchange = function () { volta = form.volta.checked; desenhar(); };
        form.observacao.oninput = function () { observacao = form.observacao.value; };
        form.querySelectorAll('[data-parada]').forEach(function (s) { s.onchange = function () { paradas[Number(s.dataset.parada)] = s.value; desenhar(); }; });
        form.querySelectorAll('[data-subir]').forEach(function (b) { b.onclick = function () { const i = Number(b.dataset.subir); paradas.splice(i - 1, 0, paradas.splice(i, 1)[0]); desenhar(); }; });
        form.querySelectorAll('[data-descer]').forEach(function (b) { b.onclick = function () { const i = Number(b.dataset.descer); paradas.splice(i + 1, 0, paradas.splice(i, 1)[0]); desenhar(); }; });
        form.querySelectorAll('[data-tirar]').forEach(function (b) { b.onclick = function () { paradas.splice(Number(b.dataset.tirar), 1); desenhar(); }; });
        form.querySelector('.nova-parada').onchange = function (e) { if (e.target.value) { paradas.push(e.target.value); desenhar(); } };
        const copiar = form.querySelector('.copiar');
        if (copiar) copiar.onchange = function (e) {
          const outras = proximas.filter(function (p) { return p.data !== dia; });
          if (e.target.value !== '') { const o = outras[Number(e.target.value)]; paradas = o.paradas.slice(); volta = o.volta !== false; desenhar(); }
        };
        const salvar = async function (lista) {
          const msg = form.querySelector('.msg');
          try {
            await chamar('salvarRota', { data: dia, paradas: lista, motorista_id: form.motorista.value, observacao: form.observacao.value, volta: volta });
            toast(lista.length ? 'Rota salva.' : 'Rota apagada.');
            Estado.resumo = null;
            carregar();
          } catch (erro) {
            msg.innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
          }
        };
        form.onsubmit = function (e) {
          e.preventDefault();
          if (paradas.length < 2) { form.querySelector('.msg').innerHTML = '<div class="mensagem erro">Coloque pelo menos a saída e mais uma parada.</div>'; return; }
          salvar(paradas);
        };
        const apagar = form.querySelector('[data-apagar]');
        if (apagar) apagar.onclick = function () { if (confirm('Apagar a rota de ' + data(dia) + '?')) salvar([]); };
        const recomecar = form.querySelector('[data-recomecar]');
        if (recomecar) recomecar.onclick = async function () {
          if (!confirm('Zerar o andamento da rota de ' + data(dia) + '? O motorista vai começar a rota de novo.')) return;
          try {
            await chamar('recomecarRota', { data: dia });
            try { localStorage.removeItem('rastreia_rota_pos_' + dia); } catch (e) { /* ignora */ }
            toast('Andamento da rota zerado.');
            Estado.resumo = null;
            carregar();
          } catch (erro) {
            form.querySelector('.msg').innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
          }
        };
      };
      desenhar();
    };
    carregar();
  }

  /* =========================================================
   *  FILA DE REGISTROS SEM INTERNET
   * ========================================================= */
  const Fila = (function () {
    const CHAVE = 'rastreia_fila';
    let enviando = false;

    function lista() {
      try { return JSON.parse(localStorage.getItem(CHAVE) || '[]'); } catch (e) { return []; }
    }
    function salvar(itens) {
      try { localStorage.setItem(CHAVE, JSON.stringify(itens)); } catch (e) { toast('Não foi possível guardar no aparelho: memória cheia ou bloqueada.', true); }
      atualizarFaixaFila();
    }
    function adicionar(dados) {
      const itens = lista();
      dados.offline = true;
      itens.push({ dados: dados, estado: 'aguardando', guardado_em: new Date().toISOString(), usuario_id: Estado.usuario.id });
      salvar(itens);
    }
    function alterar(idCliente, mudancas) {
      salvar(lista().map(function (i) { return i.dados.id_cliente === idCliente ? Object.assign(i, mudancas) : i; }));
    }
    function remover(idCliente) {
      salvar(lista().filter(function (i) { return i.dados.id_cliente !== idCliente; }));
    }
    async function sincronizar() {
      if (enviando || !navigator.onLine || !Estado.usuario) return;
      const aEnviar = lista().filter(function (i) { return i.estado === 'aguardando' && i.usuario_id === Estado.usuario.id; });
      if (!aEnviar.length) return;
      enviando = true;
      let enviados = 0;
      try {
        for (const item of aEnviar) {
          try {
            const r = await Api.chamar('registrar', item.dados);
            if (r.precisaConfirmar) alterar(item.dados.id_cliente, { estado: 'confirmar', avisos: r.avisos });
            else { remover(item.dados.id_cliente); enviados++; }
          } catch (erro) {
            if (erro.offline || erro.temporario) break; // tenta de novo no próximo ciclo (1 minuto)
            if (erro.sessaoExpirada) { sair(erro.message); break; }
            alterar(item.dados.id_cliente, { estado: 'erro', mensagem: erro.message });
          }
        }
      } finally {
        enviando = false;
      }
      if (enviados) toast(enviados + ' registro(s) guardado(s) no aparelho foram enviados.');
      const problemas = lista().filter(function (i) { return i.estado !== 'aguardando'; }).length;
      if (problemas) toast(problemas + ' registro(s) precisam da sua atenção. Toque no aviso no topo da tela.', true);
    }
    return { lista: lista, adicionar: adicionar, alterar: alterar, remover: remover, sincronizar: sincronizar };
  })();

  function atualizarFaixaFila() {
    const el = document.getElementById('faixa-fila');
    if (!el || !Estado.usuario) return;
    const meus = Fila.lista().filter(function (i) { return i.usuario_id === Estado.usuario.id; });
    const aguardando = meus.filter(function (i) { return i.estado === 'aguardando'; }).length;
    const problemas = meus.length - aguardando;
    if (!meus.length) { el.innerHTML = ''; return; }
    el.innerHTML = '<a href="#/pendentes" class="faixa-fila' + (problemas ? ' problema' : '') + '">' +
      (problemas ? ICONES.alerta + problemas + ' registro(s) precisam da sua atenção' + (aguardando ? ' · ' : '') : '') +
      (aguardando ? ICONES.nuvem + aguardando + ' registro(s) guardado(s) no aparelho, aguardando internet' : '') +
      '<span class="ver">Ver</span></a>';
  }

  function novoIdCliente() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }

  /* =========================================================
   *  PÁGINA: REGISTRAR
   * ========================================================= */
  const NOMES_STATUS = {
    SEPARADA: { titulo: 'Separada na loja', sub: 'Pronta, aguardando o motorista', icone: 'caixa' },
    COM_MOTORISTA: { titulo: 'Com motorista', sub: 'Coletei / estou levando', icone: 'caminhao' },
    NO_CD: { titulo: 'No CD', sub: 'Deixei no Centro de Distribuição', icone: 'armazem' },
    ENTREGUE: { titulo: 'Entregue no destino', sub: 'Chegou na loja de destino', icone: 'certo' }
  };
  const PROXIMOS = { '': ['SEPARADA'], SEPARADA: ['COM_MOTORISTA'], COM_MOTORISTA: ['ENTREGUE', 'NO_CD'], NO_CD: ['COM_MOTORISTA'], ENTREGUE: [] };
  const TIPOS_OCORRENCIA = ['Volume faltando', 'Volume a mais ou errado', 'Avaria', 'Etiqueta errada ou ilegível', 'Outro'];
  const Registro = { ultimoStatus: '', ultimos: [] };

  function lojaDoUsuario() {
    return lojaPorId(Estado.usuario.loja_id);
  }

  /** Mesma regra do servidor: o que este usuário pode registrar. */
  function permitidosLocal(origemId, destinoId) {
    const u = Estado.usuario;
    if (u.perfil === 'ADM' || u.perfil === 'CEO') return ['SEPARADA', 'COM_MOTORISTA', 'NO_CD', 'ENTREGUE'];
    if (u.perfil === 'MOTORISTA') return ['COM_MOTORISTA', 'NO_CD', 'ENTREGUE'];
    const loja = lojaDoUsuario();
    if (loja && loja.tipo === 'CD') return ['COM_MOTORISTA', 'NO_CD'];
    // Gerente/estoquista: em Registrar só a saída da própria loja. A chegada é pelo botão "Recebi".
    return (!origemId || origemId === u.loja_id) ? ['SEPARADA'] : [];
  }

  function opcoesLojas(selecionada) {
    return '<option value="">Selecione...</option>' +
      lojasOrdenadas(function (l) { return l.tipo === 'LOJA' && (l.ativo || l.id === selecionada); }).map(function (l) {
        return '<option value="' + esc(l.id) + '"' + (l.id === selecionada ? ' selected' : '') + '>' + esc(nomeLoja(l.id)) + '</option>';
      }).join('');
  }

  function linhaDoTempoHtml(eventos) {
    if (!eventos || !eventos.length) return '';
    return '<ol class="linha-tempo">' + eventos.slice().reverse().map(function (e) {
      let titulo;
      if (e.status === 'OCORRENCIA') titulo = 'Ocorrência';
      else if (e.status === 'OCORRENCIA_RESOLVIDA') titulo = 'Ocorrência resolvida';
      else titulo = (NOMES_STATUS[e.status] || { titulo: e.status }).titulo;
      let local = '';
      if (e.local_id) local = ' · ' + nomeLojaCurto(e.local_id);
      return '<li class="' + (String(e.status).indexOf('OCORRENCIA') === 0 ? 'ocorrencia' : '') + '"><b>' + esc(titulo) + '</b>' +
        (e.volumes && e.volumes.indexOf(',') < 0 && e.volumes !== '1' ? ' (vol. ' + esc(e.volumes) + ')' : e.volumes && e.volumes.indexOf(',') >= 0 ? ' (vol. ' + esc(e.volumes) + ')' : '') +
        esc(local) + '<br><small>' + esc(dataHora(e.data_hora)) + ' · ' + esc(e.usuario_nome) + (e.observacao ? ' · ' + esc(e.observacao) : '') + '</small></li>';
    }).join('') + '</ol>';
  }

  function paginaRegistrar(el) {
    const u = Estado.usuario;
    const parametros = new URLSearchParams((location.hash.split('?')[1] || ''));
    const cds = lojasOrdenadas(function (l) { return l.tipo === 'CD' && l.ativo; });
    const lojaU = lojaDoUsuario();
    const ehCelular = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    let consulta = null;   // resposta de consultarArquivo
    let consultando = 0;
    let ultimoConsultado = ''; // evita consultar (e redesenhar) de novo o mesmo número
    let lidoPelaCamera = false;
    const ehLoja = (u.perfil === 'GERENTE' || u.perfil === 'ESTOQUISTA') && lojaU && lojaU.tipo === 'LOJA';
    const destinosBotoes = lojasOrdenadas(function (l) { return l.tipo === 'LOJA' && l.ativo && (!ehLoja || l.id !== u.loja_id); });

    el.innerHTML =
      '<h2>Registrar</h2><p class="descricao">Fotografe a etiqueta ou digite o número do arquivo, confira os dados e escolha a situação.</p>' +
      '<form class="cartao form-registro" novalidate autocomplete="off">' +
        '<div class="area-camera">' +
          '<label class="botao largo grande botao-camera">' + ICONES.registrar + (ehCelular ? 'Ler etiqueta com a câmera' : 'Enviar foto da etiqueta') +
            '<input type="file" accept="image/*" capture="environment" class="entrada-foto"></label>' +
          '<div class="resultado-leitura"></div>' +
          '<div class="ou"><span>ou digite</span></div>' +
        '</div>' +
        '<div class="msg"></div>' +
        '<div class="campo"><label for="arq">Número do arquivo</label>' +
          '<input id="arq" name="arquivo" class="campo-arquivo" inputmode="numeric" pattern="[0-9]*" placeholder="Ex.: 64425" maxlength="8"></div>' +
        '<div class="info-arquivo"></div>' +
        (ehLoja
          ? '<div class="campo"><label>De (origem)</label><div class="loja-fixa">' + ICONES.loja + '<span>Sai da <b class="nome-origem">' + esc(nomeLojaCurto(u.loja_id)) + '</b></span></div>' +
              '<select name="origem_id" class="oculto" aria-hidden="true">' + opcoesLojas(u.loja_id) + '</select><div class="aviso-origem"></div></div>' +
            '<div class="campo"><label>Para (destino)</label><div class="botoes-lojas">' +
              destinosBotoes.map(function (l) {
                return '<button type="button" class="botao-loja" data-destino="' + esc(l.id) + '"><b>' + esc(l.numero ? 'Loja ' + String(l.numero).padStart(2, '0') : l.nome) + '</b>' +
                  (l.cidade ? '<small>' + esc(l.cidade) + '</small>' : '') + '</button>';
              }).join('') + '</div><select name="destino_id" class="oculto" aria-hidden="true">' + opcoesLojas('') + '</select></div>'
          : '<div class="linha-campos">' +
              '<div class="campo"><label>De (origem)</label><select name="origem_id">' + opcoesLojas('') + '</select></div>' +
              '<div class="campo"><label>Para (destino)</label><select name="destino_id">' + opcoesLojas('') + '</select></div>' +
            '</div>') +
        '<div class="campo"><label>Total de volumes</label><div class="passo-numero">' +
          '<button type="button" class="botao secundario" data-volumes="-1" aria-label="Menos um volume">−</button>' +
          '<input name="total_volumes" type="number" min="1" max="99" value="1" inputmode="numeric">' +
          '<button type="button" class="botao secundario" data-volumes="1" aria-label="Mais um volume">+</button></div></div>' +
        '<div class="campo"><label>Vendedor <span class="opcional">(opcional)</span></label>' +
          '<div class="botoes-vendedores"></div>' +
          '<input name="vendedor_nome" list="lista-vendedores" placeholder="Outro nome">' +
          '<datalist id="lista-vendedores"></datalist></div>' +
        '<div class="campo campo-volumes oculto"><label>Quais volumes</label><div class="volumes"></div>' +
          '<div class="ajuda">Desmarque os volumes que não estão com você agora.</div></div>' +
        '<div class="campo"><label>Situação</label><div class="opcoes-status"></div></div>' +
        '<div class="campo campo-cd oculto"><label>Em qual CD?</label><select name="cd_id">' +
          cds.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.nome) + '</option>'; }).join('') + '</select></div>' +
        '<div class="campo"><label>Observação <span class="opcional">(opcional)</span></label><input name="observacao" maxlength="300"></div>' +
        '<button type="submit" class="botao largo grande">Registrar</button>' +
      '</form>' +
      '<div class="ultimos"></div>';

    const form = el.querySelector('form');
    const msg = form.querySelector('.msg');
    const info = form.querySelector('.info-arquivo');

    const atualizarVendedores = function () {
      const destino = form.destino_id.value;
      const nomes = Estado.base.vendedores.filter(function (v) { return v.ativo && (!destino || v.loja_id === destino || v.loja_id === 'TODAS'); })
        .map(function (v) { return v.nome; }).sort();
      form.querySelector('#lista-vendedores').innerHTML = nomes.map(function (n) { return '<option value="' + esc(n) + '">'; }).join('');
      const caixa = form.querySelector('.botoes-vendedores');
      if (!destino) { caixa.innerHTML = '<span class="ajuda">Escolha o destino para ver os vendedores.</span>'; return; }
      const escolhido = form.vendedor_nome.value.trim().toLowerCase();
      caixa.innerHTML = nomes.map(function (n) {
        return '<button type="button" class="chip-vendedor' + (n.toLowerCase() === escolhido ? ' escolhido' : '') + '" data-vendedor="' + esc(n) + '">' + esc(n) + '</button>';
      }).join('');
      caixa.querySelectorAll('[data-vendedor]').forEach(function (b) {
        b.onclick = function () {
          const mesmo = form.vendedor_nome.value.trim().toLowerCase() === b.dataset.vendedor.toLowerCase();
          form.vendedor_nome.value = mesmo ? '' : b.dataset.vendedor;
          form.vendedor_nome.dispatchEvent(new Event('input'));
          atualizarVendedores();
        };
      });
    };

    const volumesSelecionados = function () {
      return Array.from(form.querySelectorAll('input[name=vol]:checked')).map(function (c) { return Number(c.value); });
    };

    const desenharVolumes = function () {
      const total = Math.max(1, Math.min(99, parseInt(form.total_volumes.value, 10) || 1));
      const campo = form.querySelector('.campo-volumes');
      campo.classList.toggle('oculto', total < 2);
      const antes = volumesSelecionados();
      const vs = consulta && consulta.transferencia ? consulta.transferencia.volumes_status : {};
      let html = '';
      for (let i = 1; i <= total; i++) {
        const marcado = !antes.length || antes.indexOf(i) >= 0 || i > (form.querySelectorAll('input[name=vol]').length);
        const sit = vs[i] ? (NOMES_STATUS[vs[i]] || {}).titulo : '';
        html += '<label class="chip-volume"><input type="checkbox" name="vol" value="' + i + '"' + (marcado ? ' checked' : '') + '>' +
          '<span>' + i + '/' + total + (sit ? '<small>' + esc(sit) + '</small>' : '') + '</span></label>';
      }
      form.querySelector('.volumes').innerHTML = html;
      form.querySelectorAll('input[name=vol]').forEach(function (c) { c.onchange = desenharStatus; });
    };

    const statusAtualDosVolumes = function () {
      if (!consulta || !consulta.transferencia) return '';
      const t = consulta.transferencia;
      const vs = t.volumes_status || {};
      const sel = volumesSelecionados();
      const lista = (sel.length ? sel : [1]).map(function (v) { return vs[v] || (Object.keys(vs).length ? '' : t.status); });
      return lista[0] || '';
    };

    const desenharStatus = function () {
      const origem = form.origem_id.value;
      const destino = form.destino_id.value;
      const permitidos = consulta && consulta.permitidos && consulta.existe ? consulta.permitidos : permitidosLocal(origem, destino);
      const atual = statusAtualDosVolumes();
      const sugeridos = PROXIMOS[atual] || [];
      let escolhido = (form.querySelector('input[name=status]:checked') || {}).value;
      if (!escolhido || permitidos.indexOf(escolhido) < 0) {
        escolhido = sugeridos.filter(function (s) { return permitidos.indexOf(s) >= 0; })[0] ||
          (permitidos.indexOf(Registro.ultimoStatus) >= 0 ? Registro.ultimoStatus : '') ||
          (permitidos.length === 1 ? permitidos[0] : '');
      }
      const caixa = form.querySelector('.opcoes-status');
      const tEx = consulta && consulta.existe ? consulta.transferencia : null;
      if (!permitidos.length && ehLoja && tEx && tEx.destino_id === u.loja_id) {
        caixa.innerHTML = tEx.status === 'COM_MOTORISTA'
          ? '<div class="mensagem info">Este arquivo está vindo para a sua loja. Chegou? Confirme aqui:</div>' +
            '<button type="button" class="botao largo grande botao-recebi-grande" data-recebi-aqui>' + ICONES.certo + 'Receber</button>'
          : '<div class="mensagem info">Este arquivo é para a sua loja (' + esc((NOMES_STATUS[tEx.status] || {}).titulo || '') + '). ' +
            (tEx.status === 'ENTREGUE' ? 'Ele já foi entregue.' : 'Quando o motorista trouxer, toque em <b>Receber</b>.') + '</div>';
        const b = caixa.querySelector('[data-recebi-aqui]');
        if (b) b.onclick = function () { receberArquivo(tEx, function () { Registro.ultimos.unshift({ arquivo: tEx.arquivo, status: 'ENTREGUE', texto: 'Recebido', hora: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) }); desenharUltimos(); limparFormulario(); }); };
      } else if (!permitidos.length) {
        caixa.innerHTML = '<div class="mensagem erro">' + (ehLoja
          ? 'Você só pode registrar arquivos que saem da ' + esc(nomeLojaCurto(u.loja_id)) + '.'
          : 'Seu perfil não pode registrar este arquivo' + (u.loja_id ? ' (a ' + esc(nomeLojaCurto(u.loja_id)) + ' não é origem nem destino).' : '.')) + '</div>';
      } else {
        caixa.innerHTML = ['SEPARADA', 'COM_MOTORISTA', 'NO_CD', 'ENTREGUE'].filter(function (s) { return permitidos.indexOf(s) >= 0; }).map(function (s) {
          const n = NOMES_STATUS[s];
          const atualTxt = s === atual ? '<em class="tag-atual">Situação atual</em>' : (sugeridos.indexOf(s) === 0 ? '<em class="tag-proximo">Próximo passo</em>' : '');
          return '<label class="opcao-status s-' + s.toLowerCase() + '"><input type="radio" name="status" value="' + s + '"' + (s === escolhido ? ' checked' : '') + '>' +
            '<span class="opcao-icone">' + ICONES[n.icone] + '</span><span class="opcao-texto"><b>' + esc(n.titulo) + '</b><small>' + esc(n.sub) + '</small></span>' + atualTxt + '</label>';
        }).join('');
        caixa.querySelectorAll('input[name=status]').forEach(function (r) { r.onchange = ajustarCd; });
      }
      ajustarCd();
      sincronizarBotoes();
    };

    // Deixa os botões (destino, volumes) iguais aos campos escondidos
    const sincronizarBotoes = function () {
      const travado = form.destino_id.disabled;
      form.querySelectorAll('[data-destino]').forEach(function (b) {
        b.classList.toggle('escolhido', b.dataset.destino === form.destino_id.value);
        b.disabled = travado && b.dataset.destino !== form.destino_id.value;
      });
      if (ehLoja) {
        const origem = form.origem_id.value;
        form.querySelector('.nome-origem').textContent = nomeLojaCurto(origem || u.loja_id);
        form.querySelector('.loja-fixa').classList.toggle('errada', !!origem && origem !== u.loja_id);
        form.querySelector('.aviso-origem').innerHTML = origem && origem !== u.loja_id
          ? '<div class="mensagem erro">Este arquivo sai da ' + esc(nomeLojaCurto(origem)) + ', não da sua loja. Você só registra arquivos que saem da ' + esc(nomeLojaCurto(u.loja_id)) + '.</div>' : '';
      }
    };

    const ajustarCd = function () {
      const st = (form.querySelector('input[name=status]:checked') || {}).value;
      const precisa = st === 'NO_CD' && cds.length > 1 && !(lojaU && lojaU.tipo === 'CD');
      form.querySelector('.campo-cd').classList.toggle('oculto', !precisa);
    };

    const travarLojas = function (travar) {
      form.origem_id.disabled = travar;
      form.destino_id.disabled = travar;
    };

    const limparConsulta = function () {
      consulta = null;
      info.innerHTML = '';
      travarLojas(false);
    };

    const preencherNovo = function () {
      travarLojas(false);
      if (ehLoja && !form.origem_id.value) form.origem_id.value = u.loja_id;
    };

    const mostrarConsulta = function () {
      if (!consulta) return;
      if (consulta.semAcesso) {
        info.innerHTML = '<div class="mensagem erro">O arquivo ' + esc(consulta.arquivo) + ' existe, mas não envolve a sua loja.</div>';
        return;
      }
      if (!consulta.existe) {
        info.innerHTML = avisoExcluidoHtml(consulta.excluido) +
          '<div class="mensagem info">Arquivo novo: ainda não foi registrado. ' + (ehLoja ? 'Toque na loja de destino e confira os volumes.' : 'Preencha origem, destino e volumes.') + '</div>';
        preencherNovo();
        return;
      }
      const t = consulta.transferencia;
      form.origem_id.value = t.origem_id;
      form.destino_id.value = t.destino_id;
      form.total_volumes.value = t.total_volumes;
      form.vendedor_nome.value = t.vendedor_nome || '';
      travarLojas(true);
      const pend = t.total_volumes - Object.keys(t.volumes_status || {}).filter(function (k) { return t.volumes_status[k] === t.status; }).length;
      info.innerHTML =
        '<div class="cartao-arquivo">' +
          '<div class="item-topo"><span class="numero-arquivo">Arq. ' + esc(t.arquivo) + '</span>' + seloSituacao(t.status) + '</div>' +
          '<div class="item-rota">' + esc(nomeLojaCurto(t.origem_id)) + ' → ' + esc(nomeLojaCurto(t.destino_id)) +
            ' <span class="item-tempo">· desde ' + esc(dataHora(t.status_desde)) + '</span></div>' +
          '<div class="lista-chips">' +
            (t.vendedor_nome ? '<span class="selo vendedor">' + ICONES.pessoa + esc(t.vendedor_nome) + '</span>' : '') +
            chipsUse(t) +
            (t.total_volumes > 1 ? '<span class="selo">' + t.total_volumes + ' volumes</span>' : '') +
            (Object.keys(t.volumes_status || {}).length && pend > 0 ? '<span class="selo erro">' + pend + ' volume(s) ainda não lido(s) nesta etapa</span>' : '') +
          '</div>' +
          (t.ocorrencia ? '<div class="mensagem erro ocorrencia-aberta"><b>Ocorrência:</b> ' + esc(t.ocorrencia) + '</div>' : '') +
          '<details><summary>Ver histórico (' + consulta.eventos.length + ')</summary>' + linhaDoTempoHtml(consulta.eventos) + '</details>' +
          '<div class="acoes-arquivo">' +
            (t.ocorrencia ? '<button type="button" class="botao secundario pequeno" data-resolver>Resolver ocorrência</button>' : '') +
            '<button type="button" class="botao secundario pequeno" data-ocorrencia>' + ICONES.alerta + 'Registrar ocorrência</button>' +
            (ehAdmOuCeo() ? '<button type="button" class="botao secundario pequeno botao-excluir" data-excluir>' + ICONES.lixeira + 'Excluir arquivo</button>' : '') +
          '</div>' +
        '</div>';
      const bExc = info.querySelector('[data-excluir]');
      if (bExc) bExc.onclick = function () { formExcluirArquivo(t, function () { consultar(true); }); };
      const bOc = info.querySelector('[data-ocorrencia]');
      if (bOc) bOc.onclick = function () { formOcorrencia(t.arquivo, function () { consultar(true); }); };
      const bRes = info.querySelector('[data-resolver]');
      if (bRes) bRes.onclick = function () { formResolverOcorrencia(t.arquivo, function () { consultar(true); }); };
    };

    const consultar = async function (forcar) {
      const arquivo = form.arquivo.value.replace(/\D/g, '');
      if (arquivo.length < 3) { ultimoConsultado = ''; limparConsulta(); desenharVolumes(); desenharStatus(); return; }
      if (!forcar && ultimoConsultado === String(Number(arquivo))) return;
      ultimoConsultado = String(Number(arquivo));
      if (!navigator.onLine) {
        consulta = null;
        info.innerHTML = '<div class="mensagem aviso">Sem internet: não dá para consultar o arquivo agora. O registro será guardado no aparelho e enviado depois.</div>';
        preencherNovo();
        desenharVolumes(); desenharStatus();
        return;
      }
      const minha = ++consultando;
      info.innerHTML = '<div class="carregando pequeno"><div class="girando"></div>Consultando arquivo...</div>';
      try {
        const r = await chamar('consultarArquivo', { arquivo: arquivo });
        if (minha !== consultando) return;
        consulta = r;
        mostrarConsulta();
      } catch (erro) {
        if (minha !== consultando) return;
        consulta = null;
        info.innerHTML = erro.offline
          ? '<div class="mensagem aviso">Sem internet: o registro será guardado no aparelho e enviado depois.</div>'
          : '<div class="mensagem erro">' + esc(erro.message) + '</div>';
        preencherNovo();
      }
      desenharVolumes();
      atualizarVendedores();
      desenharStatus();
    };

    let espera;
    form.arquivo.oninput = function () {
      form.arquivo.value = form.arquivo.value.replace(/\D/g, '');
      clearTimeout(espera);
      if (ultimoConsultado && ultimoConsultado !== String(Number(form.arquivo.value))) {
        ultimoConsultado = '';
        limparConsulta();
        form.origem_id.value = ehLoja ? u.loja_id : ''; form.destino_id.value = ''; form.total_volumes.value = 1; form.vendedor_nome.value = '';
        desenharVolumes(); atualizarVendedores(); desenharStatus();
      }
      if (form.arquivo.value.length >= 5) espera = setTimeout(consultar, 700);
    };
    form.arquivo.onblur = function () { consultar(); };
    form.arquivo.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); consultar(); } };
    form.origem_id.onchange = desenharStatus;
    form.destino_id.onchange = function () { atualizarVendedores(); desenharStatus(); };
    form.total_volumes.oninput = function () { desenharVolumes(); desenharStatus(); };
    form.vendedor_nome.addEventListener('input', function () {
      const v = form.vendedor_nome.value.trim().toLowerCase();
      form.querySelectorAll('[data-vendedor]').forEach(function (b) { b.classList.toggle('escolhido', b.dataset.vendedor.toLowerCase() === v); });
    });
    form.querySelectorAll('[data-volumes]').forEach(function (b) {
      b.onclick = function () {
        const n = Math.max(1, Math.min(99, (parseInt(form.total_volumes.value, 10) || 1) + Number(b.dataset.volumes)));
        form.total_volumes.value = n;
        form.total_volumes.dispatchEvent(new Event('input'));
      };
    });
    form.querySelectorAll('[data-destino]').forEach(function (b) {
      b.onclick = function () {
        if (form.destino_id.disabled) return;
        form.destino_id.value = b.dataset.destino;
        form.destino_id.dispatchEvent(new Event('change'));
      };
    });

    const desenharUltimos = function () {
      const caixa = el.querySelector('.ultimos');
      if (!Registro.ultimos.length) { caixa.innerHTML = ''; return; }
      caixa.innerHTML = blocoHtml('Registrados agora', '<div class="lista-arquivos">' + Registro.ultimos.slice(0, 10).map(function (r, i) {
        const selo = r.estado === 'enviando' ? '<span class="selo enviando-selo"><span class="girando mini"></span>Enviando...</span>'
          : r.estado === 'confirmar' ? '<span class="selo aviso">' + ICONES.alerta + 'Confirme</span>'
          : r.estado === 'erro' ? '<span class="selo erro-selo">' + ICONES.alerta + 'Não gravado</span>'
          : r.guardado ? '<span class="selo aviso">' + ICONES.nuvem + 'Aguardando internet</span>' : seloSituacao(r.status);
        return '<div class="item-arquivo' + (r.guardado ? ' guardado' : '') + (r.estado === 'erro' ? ' com-erro' : '') + '"><div class="item-topo"><span class="numero-arquivo">Arq. ' + esc(r.arquivo) + '</span>' + selo + '</div>' +
          '<div class="item-rota">' + esc(r.texto) + ' <span class="item-tempo">· ' + esc(r.hora) + '</span></div>' +
          (r.estado === 'erro' ? '<div class="erro-registro">' + esc(r.erro || '') + (r.dados ? ' <button type="button" class="link-desfazer" data-corrigir="' + i + '">Corrigir</button>' : '') + '</div>' : '') +
          '</div>';
      }).join('') + '</div>');
      ativarBlocos(caixa);
      caixa.querySelectorAll('[data-corrigir]').forEach(function (b) {
        b.onclick = function () {
          const item = Registro.ultimos[Number(b.dataset.corrigir)];
          if (!item || !item.dados) return;
          const d = item.dados;
          Registro.ultimos.splice(Number(b.dataset.corrigir), 1);
          desenharUltimos();
          form.arquivo.value = d.arquivo;
          form.origem_id.value = d.origem_id; form.destino_id.value = d.destino_id;
          form.total_volumes.value = d.total_volumes; form.vendedor_nome.value = d.vendedor_nome || ''; form.observacao.value = d.observacao || '';
          desenharVolumes(); atualizarVendedores(); desenharStatus();
          const radio = form.querySelector('input[name=status][value="' + d.status + '"]');
          if (radio) { radio.checked = true; radio.dispatchEvent(new Event('change')); }
          msg.innerHTML = '<div class="mensagem erro">' + esc(item.erro || '') + '</div>';
          form.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
      });
    };

    const limparFormulario = function () {
      form.arquivo.value = '';
      ultimoConsultado = '';
      lidoPelaCamera = false;
      limparMarcasLeitura();
      form.querySelector('.resultado-leitura').innerHTML = '';
      form.origem_id.value = ehLoja ? u.loja_id : ''; form.destino_id.value = '';
      form.total_volumes.value = 1; form.vendedor_nome.value = ''; form.observacao.value = '';
      limparConsulta();
      desenharVolumes();
      atualizarVendedores();
      desenharStatus();
      form.arquivo.focus();
    };

    form.onsubmit = async function (e) {
      e.preventDefault();
      msg.innerHTML = '';
      const arquivo = form.arquivo.value.replace(/\D/g, '');
      const status = (form.querySelector('input[name=status]:checked') || {}).value;
      const total = Math.max(1, parseInt(form.total_volumes.value, 10) || 1);
      const volumes = total > 1 ? volumesSelecionados() : [1];
      const erro = function (t) { msg.innerHTML = '<div class="mensagem erro">' + esc(t) + '</div>'; msg.scrollIntoView({ block: 'center', behavior: 'smooth' }); };
      if (arquivo.length < 3) return erro('Digite o número do arquivo.');
      if (consulta && consulta.semAcesso) return erro('Este arquivo não envolve a sua loja.');
      if (ehLoja && form.origem_id.value !== u.loja_id) return erro('Você só pode registrar arquivos que saem da ' + nomeLojaCurto(u.loja_id) + '.');
      if (!form.origem_id.value || !form.destino_id.value) return erro(ehLoja ? 'Toque na loja de destino.' : 'Escolha a loja de origem e a de destino.');
      if (form.origem_id.value === form.destino_id.value) return erro('A origem e o destino não podem ser a mesma loja.');
      if (!volumes.length) return erro('Marque pelo menos um volume.');
      if (!status) return erro('Escolha a situação.');
      Registro.ultimoStatus = status;
      const dados = {
        arquivo: arquivo,
        origem_id: form.origem_id.value,
        destino_id: form.destino_id.value,
        total_volumes: total,
        volumes: volumes,
        status: status,
        vendedor_nome: form.vendedor_nome.value.trim(),
        cd_id: status === 'NO_CD' && !form.querySelector('.campo-cd').classList.contains('oculto') ? form.cd_id.value : '',
        observacao: form.observacao.value.trim(),
        forma_registro: lidoPelaCamera ? 'CAMERA' : (ehCelular ? 'MANUAL' : 'WEB'),
        id_cliente: novoIdCliente(),
        data_hora_cliente: new Date().toISOString()
      };
      // Rápido: o registro entra na lista "Registrados agora" e o formulário já fica livre para o
      // próximo arquivo. O envio ao servidor acontece em segundo plano (Envio), um de cada vez.
      const hora = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      const item = { arquivo: arquivo, status: status, estado: 'enviando', hora: hora, dados: dados,
        texto: (NOMES_STATUS[status] || {}).titulo + (total > 1 ? ' · vol. ' + volumes.join(', ') + ' de ' + total : '') };
      Registro.ultimos.unshift(item);
      desenharUltimos();
      limparFormulario();
      toast('Arq. ' + arquivo + ' registrado.');
      const atualizarItem = function (mudancas) { Object.assign(item, mudancas); if (document.body.contains(form)) desenharUltimos(); };
      Envio.registrar(dados, {
        ok: function (r) {
          if (r.nadaMudou) { atualizarItem({ estado: 'ok', texto: r.mensagem }); return; }
          atualizarItem({ estado: 'ok', texto: (NOMES_STATUS[dados.status] || {}).titulo + (r.total_volumes > 1 ? ' · vol. ' + (r.volumes || []).join(', ') + ' de ' + r.total_volumes : '') });
          if (r.volumes_pendentes > 0) toast(r.volumes_pendentes + ' volume(s) do arquivo ' + r.arquivo + ' ainda não foram lidos nesta etapa.', true);
        },
        offline: function (servidor) { atualizarItem({ estado: 'ok', guardado: true }); toast((servidor ? 'O servidor não respondeu' : 'Sem internet') + ': arq. ' + arquivo + ' guardado no aparelho. Será enviado sozinho.'); },
        precisaConfirmar: function () { atualizarItem({ estado: 'confirmar' }); },
        confirmou: function () { atualizarItem({ estado: 'enviando' }); },
        cancelou: function () { atualizarItem({ estado: 'erro', erro: 'Registro cancelado.' }); },
        erro: function (e) { atualizarItem({ estado: 'erro', erro: e.message }); }
      });
    };

    // ----- Leitura da etiqueta pela foto -----
    const resultadoLeitura = form.querySelector('.resultado-leitura');
    const campoDe = function (nome) { return form[nome] ? form[nome].closest('.campo') : null; };

    function limparMarcasLeitura() {
      form.querySelectorAll('.campo.conferir, .campo.faltou, .campo.lido').forEach(function (c) { c.classList.remove('conferir', 'faltou', 'lido'); });
    }

    const marcarCampo = function (nome, confianca) {
      const c = campoDe(nome);
      if (!c) return;
      c.classList.remove('conferir', 'faltou', 'lido');
      c.classList.add(confianca === 'faltou' ? 'faltou' : confianca === 'alta' ? 'lido' : 'conferir');
      const tirar = function () { c.classList.remove('conferir', 'faltou'); };
      form[nome].addEventListener('change', tirar, { once: true });
      form[nome].addEventListener('input', tirar, { once: true });
    };

    const lerFoto = async function (arquivoFoto) {
      if (!arquivoFoto) return;
      msg.innerHTML = '';
      if (!navigator.onLine) {
        resultadoLeitura.innerHTML = '<div class="mensagem aviso">Sem internet: a leitura da foto precisa de conexão. Digite os dados abaixo.</div>';
        return;
      }
      resultadoLeitura.innerHTML = '<div class="carregando pequeno"><div class="girando"></div>Lendo a etiqueta...</div>';
      let leitura;
      try {
        const foto = await reduzirFoto(arquivoFoto, 1600, 0.85);
        const r = await chamar('lerEtiqueta', { imagem: foto, mime: 'image/jpeg' });
        if (!r.texto) {
          resultadoLeitura.innerHTML = '<div class="mensagem erro">Não consegui ler nada na foto. Tente de novo mais perto da etiqueta, com boa luz, ou digite os dados.</div>';
          return;
        }
        leitura = Leitor.interpretar(r.texto, Estado.base, { maiorArquivo: Estado.base.maior_arquivo });
      } catch (erro) {
        resultadoLeitura.innerHTML = '<div class="mensagem erro">' + esc(erro.offline ? 'Sem internet: digite os dados abaixo.' : erro.message) + '</div>';
        return;
      }
      await aplicarLeitura(leitura);
    };

    const aplicarLeitura = async function (l) {
      limparMarcasLeitura();
      lidoPelaCamera = true;
      // 1) Arquivo: consulta o servidor (se já existe, origem/destino vêm de lá)
      form.arquivo.value = l.arquivo || '';
      ultimoConsultado = '';
      if (l.arquivo) await consultar(true); else { limparConsulta(); }
      const existe = consulta && consulta.existe && consulta.transferencia;
      const avisos = l.avisos.slice();
      if (existe) {
        const t = consulta.transferencia;
        if (l.origem_id && l.origem_id !== t.origem_id || l.destino_id && l.destino_id !== t.destino_id) {
          avisos.push('A etiqueta parece dizer ' + nomeLojaCurto(l.origem_id) + ' → ' + nomeLojaCurto(l.destino_id) +
            ', mas o arquivo ' + t.arquivo + ' está registrado como ' + nomeLojaCurto(t.origem_id) + ' → ' + nomeLojaCurto(t.destino_id) + '. Confira o número.');
          marcarCampo('arquivo', 'baixa');
        }
        if (l.volume_total > 1 && l.volume_total !== t.total_volumes) avisos.push('A etiqueta diz ' + l.volume_total + ' volumes; o arquivo está com ' + t.total_volumes + '.');
        if (l.vendedor_nome && !form.vendedor_nome.value) { form.vendedor_nome.value = l.vendedor_nome; marcarCampo('vendedor_nome', l.confianca.vendedor); }
      } else {
        form.origem_id.value = l.origem_id || (ehLoja ? u.loja_id : '');
        form.destino_id.value = l.destino_id || '';
        form.total_volumes.value = l.volume_total || 1;
        form.vendedor_nome.value = l.vendedor_nome || '';
        marcarCampo('origem_id', l.confianca.origem_id);
        marcarCampo('destino_id', l.confianca.destino_id);
        if (l.volume_total > 1) marcarCampo('total_volumes', l.confianca.volume);
        if (l.vendedor_nome) marcarCampo('vendedor_nome', l.confianca.vendedor);
      }
      marcarCampo('arquivo', l.confianca.arquivo);
      // 2) Volume da caixa fotografada
      desenharVolumes();
      if (Number(form.total_volumes.value) > 1 && l.volume_atual) {
        form.querySelectorAll('input[name=vol]').forEach(function (c) { c.checked = Number(c.value) === l.volume_atual; });
      }
      atualizarVendedores();
      desenharStatus();
      // 3) Resumo do que foi lido
      const precisaConferir = ['origem_id', 'destino_id', 'arquivo'].filter(function (c) { return l.confianca[c] !== 'alta'; }).length > 0 || avisos.length;
      resultadoLeitura.innerHTML =
        '<div class="mensagem ' + (precisaConferir ? 'aviso' : 'ok') + '">' +
          '<b>' + (precisaConferir ? 'Confira os campos destacados antes de registrar.' : 'Etiqueta lida. Confira e registre.') + '</b>' +
          (avisos.length ? '<ul class="lista-avisos">' + avisos.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul>' : '') +
          '<details><summary>Texto lido da foto</summary><pre class="texto-lido">' + esc(l.texto) + '</pre></details>' +
        '</div>';
      resultadoLeitura.scrollIntoView({ block: 'start', behavior: 'smooth' });
    };

    form.querySelector('.entrada-foto').onchange = function (e) {
      const f = e.target.files && e.target.files[0];
      e.target.value = '';
      lerFoto(f);
    };

    desenharVolumes();
    atualizarVendedores();
    desenharStatus();
    desenharUltimos();
    const arqInicial = (parametros.get('arq') || '').replace(/\D/g, '');
    if (arqInicial) { form.arquivo.value = arqInicial; consultar(); }
    else if (!ehCelular) form.arquivo.focus();
  }

  function confirmarAvisos(avisos, aoConfirmar, aoCancelar) {
    abrirJanela('Confira antes de registrar',
      '<div class="mensagem aviso"><ul class="lista-avisos">' + avisos.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul></div>' +
      '<p class="descricao">Se estiver tudo certo, toque em <b>Registrar mesmo assim</b>.</p>',
      { textoSalvar: 'Registrar mesmo assim', aoSalvar: async function () { setTimeout(aoConfirmar, 0); }, aoCancelar: aoCancelar });
  }

  function formOcorrencia(arquivo, depois) {
    abrirJanela('Ocorrência no arquivo ' + arquivo,
      '<div class="campo"><label>Tipo</label><select name="tipo"><option value="">Selecione...</option>' +
        TIPOS_OCORRENCIA.map(function (t) { return '<option>' + esc(t) + '</option>'; }).join('') + '</select></div>' +
      '<div class="campo"><label>O que aconteceu?</label><textarea name="observacao" maxlength="300" placeholder="Ex.: chegou só o volume 1 de 2" required></textarea></div>',
      {
        textoSalvar: 'Registrar ocorrência',
        aoSalvar: async function (form) {
          if (!form.tipo.value) throw new Error('Escolha o tipo da ocorrência.');
          if (!form.observacao.value.trim()) throw new Error('Descreva o que aconteceu.');
          const r = await chamar('registrarOcorrencia', { arquivo: arquivo, tipo: form.tipo.value, observacao: form.observacao.value.trim() });
          toast(r.mensagem);
          depois();
        }
      });
  }

  function formResolverOcorrencia(arquivo, depois) {
    abrirJanela('Resolver ocorrência do arquivo ' + arquivo,
      '<div class="campo"><label>Como foi resolvida? <span class="opcional">(opcional)</span></label><textarea name="observacao" maxlength="300"></textarea></div>',
      {
        textoSalvar: 'Marcar como resolvida',
        aoSalvar: async function (form) {
          const r = await chamar('resolverOcorrencia', { arquivo: arquivo, observacao: form.observacao.value.trim() });
          toast(r.mensagem);
          depois();
        }
      });
  }

  /* =========================================================
   *  PÁGINA: REGISTROS GUARDADOS NO APARELHO
   * ========================================================= */
  function paginaPendentes(el) {
    const desenhar = function () {
      const itens = Fila.lista().filter(function (i) { return i.usuario_id === Estado.usuario.id; });
      el.innerHTML = '<h2>Guardados no aparelho</h2><p class="descricao">Registros feitos sem internet ou que precisam da sua confirmação.</p>' +
        '<div class="barra-acoes"><button class="botao" data-enviar' + (navigator.onLine ? '' : ' disabled') + '>Enviar agora</button>' +
        (navigator.onLine ? '' : '<span class="descricao" style="margin:0">Sem internet no momento.</span>') + '</div>' +
        (itens.length ? '<div class="lista-arquivos">' + itens.map(function (i) {
          const d = i.dados;
          let estado = '<span class="selo aviso">' + ICONES.nuvem + 'Aguardando internet</span>';
          let detalhe = '';
          let acoes = '<button class="botao secundario pequeno" data-descartar="' + esc(d.id_cliente) + '">Descartar</button>';
          if (i.estado === 'confirmar') {
            estado = '<span class="selo aviso">' + ICONES.alerta + 'Precisa confirmar</span>';
            detalhe = '<ul class="lista-avisos">' + (i.avisos || []).map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul>';
            acoes = '<button class="botao pequeno" data-confirmar="' + esc(d.id_cliente) + '">Confirmar e enviar</button> ' + acoes;
          } else if (i.estado === 'erro') {
            estado = '<span class="selo erro">' + ICONES.alerta + 'Não foi aceito</span>';
            detalhe = '<div class="mensagem erro">' + esc(i.mensagem) + '</div>';
            acoes = '<button class="botao secundario pequeno" data-tentar="' + esc(d.id_cliente) + '">Tentar de novo</button> ' + acoes;
          }
          return '<div class="item-arquivo' + (i.estado !== 'aguardando' ? ' alerta' : '') + '">' +
            '<div class="item-topo"><span class="numero-arquivo">Arq. ' + esc(d.arquivo) + '</span>' + estado + '</div>' +
            '<div class="item-rota">' + esc((NOMES_STATUS[d.status] || {}).titulo || d.status) + ' · ' + esc(nomeLojaCurto(d.origem_id)) + ' → ' + esc(nomeLojaCurto(d.destino_id)) +
              (d.total_volumes > 1 ? ' · vol. ' + esc(d.volumes.join(', ')) + ' de ' + d.total_volumes : '') +
              ' <span class="item-tempo">· feito em ' + esc(dataHora(d.data_hora_cliente)) + '</span></div>' +
            detalhe + '<div class="acoes-arquivo">' + acoes + '</div></div>';
        }).join('') + '</div>' : '<div class="vazio">Nada guardado. Todos os registros já foram enviados.</div>');

      const enviar = el.querySelector('[data-enviar]');
      enviar.onclick = async function () { enviar.disabled = true; await Fila.sincronizar(); desenhar(); };
      el.querySelectorAll('[data-descartar]').forEach(function (b) {
        b.onclick = function () {
          if (confirm('Descartar este registro? Ele não será enviado.')) { Fila.remover(b.dataset.descartar); desenhar(); }
        };
      });
      el.querySelectorAll('[data-confirmar]').forEach(function (b) {
        b.onclick = async function () {
          const item = Fila.lista().find(function (i) { return i.dados.id_cliente === b.dataset.confirmar; });
          item.dados.confirmar = true;
          Fila.alterar(b.dataset.confirmar, { dados: item.dados, estado: 'aguardando', avisos: null });
          await Fila.sincronizar();
          desenhar();
        };
      });
      el.querySelectorAll('[data-tentar]').forEach(function (b) {
        b.onclick = async function () {
          Fila.alterar(b.dataset.tentar, { estado: 'aguardando', mensagem: '' });
          await Fila.sincronizar();
          desenhar();
        };
      });
    };
    desenhar();
  }

  /** Diminui a foto para no máximo "lado" pixels e devolve em base64 (JPEG). */
  function reduzirFoto(arquivo, lado, qualidade) {
    return new Promise(function (ok, falha) {
      const leitor = new FileReader();
      leitor.onerror = function () { falha(new Error('Não foi possível abrir a foto.')); };
      leitor.onload = function () {
        const img = new Image();
        img.onerror = function () { falha(new Error('Arquivo de imagem inválido.')); };
        img.onload = function () {
          const escala = Math.min(1, lado / Math.max(img.width, img.height));
          const c = document.createElement('canvas');
          c.width = Math.round(img.width * escala);
          c.height = Math.round(img.height * escala);
          const ctx = c.getContext('2d');
          ctx.fillStyle = '#fff';
          ctx.fillRect(0, 0, c.width, c.height);
          ctx.drawImage(img, 0, 0, c.width, c.height);
          ok(c.toDataURL('image/jpeg', qualidade));
        };
        img.src = leitor.result;
      };
      leitor.readAsDataURL(arquivo);
    });
  }

  /* =========================================================
   *  DETALHE DE UM ARQUIVO (usado na lista)
   * ========================================================= */
  function cartaoArquivoHtml(consulta) {
    const t = consulta.transferencia;
    const pend = t.total_volumes - Object.keys(t.volumes_status || {}).filter(function (k) { return t.volumes_status[k] === t.status; }).length;
    const vols = Object.keys(t.volumes_status || {});
    return '<div class="cartao-arquivo">' +
      '<div class="item-topo"><span class="numero-arquivo">Arq. ' + esc(t.arquivo) + '</span>' + seloSituacao(t.status) + '</div>' +
      '<div class="item-rota">' + esc(nomeLojaCurto(t.origem_id)) + ' → ' + esc(nomeLojaCurto(t.destino_id)) +
        ' <span class="item-tempo">· desde ' + esc(dataHora(t.status_desde)) + '</span></div>' +
      '<div class="lista-chips">' +
        (t.vendedor_nome ? '<span class="selo vendedor">' + ICONES.pessoa + esc(t.vendedor_nome) + '</span>' : '') +
        chipsUse(t) +
        (t.total_volumes > 1 ? '<span class="selo">' + t.total_volumes + ' volumes</span>' : '') +
        (vols.length && pend > 0 ? '<span class="selo erro">' + pend + ' volume(s) ainda não lido(s) nesta etapa</span>' : '') +
      '</div>' +
      (t.total_volumes > 1 && vols.length ? '<div class="volumes-situacao">' + vols.sort(function (a, b) { return a - b; }).map(function (v) {
        return '<span>Vol. ' + esc(v) + '/' + t.total_volumes + ': <b>' + esc((NOMES_STATUS[t.volumes_status[v]] || {}).titulo || t.volumes_status[v]) + '</b></span>';
      }).join('') + '</div>' : '') +
      (t.ocorrencia ? '<div class="mensagem erro ocorrencia-aberta"><b>Ocorrência:</b> ' + esc(t.ocorrencia) + '</div>' : '') +
      '<div class="historico"><b>Histórico</b>' + (linhaDoTempoHtml(consulta.eventos) || '<p class="descricao">Sem registros.</p>') + '</div>' +
      '<p class="descricao pequena">Registrado em ' + esc(dataHora(t.criado_em)) + ' por ' + esc(t.criado_por || '—') + '.</p>' +
    '</div>';
  }

  /** Selos do arquivo importado do USE: peças e volumes ainda não informados. */
  function chipsUse(t) {
    return (t.pecas ? '<span class="selo">' + t.pecas + ' peça' + (t.pecas > 1 ? 's' : '') + '</span>' : '') +
      (t.fonte === 'USE' ? '<span class="selo">' + ICONES.importar + 'Importado do USE</span>' : '') +
      (t.volumes_desconhecidos ? '<span class="selo aviso">Volumes ainda não informados</span>' : '');
  }

  function avisoExcluidoHtml(ex) {
    if (!ex) return '';
    return '<div class="mensagem aviso">Este arquivo foi <b>excluído</b> em ' + esc(dataHora(ex.excluido_em)) + ' por ' + esc(ex.excluido_por) +
      (ex.motivo ? '. Motivo: ' + esc(ex.motivo) : '') + '.</div>';
  }

  /** Administrador e CEO: exclui o arquivo (qualquer situação), com motivo. */
  function formExcluirArquivo(t, depois) {
    abrirJanela('Excluir arquivo ' + t.arquivo,
      '<div class="mensagem aviso">O arquivo <b>' + esc(t.arquivo) + '</b> (' + esc(nomeLojaCurto(t.origem_id)) + ' → ' + esc(nomeLojaCurto(t.destino_id)) + ', ' +
        esc((NOMES_STATUS[t.status] || {}).titulo || t.status) + ') vai sair de todas as listas e painéis. ' +
        'O histórico fica guardado e a importação do USE não vai trazê-lo de volta.</div>' +
      '<div class="campo"><label>Motivo</label><textarea name="motivo" maxlength="300" placeholder="Ex.: transferência cancelada no USE" required></textarea></div>',
      {
        textoSalvar: 'Excluir arquivo',
        aoAbrir: function (f) { f.querySelector('button[type=submit]').classList.add('perigo'); },
        aoSalvar: async function (f) {
          const motivo = f.motivo.value.trim();
          if (motivo.length < 3) throw new Error('Informe o motivo da exclusão.');
          const r = await chamar('excluirArquivo', { arquivo: t.arquivo, motivo: motivo });
          toast(r.mensagem);
          depois();
        }
      });
  }

  async function abrirDetalhe(arquivo) {
    const form = abrirJanela('Arquivo ' + arquivo, '<div class="corpo-detalhe">' + carregandoHtml('Buscando...') + '</div>', {
      textoSalvar: 'Registrar situação',
      textoCancelar: 'Fechar',
      aoSalvar: async function () { location.hash = '#/registrar?arq=' + encodeURIComponent(arquivo); }
    });
    const corpo = form.querySelector('.corpo-detalhe');
    try {
      const r = await chamar('consultarArquivo', { arquivo: arquivo });
      if (r.semAcesso) corpo.innerHTML = '<div class="mensagem erro">Este arquivo não envolve a sua loja.</div>';
      else if (!r.existe) corpo.innerHTML = avisoExcluidoHtml(r.excluido) || '<div class="mensagem info">Arquivo não encontrado.</div>';
      else {
        corpo.innerHTML = cartaoArquivoHtml(r) +
          (ehAdmOuCeo() ? '<div class="acoes-arquivo"><button type="button" class="botao secundario pequeno botao-excluir" data-excluir>' + ICONES.lixeira + 'Excluir arquivo</button></div>' : '');
        const bExc = corpo.querySelector('[data-excluir]');
        if (bExc) bExc.onclick = function () {
          formExcluirArquivo(r.transferencia, function () {
            const janela = form.closest('.janela-fundo');
            if (janela) janela.remove();
            rotear(); // atualiza a tela que estava aberta (lista, início...)
          });
        };
      }
    } catch (erro) {
      corpo.innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
    }
  }

  /* =========================================================
   *  PERÍODO (usado na lista e nos relatórios)
   * ========================================================= */
  function diaIso(d) {
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }

  function intervaloPeriodo(codigo) {
    const hoje = new Date();
    const menos = function (dias) { const d = new Date(); d.setDate(d.getDate() - dias); return diaIso(d); };
    switch (codigo) {
      case 'HOJE': return { de: diaIso(hoje), ate: diaIso(hoje) };
      case '7': return { de: menos(6), ate: diaIso(hoje) };
      case '30': return { de: menos(29), ate: diaIso(hoje) };
      case '90': return { de: menos(89), ate: diaIso(hoje) };
      case 'MES': return { de: diaIso(new Date(hoje.getFullYear(), hoje.getMonth(), 1)), ate: diaIso(hoje) };
      case 'MES_PASSADO': return { de: diaIso(new Date(hoje.getFullYear(), hoje.getMonth() - 1, 1)), ate: diaIso(new Date(hoje.getFullYear(), hoje.getMonth(), 0)) };
      case 'TODOS': return { de: '', ate: '' };
      default: return null;
    }
  }

  function campoPeriodoHtml(codigo, de, ate) {
    const opcoes = [['HOJE', 'Hoje'], ['7', 'Últimos 7 dias'], ['30', 'Últimos 30 dias'], ['90', 'Últimos 90 dias'], ['MES', 'Este mês'],
      ['MES_PASSADO', 'Mês passado'], ['TODOS', 'Todo o período'], ['PERSONALIZADO', 'Escolher datas...']];
    return '<div class="campo"><label>Período (data do registro)</label><select name="periodo">' +
      opcoes.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === codigo ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>' +
      '<div class="linha-campos datas' + (codigo === 'PERSONALIZADO' ? '' : ' oculto') + '">' +
        '<div class="campo"><label>De</label><input type="date" name="de" value="' + esc(de || '') + '"></div>' +
        '<div class="campo"><label>Até</label><input type="date" name="ate" value="' + esc(ate || '') + '"></div>' +
      '</div>';
  }

  function lerPeriodo(form) {
    const codigo = form.periodo.value;
    const p = intervaloPeriodo(codigo);
    form.querySelector('.datas').classList.toggle('oculto', codigo !== 'PERSONALIZADO');
    if (p) { form.de.value = p.de; form.ate.value = p.ate; return p; }
    return { de: form.de.value, ate: form.ate.value };
  }

  function textoPeriodo(de, ate) {
    if (!de && !ate) return 'todo o período';
    if (de === ate) return data(de);
    return (de ? data(de) : 'início') + ' a ' + (ate ? data(ate) : 'hoje');
  }

  /* =========================================================
   *  PÁGINA: TRANSFERÊNCIAS (lista com filtros)
   * ========================================================= */
  const FiltrosLista = { periodo: '30', de: '', ate: '', origem_id: '', destino_id: '', situacao: '', arquivo: '', vendedor: '' };

  function paginaTransferencias(el) {
    const parametros = new URLSearchParams((location.hash.split('?')[1] || ''));
    if (parametros.get('situacao') || parametros.get('origem_id') || parametros.get('destino_id')) {
      Object.assign(FiltrosLista, {
        periodo: 'TODOS', de: '', ate: '', arquivo: '', vendedor: '',
        situacao: parametros.get('situacao') || '', origem_id: parametros.get('origem_id') || '', destino_id: parametros.get('destino_id') || ''
      });
    }
    const f = FiltrosLista;
    const situacoes = [['', 'Todas'], ['ABERTOS', 'Em aberto (não entregues)'], ['ATENCAO', 'Precisam de atenção'], ['SEPARADA', 'Aguardando coleta'],
      ['EM_TRANSITO', 'A caminho (com motorista ou no CD)'], ['COM_MOTORISTA', 'Com motorista'], ['NO_CD', 'No CD'], ['ENTREGUE', 'Entregues'],
      ['COM_VENDEDOR', 'Encomendas de vendedores (em aberto)']];
    const lojasOpcoes = function (sel) {
      return '<option value="">Todas</option>' + lojasOrdenadas(function (l) { return l.tipo === 'LOJA'; }).map(function (l) {
        return '<option value="' + esc(l.id) + '"' + (l.id === sel ? ' selected' : '') + '>' + esc(nomeLojaCurto(l.id)) + '</option>';
      }).join('');
    };
    el.innerHTML =
      '<h2>Transferências</h2><p class="descricao">Procure arquivos por período, loja, situação, número ou vendedor.</p>' +
      '<details class="cartao filtros" open><summary><b>Filtros</b><span class="resumo-filtros"></span></summary>' +
      '<form class="form-filtros" novalidate>' +
        '<div class="grade-filtros">' +
          '<div class="bloco-periodo">' + campoPeriodoHtml(f.periodo, f.de, f.ate) + '</div>' +
          '<div class="campo"><label>Situação</label><select name="situacao">' + situacoes.map(function (s) {
            return '<option value="' + s[0] + '"' + (s[0] === f.situacao ? ' selected' : '') + '>' + s[1] + '</option>'; }).join('') + '</select></div>' +
          '<div class="campo"><label>De (origem)</label><select name="origem_id">' + lojasOpcoes(f.origem_id) + '</select></div>' +
          '<div class="campo"><label>Para (destino)</label><select name="destino_id">' + lojasOpcoes(f.destino_id) + '</select></div>' +
          '<div class="campo"><label>Número do arquivo</label><input name="arquivo" inputmode="numeric" value="' + esc(f.arquivo) + '" placeholder="Ex.: 64425"></div>' +
          '<div class="campo"><label>Vendedor</label><input name="vendedor" value="' + esc(f.vendedor) + '" placeholder="Ex.: Julio"></div>' +
        '</div>' +
        '<div class="barra-acoes"><button type="button" class="botao secundario" data-limpar>Limpar filtros</button><span class="espaco"></span>' +
          '<button type="button" class="botao secundario" data-excel>' + ICONES.baixar + 'Baixar Excel</button></div>' +
      '</form></details>' +
      '<div class="resultado-lista"></div>';

    const form = el.querySelector('form');
    const saida = el.querySelector('.resultado-lista');
    let ultimo = null;
    let pedido = 0;
    // Seleção de vários arquivos (v3.8): adm, CEO e motorista marcam a situação; adm e CEO também excluem.
    const podeLote = ['ADM', 'CEO', 'MOTORISTA'].indexOf(Estado.usuario.perfil) >= 0;
    const selecionados = new Set();

    const atualizarSelecao = function () {
      if (!podeLote || !ultimo) return;
      const visiveis = ultimo.r.itens.map(function (t) { return String(t.arquivo); });
      saida.querySelectorAll('[data-item]').forEach(function (item) {
        const marcado = selecionados.has(item.getAttribute('data-item'));
        item.classList.toggle('selecionado', marcado);
        const caixa = item.querySelector('[data-sel]');
        if (caixa) caixa.checked = marcado;
      });
      const todos = saida.querySelector('[data-sel-todos]');
      if (todos) {
        todos.checked = visiveis.length > 0 && visiveis.every(function (a) { return selecionados.has(a); });
        todos.indeterminate = !todos.checked && selecionados.size > 0;
      }
      const barra = saida.querySelector('.barra-lote');
      if (!barra) return;
      barra.hidden = selecionados.size === 0;
      document.body.classList.toggle('com-barra-lote', selecionados.size > 0);
      barra.innerHTML = selecionados.size === 0 ? '' :
        '<span class="lote-qtd"><b>' + selecionados.size + '</b> selecionado(s)</span>' +
        '<span class="lote-divisor"></span>' +
        '<span class="lote-rotulo">Marcar como:</span>' +
        '<div class="lote-botoes">' +
          '<button type="button" class="botao-lote motorista" data-lote="COM_MOTORISTA">' + ICONES.caminhao + 'Com motorista</button>' +
          '<button type="button" class="botao-lote cd" data-lote="NO_CD">' + ICONES.armazem + 'No CD</button>' +
          '<button type="button" class="botao-lote entregue" data-lote="ENTREGUE">' + ICONES.certo + 'Entregue</button>' +
        '</div>' +
        '<span class="espaco"></span>' +
        (ehAdmOuCeo() ? '<button type="button" class="botao-lote excluir" data-lote-excluir>' + ICONES.lixeira + 'Excluir</button>' : '') +
        '<button type="button" class="botao-lote limpar" data-lote-limpar>Limpar</button>';
    };

    const listaSelecionada = function () {
      return Array.from(selecionados).sort(function (a, b) { return Number(a) - Number(b); });
    };
    const chipsArquivos = function (lista) {
      return '<div class="lista-chips chips-lote">' + lista.slice(0, 60).map(function (a) { return '<span class="selo">' + esc(a) + '</span>'; }).join('') +
        (lista.length > 60 ? '<span class="selo">+' + (lista.length - 60) + '</span>' : '') + '</div>';
    };
    const depoisDoLote = function (r) {
      toast(r.mensagem, r.erros && r.erros.length > 0);
      if (r.erros && r.erros.length) {
        abrirJanela('Arquivos que não foram alterados',
          '<div class="mensagem aviso"><ul class="lista-avisos">' + r.erros.map(function (e) {
            return '<li><b>' + esc(e.arquivo) + ':</b> ' + esc(e.erro) + '</li>'; }).join('') + '</ul></div>',
          { textoSalvar: 'Entendi', semCancelar: true, aoSalvar: async function () {} });
      }
      selecionados.clear();
      buscar();
    };

    const marcarLote = async function (status, botao) {
      const arquivos = listaSelecionada();
      const nome = (NOMES_STATUS[status] || {}).titulo || status;
      if (botao) botao.disabled = true;
      let previa;
      try {
        previa = await chamar('registrarLote', { arquivos: arquivos, status: status });
      } catch (erro) {
        toast(erro.message, true);
        if (botao) botao.disabled = false;
        return;
      }
      if (botao) botao.disabled = false;
      const r = previa.resumo;
      const ignorar = [];
      if (r.ja_estao.length) ignorar.push(r.ja_estao.length + ' já estão como "' + nome + '": ' + r.ja_estao.join(', '));
      if (r.bloqueados.length) ignorar.push(r.bloqueados.length + ' já foram entregues (só o administrador altera): ' + r.bloqueados.join(', '));
      if (r.nao_encontrados.length) ignorar.push(r.nao_encontrados.length + ' não foram encontrados: ' + r.nao_encontrados.join(', '));
      if (!r.marcar.length) {
        abrirJanela('Nada para marcar', '<div class="mensagem info"><ul class="lista-avisos">' + ignorar.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>',
          { textoSalvar: 'Entendi', semCancelar: true, aoSalvar: async function () {} });
        return;
      }
      abrirJanela('Marcar ' + r.marcar.length + ' arquivo(s) como "' + nome + '"?',
        chipsArquivos(r.marcar) +
        (r.pula_etapa.length ? '<div class="mensagem aviso">' + r.pula_etapa.length + ' arquivo(s) vão pular uma etapa do caminho normal: ' + esc(r.pula_etapa.join(', ')) + '.</div>' : '') +
        (ignorar.length ? '<div class="mensagem info"><b>Serão ignorados:</b><ul class="lista-avisos">' + ignorar.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' : '') +
        '<p class="descricao">Todos os volumes de cada arquivo são marcados. O registro entra no histórico de cada arquivo com o seu nome.</p>',
        {
          textoSalvar: 'Marcar ' + r.marcar.length + ' arquivo(s)',
          aoSalvar: async function () {
            const final = await chamar('registrarLote', { arquivos: r.marcar, status: status, confirmar: true });
            depoisDoLote(final);
          }
        });
    };

    const excluirLote = function () {
      const arquivos = listaSelecionada();
      abrirJanela('Excluir ' + arquivos.length + ' arquivo(s)?',
        chipsArquivos(arquivos) +
        '<div class="mensagem aviso">Eles saem de todas as listas e painéis. O histórico fica guardado e a importação do USE não traz de volta.</div>' +
        '<div class="campo"><label>Motivo (vale para todos)</label><textarea name="motivo" maxlength="300" placeholder="Ex.: transferências canceladas no USE" required></textarea></div>',
        {
          textoSalvar: 'Excluir ' + arquivos.length + ' arquivo(s)',
          aoAbrir: function (f) { f.querySelector('button[type=submit]').classList.add('perigo'); },
          aoSalvar: async function (f) {
            const motivo = f.motivo.value.trim();
            if (motivo.length < 3) throw new Error('Informe o motivo da exclusão.');
            depoisDoLote(await chamar('excluirLote', { arquivos: arquivos, motivo: motivo }));
          }
        });
    };

    if (podeLote) {
      saida.addEventListener('change', function (e) {
        const caixa = e.target.closest('[data-sel]');
        if (caixa) {
          const a = caixa.getAttribute('data-sel');
          if (caixa.checked) selecionados.add(a); else selecionados.delete(a);
          atualizarSelecao();
          return;
        }
        if (e.target.closest('[data-sel-todos]') && ultimo) {
          const marcar = e.target.checked;
          ultimo.r.itens.forEach(function (t) { if (marcar) selecionados.add(String(t.arquivo)); else selecionados.delete(String(t.arquivo)); });
          atualizarSelecao();
        }
      });
      saida.addEventListener('click', function (e) {
        const b = e.target.closest('[data-lote]');
        if (b) { marcarLote(b.getAttribute('data-lote'), b); return; }
        if (e.target.closest('[data-lote-excluir]')) { excluirLote(); return; }
        if (e.target.closest('[data-lote-limpar]')) { selecionados.clear(); atualizarSelecao(); }
      });
    }

    const filtrosAtuais = function () {
      const p = lerPeriodo(form);
      Object.assign(FiltrosLista, {
        periodo: form.periodo.value, de: p.de, ate: p.ate, origem_id: form.origem_id.value, destino_id: form.destino_id.value,
        situacao: form.situacao.value, arquivo: form.arquivo.value.replace(/\D/g, ''), vendedor: form.vendedor.value.trim()
      });
      return { de: p.de, ate: p.ate, origem_id: FiltrosLista.origem_id, destino_id: FiltrosLista.destino_id, situacao: FiltrosLista.situacao, arquivo: FiltrosLista.arquivo, vendedor: FiltrosLista.vendedor };
    };

    const buscar = async function () {
      const filtros = filtrosAtuais();
      const meu = ++pedido;
      el.querySelector('.resumo-filtros').textContent = ' · ' + textoPeriodo(filtros.de, filtros.ate);
      saida.innerHTML = carregandoHtml('Buscando arquivos...');
      try {
        const r = await chamar('listarTransferencias', filtros);
        if (meu !== pedido) return;
        ultimo = { filtros: filtros, r: r };
        // Seleção: fica só o que continua na lista
        const naLista = {};
        r.itens.forEach(function (t) { naLista[String(t.arquivo)] = true; });
        Array.from(selecionados).forEach(function (a) { if (!naLista[a]) selecionados.delete(a); });
        const abertos = r.itens.filter(function (t) { return t.status !== 'ENTREGUE'; }).length;
        const atencao = r.itens.filter(function (t) { return (t.status !== 'ENTREGUE' && t.atrasado) || t.volumes_pendentes > 0 || t.ocorrencia; }).length;
        saida.innerHTML =
          (podeLote && r.itens.length ? '<label class="selecionar-todos"><input type="checkbox" data-sel-todos> Selecionar todos' +
            (r.limitado ? ' (os ' + r.itens.length + ' mostrados)' : '') + '</label>' : '') +
          '<div class="resumo-lista"><b>' + r.total + '</b> arquivo(s) · ' + abertos + ' em aberto · ' + (r.itens.length - abertos) + ' entregue(s)' +
            (atencao ? ' · <span class="texto-erro">' + atencao + ' precisam de atenção</span>' : '') +
            (r.limitado ? '<br><small>Mostrando os ' + r.itens.length + ' mais recentes. Use os filtros para refinar.</small>' : '') +
            (r.arquivo_morto === false && (!filtros.situacao || filtros.situacao === 'ENTREGUE')
              ? '<br><small>Entregues há mais de ' + esc(r.dias_arquivo_morto) + ' dias ficam no arquivo morto. Para vê-los, pesquise o número ou escolha "Todo o período" ou um período mais antigo.</small>' : '') + '</div>' +
          (podeLote ? '<div class="barra-lote" hidden></div>' : '') +
          listaArquivosHtml(r.itens, 'ambos', 'Nenhum arquivo encontrado com esses filtros.', podeLote ? { selecao: selecionados } : null);
        atualizarSelecao();
      } catch (erro) {
        if (meu === pedido) saida.innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
      }
    };

    let espera;
    const buscarDepois = function () { clearTimeout(espera); espera = setTimeout(buscar, 450); };
    form.onchange = function (e) { if (e.target.name !== 'arquivo' && e.target.name !== 'vendedor') buscar(); };
    form.arquivo.oninput = buscarDepois;
    form.vendedor.oninput = buscarDepois;
    form.onsubmit = function (e) { e.preventDefault(); buscar(); };
    el.querySelector('[data-limpar]').onclick = function () {
      Object.assign(FiltrosLista, { periodo: '30', de: '', ate: '', origem_id: '', destino_id: '', situacao: '', arquivo: '', vendedor: '' });
      location.hash = '#/transferencias';
      paginaTransferencias(el);
    };
    el.querySelector('[data-excel]').onclick = function () {
      if (!ultimo) return;
      Xlsx.baixar('transferencias-' + diaIso(new Date()) + '.xlsx', [abaTransferencias(ultimo.r.itens)]);
    };
    saida.addEventListener('click', function (e) {
      const a = e.target.closest('a[href*="arq="]');
      if (!a) return;
      e.preventDefault();
      abrirDetalhe(decodeURIComponent(a.getAttribute('href').split('arq=')[1] || ''));
    });
    if (window.matchMedia('(max-width: 700px)').matches) el.querySelector('details.filtros').open = false;
    buscar();
  }

  function abaTransferencias(itens) {
    return {
      nome: 'Transferências',
      colunas: [{ titulo: 'Arquivo', largura: 10 }, { titulo: 'Origem', largura: 26 }, { titulo: 'Destino', largura: 26 }, { titulo: 'Situação', largura: 18 },
        { titulo: 'Na situação desde', largura: 17 }, { titulo: 'Dias na situação', largura: 10 }, { titulo: 'Volumes', largura: 9 },
        { titulo: 'Volumes faltando', largura: 10 }, { titulo: 'Vendedor', largura: 16 }, { titulo: 'Atrasado', largura: 9 },
        { titulo: 'Ocorrência', largura: 40 }, { titulo: 'Registrado em', largura: 17 }, { titulo: 'Registrado por', largura: 18 },
        { titulo: 'Última atualização', largura: 17 }, { titulo: 'Atualizado por', largura: 18 }],
      linhas: itens.map(function (t) {
        return [Number(t.arquivo) || t.arquivo, nomeLojaCurto(t.origem_id), nomeLojaCurto(t.destino_id), (SITUACOES[t.status] || {}).texto || t.status,
          dataHora(t.desde), t.dias, t.total_volumes, t.volumes_pendentes || 0, t.vendedor_nome || '', t.atrasado ? 'Sim' : '',
          t.ocorrencia || '', dataHora(t.criado_em), t.criado_por || '', dataHora(t.atualizado_em), t.atualizado_por || ''];
      })
    };
  }

  /* =========================================================
   *  PÁGINA: RELATÓRIOS
   * ========================================================= */
  const FiltroRelatorio = { periodo: 'MES', de: '', ate: '' };

  function paginaRelatorios(el) {
    el.innerHTML =
      '<h2>Relatórios</h2><p class="descricao">Resumo das transferências no período, por loja e por vendedor. Tudo pode ser baixado em Excel.</p>' +
      '<form class="cartao form-relatorio" novalidate><div class="grade-filtros">' +
        '<div class="bloco-periodo">' + campoPeriodoHtml(FiltroRelatorio.periodo, FiltroRelatorio.de, FiltroRelatorio.ate) + '</div>' +
      '</div><div class="barra-acoes"><span class="espaco"></span>' +
        '<button type="button" class="botao" data-excel disabled>' + ICONES.baixar + 'Baixar relatório completo em Excel</button></div></form>' +
      '<div class="resultado-relatorio"></div>';
    const form = el.querySelector('form');
    const saida = el.querySelector('.resultado-relatorio');
    let atual = null;
    let pedido = 0;

    const n = function (v) { return v === null || v === undefined ? '—' : String(v).replace('.', ','); };

    const carregar = async function () {
      const p = lerPeriodo(form);
      Object.assign(FiltroRelatorio, { periodo: form.periodo.value, de: p.de, ate: p.ate });
      const meu = ++pedido;
      el.querySelector('[data-excel]').disabled = true;
      saida.innerHTML = carregandoHtml('Calculando...');
      try {
        const r = await chamar('relatorio', { de: p.de, ate: p.ate });
        if (meu !== pedido) return;
        atual = r;
        const t = r.totais;
        saida.innerHTML =
          '<p class="descricao">Período: <b>' + esc(textoPeriodo(r.de, r.ate)) + '</b>. "Em aberto", "atrasados" e "no CD" mostram a situação de agora.</p>' +
          '<div class="grade">' +
            numeroHtml(t.arquivos, 'Arquivos registrados no período', '', 'caixa') +
            numeroHtml(t.entregues, 'Entregues no período', '', 'certo') +
            numeroHtml(n(t.dias_medio_entrega), 'Dias em média até a entrega', '', 'caminhao') +
            numeroHtml(t.em_aberto, 'Em aberto agora', '', 'lista') +
            numeroHtml(t.atrasados, 'Atrasados agora', t.atrasados ? 'realce-erro' : '', 'alerta') +
            numeroHtml(t.no_cd, 'No CD agora', 'cd', 'armazem') +
            numeroHtml(t.ocorrencias, 'Ocorrências no período', t.ocorrencias ? 'realce-erro' : '', 'alerta') +
          '</div>' +
          blocoHtml('Por loja', '<div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Loja</th><th>Enviados</th><th>Recebidos</th><th>A receber</th>' +
            '<th>Aguardando coleta</th><th>Atrasados</th><th>Ocorrências</th><th>Dias até entrega</th></tr></thead><tbody>' +
            r.por_loja.map(function (l) {
              return '<tr><td data-rotulo="Loja"><b>' + esc(nomeLojaCurto(l.loja_id)) + '</b></td><td data-rotulo="Enviados">' + l.enviados + '</td>' +
                '<td data-rotulo="Recebidos">' + l.recebidos + '</td><td data-rotulo="A receber">' + l.a_receber + '</td>' +
                '<td data-rotulo="Aguardando coleta">' + l.aguardando_coleta + '</td>' +
                '<td data-rotulo="Atrasados">' + (l.atrasados ? '<span class="texto-erro">' + l.atrasados + '</span>' : 0) + '</td>' +
                '<td data-rotulo="Ocorrências">' + l.ocorrencias + '</td><td data-rotulo="Dias até entrega">' + n(l.dias_medio_entrega) + '</td></tr>';
            }).join('') + '</tbody></table></div>') +
          blocoHtml('Por vendedor (' + r.por_vendedor.length + ')', r.por_vendedor.length ?
            '<div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Vendedor</th><th>Loja (destino)</th><th>Arquivos</th><th>Entregues</th><th>Em aberto</th></tr></thead><tbody>' +
            r.por_vendedor.map(function (v) {
              return '<tr><td data-rotulo="Vendedor"><b>' + esc(v.vendedor_nome) + '</b></td><td data-rotulo="Loja">' + esc(nomeLojaCurto(v.destino_id)) + '</td>' +
                '<td data-rotulo="Arquivos">' + v.arquivos + '</td><td data-rotulo="Entregues">' + v.entregues + '</td><td data-rotulo="Em aberto">' + v.em_aberto + '</td></tr>';
            }).join('') + '</tbody></table></div>' : '<div class="vazio pequeno">Nenhum arquivo com vendedor no período.</div>');
        ativarBlocos(saida);
        el.querySelector('[data-excel]').disabled = false;
      } catch (erro) {
        if (meu === pedido) saida.innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
      }
    };

    form.onchange = carregar;
    form.onsubmit = function (e) { e.preventDefault(); carregar(); };
    el.querySelector('[data-excel]').onclick = async function () {
      const botao = this;
      if (!atual) return;
      botao.disabled = true;
      const textoBotao = botao.innerHTML;
      botao.textContent = 'Preparando...';
      try {
        const [lista, eventos] = await Promise.all([
          chamar('listarTransferencias', { de: atual.de, ate: atual.ate }),
          chamar('listarEventos', { de: atual.de, ate: atual.ate })
        ]);
        const t = atual.totais;
        Xlsx.baixar('relatorio-' + (atual.de || 'inicio') + '-a-' + (atual.ate || diaIso(new Date())) + '.xlsx', [
          { nome: 'Resumo', colunas: [{ titulo: 'Indicador', largura: 40 }, { titulo: 'Valor', largura: 14 }], linhas: [
            ['Empresa', (Estado.base.config || {}).empresa_nome || ''], ['Período', textoPeriodo(atual.de, atual.ate)],
            ['Gerado em', dataHora(new Date().toISOString())], ['Arquivos registrados no período', t.arquivos], ['Entregues no período', t.entregues],
            ['Dias em média até a entrega', t.dias_medio_entrega === null ? '' : t.dias_medio_entrega], ['Em aberto agora', t.em_aberto],
            ['Atrasados agora', t.atrasados], ['No CD agora', t.no_cd], ['Ocorrências no período', t.ocorrencias]] },
          { nome: 'Por loja', colunas: [{ titulo: 'Loja', largura: 28 }, { titulo: 'Enviados', largura: 10 }, { titulo: 'Recebidos', largura: 10 },
            { titulo: 'A receber', largura: 10 }, { titulo: 'Aguardando coleta', largura: 12 }, { titulo: 'Atrasados', largura: 10 },
            { titulo: 'Ocorrências', largura: 11 }, { titulo: 'Dias até entrega (média)', largura: 14 }],
            linhas: atual.por_loja.map(function (l) { return [nomeLojaCurto(l.loja_id), l.enviados, l.recebidos, l.a_receber, l.aguardando_coleta, l.atrasados, l.ocorrencias, l.dias_medio_entrega === null ? '' : l.dias_medio_entrega]; }) },
          { nome: 'Por vendedor', colunas: [{ titulo: 'Vendedor', largura: 20 }, { titulo: 'Loja (destino)', largura: 28 }, { titulo: 'Arquivos', largura: 10 },
            { titulo: 'Entregues', largura: 10 }, { titulo: 'Em aberto', largura: 10 }],
            linhas: atual.por_vendedor.map(function (v) { return [v.vendedor_nome, nomeLojaCurto(v.destino_id), v.arquivos, v.entregues, v.em_aberto]; }) },
          abaTransferencias(lista.itens),
          { nome: 'Histórico de registros', colunas: [{ titulo: 'Data e hora', largura: 17 }, { titulo: 'Arquivo', largura: 10 }, { titulo: 'Origem', largura: 24 },
            { titulo: 'Destino', largura: 24 }, { titulo: 'Registro', largura: 22 }, { titulo: 'Volumes', largura: 9 }, { titulo: 'Local', largura: 22 },
            { titulo: 'Usuário', largura: 18 }, { titulo: 'Forma', largura: 9 }, { titulo: 'Observação', largura: 40 }],
            linhas: eventos.map(function (e) {
              const nomeEv = e.status === 'OCORRENCIA' ? 'Ocorrência' : e.status === 'OCORRENCIA_RESOLVIDA' ? 'Ocorrência resolvida' : ((NOMES_STATUS[e.status] || {}).titulo || e.status);
              const forma = { CAMERA: 'Câmera', MANUAL: 'Celular', WEB: 'Computador', USE: 'Importado do USE' }[e.forma_registro] || e.forma_registro;
              return [dataHora(e.data_hora), Number(e.arquivo) || e.arquivo, nomeLojaCurto(e.origem_id), nomeLojaCurto(e.destino_id), nomeEv, e.volumes, e.local_id ? nomeLojaCurto(e.local_id) : '', e.usuario_nome, forma, e.observacao];
            }) }
        ]);
      } catch (erro) {
        toast(erro.message, true);
      }
      botao.disabled = false;
      botao.innerHTML = textoBotao;
    };
    carregar();
  }

  /* =========================================================
   *  CONFIGURAÇÕES: APARÊNCIA (logo e cor)
   * ========================================================= */
  function reduzirLogo(arquivo) {
    return new Promise(function (ok, falha) {
      const leitor = new FileReader();
      leitor.onerror = function () { falha(new Error('Não foi possível abrir a imagem.')); };
      leitor.onload = function () {
        const img = new Image();
        img.onerror = function () { falha(new Error('Arquivo de imagem inválido.')); };
        img.onload = function () {
          const tentativas = [180, 140, 110, 90, 70];
          for (let i = 0; i < tentativas.length; i++) {
            const escala = Math.min(1, tentativas[i] / Math.max(img.width, img.height));
            const c = document.createElement('canvas');
            c.width = Math.max(1, Math.round(img.width * escala));
            c.height = Math.max(1, Math.round(img.height * escala));
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            let url = c.toDataURL('image/png');
            if (url.length > 44000) url = c.toDataURL('image/webp', 0.9);
            if (url.indexOf('data:image/webp') !== 0 && url.length > 44000) continue;
            if (url.length <= 44000) return ok(url);
          }
          falha(new Error('A imagem é muito detalhada. Tente um logo mais simples.'));
        };
        img.src = leitor.result;
      };
      leitor.readAsDataURL(arquivo);
    });
  }

  function paginaAparencia(el) {
    const corpo = cabecalhoConfig(el, '#/config/aparencia');
    const c = Estado.base.config;
    let logo = c.empresa_logo || '';
    const cores = ['#1d4ed8', '#0f766e', '#15803d', '#b91c1c', '#c2410c', '#7c3aed', '#be185d', '#334155'];
    corpo.innerHTML = '<div class="cartao" style="max-width:560px;margin-bottom:14px"><b>Backup automático</b>' +
        '<p class="descricao pequena" style="margin:4px 0 0">Último backup: <b>' + esc(textoUltimoBackup()) + '</b>. Cópia diária da planilha na pasta "Rastreia - Backups" do Google Drive (guarda os 30 mais recentes).</p>' +
        (avisoBackup() ? '<div class="mensagem aviso" style="margin-top:8px">' + esc(avisoBackup()) + '</div>' : '') + '</div>' +
      '<form class="cartao" style="max-width:560px" novalidate><div class="msg"></div>' +
      '<div class="campo"><label>Logo da empresa</label>' +
        '<div class="previa-logo">' + (logo ? '<img src="' + esc(logo) + '" alt="">' : '<span class="descricao">Sem logo</span>') + '</div>' +
        '<div class="barra-acoes"><label class="botao secundario">Escolher imagem<input type="file" accept="image/*" class="oculto" data-logo></label>' +
        '<button type="button" class="botao secundario" data-remover>Remover logo</button></div>' +
        '<div class="ajuda">Aparece no topo do sistema e na tela de entrada. A imagem é reduzida automaticamente.</div></div>' +
      '<div class="campo"><label>Cor principal</label><div class="cores">' +
        cores.map(function (cor) { return '<button type="button" class="amostra-cor" data-cor="' + cor + '" style="background:' + cor + '" aria-label="' + cor + '"></button>'; }).join('') +
        '<input type="color" name="cor" value="' + esc(c.cor_principal || '#1d4ed8') + '"></div></div>' +
      '<button class="botao" type="submit">Salvar aparência</button></form>';
    const form = corpo.querySelector('form');
    const previa = form.querySelector('.previa-logo');
    form.querySelector('[data-logo]').onchange = async function (e) {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      try {
        logo = await reduzirLogo(f);
        previa.innerHTML = '<img src="' + esc(logo) + '" alt="">';
      } catch (erro) { toast(erro.message, true); }
    };
    form.querySelector('[data-remover]').onclick = function () { logo = ''; previa.innerHTML = '<span class="descricao">Sem logo</span>'; };
    form.querySelectorAll('[data-cor]').forEach(function (b) {
      b.onclick = function () { form.cor.value = b.dataset.cor; aplicarTema({ cor_principal: b.dataset.cor }); };
    });
    form.cor.oninput = function () { aplicarTema({ cor_principal: form.cor.value }); };
    form.onsubmit = async function (e) {
      e.preventDefault();
      const botao = form.querySelector('button[type=submit]');
      botao.disabled = true;
      try {
        Estado.base.config = await chamar('salvarConfig', { itens: { empresa_logo: logo, cor_principal: form.cor.value } });
        salvarCacheBase(Estado.base);
        aplicarTema(Estado.base.config);
        toast('Aparência salva.');
        rotear();
      } catch (erro) {
        form.querySelector('.msg').innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
        botao.disabled = false;
      }
    };
  }

  /* =========================================================
   *  CONFIGURAÇÕES: LEITURA DE ETIQUETAS
   * ========================================================= */
  function paginaLeitura(el) {
    const corpo = cabecalhoConfig(el, '#/config/leitura');
    const c = Estado.base.config;
    const servico = c.ocr_servico || 'GEMINI';
    corpo.innerHTML =
      '<form class="cartao" style="max-width:640px" novalidate><div class="msg"></div>' +
        '<div class="campo"><label>Serviço que lê a foto</label><select name="servico">' +
          '<option value="GEMINI"' + (servico === 'GEMINI' ? ' selected' : '') + '>Gemini (recomendado: melhor com letra de mão)</option>' +
          '<option value="VISION"' + (servico === 'VISION' ? ' selected' : '') + '>Google Cloud Vision</option>' +
          '<option value="DRIVE"' + (servico === 'DRIVE' ? ' selected' : '') + '>OCR do Google Drive (sem chave, lê pior)</option>' +
        '</select></div>' +
        '<div class="explica explica-GEMINI"><div class="mensagem info"><b>Como pegar a chave do Gemini (grátis, sem cartão):</b><ol>' +
          '<li>Entre em <b>aistudio.google.com</b> com a conta Google da empresa.</li>' +
          '<li>Clique em <b>Get API key</b> e depois em <b>Criar chave de API</b>.</li><li>Copie a chave e cole no campo abaixo.</li></ol>' +
          'No plano gratuito há um limite diário de leituras, e o Google pode usar as fotos enviadas para melhorar os serviços dele (são só fotos de etiquetas).</div></div>' +
        '<div class="explica explica-VISION"><div class="mensagem info"><b>Google Cloud Vision:</b> as primeiras 1.000 leituras do mês são grátis, mas o Google exige cadastrar um cartão (faturamento) no Google Cloud. ' +
          'Crie um projeto em console.cloud.google.com, ative a "Cloud Vision API" e crie uma chave de API.</div></div>' +
        '<div class="explica explica-DRIVE"><div class="mensagem info"><b>OCR do Google Drive:</b> não precisa de chave e é grátis, mas lê letra de mão bem pior. ' +
          'Na primeira leitura pode ser preciso autorizar o acesso ao Drive no Apps Script (rode a função configurarPlanilha de novo).</div></div>' +
        '<div class="campo campo-chave"><label>Chave da API</label><input name="chave" type="password" autocomplete="off" placeholder="' +
          (c.ocr_chave_configurada === 'SIM' ? '•••••••• chave já configurada (deixe em branco para manter)' : 'Cole aqui a chave') + '">' +
          '<div class="ajuda">A chave fica guardada só no servidor. Os usuários nunca veem.</div></div>' +
        '<div class="campo campo-modelo"><label>Modelo do Gemini</label><input name="modelo" value="' + esc(c.ocr_modelo || 'gemini-3.5-flash-lite') + '">' +
          '<div class="ajuda">Só mude se o Google desativar este modelo (veja a lista em aistudio.google.com).</div></div>' +
        '<button class="botao" type="submit">Salvar</button>' +
      '</form>' +
      '<div class="cartao" style="max-width:640px"><h3 style="margin-top:0">Testar leitura</h3>' +
        '<p class="descricao">Envie a foto de uma etiqueta para ver o que o sistema entende. Nada é registrado.</p>' +
        '<label class="botao secundario">' + ICONES.registrar + 'Escolher foto<input type="file" accept="image/*" capture="environment" class="oculto" data-teste></label>' +
        '<div class="resultado-teste"></div></div>';
    const form = corpo.querySelector('form');
    const ajustar = function () {
      const s = form.servico.value;
      corpo.querySelectorAll('.explica').forEach(function (e) { e.classList.toggle('oculto', !e.classList.contains('explica-' + s)); });
      form.querySelector('.campo-chave').classList.toggle('oculto', s === 'DRIVE');
      form.querySelector('.campo-modelo').classList.toggle('oculto', s !== 'GEMINI');
    };
    form.servico.onchange = ajustar;
    ajustar();
    form.onsubmit = async function (e) {
      e.preventDefault();
      const itens = { ocr_servico: form.servico.value, ocr_modelo: form.modelo.value.trim() || 'gemini-3.5-flash-lite' };
      if (form.chave.value.trim()) itens.ocr_chave = form.chave.value.trim();
      const botao = form.querySelector('button[type=submit]');
      botao.disabled = true;
      try {
        Estado.base.config = await chamar('salvarConfig', { itens: itens });
        salvarCacheBase(Estado.base);
        toast('Configuração de leitura salva.');
        paginaLeitura(el);
      } catch (erro) {
        form.querySelector('.msg').innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
        botao.disabled = false;
      }
    };
    corpo.querySelector('[data-teste]').onchange = async function (e) {
      const f = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!f) return;
      const saida = corpo.querySelector('.resultado-teste');
      saida.innerHTML = carregandoHtml('Lendo a etiqueta...');
      try {
        const foto = await reduzirFoto(f, 1600, 0.85);
        const r = await chamar('lerEtiqueta', { imagem: foto, mime: 'image/jpeg' });
        const l = Leitor.interpretar(r.texto || '', Estado.base, { maiorArquivo: Estado.base.maior_arquivo });
        const conf = function (c) { return { alta: '<span class="selo ok">certo</span>', media: '<span class="selo aviso">conferir</span>', baixa: '<span class="selo aviso">conferir</span>', faltou: '<span class="selo erro">não leu</span>', padrao: '<span class="selo">padrão</span>' }[c] || ''; };
        saida.innerHTML = '<div class="teste-leitura"><img src="' + foto + '" alt="">' +
          '<table class="tabela"><tbody>' +
            '<tr><td>Origem</td><td><b>' + esc(l.origem_id ? nomeLojaCurto(l.origem_id) : '—') + '</b> ' + conf(l.confianca.origem_id) + '</td></tr>' +
            '<tr><td>Destino</td><td><b>' + esc(l.destino_id ? nomeLojaCurto(l.destino_id) : '—') + '</b> ' + conf(l.confianca.destino_id) + '</td></tr>' +
            '<tr><td>Arquivo</td><td><b>' + esc(l.arquivo || '—') + '</b> ' + conf(l.confianca.arquivo) + '</td></tr>' +
            '<tr><td>Volume</td><td><b>' + l.volume_atual + '/' + l.volume_total + '</b> ' + conf(l.confianca.volume) + '</td></tr>' +
            '<tr><td>Vendedor</td><td><b>' + esc(l.vendedor_nome || '—') + '</b> ' + (l.vendedor_nome ? conf(l.confianca.vendedor) : '') + '</td></tr>' +
          '</tbody></table></div>' +
          (l.avisos.length ? '<div class="mensagem aviso"><ul class="lista-avisos">' + l.avisos.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul></div>' : '') +
          '<div class="campo"><label>Texto lido pelo ' + esc(r.servico) + '</label><pre class="texto-lido">' + esc(r.texto || '(nada)') + '</pre></div>';
      } catch (erro) {
        saida.innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
      }
    };
  }

  /* =========================================================
   *  PÁGINA: TROCAR SENHA
   * ========================================================= */
  function paginaSenha(el) {
    el.innerHTML =
      '<h2>Trocar senha</h2><p class="descricao">Escolha uma senha que só você saiba.</p>' +
      '<form class="cartao" style="max-width:420px" novalidate><div class="msg"></div>' + formularioSenhaHtml() +
      '<button class="botao" type="submit">Salvar nova senha</button></form>';
    const form = el.querySelector('form');
    form.onsubmit = async function (e) {
      e.preventDefault();
      const msg = form.querySelector('.msg');
      const botao = form.querySelector('button');
      botao.disabled = true;
      try {
        await enviarTrocaSenha(form);
        form.reset();
        msg.innerHTML = '<div class="mensagem ok">Senha alterada com sucesso.</div>';
      } catch (erro) {
        msg.innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
      }
      botao.disabled = false;
    };
  }

  /* =========================================================
   *  PÁGINA: IMPORTAR DO USE (administrador e CEO)
   *  Lê o "Relatório de Transferência e Distribuição de Estoque" (pendentes, por produtos) exportado do USE
   *  e cria os arquivos novos como "Separada na loja" (aguardando coleta).
   * ========================================================= */
  function paginaImportar(el) {
    el.innerHTML =
      '<h2>Importar do USE</h2>' +
      '<p class="descricao">Atualiza o Rastreia com o relatório de transferências do USE: os arquivos novos aguardando coleta entram como <b>Separada na loja</b>, e os que já foram <b>baixados na loja de destino</b> são marcados como <b>Entregue no destino</b>. Nada é repetido.</p>' +
      '<div class="cartao">' +
        '<ol class="passos-importar">' +
          '<li>No USE, gere o <b>Relatório de Transferência</b> no modelo <b>por produtos</b>: só os pendentes, ou todos (pendentes e baixados) de um período.</li>' +
          '<li>Exporte em <b>Excel (.xlsx)</b>.</li>' +
          '<li>Escolha o arquivo abaixo, confira a prévia e toque em <b>Importar</b>.</li>' +
        '</ol>' +
        '<label class="botao grande largo">' + ICONES.importar + 'Escolher relatório do USE' +
          '<input type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden data-arquivo></label>' +
      '</div>' +
      '<div class="resultado-importar"></div>' +
      // v3.10: o relatório geral do USE traz também os arquivos excluídos, sem nenhuma marca. Este segundo
      // relatório (só os excluídos) tira esses arquivos do Rastreia e impede que voltem nas próximas importações.
      '<h3 class="titulo-excluidos-use">Arquivos excluídos no USE</h3>' +
      '<p class="descricao">O relatório de transferências do USE traz também os arquivos excluídos, sem avisar. Importe aqui o relatório de <b>excluídos</b>: ' +
        'esses arquivos saem do Rastreia e não voltam nas próximas importações. Faça isso <b>antes</b> do relatório geral.</p>' +
      '<div class="cartao">' +
        '<label class="botao grande largo secundario">' + ICONES.lixeira + 'Escolher relatório de excluídos' +
          '<input type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden data-arquivo-excluidos></label>' +
      '</div>' +
      '<div class="resultado-excluidos"></div>';

    ligarImportarExcluidos(el);
    const area = el.querySelector('.resultado-importar');
    let itens = null;
    let nomeArquivo = '';

    const linhaHtml = function (i, comMotivo) {
      return '<tr><td data-rotulo="Arquivo"><b>' + esc(i.arquivo) + '</b></td>' +
        '<td data-rotulo="Origem → destino">' + esc(i.origem_id ? nomeLojaCurto(i.origem_id) : 'Loja ' + i.origem_num) + ' → ' +
          esc(i.destino_id ? nomeLojaCurto(i.destino_id) : 'Loja ' + i.destino_num) + '</td>' +
        '<td data-rotulo="Lançamento">' + esc(data(i.lancamento || i.criado_em) || '—') + '</td>' +
        '<td data-rotulo="' + (comMotivo ? 'Observação' : 'Peças') + '">' + esc(comMotivo ? (i.motivo || (NOMES_STATUS[i.status] || {}).titulo || '') : (i.pecas || '—')) + '</td></tr>';
    };
    const tabela = function (lista, comMotivo, total) {
      if (!lista.length) return '';
      const mostrar = lista.slice(0, 300);
      return '<table class="tabela"><thead><tr><th>Arquivo</th><th>Origem → destino</th><th>Lançamento</th><th>' + (comMotivo ? 'Observação' : 'Peças') + '</th></tr></thead><tbody>' +
        mostrar.map(function (i) { return linhaHtml(i, comMotivo); }).join('') + '</tbody></table>' +
        (total > mostrar.length ? '<p class="descricao pequena">Mostrando ' + mostrar.length + ' de ' + total + '.</p>' : '');
    };
    let totais = {};
    const bloco = function (titulo, chave, lista, classe, texto, comMotivo, aberto) {
      const total = totais[chave] !== undefined ? totais[chave] : lista.length;
      if (!total) return '';
      return '<details class="cartao bloco-importar ' + classe + '"' + (aberto ? ' open' : '') + '><summary><b>' + esc(titulo) + ' (' + total + ')</b></summary>' +
        (texto ? '<p class="descricao">' + texto + '</p>' : '') + tabela(lista, comMotivo, total) + '</details>';
    };

    const desenhar = function (r) {
      const gravado = r.gravado;
      totais = r.totais || {};
      const nNovos = totais.novos !== undefined ? totais.novos : r.novos.length;
      const nEntregar = totais.entregar !== undefined ? totais.entregar : (r.entregar || []).length;
      const acoes = [];
      if (nNovos) acoes.push(nNovos + (gravado ? ' importado(s) como aguardando coleta' : ' novo(s) para importar'));
      if (nEntregar) acoes.push(nEntregar + (gravado ? ' marcado(s) como entregue(s)' : ' para marcar como entregue(s)'));
      const textoBotao = 'Importar' + (nNovos ? ' ' + nNovos + ' novo(s)' : '') + (nNovos && nEntregar ? ' e' : '') + (nEntregar ? ' marcar ' + nEntregar + ' entregue(s)' : '');
      area.innerHTML =
        '<div class="mensagem ' + (gravado ? 'ok' : 'info') + '">' +
          (gravado
            ? '<b>Pronto:</b> ' + (acoes.join(' · ') || 'nada mudou') + '.'
            : 'Relatório <b>' + esc(nomeArquivo) + '</b>: ' + r.total_relatorio + ' transferência(s). ' +
              (acoes.length ? '<b>' + acoes.join(' · ') + '</b>.' : 'Nada para atualizar no Rastreia.')) +
        '</div>' +
        (!gravado && (nNovos || nEntregar) ? '<div class="barra-acoes"><button type="button" class="botao" data-gravar>' + ICONES.certo + esc(textoBotao) + '</button>' +
          '<button type="button" class="botao secundario" data-cancelar>Cancelar</button></div>' : '') +
        bloco(gravado ? 'Importados' : 'Novos (serão importados como aguardando coleta)', 'novos', r.novos, 'novos', '', false, true) +
        bloco(gravado ? 'Marcados como entregues' : 'Baixados no USE (serão marcados como entregues)', 'entregar', r.entregar || [], 'novos', 'Já chegaram na loja de destino segundo o USE.', true, true) +
        bloco('Problemas (não serão importados)', 'problemas', r.problemas, 'problemas', 'Confira o cadastro das lojas ou o arquivo no Rastreia.', true, true) +
        bloco('Já estão no Rastreia', 'existentes', r.existentes, '', 'Não mudam nada.', true, false) +
        bloco('Excluídos do Rastreia', 'excluidos', r.excluidos, '', 'Foram excluídos por um administrador ou CEO e não voltam pela importação.', true, false) +
        bloco('Ignorados', 'ignorados', r.ignorados, '', 'Baixados que nunca entraram no Rastreia, ou que no USE não estão aguardando coleta.', true, false) +
        bloco('Aguardando coleta no Rastreia, mas fora do relatório', 'fora_do_relatorio', r.fora_do_relatorio, 'aviso', 'Não aparecem como pendentes no USE: podem já ter saído da loja ou ter sido cancelados. Confira e, se for o caso, exclua ou registre a coleta.', true, false);

      const bGravar = area.querySelector('[data-gravar]');
      if (bGravar) bGravar.onclick = async function () {
        if (!confirm(textoBotao + '?')) return;
        bGravar.disabled = true;
        bGravar.innerHTML = '<div class="girando mini"></div>Importando...';
        try {
          const final = await chamar('importarUSE', { itens: itens, gravar: true });
          toast('Importação concluída.');
          desenhar(final);
        } catch (erro) {
          toast(erro.message, true);
          bGravar.disabled = false;
          bGravar.innerHTML = ICONES.certo + esc(textoBotao);
        }
      };
      const bCancelar = area.querySelector('[data-cancelar]');
      if (bCancelar) bCancelar.onclick = function () { itens = null; area.innerHTML = ''; };
    };

    el.querySelector('[data-arquivo]').onchange = async function (e) {
      const f = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!f) return;
      nomeArquivo = f.name;
      area.innerHTML = carregandoHtml('Lendo o relatório...');
      try {
        if (!/\.xlsx$/i.test(f.name)) throw new Error('Escolha o relatório exportado em Excel (.xlsx).');
        const linhas = await Xlsx.ler(f);
        itens = Xlsx.relatorioUSE(linhas);
        if (!itens.length) throw new Error('Não encontrei transferências neste arquivo. Confira se é o "Relatório de Transferência" do USE.');
        area.innerHTML = carregandoHtml('Conferindo ' + itens.length + ' transferência(s) com o Rastreia...');
        desenhar(await chamar('importarUSE', { itens: itens, gravar: false }));
      } catch (erro) {
        area.innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
      }
    };
  }

  /**
   * v3.10: relatório de EXCLUÍDOS do USE (mesmo modelo do relatório de transferências).
   * Usa ações que o servidor já tem, sem mudar o Apps Script:
   * 1. importarUSE (prévia) diz quais arquivos já estão no Rastreia, quais já foram excluídos e quais são novos;
   * 2. os novos entram rapidinho (importarUSE gravando só eles) para poderem ir para a aba de excluídos;
   * 3. excluirLote tira todos, com o motivo "Excluído no USE". Daí em diante a importação geral não traz de volta.
   * Pode repetir o mesmo relatório sem problema: o que já foi excluído é só ignorado.
   */
  function ligarImportarExcluidos(el) {
    const area = el.querySelector('.resultado-excluidos');
    const MOTIVO = 'Excluído no USE (relatório de excluídos).';
    const LIMITE_LOTE = 150;
    let nomeArquivo = '';

    const tabela = function (lista, coluna, valor) {
      if (!lista.length) return '';
      return '<table class="tabela"><thead><tr><th>Arquivo</th><th>Origem → destino</th><th>Lançamento</th><th>' + esc(coluna) + '</th></tr></thead><tbody>' +
        lista.slice(0, 300).map(function (i) {
          return '<tr><td data-rotulo="Arquivo"><b>' + esc(i.arquivo) + '</b></td>' +
            '<td data-rotulo="Origem → destino">' + esc(i.origem_id ? nomeLojaCurto(i.origem_id) : 'Loja ' + (i.origem_num || i.origem || '?')) + ' → ' +
              esc(i.destino_id ? nomeLojaCurto(i.destino_id) : 'Loja ' + (i.destino_num || i.destino || '?')) + '</td>' +
            '<td data-rotulo="Lançamento">' + esc(data(i.lancamento || i.criado_em) || '—') + '</td>' +
            '<td data-rotulo="' + esc(coluna) + '">' + esc(valor(i)) + '</td></tr>';
        }).join('') + '</tbody></table>' +
        (lista.length > 300 ? '<p class="descricao pequena">Mostrando 300 de ' + lista.length + '.</p>' : '');
    };
    const bloco = function (titulo, lista, classe, texto, coluna, valor, aberto) {
      if (!lista.length) return '';
      return '<details class="cartao bloco-importar ' + classe + '"' + (aberto ? ' open' : '') + '><summary><b>' + esc(titulo) + ' (' + lista.length + ')</b></summary>' +
        (texto ? '<p class="descricao">' + texto + '</p>' : '') + tabela(lista, coluna, valor) + '</details>';
    };
    const situacao = function (i) { return (NOMES_STATUS[i.status] || {}).titulo || i.motivo || '—'; };

    /** Separa o resultado da prévia do importarUSE no que interessa aqui. */
    const separar = function (r) {
      const t = r.totais || {};
      ['novos', 'existentes', 'excluidos', 'entregar', 'ignorados', 'problemas'].forEach(function (k) {
        if (t[k] !== undefined && t[k] > (r[k] || []).length) {
          throw new Error('Relatório grande demais para conferir de uma vez. Gere o relatório de excluídos de um período menor.');
        }
      });
      const existentes = r.existentes || [];
      return {
        novos: r.novos || [],
        // no Rastreia e ainda não entregues (inclui os que o USE diria que foram baixados)
        ativos: existentes.filter(function (i) { return i.status !== 'ENTREGUE'; }).concat(r.entregar || []),
        entregues: existentes.filter(function (i) { return i.status === 'ENTREGUE'; }),
        jaExcluidos: r.excluidos || [],
        ignorados: r.ignorados || [],
        problemas: r.problemas || []
      };
    };

    const desenhar = function (itens, g) {
      const excluir = g.ativos.concat(g.novos);
      area.innerHTML =
        '<div class="mensagem ' + (excluir.length ? 'aviso' : 'info') + '">Relatório <b>' + esc(nomeArquivo) + '</b>: ' + itens.length + ' arquivo(s) excluído(s) no USE. ' +
          (excluir.length ? '<b>' + excluir.length + ' vão sair do Rastreia.</b>' : 'Nada para excluir no Rastreia.') + '</div>' +
        (excluir.length ? '<div class="barra-acoes"><button type="button" class="botao perigo" data-excluir-use>' + ICONES.lixeira + 'Excluir ' + excluir.length + ' arquivo(s)</button>' +
          '<button type="button" class="botao secundario" data-cancelar-excluidos>Cancelar</button></div>' : '') +
        bloco('Estão no Rastreia (serão excluídos)', g.ativos, 'problemas', 'Saem de todas as listas e painéis. O histórico fica guardado.', 'Situação no Rastreia', situacao, true) +
        bloco('Ainda não estão no Rastreia (serão bloqueados)', g.novos, 'problemas', 'Ficam registrados como excluídos, para a importação geral não trazer.', 'Peças', function (i) { return i.pecas || '—'; }, true) +
        bloco('Entregues no Rastreia: confira', g.entregues, 'aviso', 'Excluídos no USE, mas já marcados como entregues no Rastreia. Não serão excluídos. Confira e, se for o caso, exclua pela tela Transferências.', 'Situação no Rastreia', situacao, true) +
        bloco('Problemas', g.problemas, 'problemas', 'Confira o cadastro das lojas.', 'Observação', function (i) { return i.motivo || '—'; }, true) +
        bloco('Já excluídos do Rastreia', g.jaExcluidos, '', 'Não mudam nada.', 'Observação', function (i) { return i.motivo || 'Excluído'; }, false) +
        bloco('Ignorados', g.ignorados, '', 'Já baixados no USE e que nunca entraram no Rastreia. A importação geral também não traz.', 'Observação', function (i) { return i.motivo || '—'; }, false);

      const bCancelar = area.querySelector('[data-cancelar-excluidos]');
      if (bCancelar) bCancelar.onclick = function () { area.innerHTML = ''; };
      const bExcluir = area.querySelector('[data-excluir-use]');
      if (!bExcluir) return;
      bExcluir.onclick = async function () {
        if (!confirm('Excluir ' + excluir.length + ' arquivo(s) do Rastreia?\nMotivo: ' + MOTIVO)) return;
        bExcluir.disabled = true;
        bExcluir.innerHTML = '<div class="girando mini"></div>Excluindo...';
        const erros = [];
        let excluidos = 0;
        try {
          // 1. os que ainda não estão no Rastreia entram primeiro (só eles), para poderem ser excluídos
          if (g.novos.length) {
            const novos = {};
            g.novos.forEach(function (i) { novos[String(i.arquivo)] = true; });
            await chamar('importarUSE', { itens: itens.filter(function (i) { return novos[String(i.arquivo)]; }), gravar: true });
          }
          // 2. exclui em lotes de até 150
          const arquivos = excluir.map(function (i) { return String(i.arquivo); })
            .filter(function (a, n, todos) { return todos.indexOf(a) === n; });
          for (let n = 0; n < arquivos.length; n += LIMITE_LOTE) {
            const parte = arquivos.slice(n, n + LIMITE_LOTE);
            const r = await chamar('excluirLote', { arquivos: parte, motivo: MOTIVO });
            const comErro = (r.erros || []).length;
            excluidos += parte.length - comErro;
            (r.erros || []).forEach(function (e) { erros.push(e); });
          }
        } catch (erro) {
          area.insertAdjacentHTML('afterbegin', '<div class="mensagem erro">' + esc(erro.message) +
            ' Importe o mesmo relatório de excluídos de novo: o que já foi feito é ignorado e o resto é concluído.</div>');
          bExcluir.disabled = false;
          bExcluir.innerHTML = ICONES.lixeira + 'Tentar de novo';
          return;
        }
        toast(excluidos + ' arquivo(s) excluído(s) do Rastreia.', erros.length > 0);
        area.innerHTML = '<div class="mensagem ok"><b>Pronto:</b> ' + excluidos + ' arquivo(s) excluído(s) do Rastreia. A importação do USE não vai trazê-los de volta.</div>' +
          (erros.length ? '<div class="mensagem aviso"><b>Não foram excluídos:</b><ul class="lista-avisos">' + erros.map(function (e) {
            return '<li><b>' + esc(e.arquivo) + ':</b> ' + esc(e.erro) + '</li>'; }).join('') + '</ul></div>' : '') +
          bloco('Entregues no Rastreia: confira', g.entregues, 'aviso', 'Não foram excluídos. Confira e, se for o caso, exclua pela tela Transferências.', 'Situação no Rastreia', situacao, true);
      };
    };

    el.querySelector('[data-arquivo-excluidos]').onchange = async function (e) {
      const f = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!f) return;
      nomeArquivo = f.name;
      area.innerHTML = carregandoHtml('Lendo o relatório de excluídos...');
      try {
        if (!/\.xlsx$/i.test(f.name)) throw new Error('Escolha o relatório exportado em Excel (.xlsx).');
        const itens = Xlsx.relatorioUSE(await Xlsx.ler(f));
        if (!itens.length) throw new Error('Não encontrei transferências neste arquivo. Confira se é o relatório de excluídos do USE.');
        area.innerHTML = carregandoHtml('Conferindo ' + itens.length + ' arquivo(s) com o Rastreia...');
        desenhar(itens, separar(await chamar('importarUSE', { itens: itens, gravar: false })));
      } catch (erro) {
        area.innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
      }
    };
  }

  /* =========================================================
   *  CONFIGURAÇÕES — cabeçalho com abas
   * ========================================================= */
  function cabecalhoConfig(el, atual) {
    const abas = [
      ['#/config/lojas', 'Lojas e CD'],
      ['#/config/vendedores', 'Vendedores'],
      ['#/config/usuarios', 'Usuários'],
      ['#/config/parametros', 'Parâmetros'],
      ['#/config/aparencia', 'Aparência'],
      ['#/config/leitura', 'Leitura de etiquetas'],
      ['#/config/historico', 'Histórico'],
      ['#/config/erros', 'Erros do sistema']
    ];
    el.innerHTML =
      '<h2>Configurações</h2><p class="descricao">Cadastros e ajustes do sistema (somente administrador).</p>' +
      '<nav class="abas">' + abas.map(function (a) {
        return '<a href="' + a[0] + '" class="' + (a[0] === atual ? 'ativo' : '') + '">' + a[1] + '</a>';
      }).join('') + '</nav><div class="corpo-config"></div>';
    return el.querySelector('.corpo-config');
  }

  /* ---------- Parâmetros ---------- */
  function paginaParametros(el) {
    const corpo = cabecalhoConfig(el, '#/config/parametros');
    const c = Estado.base.config;
    const campos = [
      ['empresa_nome', 'Nome da empresa', 'text', 'Aparece no topo do sistema e na tela de login.'],
      ['dias_alerta_pendente', 'Alerta de arquivo pendente (dias)', 'number', 'Arquivos sem movimentação há mais dias que isso aparecem no sino.'],
      ['dias_alerta_cd', 'Alerta de mercadoria parada no CD (dias)', 'number', 'Arquivos no CD há mais dias que isso aparecem no sino.'],
      ['dias_apelido_antigo', 'Nome do gerente antigo aceito por (dias)', 'number', 'Quando o gerente de uma loja muda, o nome antigo continua sendo reconhecido nas etiquetas durante esse período.'],
      ['sessao_dias', 'Manter conectado por (dias)', 'number', 'Depois desse prazo o usuário precisa entrar com a senha de novo.'],
      ['dias_arquivo_morto', 'Arquivo morto depois de (dias)', 'number', 'Arquivos entregues há mais dias que isso vão para o arquivo morto (toda madrugada). Continuam aparecendo na busca e nos relatórios.']
    ];
    corpo.innerHTML = '<form class="cartao" style="max-width:560px" novalidate><div class="msg"></div>' +
      campos.map(function (f) {
        return '<div class="campo"><label>' + esc(f[1]) + '</label>' +
          '<input name="' + f[0] + '" type="' + f[2] + '" min="1" value="' + esc(c[f[0]] || '') + '" required>' +
          '<div class="ajuda">' + esc(f[3]) + '</div></div>';
      }).join('') +
      '<button class="botao" type="submit">Salvar parâmetros</button></form>';
    const form = corpo.querySelector('form');
    form.onsubmit = async function (e) {
      e.preventDefault();
      const msg = form.querySelector('.msg');
      const botao = form.querySelector('button');
      const itens = {};
      campos.forEach(function (f) { itens[f[0]] = form[f[0]].value; });
      botao.disabled = true;
      try {
        Estado.base.config = await chamar('salvarConfig', { itens: itens });
        salvarCacheBase(Estado.base);
        msg.innerHTML = '<div class="mensagem ok">Parâmetros salvos.</div>';
        el.closest('#app').querySelector('.topo .titulo small').textContent = Estado.base.config.empresa_nome || '';
      } catch (erro) {
        msg.innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
      }
      botao.disabled = false;
    };
  }

  /* ---------- Lojas e CD ---------- */
  function chipsApelidosLoja(l) {
    const chips = [];
    if (l.tipo === 'LOJA') {
      const n = Number(l.numero);
      const dois = ('0' + n).slice(-2);
      chips.push('LOJA ' + dois, 'L' + n + (dois !== String(n) ? ' / L' + dois : ''));
    }
    if (l.gerente) chips.push(l.gerente);
    if (l.cidade) chips.push(l.cidade);
    (l.apelidos || []).forEach(function (a) { chips.push(a); });
    let html = chips.map(function (c) { return '<span class="selo">' + esc(c) + '</span>'; }).join('');
    (l.apelidos_temporarios || []).forEach(function (t) {
      html += '<span class="selo aviso" title="Gerente anterior — aceito até ' + esc(data(t.ate)) + '">' + esc(t.nome) + ' até ' + esc(data(t.ate)) + '</span>';
    });
    return '<div class="lista-chips">' + html + '</div>';
  }

  function paginaLojas(el) {
    const corpo = cabecalhoConfig(el, '#/config/lojas');
    const desenhar = function () {
      const linhas = lojasOrdenadas().map(function (l) {
        return '<tr class="' + (l.ativo ? '' : 'inativo') + '">' +
          '<td data-rotulo="Loja">' + seloLoja(l.id) + '</td>' +
          '<td data-rotulo="Gerente">' + esc(l.gerente || '—') + '</td>' +
          '<td data-rotulo="Cidade">' + esc(l.cidade || '—') + '</td>' +
          '<td data-rotulo="Reconhecida na etiqueta como">' + chipsApelidosLoja(l) + '</td>' +
          '<td data-rotulo="Situação">' + (l.ativo ? '<span class="selo ok">Ativa</span>' : '<span class="selo erro">Inativa</span>') + '</td>' +
          '<td class="acoes"><button class="botao secundario pequeno" data-editar="' + esc(l.id) + '">Editar</button></td>' +
        '</tr>';
      }).join('');
      corpo.innerHTML =
        '<div class="barra-acoes"><span class="descricao" style="margin:0">O CD é só uma parada no caminho: nunca é origem nem destino.</span>' +
        '<span class="espaco"></span><button class="botao" data-nova>' + ICONES.mais + 'Nova loja / CD</button></div>' +
        '<table class="tabela"><thead><tr><th>Loja</th><th>Gerente</th><th>Cidade</th><th>Reconhecida na etiqueta como</th><th>Situação</th><th></th></tr></thead>' +
        '<tbody>' + (linhas || '<tr><td colspan="6" class="vazio">Nenhuma loja cadastrada.</td></tr>') + '</tbody></table>';
      corpo.querySelector('[data-nova]').onclick = function () { formLoja(null, desenhar); };
      corpo.querySelectorAll('[data-editar]').forEach(function (b) {
        b.onclick = function () { formLoja(lojaPorId(b.dataset.editar), desenhar); };
      });
    };
    desenhar();
  }

  function formLoja(loja, aoSalvar) {
    const l = loja || { tipo: 'LOJA', ativo: true, apelidos: [], apelidos_temporarios: [] };
    const dias = Estado.base.config.dias_apelido_antigo || '60';
    const temporarios = (l.apelidos_temporarios || []).map(function (t, i) {
      return '<label class="check"><input type="checkbox" name="temp" value="' + i + '" checked> ' +
        esc(t.nome) + ' <span class="selo aviso">aceito até ' + esc(data(t.ate)) + '</span></label>';
    }).join('');

    abrirJanela(loja ? 'Editar ' + (l.tipo === 'CD' ? 'CD' : 'loja') : 'Nova loja / CD',
      '<div class="linha-campos">' +
        '<div class="campo"><label>Tipo</label><select name="tipo">' +
          '<option value="LOJA"' + (l.tipo === 'LOJA' ? ' selected' : '') + '>Loja</option>' +
          '<option value="CD"' + (l.tipo === 'CD' ? ' selected' : '') + '>Centro de Distribuição</option>' +
        '</select></div>' +
        '<div class="campo campo-numero"><label>Número da loja</label><input name="numero" inputmode="numeric" value="' + esc(l.numero || '') + '"></div>' +
      '</div>' +
      '<div class="campo"><label>Nome</label><input name="nome" value="' + esc(l.nome || '') + '" placeholder="Ex.: Loja 05" required></div>' +
      '<div class="linha-campos campos-loja">' +
        '<div class="campo"><label>Gerente</label><input name="gerente" value="' + esc(l.gerente || '') + '"></div>' +
        '<div class="campo"><label>Cidade</label><input name="cidade" value="' + esc(l.cidade || '') + '"></div>' +
      '</div>' +
      '<div class="campo"><label>Outros apelidos aceitos na etiqueta</label>' +
        '<textarea name="apelidos" placeholder="Ex.: Senador; QXB; MN">' + esc((l.apelidos || []).join('; ')) + '</textarea>' +
        '<div class="ajuda">Separe por ponto e vírgula. O número da loja, o gerente e a cidade já são reconhecidos automaticamente.</div></div>' +
      (temporarios ? '<div class="campo"><label>Gerentes anteriores ainda aceitos</label>' + temporarios +
        '<div class="ajuda">Desmarque para deixar de aceitar o nome antes do prazo.</div></div>' : '') +
      (loja && l.gerente ? '<div class="mensagem info campos-loja">Se você trocar o gerente, o nome "' + esc(l.gerente) +
        '" continuará sendo aceito nas etiquetas por ' + esc(dias) + ' dias.</div>' : '') +
      '<div class="campo"><label class="check"><input type="checkbox" name="ativo"' + (l.ativo ? ' checked' : '') + '> Ativa</label></div>',
      {
        aoAbrir: function (form) {
          const ajustar = function () {
            const cd = form.tipo.value === 'CD';
            form.querySelector('.campo-numero').classList.toggle('oculto', cd);
            form.querySelectorAll('.campos-loja').forEach(function (x) { x.classList.toggle('oculto', cd); });
          };
          form.tipo.onchange = ajustar;
          form.numero.oninput = function () {
            if (!loja && /^\d+$/.test(form.numero.value) && (!form.nome.value || /^Loja \d+$/.test(form.nome.value))) {
              form.nome.value = 'Loja ' + ('0' + Number(form.numero.value)).slice(-2);
            }
          };
          ajustar();
        },
        aoSalvar: async function (form) {
          const cd = form.tipo.value === 'CD';
          const dados = {
            id: loja ? loja.id : '',
            tipo: form.tipo.value,
            numero: cd ? '' : form.numero.value.trim(),
            nome: form.nome.value.trim(),
            gerente: cd ? '' : form.gerente.value.trim(),
            cidade: cd ? '' : form.cidade.value.trim(),
            apelidos: form.apelidos.value,
            ativo: form.ativo.checked
          };
          if (loja) {
            const marcados = Array.from(form.querySelectorAll('input[name=temp]:checked')).map(function (c) { return Number(c.value); });
            dados.apelidos_temporarios = (l.apelidos_temporarios || []).filter(function (t, i) { return marcados.indexOf(i) >= 0; });
          }
          if (!cd && !/^\d+$/.test(dados.numero)) throw new Error('Informe o número da loja (somente números).');
          await chamar('salvarLoja', { loja: dados });
          await recarregarBase();
          toast('Loja salva.');
          aoSalvar();
        }
      });
  }

  /* ---------- Vendedores ---------- */
  function paginaVendedores(el) {
    const corpo = cabecalhoConfig(el, '#/config/vendedores');
    let filtroLoja = '';
    let busca = '';
    const desenhar = function () {
      const opcoes = '<option value="">Todas</option><option value="TODAS"' + (filtroLoja === 'TODAS' ? ' selected' : '') + '>Vendedores de todas as lojas</option>' +
        lojasOrdenadas(function (l) { return l.tipo === 'LOJA'; }).map(function (l) {
          return '<option value="' + esc(l.id) + '"' + (filtroLoja === l.id ? ' selected' : '') + '>' + esc(nomeLoja(l.id)) + '</option>';
        }).join('');
      const lista = Estado.base.vendedores
        .filter(function (v) { return !filtroLoja || v.loja_id === filtroLoja; })
        .filter(function (v) { return !busca || normalizar(v.nome + ' ' + v.apelidos.join(' ')).indexOf(normalizar(busca)) >= 0; })
        .sort(function (a, b) { return a.nome.localeCompare(b.nome, 'pt-BR'); });
      const linhas = lista.map(function (v) {
        return '<tr class="' + (v.ativo ? '' : 'inativo') + '">' +
          '<td data-rotulo="Nome"><b>' + esc(v.nome) + '</b></td>' +
          '<td data-rotulo="Loja">' + seloLoja(v.loja_id) + '</td>' +
          '<td data-rotulo="Apelidos">' + (v.apelidos.length ? '<div class="lista-chips">' + v.apelidos.map(function (a) { return '<span class="selo">' + esc(a) + '</span>'; }).join('') + '</div>' : '—') + '</td>' +
          '<td data-rotulo="Situação">' + (v.ativo ? '<span class="selo ok">Ativo</span>' : '<span class="selo erro">Inativo</span>') + '</td>' +
          '<td class="acoes"><button class="botao secundario pequeno" data-editar="' + esc(v.id) + '">Editar</button></td></tr>';
      }).join('');
      corpo.innerHTML =
        '<div class="barra-acoes">' +
          '<div class="campo"><select data-filtro>' + opcoes + '</select></div>' +
          '<div class="campo"><input data-busca placeholder="Buscar vendedor" value="' + esc(busca) + '"></div>' +
          '<span class="espaco"></span>' +
          '<button class="botao" data-novo>' + ICONES.mais + 'Novo vendedor</button></div>' +
        '<table class="tabela"><thead><tr><th>Nome</th><th>Loja</th><th>Outras formas na etiqueta</th><th>Situação</th><th></th></tr></thead>' +
        '<tbody>' + (linhas || '<tr><td colspan="5" class="vazio">Nenhum vendedor encontrado.</td></tr>') + '</tbody></table>';
      corpo.querySelector('[data-filtro]').onchange = function (e) { filtroLoja = e.target.value; desenhar(); };
      const campoBusca = corpo.querySelector('[data-busca]');
      campoBusca.oninput = function (e) {
        busca = e.target.value;
        desenhar();
        const novo = corpo.querySelector('[data-busca]');
        novo.focus();
        novo.setSelectionRange(busca.length, busca.length);
      };
      corpo.querySelector('[data-novo]').onclick = function () { formVendedor(null, desenhar, filtroLoja); };
      corpo.querySelectorAll('[data-editar]').forEach(function (b) {
        b.onclick = function () {
          formVendedor(Estado.base.vendedores.find(function (v) { return v.id === b.dataset.editar; }), desenhar);
        };
      });
    };
    desenhar();
  }

  function formVendedor(vendedor, aoSalvar, lojaSugerida) {
    const v = vendedor || { ativo: true, apelidos: [], loja_id: lojaSugerida && lojaSugerida !== 'TODAS' ? lojaSugerida : '' };
    const opcoes = '<option value="">Selecione...</option>' +
      '<option value="TODAS"' + (v.loja_id === 'TODAS' ? ' selected' : '') + '>Todas as lojas</option>' +
      lojasOrdenadas(function (l) { return l.tipo === 'LOJA' && (l.ativo || l.id === v.loja_id); }).map(function (l) {
        return '<option value="' + esc(l.id) + '"' + (v.loja_id === l.id ? ' selected' : '') + '>' + esc(nomeLoja(l.id)) + '</option>';
      }).join('');
    abrirJanela(vendedor ? 'Editar vendedor' : 'Novo vendedor',
      '<div class="campo"><label>Nome</label><input name="nome" value="' + esc(v.nome || '') + '" required></div>' +
      '<div class="campo"><label>Loja</label><select name="loja_id" required>' + opcoes + '</select>' +
        '<div class="ajuda">Use "Todas as lojas" para vendedores como o Online, que existe em todas.</div></div>' +
      '<div class="campo"><label>Outras formas de escrever na etiqueta</label>' +
        '<textarea name="apelidos" placeholder="Ex.: ON-LINE; ON LINE">' + esc((v.apelidos || []).join('; ')) + '</textarea>' +
        '<div class="ajuda">Opcional. Separe por ponto e vírgula.</div></div>' +
      '<div class="campo"><label class="check"><input type="checkbox" name="ativo"' + (v.ativo ? ' checked' : '') + '> Ativo</label></div>',
      {
        aoSalvar: async function (form) {
          if (!form.loja_id.value) throw new Error('Selecione a loja do vendedor.');
          await chamar('salvarVendedor', {
            vendedor: {
              id: vendedor ? vendedor.id : '',
              nome: form.nome.value.trim(),
              loja_id: form.loja_id.value,
              apelidos: form.apelidos.value,
              ativo: form.ativo.checked
            }
          });
          await recarregarBase();
          toast('Vendedor salvo.');
          aoSalvar();
        }
      });
  }

  /* ---------- Usuários ---------- */
  function paginaUsuarios(el) {
    const corpo = cabecalhoConfig(el, '#/config/usuarios');
    corpo.innerHTML = carregandoHtml('Carregando usuários...');
    let usuarios = [];
    const desenhar = function () {
      const ordem = { ADM: 0, CEO: 1, MOTORISTA: 2, GERENTE: 3, ESTOQUISTA: 4 };
      const linhas = usuarios.slice().sort(function (a, b) {
        return (ordem[a.perfil] - ordem[b.perfil]) || a.nome.localeCompare(b.nome, 'pt-BR');
      }).map(function (u) {
        return '<tr class="' + (u.ativo ? '' : 'inativo') + '">' +
          '<td data-rotulo="Nome"><b>' + esc(u.nome) + '</b></td>' +
          '<td data-rotulo="Login">' + esc(u.login) + '</td>' +
          '<td data-rotulo="Perfil">' + esc(PERFIS[u.perfil] || u.perfil) + '</td>' +
          '<td data-rotulo="Loja">' + (u.loja_id ? seloLoja(u.loja_id) : '<span class="selo">Todas</span>') + '</td>' +
          '<td data-rotulo="Último acesso">' + esc(dataHora(u.ultimo_acesso)) + '</td>' +
          '<td data-rotulo="Situação">' + (u.ativo ? '<span class="selo ok">Ativo</span>' : '<span class="selo erro">Inativo</span>') +
            (u.trocar_senha ? ' <span class="selo aviso">Senha provisória</span>' : '') + '</td>' +
          '<td class="acoes"><button class="botao secundario pequeno" data-senha="' + esc(u.id) + '">Redefinir senha</button> ' +
          '<button class="botao secundario pequeno" data-editar="' + esc(u.id) + '">Editar</button></td></tr>';
      }).join('');
      corpo.innerHTML =
        '<div class="barra-acoes"><span class="descricao" style="margin:0">Gerentes e estoquistas veem só a própria loja. Administrador e motorista veem todas.</span>' +
        '<span class="espaco"></span><button class="botao" data-novo>' + ICONES.mais + 'Novo usuário</button></div>' +
        '<table class="tabela"><thead><tr><th>Nome</th><th>Login</th><th>Perfil</th><th>Loja</th><th>Último acesso</th><th>Situação</th><th></th></tr></thead>' +
        '<tbody>' + (linhas || '<tr><td colspan="7" class="vazio">Nenhum usuário.</td></tr>') + '</tbody></table>';
      corpo.querySelector('[data-novo]').onclick = function () { formUsuario(null, carregar); };
      corpo.querySelectorAll('[data-editar]').forEach(function (b) {
        b.onclick = function () { formUsuario(usuarios.find(function (u) { return u.id === b.dataset.editar; }), carregar); };
      });
      corpo.querySelectorAll('[data-senha]').forEach(function (b) {
        b.onclick = function () { formRedefinirSenha(usuarios.find(function (u) { return u.id === b.dataset.senha; }), carregar); };
      });
    };
    const carregar = async function () {
      try {
        usuarios = await chamar('listarUsuarios');
        desenhar();
      } catch (erro) {
        corpo.innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
      }
    };
    carregar();
  }

  function formUsuario(usuario, aoSalvar) {
    const u = usuario || { perfil: 'ESTOQUISTA', ativo: true };
    const perfis = Object.keys(PERFIS).map(function (p) {
      return '<option value="' + p + '"' + (u.perfil === p ? ' selected' : '') + '>' + PERFIS[p] + '</option>';
    }).join('');
    const lojas = '<option value="">Selecione...</option>' +
      lojasOrdenadas(function (l) { return l.ativo || l.id === u.loja_id; }).map(function (l) {
        return '<option value="' + esc(l.id) + '"' + (u.loja_id === l.id ? ' selected' : '') + '>' + esc(nomeLoja(l.id)) + '</option>';
      }).join('');
    abrirJanela(usuario ? 'Editar usuário' : 'Novo usuário',
      '<div class="campo"><label>Nome</label><input name="nome" value="' + esc(u.nome || '') + '" required></div>' +
      '<div class="campo"><label>Login</label><input name="login" autocapitalize="none" value="' + esc(u.login || '') + '" required>' +
        '<div class="ajuda">Sem espaços. Ex.: joao.silva</div></div>' +
      '<div class="linha-campos">' +
        '<div class="campo"><label>Perfil</label><select name="perfil">' + perfis + '</select></div>' +
        '<div class="campo campo-loja"><label>Loja</label><select name="loja_id">' + lojas + '</select></div>' +
      '</div>' +
      (usuario ? '' : '<div class="campo"><label>Senha provisória</label><input name="senha" type="text" autocomplete="off" required>' +
        '<div class="ajuda">A pessoa vai criar a própria senha no primeiro acesso. Mínimo de 6 caracteres.</div></div>') +
      '<div class="campo"><label class="check"><input type="checkbox" name="ativo"' + (u.ativo ? ' checked' : '') + '> Ativo</label></div>',
      {
        aoAbrir: function (form) {
          const ajustar = function () {
            const precisa = form.perfil.value === 'GERENTE' || form.perfil.value === 'ESTOQUISTA';
            form.querySelector('.campo-loja').classList.toggle('oculto', !precisa);
          };
          form.perfil.onchange = ajustar;
          ajustar();
        },
        aoSalvar: async function (form) {
          const precisa = form.perfil.value === 'GERENTE' || form.perfil.value === 'ESTOQUISTA';
          if (precisa && !form.loja_id.value) throw new Error('Selecione a loja do gerente/estoquista.');
          await chamar('salvarUsuario', {
            usuario: {
              id: usuario ? usuario.id : '',
              nome: form.nome.value.trim(),
              login: form.login.value.trim().toLowerCase(),
              perfil: form.perfil.value,
              loja_id: precisa ? form.loja_id.value : '',
              senha: usuario ? '' : form.senha.value,
              ativo: form.ativo.checked
            }
          });
          toast('Usuário salvo.');
          if (usuario && usuario.id === Estado.usuario.id) await recarregarBase();
          aoSalvar();
        }
      });
  }

  function formRedefinirSenha(usuario, aoSalvar) {
    abrirJanela('Redefinir senha de ' + usuario.nome,
      '<p class="descricao">Defina uma senha provisória. No próximo acesso, ' + esc(usuario.nome.split(' ')[0]) + ' vai precisar criar uma nova.</p>' +
      '<div class="campo"><label>Senha provisória</label><input name="novaSenha" type="text" autocomplete="off" required></div>',
      {
        textoSalvar: 'Redefinir',
        aoSalvar: async function (form) {
          await chamar('resetarSenha', { id: usuario.id, novaSenha: form.novaSenha.value });
          toast('Senha redefinida.');
          aoSalvar();
        }
      });
  }

  /* ---------- Histórico ---------- */
  async function paginaHistorico(el) {
    const corpo = cabecalhoConfig(el, '#/config/historico');
    corpo.innerHTML = carregandoHtml('Carregando histórico...');
    try {
      const itens = await chamar('listarAuditoria', { limite: 300 });
      const linhas = itens.map(function (i) {
        return '<tr><td data-rotulo="Data">' + esc(dataHora(i.data_hora)) + '</td>' +
          '<td data-rotulo="Usuário">' + esc(i.usuario_nome) + '</td>' +
          '<td data-rotulo="Ação"><b>' + esc(i.acao) + '</b></td>' +
          '<td data-rotulo="Detalhes" style="font-size:12px;color:var(--texto-suave);word-break:break-word">' + esc(String(i.detalhes || '').slice(0, 200)) + '</td></tr>';
      }).join('');
      corpo.innerHTML = '<p class="descricao">Últimas alterações feitas nos cadastros.</p>' +
        '<table class="tabela"><thead><tr><th>Data</th><th>Usuário</th><th>Ação</th><th>Detalhes</th></tr></thead>' +
        '<tbody>' + (linhas || '<tr><td colspan="4" class="vazio">Nenhuma alteração registrada ainda.</td></tr>') + '</tbody></table>';
    } catch (erro) {
      corpo.innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
    }
  }

  /* ---------- Erros do sistema (administrador) ---------- */
  async function paginaErros(el) {
    const corpo = cabecalhoConfig(el, '#/config/erros');
    try { localStorage.setItem('rastreia_erros_vistos', new Date().toISOString()); } catch (e) { /* ignora */ }
    desenharContadorSino();
    corpo.innerHTML = '<div class="barra-acoes"><span class="descricao" style="margin:0">Falhas técnicas (servidor do Google, internet, erro de programa) dos últimos 7 dias. ' +
      'Avisos de regra, como "origem e destino iguais", não aparecem aqui.</span><span class="espaco"></span>' +
      '<button class="botao secundario" data-atualizar-erros>' + ICONES.atualizar + 'Atualizar</button></div><div class="lista-erros">' + carregandoHtml('Carregando...') + '</div>';
    const lista = corpo.querySelector('.lista-erros');
    const carregar = async function () {
      lista.innerHTML = carregandoHtml('Carregando...');
      try {
        const erros = await chamar('listarErros', { dias: 7 });
        if (!erros.length) { lista.innerHTML = '<div class="vazio">' + ICONES.certo + ' Nenhum erro técnico nos últimos 7 dias.</div>'; return; }
        lista.innerHTML = '<p class="descricao pequena"><b>' + erros.length + '</b> erro(s). Os registros que falharam por erro temporário foram reenviados sozinhos.</p>' +
          '<table class="tabela tabela-erros"><thead><tr><th>Quando</th><th>Onde</th><th>Quem</th><th>O que estava fazendo</th><th>Erro</th></tr></thead><tbody>' +
          erros.map(function (e) {
            const d = new Date(e.data_hora);
            return '<tr><td>' + esc(isNaN(d) ? e.data_hora : d.toLocaleDateString('pt-BR') + ' ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })) + '</td>' +
              '<td><span class="selo ' + (e.origem === 'SERVIDOR' ? 'erro-selo' : 'aviso') + '">' + (e.origem === 'SERVIDOR' ? 'Servidor' : 'Aparelho') + '</span></td>' +
              '<td>' + esc(e.usuario_nome || '—') + (e.perfil ? '<br><small>' + esc(PERFIS[e.perfil] || e.perfil) + '</small>' : '') + '</td>' +
              '<td>' + esc(e.acao || '—') + '</td>' +
              '<td>' + esc(e.mensagem) + (e.detalhe || e.aparelho ? '<details><summary>Detalhes</summary><pre>' + esc((e.detalhe || '') + (e.aparelho ? '\n' + e.aparelho : '') + (e.versao_app ? '\nVersão ' + e.versao_app : '')) + '</pre></details>' : '') + '</td></tr>';
          }).join('') + '</tbody></table>';
      } catch (erro) {
        lista.innerHTML = '<div class="mensagem erro">' + esc(erro.message) + '</div>';
      }
    };
    corpo.querySelector('[data-atualizar-erros]').onclick = carregar;
    carregar();
  }

  /* =========================================================
   *  REGISTRO DE ERROS TÉCNICOS (aparelho → aba Erros da planilha)
   *  Guarda no aparelho e envia quando houver internet. Só erros técnicos:
   *  falha do servidor do Google, erro de programa. Avisos de regra não entram.
   * ========================================================= */
  const RegistroErros = (function () {
    const CHAVE = 'rastreia_erros';
    let enviando = false;
    const ler = function () { try { return JSON.parse(localStorage.getItem(CHAVE) || '[]'); } catch (e) { return []; } };
    const gravar = function (lista) { try { localStorage.setItem(CHAVE, JSON.stringify(lista.slice(-30))); } catch (e) { /* ignora */ } };
    function guardar(info) {
      const lista = ler();
      const msg = String(info.mensagem || '').slice(0, 500);
      // não repete o mesmo erro várias vezes seguidas
      const ultimo = lista[lista.length - 1];
      if (ultimo && ultimo.mensagem === msg && Date.now() - Date.parse(ultimo.quando) < 60000) return;
      lista.push({ quando: new Date().toISOString(), acao: info.acao || '', mensagem: msg, detalhe: String(info.detalhe || '').slice(0, 1000),
        aparelho: (navigator.userAgent || '').slice(0, 200), versao: VERSAO_APP });
      gravar(lista);
      clearTimeout(RegistroErros._espera);
      RegistroErros._espera = setTimeout(enviar, 5000);
    }
    async function enviar() {
      const lista = ler();
      if (!lista.length || enviando || !navigator.onLine || !Estado.usuario) return;
      enviando = true;
      try {
        await Api.chamar('registrarErrosCliente', { erros: lista.slice(0, 20) });
        gravar(ler().slice(Math.min(20, lista.length)));
      } catch (e) { /* tenta de novo mais tarde */ }
      enviando = false;
    }
    return { guardar: guardar, enviar: enviar };
  })();
  Api.aoErroTecnico(function (info) { RegistroErros.guardar(info); });
  window.addEventListener('error', function (ev) {
    RegistroErros.guardar({ acao: 'tela', mensagem: ev.message || 'Erro na tela', detalhe: (ev.filename || '') + ':' + (ev.lineno || '') + ' ' + ((ev.error && ev.error.stack) || '') });
  });
  window.addEventListener('unhandledrejection', function (ev) {
    const r = ev.reason || {};
    if (r.sessaoExpirada || r.offline) return;
    RegistroErros.guardar({ acao: 'tela', mensagem: r.message || String(r), detalhe: r.stack || '' });
  });

  /* =========================================================
   *  INICIALIZAÇÃO
   * ========================================================= */
  function atualizarFaixaOffline() {
    document.getElementById('faixa-offline').hidden = navigator.onLine;
  }

  async function iniciar() {
    aplicarTema((lerCacheBase() || {}).config);
    window.addEventListener('online', function () { if (Estado.usuario) Fila.sincronizar(); });
    setInterval(function () { if (Estado.usuario && navigator.onLine) Fila.sincronizar(); }, 60000);
    setInterval(function () { RegistroErros.enviar(); }, 5 * 60000);
    window.addEventListener('online', atualizarFaixaOffline);
    window.addEventListener('offline', atualizarFaixaOffline);
    atualizarFaixaOffline();

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch(function () { /* sem cache offline */ });
    }

    if (!Api.configurada()) return telaSemConfig();
    if (!Api.lerToken()) return telaLogin();

    $app.innerHTML = carregandoHtml('Abrindo o Rastreia...');
    try {
      await recarregarBase();
      rotear();
      Fila.sincronizar();
      RegistroErros.enviar();
    } catch (erro) {
      if (erro.sessaoExpirada) return;
      const cache = lerCacheBase();
      if (erro.offline && cache && cache.usuario) {
        Estado.base = cache;
        Estado.usuario = cache.usuario;
        rotear();
        toast('Sem internet: mostrando os últimos dados salvos no aparelho.', true);
      } else {
        telaLogin(erro.message);
      }
    }
  }

  iniciar();
})();

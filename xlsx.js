/**
 * RASTREIA — Gerador de planilhas Excel (.xlsx) no próprio navegador, sem bibliotecas.
 * Uso: Xlsx.baixar('relatorio.xlsx', [{ nome: 'Aba 1', colunas: [{ titulo: 'Arquivo', largura: 12 }], linhas: [[64425], ...] }])
 *
 * Leitura (v3.6): await Xlsx.ler(arquivo) → linhas da primeira aba, como listas de textos.
 * Xlsx.relatorioUSE(linhas) → transferências do "Relatório de Transferência e Distribuição de Estoque" do USE.
 */
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabrica();
  else raiz.Xlsx = fabrica();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const TABELA_CRC = (function () {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) c = TABELA_CRC[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  const utf8 = (texto) => new TextEncoder().encode(texto);

  /** Monta um arquivo ZIP (sem compressão) a partir de { nome: texto }. */
  function zip(arquivos) {
    const partes = [];
    const central = [];
    let posicao = 0;
    Object.keys(arquivos).forEach(function (nome) {
      const nomeB = utf8(nome);
      const dados = utf8(arquivos[nome]);
      const crc = crc32(dados);
      const local = new DataView(new ArrayBuffer(30));
      local.setUint32(0, 0x04034b50, true); local.setUint16(4, 20, true); local.setUint16(6, 0x0800, true);
      local.setUint16(8, 0, true); local.setUint16(10, 0, true); local.setUint16(12, 0x21, true);
      local.setUint32(14, crc, true); local.setUint32(18, dados.length, true); local.setUint32(22, dados.length, true);
      local.setUint16(26, nomeB.length, true); local.setUint16(28, 0, true);
      partes.push(new Uint8Array(local.buffer), nomeB, dados);
      const cd = new DataView(new ArrayBuffer(46));
      cd.setUint32(0, 0x02014b50, true); cd.setUint16(4, 20, true); cd.setUint16(6, 20, true); cd.setUint16(8, 0x0800, true);
      cd.setUint16(10, 0, true); cd.setUint16(12, 0, true); cd.setUint16(14, 0x21, true);
      cd.setUint32(16, crc, true); cd.setUint32(20, dados.length, true); cd.setUint32(24, dados.length, true);
      cd.setUint16(28, nomeB.length, true); cd.setUint32(42, posicao, true);
      central.push(new Uint8Array(cd.buffer), nomeB);
      posicao += 30 + nomeB.length + dados.length;
    });
    const tamCentral = central.reduce(function (s, p) { return s + p.length; }, 0);
    const fim = new DataView(new ArrayBuffer(22));
    fim.setUint32(0, 0x06054b50, true);
    const qtd = Object.keys(arquivos).length;
    fim.setUint16(8, qtd, true); fim.setUint16(10, qtd, true);
    fim.setUint32(12, tamCentral, true); fim.setUint32(16, posicao, true);
    const todas = partes.concat(central, [new Uint8Array(fim.buffer)]);
    const total = todas.reduce(function (s, p) { return s + p.length; }, 0);
    const saida = new Uint8Array(total);
    let o = 0;
    todas.forEach(function (p) { saida.set(p, o); o += p.length; });
    return saida;
  }

  function xml(texto) {
    return String(texto).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
  }

  function letraColuna(i) {
    let s = '';
    i++;
    while (i > 0) { const r = (i - 1) % 26; s = String.fromCharCode(65 + r) + s; i = Math.floor((i - 1) / 26); }
    return s;
  }

  function planilhaXml(aba) {
    const colunas = aba.colunas || [];
    let x = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>';
    if (colunas.length) {
      x += '<cols>' + colunas.map(function (c, i) {
        return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + (c.largura || 14) + '" customWidth="1"/>';
      }).join('') + '</cols>';
    }
    x += '<sheetData>';
    const linhas = [colunas.map(function (c) { return c.titulo; })].concat(aba.linhas || []);
    linhas.forEach(function (linha, li) {
      x += '<row r="' + (li + 1) + '">';
      linha.forEach(function (v, ci) {
        if (v === null || v === undefined || v === '') return;
        const ref = letraColuna(ci) + (li + 1);
        const estilo = li === 0 ? ' s="1"' : '';
        if (typeof v === 'number' && isFinite(v)) x += '<c r="' + ref + '"' + estilo + '><v>' + v + '</v></c>';
        else x += '<c r="' + ref + '" t="inlineStr"' + estilo + '><is><t xml:space="preserve">' + xml(v) + '</t></is></c>';
      });
      x += '</row>';
    });
    x += '</sheetData>';
    if (colunas.length && linhas.length > 1) x += '<autoFilter ref="A1:' + letraColuna(colunas.length - 1) + linhas.length + '"/>';
    return x + '</worksheet>';
  }

  /** Gera os bytes do .xlsx. abas: [{ nome, colunas: [{titulo, largura}], linhas: [[...]] }] */
  function gerar(abas) {
    const nomes = [];
    abas.forEach(function (a, i) {
      let n = String(a.nome || 'Planilha ' + (i + 1)).replace(/[\\\/\?\*\[\]:]/g, ' ').slice(0, 31) || 'Planilha';
      while (nomes.indexOf(n) >= 0) n = n.slice(0, 28) + ' ' + (i + 1);
      nomes.push(n);
    });
    const arquivos = {
      '[Content_Types].xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
        '<Default Extension="xml" ContentType="application/xml"/>' +
        '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
        '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
        abas.map(function (a, i) { return '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'; }).join('') +
        '</Types>',
      '_rels/.rels': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
      'xl/workbook.xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' +
        nomes.map(function (n, i) { return '<sheet name="' + xml(n) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>'; }).join('') +
        '</sheets></workbook>',
      'xl/_rels/workbook.xml.rels': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        abas.map(function (a, i) { return '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>'; }).join('') +
        '<Relationship Id="rId' + (abas.length + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
      'xl/styles.xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
        '<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts>' +
        '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' +
        '<fill><patternFill patternType="solid"><fgColor rgb="FF1E3A8A"/><bgColor indexed="64"/></patternFill></fill></fills>' +
        '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>' +
        '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
        '<cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
        '<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs>' +
        '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'
    };
    abas.forEach(function (a, i) { arquivos['xl/worksheets/sheet' + (i + 1) + '.xml'] = planilhaXml(a); });
    return zip(arquivos);
  }

  function baixar(nomeArquivo, abas) {
    const blob = new Blob([gerar(abas)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nomeArquivo;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1000);
  }

  /* =========================================================
   *  LEITURA DE .xlsx (para importar o relatório do USE)
   * ========================================================= */

  function u16(b, i) { return b[i] | (b[i + 1] << 8); }
  function u32(b, i) { return (b[i] | (b[i + 1] << 8) | (b[i + 2] << 16) | (b[i + 3] << 24)) >>> 0; }

  /** Índice do ZIP: { nome: { metodo, dados (bytes comprimidos) } }. */
  function indiceZip(b) {
    let fim = -1;
    for (let i = b.length - 22; i >= Math.max(0, b.length - 65557); i--) {
      if (u32(b, i) === 0x06054b50) { fim = i; break; }
    }
    if (fim < 0) throw new Error('O arquivo não é uma planilha .xlsx válida.');
    const total = u16(b, fim + 10);
    let p = u32(b, fim + 16);
    const indice = {};
    for (let k = 0; k < total; k++) {
      if (u32(b, p) !== 0x02014b50) throw new Error('Planilha danificada.');
      const metodo = u16(b, p + 10);
      const tamanho = u32(b, p + 20);
      const nLen = u16(b, p + 28), eLen = u16(b, p + 30), cLen = u16(b, p + 32);
      const local = u32(b, p + 42);
      const nome = new TextDecoder().decode(b.subarray(p + 46, p + 46 + nLen));
      const inicio = local + 30 + u16(b, local + 26) + u16(b, local + 28);
      indice[nome] = { metodo: metodo, dados: b.subarray(inicio, inicio + tamanho) };
      p += 46 + nLen + eLen + cLen;
    }
    return indice;
  }

  async function textoZip(indice, nome) {
    const e = indice[nome];
    if (!e) return null;
    let bytes;
    if (e.metodo === 0) bytes = e.dados;
    else if (e.metodo === 8) {
      if (typeof DecompressionStream === 'undefined') throw new Error('Este navegador é antigo demais para ler a planilha. Atualize o Chrome.');
      const fluxo = new Blob([e.dados]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      bytes = new Uint8Array(await new Response(fluxo).arrayBuffer());
    } else throw new Error('Formato de compressão da planilha não suportado.');
    return new TextDecoder('utf-8').decode(bytes);
  }

  function desescapar(t) {
    return t.replace(/&(lt|gt|amp|quot|apos|#\d+|#x[0-9a-fA-F]+);/g, function (m, c) {
      if (c === 'lt') return '<'; if (c === 'gt') return '>'; if (c === 'amp') return '&';
      if (c === 'quot') return '"'; if (c === 'apos') return "'";
      return String.fromCodePoint(c[1] === 'x' ? parseInt(c.slice(2), 16) : parseInt(c.slice(1), 10));
    });
  }

  // Funciona com e sem prefixo nas tags (<c> ou <x:c>), como o USE gera.
  const RE_TEXTO = /<(?:\w+:)?t(?:\s[^>]*)?>([\s\S]*?)<\/(?:\w+:)?t>/g;
  function textos(trecho) {
    let r = '', m;
    RE_TEXTO.lastIndex = 0;
    while ((m = RE_TEXTO.exec(trecho))) r += m[1];
    return desescapar(r);
  }

  function atributo(attrs, nome) {
    const m = new RegExp('\\s' + nome + '="([^"]*)"').exec(attrs);
    return m ? m[1] : '';
  }

  function colunaDaRef(ref) {
    const m = /^([A-Z]+)/.exec(ref || '');
    if (!m) return -1;
    let n = 0;
    for (let i = 0; i < m[1].length; i++) n = n * 26 + (m[1].charCodeAt(i) - 64);
    return n - 1;
  }

  /** Bytes do .xlsx → linhas da primeira aba (cada linha é uma lista de textos). */
  async function lerBytes(bytes) {
    const indice = indiceZip(bytes);
    // Primeira aba: workbook.xml + relações; se não achar, a primeira planilha que existir
    let caminho = '';
    const wb = await textoZip(indice, 'xl/workbook.xml');
    const rels = await textoZip(indice, 'xl/_rels/workbook.xml.rels');
    if (wb && rels) {
      const folha = /<(?:\w+:)?sheet\b([^>]*)\/?>/.exec(wb);
      const id = folha ? (/\s(?:\w+:)?id="([^"]*)"/.exec(folha[1]) || [])[1] : '';
      const rel = id ? new RegExp('<(?:\\w+:)?Relationship\\b[^>]*Id="' + id + '"[^>]*>').exec(rels) : null;
      const alvo = rel ? atributo(rel[0], 'Target') : '';
      if (alvo) caminho = alvo.charAt(0) === '/' ? alvo.slice(1) : 'xl/' + alvo.replace(/^\.\//, '');
    }
    if (!indice[caminho]) caminho = Object.keys(indice).filter(function (n) { return /^xl\/worksheets\/[^/]+\.xml$/.test(n); }).sort()[0];
    if (!caminho) throw new Error('A planilha não tem nenhuma aba.');

    const compartilhados = [];
    const ss = await textoZip(indice, 'xl/sharedStrings.xml');
    if (ss) {
      const re = /<(?:\w+:)?si>([\s\S]*?)<\/(?:\w+:)?si>/g;
      let m;
      while ((m = re.exec(ss))) compartilhados.push(textos(m[1]));
    }

    const folhaXml = await textoZip(indice, caminho);
    const linhas = [];
    const reLinha = /<(?:\w+:)?row\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?row>)/g;
    const reCel = /<(?:\w+:)?c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?c>)/g;
    const reValor = /<(?:\w+:)?v>([\s\S]*?)<\/(?:\w+:)?v>/;
    let ml, numLinha = 0;
    while ((ml = reLinha.exec(folhaXml))) {
      const r = Number(atributo(ml[1], 'r'));
      numLinha = r > 0 ? r : numLinha + 1;
      const celulas = [];
      let mc, col = -1;
      reCel.lastIndex = 0;
      const corpo = ml[2] || '';
      while ((mc = reCel.exec(corpo))) {
        const c = colunaDaRef(atributo(mc[1], 'r'));
        col = c >= 0 ? c : col + 1;
        const tipo = atributo(mc[1], 't');
        const dentro = mc[2] || '';
        const v = reValor.exec(dentro);
        let valor = '';
        if (tipo === 's') valor = v ? (compartilhados[Number(v[1])] || '') : '';
        else if (tipo === 'inlineStr') valor = textos(dentro);
        else valor = v ? desescapar(v[1]) : '';
        celulas[col] = valor;
      }
      for (let i = 0; i < celulas.length; i++) if (celulas[i] === undefined) celulas[i] = '';
      linhas[numLinha - 1] = celulas;
    }
    for (let i = 0; i < linhas.length; i++) if (!linhas[i]) linhas[i] = [];
    return linhas;
  }

  async function ler(arquivo) {
    return lerBytes(new Uint8Array(await arquivo.arrayBuffer()));
  }

  /**
   * "Relatório de Transferência e Distribuição de Estoque" do USE (por produtos ou por marca)
   * → [{ arquivo, origem, destino, lancamento e baixa (aaaa-mm-dd), pecas, status_use, em_aberto }]
   */
  function relatorioUSE(linhas) {
    const limpo = function (v) { return String(v === undefined || v === null ? '' : v).replace(/\s+/g, ' ').trim(); };
    const rotulo = function (v) { return limpo(v).replace(/\s*:$/, '').toUpperCase(); };
    const depois = function (linha, nome) {
      for (let i = 0; i < linha.length; i++) if (rotulo(linha[i]) === nome) return limpo(linha[i + 1]);
      return '';
    };
    const numeroDaLoja = function (t) { const m = /^(\d+)\s*-/.exec(t); return m ? Number(m[1]) : 0; };
    const dataIso = function (t) {
      const m = /^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/.exec(t);
      if (!m) return '';
      const ano = m[3].length === 2 ? '20' + m[3] : m[3];
      return ano + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2);
    };
    const lista = [];
    let atual = null;
    let somaMarcas = 0;
    const fechar = function () {
      if (!atual) return;
      if (!atual.pecas && somaMarcas) atual.pecas = somaMarcas;
      lista.push(atual);
      atual = null;
    };
    linhas.forEach(function (l) {
      const a = rotulo(l[0]);
      if (a === 'TRANSFERÊNCIA' || a === 'TRANSFERENCIA') {
        fechar();
        somaMarcas = 0;
        const num = depois(l, 'TRANSFERÊNCIA') || depois(l, 'TRANSFERENCIA');
        const m = /(\d+)\s*$/.exec(num);
        atual = {
          arquivo: m ? m[1] : num, origem: numeroDaLoja(depois(l, 'LOJA ORIGEM')), destino: 0,
          lancamento: dataIso(depois(l, 'LANÇAMENTO') || depois(l, 'LANCAMENTO')), pecas: 0, status_use: '',
          em_aberto: depois(l, 'EM ABERTO').toUpperCase(), baixa: ''
        };
      } else if (atual && a === 'STATUS') {
        atual.status_use = depois(l, 'STATUS');
        atual.destino = numeroDaLoja(depois(l, 'LOJA DESTINO'));
        atual.baixa = dataIso(depois(l, 'BAIXA'));
      } else if (atual && a === 'TOTAL') {
        atual.pecas = Number(limpo(l[3]).replace(',', '.')) || 0;   // relatório por produtos: coluna Quantidade
      } else if (atual && a === 'MARCA') {
        somaMarcas += Number(depois(l, 'QUANTIDADE').replace(',', '.')) || 0; // relatório por marca
      }
    });
    fechar();
    return lista;
  }

  return { gerar: gerar, baixar: baixar, ler: ler, lerBytes: lerBytes, relatorioUSE: relatorioUSE };
});

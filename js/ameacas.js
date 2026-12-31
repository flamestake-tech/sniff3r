// ===== Ameaças e Homebrew =====
const ELEM_BG = { Conhecimento: ['#3d2b00', '#c99a06'], Energia: ['#120a1e', '#4b2a8c'], Morte: ['#111', '#2c2c2c'], Sangue: ['#2a0505', '#6a0d12'], Medo: ['#1a1a22', '#4a4a5a'], Realidade: ['#121315', '#24272b'] };

const Ameacas = {
  async todas() {
    let hb = [];
    try { hb = (await DB.query('homebrew', [['owner', '==', DB.user.uid], ['tipo', '==', 'ameaca']])).map(h => Object.assign(novaAmeaca(), h.dados, { id: 'hb-' + h.id, _hb: h.id, base: false })); } catch (e) {}
    return [...AMEACAS_BASE, ...hb];
  },

  card(a, botoes, gear, onShare) {
    const d = document.createElement('div'); d.className = 'ame-card';
    const [c1, c2] = ELEM_BG[a.elemento] || ELEM_BG.Sangue, cor = ELEM_COR[a.elemento] || '#b3161f';
    const bn = bannerElem(a.elemento);
    d.innerHTML = `<div class="bg" style="background:${bn ? `linear-gradient(90deg,rgba(0,0,0,.6),rgba(0,0,0,.2)),url('${bn}') center/cover` : `radial-gradient(circle at 75% 40%, ${c2} 0%, transparent 45%), repeating-radial-gradient(circle at 80% 30%, ${c1} 0 18px, ${c2}55 19px 22px, ${c1} 23px 40px), ${c1}`}"></div>
      ${a.imagem ? `<img src="${esc(a.imagem)}">` : a.elemento === 'Realidade' ? '' : `<div class="ame-ph" style="width:88px;height:88px;background:#0008">${simboloElemento(a.elemento)}</div>`}
      <div class="info"><h3>${esc(a.nome)}</h3><small>VD: ${a.vd || 0}</small><small>${esc(a.tipo || '')} - ${esc(a.tamanho || '')}</small></div><div class="acs"></div>`;
    const acs = $('.acs', d);
    (botoes || []).forEach(([txt, cls, fn]) => { const b = document.createElement('button'); b.className = cls; b.textContent = txt; if (cls.includes('btn-red') || txt === 'Ficha') { if (!cls.includes('ghost')) { b.style.background = a.elemento === 'Medo' ? '#10069f' : a.elemento === 'Morte' ? '#050505' : a.elemento === 'Realidade' ? '#666' : cor; b.style.borderColor = b.style.background; if (a.elemento === 'Conhecimento') b.style.color = '#000'; } } b.onclick = fn; acs.appendChild(b); });
    if (gear) { const g = document.createElement('button'); g.className = 'gear'; g.innerHTML = IC.gear; g.onclick = e => { e.stopPropagation(); UI.menu(g, gear); }; d.appendChild(g); }
    if (onShare) { const s = document.createElement('button'); s.className = 'gear share-esq'; s.title = 'Compartilhar'; s.innerHTML = IC.share; s.onclick = e => { e.stopPropagation(); onShare(); }; d.appendChild(s); }
    return d;
  },

  // Texto de teste: "3d20+10" fica igual; número vira "+N"
  fmtTeste(v) { if (v === '' || v === null || v === undefined) return ''; return /d/i.test(String(v)) ? String(v) : (num(v) >= 0 ? '+' : '') + num(v); },

  // Perícias extras no formato { n: nome, v: bônus } (os livros usam pares [nome, bônus])
  periciasExtras(a) { return (a.periciasL || []).map(x => Array.isArray(x) ? { n: x[0], v: x[1] } : x); },

  // Monta a rolagem de uma ação (ataque com teste e dano, ou só um dos dois)
  rolagemAcao(nome, x) {
    const titulo = nome + ' — ' + x.nome;
    if (x.teste && x.dano) {
      const t = Dados.testeTxt(x.teste); if (!t) return null;
      const cs = String(x.critico || ''), mg = num((cs.match(/\b(1\d|20)\b/) || [])[1]) || 20, mult = num((cs.match(/x\s*(\d+)/i) || [])[1]) || 2, crit = t.dado >= mg;
      const d = Dados.dano(x.dano, mult, crit); 
      return { tipo: 'ataque', titulo, critico: crit, ataque: { total: t.total, tip: `${x.teste} = ${t.det}${crit ? ' CRÍTICO' : ''}` }, dano: { total: d.total, tip: `${x.dano}${crit ? ' (x' + mult + ')' : ''} = ${d.det}` } };
    }
    const txt = x.teste || x.dano; const e = x.teste ? Dados.testeTxt(txt) : Dados.expr(txt); if (!e) return null;
    return { tipo: 'teste', titulo, det: e.det, expr: txt, total: e.total };
  },

  // Cartão da ficha da ameaça (igual ao C.R.I.S.). Usado na consulta e no combate.
  // op: { pv: {a,m}, aoMudarPv(), publicar(r), editar(), mostrarPv, editavelPv }
  cartao(a, op = {}) {
    const [c1, c2] = ELEM_BG[a.elemento] || ELEM_BG.Sangue, cor = ELEM_COR[a.elemento] || '#b3161f';
    const pv = op.pv || { a: num(a.pv), m: num(a.pv) }; let aba = op.aba || 'STATUS';
    const mostrar = r => op.publicar ? op.publicar(r) : Rolagens.mostrar(r);
    const card = document.createElement('div'); card.className = 'fa-card';
    const rolar = (titulo, txt, ehTeste = true) => { const r = ehTeste ? Dados.testeTxt(txt) : Dados.expr(txt); if (!r) return UI.toast('Não consegui rolar "' + txt + '".'); mostrar({ tipo: 'teste', titulo: a.nome + ' — ' + titulo, det: r.det, total: r.total }); };
    const linhaRoll = (nome, v, teste = true) => v === '' || v === undefined ? '' : `<div class="fa-per"><span>${esc(nome)}</span><b>${esc(teste ? this.fmtTeste(v) : v)}</b><button class="roll-d20 mini" data-r="${esc(nome)}" data-v="${esc(teste ? this.fmtTeste(v) : v)}" data-t="${teste ? 1 : 0}">${d20()}</button></div>`;
    const presenca = () => `${a.presenca || a.presencaDano ? `<h4 class="fa-h">Presença Perturbadora</h4><div class="fa-per"><span>${esc(a.presenca)}</span>${a.presencaDano && !String(a.presenca || '').includes(a.presencaDano) ? `<b>${esc(a.presencaDano)}</b>` : ''}${a.presencaDano ? `<button class="roll-d20 mini" data-r="Presença Perturbadora" data-v="${esc(a.presencaDano)}" data-t="0">${d20()}</button>` : ''}</div>` : ''}`;
    const status = () => {
      const pers = [['Percepção', a.percepcao], ['Iniciativa', a.iniciativa], ['Fortitude', a.fortitude], ['Reflexos', a.reflexos], ['Vontade', a.vontade], ...this.periciasExtras(a).filter(x => x.n && x.v !== '').map(x => [x.n, x.v])];
      return `<div class="fa-attrs">${ATRIBUTOS.map(x => `<div><small>${x.sigla}</small><b>${(a.attrs || {})[x.id] ?? '-'}</b></div>`).join('')}</div>
        <div class="fa-dd"><div><small>DEFESA</small><b>${esc(a.defesa ?? '-')}</b></div><div><small>DESLOCAMENTO</small><b>${esc(a.deslocamento || '-')}</b></div></div>
        <h4 class="fa-h">Perícias</h4><div class="fa-pers">${pers.map(([n, v]) => linhaRoll(n.toUpperCase(), v)).join('')}</div>
        ${a.pericias ? `<p class="fa-p">${esc(a.pericias)}</p>` : ''}
        ${a.sentidos ? `<h4 class="fa-h">Sentidos</h4><p class="fa-p up">${esc(a.sentidos)}</p>` : ''}
        ${(a.elementos2 || []).length ? `<h4 class="fa-h">Elementos secundários</h4><div class="tags-elem">${a.elementos2.map(e => Catalogo.tagElem(e)).join('')}</div>` : ''}
        ${presenca()}
        ${a.resistencias ? `<h4 class="fa-h">Resistências</h4><p class="fa-p">${esc(a.resistencias)}</p>` : ''}
        ${a.vulnerabilidades ? `<h4 class="fa-h">Vulnerabilidades</h4><p class="fa-p">${esc(a.vulnerabilidades)}</p>` : ''}
        ${a.imunidades ? `<h4 class="fa-h">Imunidades</h4><p class="fa-p">${esc(a.imunidades)}</p>` : ''}`;
    };
    const edIt = (t, i) => op.aoEditarDados ? `<span class="fa-ed"><button class="icon-btn" data-ei="${t}:${i}" title="Editar">${IC.lapis}</button><button class="icon-btn" data-di="${t}:${i}" title="Excluir">${IC.lixo}</button></span>` : '';
    const titIt = (nome, t, tem) => tem || op.aoEditarDados ? `<h4 class="fa-h fa-h-add"><span>${nome}</span>${op.aoEditarDados ? `<button class="btn-sec" data-ni="${t}">+ Adicionar</button>` : ''}</h4>` : '';
    const combate = () => `${presenca()}${titIt('Habilidades', 'habilidades', (a.habilidades || []).length)}${(a.habilidades || []).map((h, i) => `<div class="fa-hab"><div class="fa-hab-t"><b>${esc(h.nome)}</b>${edIt('habilidades', i)}</div><div class="tx">${rico(h.desc)}</div></div>`).join('')}
      ${titIt('Ações', 'acoes', (a.acoes || []).length)}${(a.acoes || []).map((x, i) => `<div class="fa-acao"><div class="top"><span class="tipo">${esc((x.tipo || 'Padrão').toUpperCase())}</span><b>${esc(x.nome)}</b>${x.teste || x.dano ? `<button class="roll-d20 mini" data-ac="${i}" title="Rolar">${d20()}</button>` : ''}${edIt('acoes', i)}</div>
        ${x.ataque ? `<small>${esc(x.ataque)}</small>` : ''}${x.teste || x.dano ? `<div class="td">${x.teste ? `<span>TESTE <b>${esc(x.teste)}</b>${x.critico ? ', crítico ' + esc(x.critico) : ''}</span>` : ''}${x.dano ? `<span>DANO <b>${esc(x.dano)}</b></span>` : ''}</div>` : ''}
        ${x.desc ? `<div class="tx">${rico(x.desc)}</div>` : ''}</div>`).join('')}
      ${!op.aoEditarDados && !(a.habilidades || []).length && !(a.acoes || []).length ? '<div class="vazio">Sem habilidades cadastradas.</div>' : ''}`;
    const descricao = () => `${a.desc ? `<div class="fa-txt">${rico(a.desc)}</div>` : '<div class="vazio">Sem descrição.</div>'}${a.enigma ? `<h4 class="fa-h">Enigma de Medo</h4><div class="fa-txt">${rico(a.enigma)}</div>` : ''}${a.fonte ? `<p class="fa-fonte">Fonte: ${esc(a.fonte)}</p>` : ''}`;
    const corPv = a.elemento === 'Morte' ? '#333' : a.elemento === 'Medo' ? '#10069f' : a.elemento === 'Realidade' ? '#555' : cor;
    // A cor da barra acompanha a vida: a parte colorida encolhe conforme o PV desce
    const fundoPv = () => { const p = pv.m > 0 ? Math.max(0, Math.min(100, pv.a / pv.m * 100)) : 0; return `linear-gradient(90deg, ${corPv} ${p}%, #262626 ${p}%)`; };
    const desenhar = () => {
      card.style.borderColor = cor;
      const bnf = bannerElem(a.elemento);
      card.innerHTML = `<div class="fa-top" style="background:${bnf ? `linear-gradient(180deg,rgba(10,8,14,.2),rgba(10,8,14,.6)),url('${bnf}') center/cover` : `radial-gradient(circle at 80% 30%, ${c2} 0%, transparent 60%), ${c1}`}">${a.imagem ? `<img src="${esc(a.imagem)}">` : a.elemento === 'Realidade' ? '' : `<div class="ame-ph">${simboloElemento(a.elemento)}</div>`}
          <div class="fa-id"><h3>${esc(a.nome)}</h3><small>VD: ${a.vd || 0}</small><small>${esc(a.tipo || '')} - ${esc(a.tamanho || '')}</small></div>${op.editar ? `<button class="fa-edit" title="Editar">${IC.lapis}</button>` : ''}</div>
        ${op.mostrarPv === false ? '' : `<div class="fa-pv" style="background:${fundoPv()}">${op.editavelPv === false ? '' : '<button data-d="-10">«</button><button data-d="-1">‹</button>'}<span>${op.editavelPv === false ? pv.a : `<input class="fa-pva" type="number" value="${pv.a}">`} / ${pv.m}</span>${op.editavelPv === false ? '' : '<button data-d="1">›</button><button data-d="10">»</button>'}</div>`}
        <div class="fa-tabs">${['STATUS', 'COMBATE', 'DESCRIÇÃO'].map(t => `<button class="${t === aba ? 'on' : ''}">${t}</button>`).join('')}</div>
        <div class="fa-body">${aba === 'STATUS' ? status() : aba === 'COMBATE' ? combate() : descricao()}</div>`;
      $$('.fa-tabs button', card).forEach(b => b.onclick = () => { aba = b.textContent; op.aoMudarAba && op.aoMudarAba(aba); desenhar(); });
      const salvarPv = v => { pv.a = Math.max(0, Math.min(pv.m, v)); const i = $('.fa-pva', card); if (i) i.value = pv.a; const bp = $('.fa-pv', card); if (bp) bp.style.background = fundoPv(); op.aoMudarPv && op.aoMudarPv(pv); };
      $$('.fa-pv [data-d]', card).forEach(b => b.onclick = () => salvarPv(pv.a + +b.dataset.d));
      const pi = $('.fa-pva', card); if (pi) pi.onchange = () => salvarPv(num(pi.value));
      const ed = $('.fa-edit', card); if (ed) ed.onclick = () => op.editar();
      $$('[data-r]', card).forEach(b => b.onclick = () => rolar(b.dataset.r, b.dataset.v, b.dataset.t === '1'));
      $$('[data-ac]', card).forEach(b => b.onclick = () => { const r = this.rolagemAcao(a.nome, a.acoes[+b.dataset.ac]); if (r) mostrar(r); else UI.toast('Confira as expressões da ação.'); });
      const mudou = (t, l) => { a[t] = l; op.aoEditarDados({ [t]: clone(l) }); desenhar(); };
      $$('[data-ni]', card).forEach(b => b.onclick = () => { const t = b.dataset.ni; this.editarParte(t, null, x => mudou(t, [...(a[t] || []), x])); });
      $$('[data-ei]', card).forEach(b => b.onclick = () => { const [t, i] = b.dataset.ei.split(':'); this.editarParte(t, a[t][+i], x => mudou(t, a[t].map((y, k) => k === +i ? x : y))); });
      $$('[data-di]', card).forEach(b => b.onclick = async () => { const [t, i] = b.dataset.di.split(':'); if (await UI.confirmar('Excluir "' + esc(a[t][+i].nome) + '"?', 'Excluir', true)) mudou(t, a[t].filter((y, k) => k !== +i)); });
    };
    desenhar();
    return card;
  },

  // Janela de uma habilidade ou ação da ameaça (aba Combate)
  editarParte(tipo, x, ok) {
    const acao = tipo === 'acoes', novo = !x;
    x = Object.assign(acao ? { nome: '', tipo: 'Padrão', teste: '', critico: '', dano: '', desc: '' } : { nome: '', desc: '' }, clone(x || {}));
    const c = (k, n, ex = '') => `<div class="fld"><label>${n}</label><input class="wfull" data-k="${k}" value="${esc(x[k] || '')}" placeholder="${ex}"></div>`;
    const tipos = ['Padrão', 'Movimento', 'Completa', 'Livre', 'Reação']; if (acao && x.tipo && !tipos.includes(x.tipo)) tipos.push(x.tipo);
    const corpo = document.createElement('div'); corpo.className = 'ame-parte';
    corpo.innerHTML = `${c('nome', 'Nome*', acao ? 'Garras' : '')}${acao ? `<div class="fld"><label>Tipo de ação</label><select class="wfull" data-k="tipo">${tipos.map(t => `<option ${t === x.tipo ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></div><div class="ame-tres">${c('teste', 'Teste', '3d20+10')}${c('dano', 'Dano', '2d8+6')}${c('critico', 'Crítico', '19/x2')}</div>` : ''}<div class="fld"><label>Descrição</label><div class="rs"></div></div>`;
    $$('[data-k]', corpo).forEach(i => i.oninput = i.onchange = () => x[i.dataset.k] = i.value);
    $('.rs', corpo).appendChild(UI.rte(x.desc, v => x.desc = v));
    const m = UI.modal({ titulo: (novo ? 'Adicionar ' : 'Editar ') + (acao ? 'ação' : 'habilidade'), corpo, classe: 'medio', rodape: '<button class="btn-txt cancel">Cancelar</button><button class="btn ok">Salvar</button>' });
    $('.cancel', m.el).onclick = () => m.fechar();
    $('.ok', m.el).onclick = () => { if (!x.nome.trim()) return UI.toast('Dê um nome.'); m.fechar(); ok(x); };
  },

  // Consulta. Numa ameaça da própria Homebrew (_hb), dá para editar por aqui também.
  ficha(a, abaIni) {
    const corpo = document.createElement('div'); corpo.className = 'fa-wrap';
    corpo.innerHTML = `<div class="fa-aviso">${a._hb ? 'Adicione habilidades e ações na aba COMBATE.' : 'Essa ficha está em modo de visualização, só para consulta.'}<br>Para usar em jogo, vá na página da campanha, crie um combate e adicione a ficha nele.</div><div class="slot"></div>`;
    let aba = abaIni || 'STATUS';
    const salvar = () => { const d = clone(a); delete d.id; delete d._hb; delete d.base; DB.update('homebrew/' + a._hb, { dados: d }).catch(() => UI.toast('Não consegui salvar. Confira a internet e tente de novo.')); };
    const por = () => {
      const s = $('.slot', corpo); s.innerHTML = '';
      s.appendChild(this.cartao(a, { aba, aoMudarAba: t => { aba = t; }, ...(a._hb ? { aoEditarDados: salvar, editar: () => this.editar(a, n => { Object.assign(a, n); salvar(); por(); }) } : {}) }));
    };
    por();
    const m = UI.modal({ titulo: '', corpo, classe: 'fa-modal', rodape: `<button class="btn-sec dup">${a.base ? 'Duplicar para Homebrew' : 'Duplicar'}</button>` });
    $('.dup', m.el).onclick = async () => { const c = clone(a); delete c.id; delete c._hb; delete c.base; c.nome = a.base ? c.nome : c.nome + ' (cópia)'; if (!(await Homebrew.podeCriar())) return; await DB.add('homebrew', { owner: DB.user.uid, tipo: 'ameaca', criado: Date.now(), dados: c }); UI.toast('Copiada para a sua Homebrew.'); };
  },

  pagina(root) {
    let el = 'Todos', f = '';
    root.innerHTML = `<div class="ameacas-wrap"><div class="banner-roxo">Essa página é para consulta de informações das fichas.<br>Para utilizar a ficha em jogo, é necessário ir para a página da campanha, criar um combate e adicionar a ficha no combate.</div><div class="fs" style="margin-bottom:4px"></div><div class="tabs grandes els" style="margin:6px 0 22px;gap:22px"></div><div class="bs"></div><div class="lst" style="margin-top:36px"></div></div>`;
    let livro = 'Ordem Paranormal';
    const fontes = () => { const f = $('.fs', root); f.innerHTML = ''; f.appendChild(UI.fontes(livro, n => { livro = n; fontes(); lista(); })); }; fontes();
    $('.bs', root).appendChild(UI.busca('Buscar', v => { f = normal(v); lista(); }));
    let todas = [];
    const tabs = () => { const t = $('.els', root); t.innerHTML = ['Todos', ...ELEMENTOS, 'Realidade', 'Homebrew'].map(x => `<button class="${x === el ? 'on' : ''}">${x}</button>`).join(''); $$('button', t).forEach(b => b.onclick = () => { el = b.textContent; tabs(); lista(); }); };
    const lista = () => { const l = $('.lst', root); l.innerHTML = ''; todas.filter(a => (el === 'Homebrew' ? !a.base : (a.base && (a.fonte || 'Ordem Paranormal') === livro && (el === 'Todos' || a.elemento === el || (a.duploElemento && (a.elementos2 || []).includes(el))))) && (!f || normal(a.nome).includes(f))).forEach(a => l.appendChild(this.card(a, [['Ficha', 'btn btn-red', () => this.ficha(a)]]))); if (!l.children.length) l.innerHTML = '<div class="vazio" style="text-align:center">Nenhuma ameaça.</div>'; };
    tabs(); this.todas().then(t => { todas = t; lista(); });
  },

  editar(a, ok) {
    a = Object.assign(novaAmeaca(), clone(a || {}));
    a.periciasL = this.periciasExtras(a);
    const corpo = document.createElement('div');
    const campo = (k, n, cls = 'w80', tipo = 'text', ex = '') => `<div class="fld"><label>${n}</label><input class="${cls}" type="${tipo}" data-f="${k}" value="${esc(a[k])}" placeholder="${ex}"></div>`;
    const FIXAS = [['fortitude', 'Fortitude'], ['reflexos', 'Reflexos'], ['percepcao', 'Percepção'], ['vontade', 'Vontade'], ['iniciativa', 'Iniciativa']];
    // Elementos secundários: todos, menos o principal
    const secundarios = () => {
      a.elementos2 = (a.elementos2 || []).filter(e => e !== a.elemento);
      const b = $('.el2', corpo);
      b.innerHTML = ELEMENTOS.filter(e => e !== a.elemento).map(e => `<button type="button" class="${a.elementos2.includes(e) ? 'on' : ''}" aria-pressed="${a.elementos2.includes(e)}">${e}</button>`).join('');
      $$('button', b).forEach(x => x.onclick = () => { const e = x.textContent; a.elementos2 = a.elementos2.includes(e) ? a.elementos2.filter(y => y !== e) : [...a.elementos2, e]; secundarios(); });
    };
    // Perícias em lista: as cinco principais e as que forem adicionadas
    const pericias = () => {
      const b = $('.ame-pers', corpo), usadas = a.periciasL.map(x => x.n);
      const livres = PERICIAS.map(p => p.nome).filter(n => !FIXAS.some(f => f[1] === n));
      b.innerHTML = FIXAS.map(([k, n]) => `<div class="ame-per"><span>${n}</span><input class="inp" data-pf="${k}" value="${String(a[k] ?? '') === '0' ? '' : esc(a[k])}" placeholder="3d20+10" aria-label="${n}"></div>`).join('') +
        a.periciasL.map((x, i) => `<div class="ame-per extra">${x.n && !livres.includes(x.n) || x.outra ? `<input class="inp nome" data-pn="${i}" value="${esc(x.n)}" placeholder="Nome da perícia">` : `<select class="inp nome" data-pn="${i}"><option value="">Escolha a perícia</option>${livres.filter(n => n === x.n || !usadas.includes(n)).map(n => `<option ${n === x.n ? 'selected' : ''}>${n}</option>`).join('')}<option value="__outra">Outra (escrever)</option></select>`}<input class="inp" data-pv="${i}" value="${esc(x.v)}" placeholder="3d20+10" aria-label="Bônus"><button type="button" class="icon-btn" data-px="${i}" title="Excluir perícia">${IC.lixo}</button></div>`).join('');
      $$('[data-pf]', b).forEach(i => i.oninput = () => a[i.dataset.pf] = i.value.trim() || 0);
      $$('[data-pv]', b).forEach(i => i.oninput = () => a.periciasL[+i.dataset.pv].v = i.value.trim());
      $$('[data-pn]', b).forEach(i => {
        const x = a.periciasL[+i.dataset.pn];
        if (i.tagName === 'INPUT') { x.outra = true; i.oninput = () => x.n = i.value; return; }
        i.onchange = () => { if (i.value === '__outra') { x.outra = true; x.n = ''; } else x.n = i.value; pericias(); };
      });
      $$('[data-px]', b).forEach(i => i.onclick = async () => { const x = a.periciasL[+i.dataset.px]; if ((x.n || x.v) && !(await UI.confirmar('Excluir ' + (x.n ? '"' + esc(x.n) + '"' : 'esta perícia') + '?', 'Excluir', true))) return; a.periciasL = a.periciasL.filter(y => y !== x); pericias(); });
    };
    const desenhar = () => {
      corpo.innerHTML = `<div class="form-grid"><button class="img-pick">${a.imagem ? `<img src="${a.imagem}">` : IC.img}</button>${campo('nome', 'Nome*', 'w240')}<div class="fld"><label>Elemento</label><select class="w110" data-f="elemento">${[...ELEMENTOS, 'Realidade'].map(e => `<option ${a.elemento === e ? 'selected' : ''}>${e}</option>`).join('')}</select></div></div>
        <div class="fld" style="margin-bottom:10px"><label>Elementos secundários</label><div class="el2"></div></div>
        <div class="form-grid">${campo('vd', 'VD', 'w60', 'number')}<div class="fld"><label>Tipo</label><select class="w110" data-f="tipo">${['Criatura', 'Relíquia', 'Pessoa', 'Animal'].map(e => `<option ${a.tipo === e ? 'selected' : ''}>${e}</option>`).join('')}</select></div><div class="fld"><label>Tamanho</label><select class="w110" data-f="tamanho">${['Minúsculo', 'Pequeno', 'Médio', 'Grande', 'Enorme', 'Colossal'].map(e => `<option ${a.tamanho === e ? 'selected' : ''}>${e}</option>`).join('')}</select></div>${campo('pv', 'PV', 'w60', 'number')}${campo('defesa', 'Defesa', 'w60', 'number')}${campo('deslocamento', 'Deslocamento', 'w80')}</div>
        <div class="form-grid">${campo('presenca', 'Presença Perturbadora', 'w240', 'text', 'DT 20, NEX 45% é imune')}${campo('presencaDano', 'Dano mental dela', 'w110', 'text', '4d6')}</div>
        <div class="form-grid">${ATRIBUTOS.map(x => `<div class="fld"><label>${x.sigla}</label><input class="w40" type="number" data-at="${x.id}" value="${a.attrs[x.id]}"></div>`).join('')}</div>
        <div class="sub-titulo">Perícias</div><div class="ame-pers"></div><button type="button" class="btn-sec per-add">+ Adicionar perícia</button>
        ${a.pericias ? `<div class="fld" style="margin-top:10px"><label>Perícias (anotação antiga)</label><input class="wfull" data-f="pericias" value="${esc(a.pericias)}"></div>` : ''}
        <div class="form-grid" style="margin-top:14px">${campo('sentidos', 'Sentidos', 'w160')}${campo('resistencias', 'Resistências', 'w160')}${campo('vulnerabilidades', 'Vulnerabilidades', 'w160')}${campo('imunidades', 'Imunidades', 'w160')}</div>
        <div class="fld" style="margin-top:10px"><label>Enigma de Medo</label><div class="rs" data-rt="enigma"></div></div>
        <div class="fld" style="margin-top:10px"><label>Descrição</label><div class="rs" data-rt="desc"></div></div>
        <p class="ame-dica">Habilidades e ações ficam na ficha da ameaça, na aba COMBATE.</p>`;
      $$('[data-f]', corpo).forEach(i => i.oninput = i.onchange = () => { a[i.dataset.f] = i.type === 'number' ? num(i.value) : i.value; if (i.dataset.f === 'elemento') secundarios(); });
      $$('[data-at]', corpo).forEach(i => i.oninput = () => a.attrs[i.dataset.at] = num(i.value));
      $('.per-add', corpo).onclick = () => { a.periciasL.push({ n: '', v: '' }); pericias(); };
      $('.img-pick', corpo).onclick = async () => { const im = await UI.escolherImagem(300); if (im) { a.imagem = im; $('.img-pick', corpo).innerHTML = `<img src="${im}">`; } };
      $$('[data-rt]', corpo).forEach(s => s.appendChild(UI.rte(a[s.dataset.rt], v => a[s.dataset.rt] = v)));
      secundarios(); pericias();
    };
    desenhar();
    const m = UI.modal({ titulo: 'Ameaça', corpo, classe: 'grande', rodape: '<button class="btn-txt cancel">Cancelar</button><button class="btn ok">Salvar</button>' });
    $('.cancel', m.el).onclick = () => m.fechar();
    $('.ok', m.el).onclick = () => { if (!a.nome) return UI.toast('Dê um nome.'); a.periciasL = a.periciasL.filter(x => x.n && x.n.trim()).map(x => ({ n: x.n.trim(), v: x.v === '' ? 0 : x.v })); delete a.id; delete a._hb; delete a.base; ok(a); m.fechar(); };
  },
};

const LIMITE_HOMEBREW = 100;
const Homebrew = {
  async contar() { return (await DB.query('homebrew', [['owner', '==', DB.user.uid]])).length; },
  // Limite de homebrew por usuário (somando ameaças, habilidades, rituais e itens)
  async podeCriar() {
    let n = 0; try { n = await this.contar(); } catch (e) {}
    if (n >= LIMITE_HOMEBREW) { UI.toast(`Você chegou ao limite de ${LIMITE_HOMEBREW} homebrews. Delete alguma para criar outra.`); return false; }
    return true;
  },
  pagina(root) {
    let aba = 'AMEAÇAS', f = '', itens = [];
    const tipos = { 'AMEAÇAS': 'ameaca', 'HABILIDADES': 'habilidade', 'RITUAIS': 'ritual', 'ITENS': 'item' };
    root.innerHTML = `<div class="hb-wrap"><div class="tabs grandes"></div><div class="hb-top"><h3></h3><button class="btn add" style="padding:8px 7px">Adicionar</button></div><div class="bs"></div><div class="lst" style="margin-top:14px"></div></div>`;
    $('.bs', root).appendChild(UI.busca('Buscar', v => { f = normal(v); lista(); }));
    const tabs = () => { const t = $('.tabs', root); t.innerHTML = Object.keys(tipos).map(x => `<button class="${x === aba ? 'on' : ''}">${x}</button>`).join(''); $$('button', t).forEach(b => b.onclick = () => { aba = b.textContent; f = ''; $('.bs input', root).value = ''; tabs(); lista(); }); };
    const salvarNovo = async dados => { if (!(await Homebrew.podeCriar())) return; return DB.add('homebrew', { owner: DB.user.uid, tipo: tipos[aba], criado: Date.now(), dados }); };
    const editar = (h, ok) => {
      const t = tipos[aba];
      if (t === 'ameaca') Ameacas.editar(h, ok);
      if (t === 'habilidade') Ficha.modalTexto(h ? 'Editar habilidade' : 'Nova habilidade', h, ok);
      if (t === 'ritual') Catalogo.editarRitual(h, ok);
      if (t === 'item') { if (h) Catalogo.editarItem(h, null, ok); else { const corpo = document.createElement('div'); corpo.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap'; [['arma', 'Arma'], ['municao', 'Munição'], ['protecao', 'Proteção'], ['geral', 'Geral'], ['veneno', 'Veneno'], ['amaldicoado', 'Item Amaldiçoado']].forEach(([k, n]) => { const b = document.createElement('button'); b.className = 'btn-sec'; b.textContent = n; b.onclick = () => { m.fechar(); Catalogo.editarItem(null, k, ok); }; corpo.appendChild(b); }); const m = UI.modal({ titulo: 'Tipo de item', corpo, classe: 'medio' }); } }
    };
    const lista = () => {
      $('.hb-top h3', root).textContent = `Homebrew (${itens.length}/${LIMITE_HOMEBREW})`;
      $('.add', root).disabled = itens.length >= LIMITE_HOMEBREW;
      const l = $('.lst', root); l.innerHTML = '';
      const doTipo = itens.filter(h => h.tipo === tipos[aba] && (!f || normal(h.dados.nome).includes(f))).sort((x, y) => (x.dados.nome || '').localeCompare(y.dados.nome || ''));
      if (!doTipo.length) l.innerHTML = '<div class="vazio" style="text-align:center">Nada criado ainda.</div>';
      const compartilhar = h => { const link = location.href.split('#')[0] + '#/hb/' + h.id; copiarTexto(link, 'Link de compartilhamento copiado!'); };
      doTipo.forEach(h => {
        const menu = [
          { ic: IC.share, txt: 'Compartilhar', fn: () => compartilhar(h) },
          { ic: IC.lapis, txt: 'Editar', fn: () => editar(clone(h.dados), d => DB.update('homebrew/' + h.id, { dados: d })) },
          { ic: IC.copia, txt: 'Duplicar', fn: () => { const d = clone(h.dados); d.nome += ' (cópia)'; salvarNovo(d); } },
          { ic: IC.lixo, txt: 'Deletar', cls: 'del', fn: async () => { if (await UI.confirmar('Deletar "' + esc(h.dados.nome) + '"?', 'Deletar', true)) DB.del('homebrew/' + h.id); } },
        ];
        if (h.tipo === 'ameaca') { const a = Object.assign(novaAmeaca(), h.dados); l.appendChild(Ameacas.card(a, [['Ficha', 'btn btn-red', () => Ameacas.ficha(Object.assign({}, a, { _hb: h.id }))]], menu, () => compartilhar(h))); return; }
        const dir = document.createElement('div'); dir.className = 'hb-acoes';
        const sh = document.createElement('button'); sh.className = 'icon-btn'; sh.title = 'Compartilhar'; sh.innerHTML = IC.share; sh.onclick = e => { e.stopPropagation(); compartilhar(h); }; dir.appendChild(sh);
        const g = document.createElement('button'); g.className = 'icon-btn'; g.innerHTML = IC.gear; g.onclick = e => { e.stopPropagation(); UI.menu(g, menu); }; dir.appendChild(g);
        const corpo = h.tipo === 'ritual' ? Catalogo.corpoRitual(h.dados) : h.tipo === 'item' ? Catalogo.corpoItem(h.dados) : Catalogo.corpoHab(h.dados);
        const meta = h.tipo === 'ritual' ? `<span><b>${esc(h.dados.elemento)}</b></span><span>${h.dados.circulo}º Círculo</span>` : h.tipo === 'item' ? `<span><b>Categoria:</b> ${esc(h.dados.categoria)}</span><span><b>Espaços:</b> ${fmtNum(h.dados.espacos)}</span>` : '';
        l.appendChild(UI.acc({ titulo: h.dados.nome, meta, corpo, direita: dir }));
      });
    };
    $('.add', root).onclick = () => { if (itens.length >= LIMITE_HOMEBREW) return UI.toast(`Você chegou ao limite de ${LIMITE_HOMEBREW} homebrews. Delete alguma para criar outra.`); editar(null, async d => { delete d.id; const ame = aba === 'AMEAÇAS', id = await salvarNovo(d); if (ame && id) Ameacas.ficha(Object.assign(novaAmeaca(), d, { _hb: id }), 'COMBATE'); }); };
    tabs();
    const un = DB.watchQuery('homebrew', [['owner', '==', DB.user.uid]], l => { itens = l; lista(); });
    App.aoSair = un;
  },
  async verCompartilhado(main, id) {
    main.innerHTML = '<div class="vazio" style="text-align:center">Carregando…</div>';
    let h; try { h = await DB.get('homebrew/' + id); } catch (e) {}
    if (!h || !h.tipo) { main.innerHTML = '<div class="vazio" style="text-align:center">Conteúdo não encontrado ou não compartilhado.<br><a href="#/homebrew" style="color:var(--roxo)">Ir para Homebrew</a></div>'; return; }
    const dados = h.dados || {};
    let nome = 'Autor', foto = '';
    if (DB.user && DB.user.uid === h.owner) { nome = DB.user.nome || nome; foto = DB.user.foto || foto; }
    else { try { const u = await DB.get('users/' + h.owner); if (u) { nome = u.nome || nome; foto = u.foto || ''; } } catch (e) {} }
    const rotulo = { ameaca: 'Ameaça Homebrew', habilidade: 'Habilidade Homebrew', ritual: 'Ritual Homebrew', item: 'Item Homebrew' }[h.tipo] || 'Homebrew';
    const wrap = document.createElement('div'); wrap.className = 'wrap hb-share'; wrap.style.maxWidth = '720px';
    wrap.innerHTML = `<h3 class="hbs-tit">Autor</h3>
      <div class="hbs-autor">${foto ? `<img src="${esc(foto)}">` : `<span class="avatar-vazio">${esc((nome || '?')[0])}</span>`}<b>${esc(nome)}</b></div>
      <h3 class="hbs-tit">${rotulo}</h3><div class="hbs-corpo"></div>`;
    const box = $('.hbs-corpo', wrap);
    if (h.tipo === 'ameaca') { const a = Object.assign(novaAmeaca(), dados); box.appendChild(Ameacas.card(a, [['Ficha', 'btn btn-red', () => Ameacas.ficha(a)]])); }
    else if (h.tipo === 'ritual') { box.appendChild(UI.acc({ titulo: dados.nome, meta: `<span><b>${esc(dados.elemento)}</b></span><span>${dados.circulo}º Círculo</span>`, corpo: Catalogo.corpoRitual(dados), aberto: true })); }
    else if (h.tipo === 'item') { box.appendChild(UI.acc({ titulo: dados.nome, corpo: Catalogo.corpoItem(dados), aberto: true })); }
    else { box.appendChild(UI.acc({ titulo: dados.nome, corpo: Catalogo.corpoHab(dados), aberto: true })); }
    main.innerHTML = ''; main.appendChild(wrap);
  },
};

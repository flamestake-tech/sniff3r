// ===== Combates: montador, iniciativa e turnos =====
const Combate = {
  sel: null,

  cardCombate(c, cb) {
    const d = document.createElement('div'); d.className = 'combate-card';
    d.innerHTML = `<h3>${esc(cb.nome)}</h3><small>VD: ${cb.vd || 0}</small><div class="acs">${c.combateAtivo === cb.id ? '<button class="btn ir">Abrir</button>' : `<button class="icon-btn ed" title="Editar">${IC.lapis}</button><button class="icon-btn del" title="Excluir">${IC.lixo}</button><button class="btn ini">Iniciar</button>`}</div>`;
    const q = s => $(s, d);
    if (q('.ir')) q('.ir').onclick = () => location.hash = '#/campanha/' + c.id + '/escudo';
    if (q('.ini')) q('.ini').onclick = () => this.iniciar(c, cb);
    if (q('.ed')) q('.ed').onclick = () => location.hash = '#/campanha/' + c.id + '/combate/' + cb.id;
    if (q('.del')) q('.del').onclick = async () => { if (await UI.confirmar('Excluir o combate "' + esc(cb.nome) + '"?', 'Excluir', true)) DB.del('campaigns/' + c.id + '/combats/' + cb.id); };
    return d;
  },

  // ---------- Montador ----------
  async montador(root, campId, combId) {
    const camp = await DB.get('campaigns/' + campId);
    if (!camp || camp.owner !== DB.user.uid) { root.innerHTML = '<div class="vazio" style="text-align:center">Só o mestre pode montar combates.</div>'; return; }
    const cb = combId && combId !== 'novo' ? await DB.get('campaigns/' + campId + '/combats/' + combId) : { nome: 'Novo combate', ameacas: [] };
    const todas = await Ameacas.todas();
    let el = 'Todos', f = '', fonte = 'Ordem Paranormal';
    root.innerHTML = `<div class="montador"><div class="mont-top"><div class="fld"><label style="font-size:13px">Nome*</label><input class="nm" style="width:356px;background:#1a1a1a;border:1px solid #333;padding:9px" value="${esc(cb.nome)}"></div><div class="vd"><label style="font-size:13px">VD Total</label><b></b></div><div class="acs"><button class="btn-sec sair">Sair sem salvar</button><button class="btn salvar">Salvar</button></div></div>
      <div class="mont-grid"><div><div class="painel fs"></div><div class="painel"><h4 class="lst-tit">Lista de Ameaças<button class="btn-hb"></button></h4><div class="bs"></div><div class="tabs els" style="margin-top:12px;gap:14px"></div></div><div class="painel lst"></div></div>
      <div class="painel" style="min-height:600px"><div class="sel-tit">Ameaças Selecionadas</div><div class="sels"></div></div></div></div>`;
    const renderFontes = () => { const fs = $('.fs', root); fs.innerHTML = ''; fs.appendChild(UI.fontes(fonte, n => { fonte = n; renderFontes(); lista(); })); };
    renderFontes();
    $('.bs', root).appendChild(UI.busca('Buscar', v => { f = normal(v); lista(); }));
    $('.nm', root).oninput = e => cb.nome = e.target.value;
    const nHb = todas.filter(a => !a.base).length;
    const tabs = () => { const bh = $('.btn-hb', root); bh.textContent = el === 'Homebrew' ? '← Todas as ameaças' : `Minhas Homebrew (${nHb})`; bh.classList.toggle('on', el === 'Homebrew'); bh.onclick = () => { el = el === 'Homebrew' ? 'Todos' : 'Homebrew'; tabs(); lista(); }; const t = $('.els', root); t.innerHTML = ['Todos', ...ELEMENTOS, 'Realidade', 'Homebrew'].map(x => `<button class="${x === el ? 'on' : ''}" style="font-size:12px">${x}</button>`).join(''); $$('button', t).forEach(b => b.onclick = () => { el = b.textContent; tabs(); lista(); }); };
    const sels = () => {
      $('.vd b', root).textContent = cb.ameacas.reduce((s, a) => s + num(a.vd), 0);
      const s = $('.sels', root); s.innerHTML = cb.ameacas.length ? '' : '<div class="vazio" style="text-align:center">Adicione ameaças da lista.</div>';
      cb.ameacas.forEach((a, i) => s.appendChild(Ameacas.card(a, [['Remover', 'btn btn-red', () => { cb.ameacas.splice(i, 1); sels(); }]])));
    };
    const lista = () => {
      const l = $('.lst', root); l.innerHTML = '';
      todas.filter(a => (a.base ? (a.fonte || 'Ordem Paranormal') === fonte : el === 'Homebrew') && (el === 'Todos' || (el === 'Homebrew' ? !a.base : (a.elemento === el || (a.duploElemento && (a.elementos2 || []).includes(el))))) && (!f || normal(a.nome).includes(f)))
        .forEach(a => l.appendChild(Ameacas.card(a, [['Ficha', 'btn-ghost', () => Ameacas.ficha(a)], ['Adicionar', 'btn btn-red', () => { cb.ameacas.push(clone(a)); sels(); }]])));
      if (!l.children.length) l.innerHTML = '<div class="vazio">Nenhuma ameaça encontrada.</div>';
    };
    tabs(); lista(); sels();
    $('.sair', root).onclick = () => location.hash = '#/campanha/' + campId + '/escudo';
    $('.salvar', root).onclick = async () => {
      if (!cb.nome.trim()) return UI.toast('Dê um nome ao combate.');
      const dados = { nome: cb.nome, ameacas: cb.ameacas, vd: cb.ameacas.reduce((s, a) => s + num(a.vd), 0), criado: cb.criado || Date.now(), ativo: false };
      if (cb.id) await DB.update('campaigns/' + campId + '/combats/' + cb.id, dados); else await DB.add('campaigns/' + campId + '/combats', dados);
      Campanhas._abaEscudo = 'COMBATES'; location.hash = '#/campanha/' + campId + '/escudo';
    };
  },

  // Ninguém rola iniciativa sozinho: todos entram sem valor. Os jogadores rolam Iniciativa na própria ficha
  // (o valor entra no combate pelo escudo do mestre) e o mestre rola as ameaças ou digita qualquer valor.
  participanteAgente(a) { return { key: 'ag-' + a.id, tipo: 'agente', ref: a.id, nome: a.nome, foto: a.foto, ini: null }; },
  participanteAmeaca(a) { return { key: 'am-' + DB.id(), tipo: 'ameaca', ref: a.id || '', nome: a.nome, foto: a.imagem || '', ini: null, pv: { a: num(a.pv), m: num(a.pv) }, dados: clone(a) }; },
  rolarIniAmeaca(p) { const a = p.dados || {}; return (Dados.testeTxt(a.iniciativa || 0) || { total: Dados.d(20) }).total; },
  temIni: p => p.ini !== null && p.ini !== undefined && p.ini !== '',
  // Ordena: quem já tem iniciativa primeiro (maior para menor); quem ainda não rolou vai para o fim
  ordenar(ps) { return ps.sort((x, y) => (this.temIni(y) - this.temIni(x)) || (num(y.ini) - num(x.ini))); },
  // Chamado no escudo do mestre: rolagens de Iniciativa feitas na ficha depois do início do combate
  aplicarIniciativas(c, combates, rolls) {
    if (!c || !c.combateAtivo) return;
    const cb = combates.find(x => x.id === c.combateAtivo && x.ativo); if (!cb || !cb.iniciado) return;
    const ps = (cb.participantes || []).map(p => Object.assign({}, p)); let mudou = false;
    ps.forEach(p => {
      if (p.tipo !== 'agente' || this.temIni(p)) return;
      const r = rolls.filter(x => x.pericia === 'iniciativa' && x.agenteId === p.ref && num(x.t) >= cb.iniciado).sort((x, y) => x.t - y.t)[0];
      if (r) { p.ini = num(r.total); mudou = true; }
    });
    if (!mudou) return;
    const atual = (cb.participantes || [])[cb.turno || 0];
    this.ordenar(ps);
    DB.update('campaigns/' + c.id + '/combats/' + cb.id, { participantes: ps, turno: atual ? Math.max(0, ps.findIndex(x => x.key === atual.key)) : 0 }).catch(() => {});
  },

  async iniciar(c, cb) {
    if (c.combateAtivo && !(await UI.confirmar('Já existe um combate em andamento. Encerrar e iniciar este?', 'Iniciar'))) return;
    const ags = await DB.query('agents', [['campanhaId', '==', c.id]]);
    const ps = [...ags.map(a => this.participanteAgente(Object.assign(novoAgente(), a, { id: a.id }))), ...(cb.ameacas || []).map(a => this.participanteAmeaca(a))];
    await DB.update('campaigns/' + c.id + '/combats/' + cb.id, { ativo: true, iniciado: Date.now(), rodada: 0, turno: 0, participantes: ps, mostrarPv: false });
    await DB.update('campaigns/' + c.id, { combateAtivo: cb.id });
    Rolagens.publicar(c.id, { tipo: 'teste', titulo: 'Combate iniciado: ' + cb.nome, det: ps.length + ' participantes · rolem Iniciativa na ficha', total: ps.length, autor: 'DM', skin: { nome: 'Quartzo', cor: '#fff' } });
    Campanhas._abaEscudo = 'COMBATES'; location.hash = '#/campanha/' + c.id + '/escudo';
  },

  abaEscudo(el, c, agentes, combates, dm) {
    const cb = combates.find(x => x.id === c.combateAtivo && x.ativo);
    if (!cb) {
      const g = document.createElement('div'); g.style.cssText = 'display:flex;gap:20px;flex-wrap:wrap'; el.appendChild(g);
      if (!combates.length) g.innerHTML = `<div class="vazio">Nenhum combate criado.${dm ? ' Use "Criar Combate" na página da campanha.' : ''}</div>`;
      combates.forEach(x => { const d = this.cardCombate(c, x); if (!dm) $$('.acs', d).forEach(a => a.remove()); g.appendChild(d); });
      if (dm) { const b = document.createElement('button'); b.className = 'btn-sec'; b.textContent = 'Criar Combate'; b.style.marginTop = '20px'; b.onclick = () => location.hash = '#/campanha/' + c.id + '/combate/novo'; el.appendChild(b); }
      return;
    }
    const caminho = 'campaigns/' + c.id + '/combats/' + cb.id;
    const ps = cb.participantes || [];
    const agMap = {}; agentes.forEach(a => agMap[a.id] = Object.assign(novoAgente(), a, { id: a.id }));
    const g = document.createElement('div'); g.className = 'combate-grid'; el.appendChild(g);
    const barras = p => {
      if (p.tipo === 'agente') { const a = agMap[p.ref]; if (!a) return '<span style="color:#888">fora da campanha</span>'; return `<span style="color:#e55">${Math.max(0, a.pv.a)} / ${a.pv.m}</span>${a.sah ? `<span style="color:#2cb3d4">${a.det.a} / ${a.det.m}</span>` : `<span style="color:#b07cff">${a.san.a} / ${a.san.m}</span><span style="color:#f9a54a">${a.pe.a} / ${a.pe.m}</span>`}`; }
      return (dm || cb.mostrarPv) ? `<span style="color:#e55">${p.pv.a} / ${p.pv.m}</span>` : '<span style="color:#e55">? / ?</span>';
    };
    g.innerHTML = `<div><div class="cb-titulo"><h2>${esc(cb.nome)}</h2></div><div class="ini-painel"><div class="ini-head"><div><b>Iniciativa</b><small>Rodada Atual: ${cb.rodada || 0}</small></div>${dm ? '<div class="bts"><button class="btn-sec ini-am" title="Rola a iniciativa das ameaças que ainda não têm">Rolar ameaças</button><button class="btn-sec vt">Voltar Turno</button><button class="btn pt">Próximo turno</button></div>' : ''}</div><div class="ini-lista"></div></div></div>
      <div><div class="cb-acoes">${dm ? '<button class="btn-ghost cfg" style="border-color:#888">Configurações</button><button class="btn-sec enc">Encerrar</button><button class="btn add">Adicionar</button>' : ''}</div><div class="cb-det-slot"></div></div>`;
    const lst = $('.ini-lista', g);
    ps.forEach((p, i) => {
      const d = document.createElement('div'); d.className = 'ini-item' + (i === (cb.turno || 0) ? ' atual' : '') + (this.sel === p.key ? ' sel' : '') + (p.tipo === 'agente' && agenteMorto(agMap[p.ref]) ? ' morto-pb' : '');
      d.innerHTML = `${UI.avatar(p.tipo === 'agente' && agMap[p.ref] ? agMap[p.ref].foto : p.foto)}<div class="nm"><b>${esc(p.tipo === 'agente' && agMap[p.ref] ? agMap[p.ref].nome : p.nome)}</b><small>${barras(p)}</small></div><div class="iv">${dm && p.tipo === 'ameaca' ? `<button class="icon-btn rm" title="Remover do combate">${IC.sair}</button>` : ''}${dm ? `<button class="icon-btn ini-rolar" title="Rolar iniciativa">${d20()}</button>` : ''}<input type="number" value="${this.temIni(p) ? p.ini : ''}" placeholder="—" title="${this.temIni(p) ? '' : 'Ainda sem iniciativa'}" ${dm ? '' : 'readonly'}></div>`;
      d.onclick = e => { if (e.target.closest('input,.rm,.ini-rolar')) return; this.sel = p.key; Campanhas._escudoRedraw && 0; el.innerHTML = ''; this.abaEscudo(el, c, agentes, combates, dm); };
      const salvarIni = v => { p.ini = v; const atual = ps[cb.turno || 0]; this.ordenar(ps); DB.update(caminho, { participantes: ps, turno: Math.max(0, ps.indexOf(atual)) }); };
      const inp = $('input', d); inp.onchange = () => salvarIni(inp.value.trim() === '' ? null : num(inp.value));
      const ir = $('.ini-rolar', d); if (ir) ir.onclick = e => {
        e.stopPropagation(); let v, det = '';
        if (p.tipo === 'agente' && agMap[p.ref]) { const a = agMap[p.ref], st = a.pericias.iniciativa || { attr: 'agi' }, t = Dados.teste(a.attrs[st.attr], bonusPericia(a, 'iniciativa')); v = t.total; det = t.det; }
        else { v = this.rolarIniAmeaca(p); }
        Rolagens.mostrar({ tipo: 'teste', titulo: 'Iniciativa — ' + (p.tipo === 'agente' && agMap[p.ref] ? agMap[p.ref].nome : p.nome), det, total: v });
        salvarIni(v);
      };
      const rm = $('.rm', d); if (rm) rm.onclick = async () => { if (!(await UI.confirmar('Remover ' + esc(p.nome) + ' do combate?', 'Remover'))) return; ps.splice(i, 1); DB.update(caminho, { participantes: ps, turno: Math.min(cb.turno || 0, Math.max(0, ps.length - 1)) }); };
      lst.appendChild(d);
    });
    if (!ps.length) lst.innerHTML = '<div class="vazio">Ninguém no combate. Use "Adicionar".</div>';
    if (dm) {
      $('.ini-am', g).onclick = () => { const atual = ps[cb.turno || 0]; let n = 0; ps.forEach(p => { if (p.tipo === 'ameaca' && !this.temIni(p)) { p.ini = this.rolarIniAmeaca(p); n++; } }); if (!n) return UI.toast('Todas as ameaças já têm iniciativa.'); this.ordenar(ps); DB.update(caminho, { participantes: ps, turno: Math.max(0, ps.indexOf(atual)) }); };
      $('.pt', g).onclick = () => { let t = (cb.turno || 0) + 1, r = cb.rodada || 0; if (t >= ps.length) { t = 0; r++; } DB.update(caminho, { turno: t, rodada: r }); };
      $('.vt', g).onclick = () => { let t = (cb.turno || 0) - 1, r = cb.rodada || 0; if (t < 0) { if (r > 0) { r--; t = ps.length - 1; } else t = 0; } DB.update(caminho, { turno: t, rodada: r }); };
      $('.enc', g).onclick = async () => { if (!(await UI.confirmar('Encerrar o combate?', 'Encerrar'))) return; await DB.update(caminho, { ativo: false }); await DB.update('campaigns/' + c.id, { combateAtivo: '' }); this.sel = null; };
      $('.cfg', g).onclick = () => { const corpo = document.createElement('div'); corpo.innerHTML = '<div class="fld"><label style="font-size:14px">Mostrar a vida das ameaças para os jogadores</label><div class="tg"></div></div>'; $('.tg', corpo).appendChild(UI.toggle(cb.mostrarPv, v => DB.update(caminho, { mostrarPv: v }))); UI.modal({ titulo: 'Configurações', corpo, classe: 'medio' }); };
      $('.add', g).onclick = () => this.modalAdicionar(c, cb, ps, agentes, caminho);
    }
    const slot = $('.cb-det-slot', g), p = ps.find(x => x.key === this.sel);
    if (!p) { slot.innerHTML = '<div class="cb-vazio">Selecione uma de suas fichas na ordem<br>de iniciativa</div>'; return; }
    if (p.tipo === 'agente') {
      const a = agMap[p.ref]; if (!a) { slot.innerHTML = '<div class="cb-vazio">Agente não encontrado.</div>'; return; }
      const box = document.createElement('div'); box.className = 'cb-det'; box.style.display = 'flex'; box.style.gap = '20px'; box.style.flexWrap = 'wrap';
      box.appendChild(Campanhas.miniAgente(a, dm || a.owner === DB.user.uid, !Designar.podeVer(a, c.owner)));
      const ats = document.createElement('div'); ats.style.flex = '1';
      ats.innerHTML = '<b style="font-size:13px">Ataques</b>' + (ataquesDoAgente(a).map((at, k) => `<div class="cb-acao"><div><b>${esc(at.nome)}</b><br><span style="color:#aaa">Dano ${esc(at.dano)} · ${txtCritico(at)}</span></div>${(dm || a.owner === DB.user.uid) ? `<button class="roll-d20" data-k="${k}">${d20()}</button>` : ''}</div>`).join('') || '<div class="vazio">Sem ataques.</div>');
      $$('[data-k]', ats).forEach(b => b.onclick = () => { const at = ataquesDoAgente(a)[+b.dataset.k]; const prev = { a: Ficha.a, id: Ficha.id }; Ficha.a = a; Ficha.id = a.id; Ficha.logLocal = []; Ficha.rolarAtaque(at); Ficha.a = prev.a; Ficha.id = prev.id; });
      box.appendChild(ats); slot.appendChild(box);
    } else {
      const am = p.dados || {}, skin = { nome: 'Quartzo', cor: '#fff' };
      const mostrarPv = dm || !!cb.mostrarPv;
      const card = Ameacas.cartao(Object.assign({}, am, { nome: p.nome }), {
        pv: p.pv, mostrarPv, editavelPv: dm, aba: Combate._abaAm || 'STATUS', aoMudarAba: t => { Combate._abaAm = t; },
        aoMudarPv: () => DB.update(caminho, { participantes: ps }),
        publicar: r => dm ? Rolagens.publicar(c.id, Object.assign(r, { autor: 'DM', skin })) : Rolagens.mostrar(r),
        aoEditarDados: dm ? d => { Object.assign(am, d); p.dados = am; DB.update(caminho, { participantes: ps }); } : null,
        editar: dm ? () => Ameacas.editar(Object.assign({}, am, { nome: p.nome }), novo => {
          const dif = num(novo.pv) - p.pv.m; p.dados = novo; p.nome = novo.nome; p.foto = novo.imagem || ''; p.pv.m = num(novo.pv); p.pv.a = Math.max(0, Math.min(p.pv.m, p.pv.a + dif));
          DB.update(caminho, { participantes: ps }); UI.toast('Ficha atualizada neste combate.');
        }) : null,
      });
      card.classList.add('cb-fa');
      slot.appendChild(card);
    }
  },

  rolarAcao(c, nome, x) {
    const skin = { nome: 'Quartzo', cor: '#fff' };
    const r = Ameacas.rolagemAcao(nome, x); if (!r) return UI.toast('Confira as expressões da ação.');
    Rolagens.publicar(c.id, Object.assign(r, { autor: 'DM', skin }));
  },

  async modalAdicionar(c, cb, ps, agentes, caminho) {
    const corpo = document.createElement('div'); const todas = await Ameacas.todas();
    const fora = agentes.filter(a => !ps.some(p => p.ref === a.id));
    const nHb = todas.filter(a => !a.base).length; let soHb = false;
    corpo.innerHTML = `<div class="sub-titulo" style="margin-top:0">Agentes</div><div class="ag"></div><div class="sub-titulo">Ameaças</div><div class="am-filtro"><button class="on" data-hb="0">Todas</button><button data-hb="1">Minhas Homebrew (${nHb})</button></div><div class="bs"></div><div class="am" style="margin-top:8px"></div>`;
    const ag = $('.ag', corpo); if (!fora.length) ag.innerHTML = '<div class="vazio">Todos os agentes da campanha já estão no combate.</div>';
    fora.forEach(a => { const d = document.createElement('div'); d.className = 'jog-card'; d.style.marginBottom = '6px'; d.innerHTML = `${UI.avatar(a.foto)}<b style="flex:1">${esc(a.nome)}</b><button class="btn">Adicionar</button>`; $('.btn', d).onclick = () => { ps.push(this.participanteAgente(Object.assign(novoAgente(), a, { id: a.id }))); this.ordenar(ps); DB.update(caminho, { participantes: ps }); d.remove(); }; ag.appendChild(d); });
    let f = ''; const am = $('.am', corpo);
    const lista = () => {
      am.innerHTML = '';
      const l = todas.filter(a => (!soHb || !a.base) && (!f || normal(a.nome).includes(f)));
      l.sort((x, y) => (x.base ? 1 : 0) - (y.base ? 1 : 0));   // homebrew primeiro
      l.slice(0, f || soHb ? 400 : 120).forEach(a => am.appendChild(Ameacas.card(a, [['Adicionar', 'btn btn-red', async () => {
        const atual = ps[cb.turno || 0]; const novo = this.participanteAmeaca(clone(a)); ps.push(novo); this.ordenar(ps);
        try { await DB.update(caminho, { participantes: ps, turno: Math.max(0, ps.indexOf(atual)) }); UI.toast(a.nome + ' entrou no combate.'); }
        catch (e) { ps.splice(ps.indexOf(novo), 1); UI.toast('Não consegui adicionar: ' + (e.message || e)); }
      }]])));
      if (!l.length) am.innerHTML = `<div class="vazio">${soHb ? 'Você ainda não tem ameaças homebrew.' : 'Nenhuma ameaça encontrada.'}</div>`;
      else if (!f && !soHb && l.length > 120) am.insertAdjacentHTML('beforeend', '<div class="vazio">Use a busca para ver mais ameaças.</div>');
    };
    $$('.am-filtro button', corpo).forEach(b => b.onclick = () => { soHb = b.dataset.hb === '1'; $$('.am-filtro button', corpo).forEach(x => x.classList.toggle('on', x === b)); lista(); });
    $('.bs', corpo).appendChild(UI.busca('Buscar ameaça', v => { f = normal(v); lista(); })); lista();
    UI.modal({ titulo: 'Adicionar ao combate', corpo });
  },

  // Visão do jogador na página da campanha
  async resumoJogador(el, c, agentes) {
    const cb = await DB.get('campaigns/' + c.id + '/combats/' + c.combateAtivo); if (!cb || !cb.ativo) return;
    const agMap = {}; agentes.forEach(a => agMap[a.id] = a);
    el.innerHTML = `<div class="painel" style="margin-bottom:30px;max-width:420px"><h4 style="display:flex;justify-content:space-between">⚔ Combate em andamento: ${esc(cb.nome)} <small style="color:#aaa">Rodada ${cb.rodada || 0}</small></h4>${(cb.participantes || []).map((p, i) => { const a = agMap[p.ref]; return `<div class="ini-item ${i === (cb.turno || 0) ? 'atual' : ''}" style="height:44px">${UI.avatar(a ? a.foto : p.foto)}<div class="nm"><b>${esc(a ? a.nome : p.nome)}</b><small>${a ? `<span style="color:#e55">${a.pv.a}/${a.pv.m}</span>` : (cb.mostrarPv ? `<span style="color:#e55">${p.pv.a}/${p.pv.m}</span>` : '')}</small></div><b style="font-size:16px">${p.ini}</b></div>`; }).join('')}</div>`;
    $$('.ini-item img, .ini-item .avatar-vazio', el).forEach(i => { i.style.width = i.style.height = '44px'; });
  },
};

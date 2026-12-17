// ===== Campanhas =====
const CAPA_PADRAO = 'data:image/webp;base64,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';

const Campanhas = {
  async minhas() {
    const [a, b] = await Promise.all([DB.query('campaigns', [['owner', '==', DB.user.uid]]), DB.query('campaigns', [['players', 'array-contains', DB.user.uid]])]);
    const m = {}; [...a, ...b].forEach(c => m[c.id] = c); return Object.values(m);
  },

  async lista(root) {
    root.innerHTML = `<div class="wrap"><div class="lista-topo"><button class="btn-sec importar-camp">Importar do C.R.I.S.</button><button class="btn nova">Nova Campanha</button></div><div class="contador"></div><div class="camp-cards"></div></div>`;
    const desenhar = async () => {
      const cs = (await this.minhas()).sort((x, y) => y.criado - x.criado);
      const minhasDM = cs.filter(c => c.owner === DB.user.uid).length;
      $('.contador', root).textContent = `Campanhas: ${cs.length}/${LIMITE_CAMPANHAS}`;
      $('.nova', root).disabled = minhasDM >= LIMITE_CAMPANHAS;
      const box = $('.camp-cards', root); box.innerHTML = cs.length ? '' : '<div class="vazio">Nenhuma campanha. Crie uma ou entre por um link de convite.</div>';
      cs.forEach(c => {
        const dm = c.owner === DB.user.uid, d = document.createElement('div'); d.className = 'camp-card';
        d.style.backgroundImage = `url("${c.capa || CAPA_PADRAO}")`;
        d.innerHTML = `<div class="cc-membros">${IC.grupo} ${(c.players || []).length}</div>${dm ? `<button class="icon-btn cc-del">${IC.lixo}</button>` : ''}<div class="cc-info"><div><h3>${esc(c.nome)}</h3><small>Iniciada em: ${dataBR(c.criado)} | ${dm ? 'DM' : 'Jogador'}</small></div><button class="btn">Acessar</button></div>`;
        $('.btn', d).onclick = () => location.hash = '#/campanha/' + c.id;
        if (dm) $('.cc-del', d).onclick = async () => {
          if (!(await UI.confirmar(`Excluir a campanha <b>${esc(c.nome)}</b>? Os agentes continuam existindo, mas saem da campanha.`, 'Excluir', true))) return;
          const ags = await DB.query('agents', [['campanhaId', '==', c.id]]);
          await Promise.all(ags.map(a => DB.update('agents/' + a.id, { campanhaId: '', campanhaNome: '' }).catch(() => {})));
          await DB.del('campaigns/' + c.id); desenhar();
        };
        box.appendChild(d);
      });
    };
    $('.nova', root).onclick = () => location.hash = '#/campanhas/nova';
    $('.importar-camp', root).onclick = () => Importar.modalCampanha();
    desenhar();
  },

  criar(root, existente) {
    const c = existente ? clone(existente) : { nome: 'Nova campanha', escudoPrivado: false, desc: '' };
    root.innerHTML = `<div class="wrap" style="max-width:960px"><h1 style="font-weight:400;font-size:26px;margin:10px 0 20px">${existente ? 'Editar Campanha' : 'Criar Campanha'}</h1><div style="background:#1f1f1f;padding:14px 18px;border-radius:3px">
      <div class="fld"><label>Nome*</label><input class="w240" style="width:256px" value="${esc(c.nome)}"></div>
      <div class="fld" style="margin-top:8px"><label>Escudo do Mestre Privado</label><small style="font-size:9px;color:#bbb">Obs: essa opção pode ser editada após a criação da campanha</small><div class="tg"></div></div>
      <div class="fld" style="margin-top:8px"><label>Descrição</label><div class="rs"></div></div>
      <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:14px"><button class="btn-txt cancel">Cancelar</button><button class="btn ok" style="width:78px;padding:8px">${existente ? 'Salvar' : 'Criar'}</button></div></div></div>`;
    $('input', root).oninput = e => c.nome = e.target.value;
    $('.tg', root).appendChild(UI.toggle(c.escudoPrivado, v => c.escudoPrivado = v));
    $('.rs', root).appendChild(UI.rte(c.desc, v => c.desc = v));
    $('.cancel', root).onclick = () => history.back();
    $('.ok', root).onclick = async () => {
      if (!c.nome.trim()) return UI.toast('Dê um nome à campanha.');
      if (existente) { await DB.update('campaigns/' + existente.id, { nome: c.nome, escudoPrivado: c.escudoPrivado, desc: c.desc }); const ags = await DB.query('agents', [['campanhaId', '==', existente.id]]); ags.forEach(a => DB.update('agents/' + a.id, { campanhaNome: c.nome }).catch(() => {})); location.hash = '#/campanha/' + existente.id; return; }
      const id = await DB.add('campaigns', { owner: DB.user.uid, ownerNome: DB.user.nome, nome: c.nome, desc: c.desc, escudoPrivado: c.escudoPrivado, capa: '', criado: Date.now(), players: [], playersInfo: {}, inviteCode: DB.id(), hideAgents: false, notas: { geral: '', futuras: '', anteriores: '' }, investigacoes: [], relatorios: [], macros: [], combateAtivo: '' });
      location.hash = '#/campanha/' + id;
    };
  },

  async entrar(root, id, code) {
    root.innerHTML = '<div class="vazio" style="text-align:center">Entrando na campanha…</div>';
    const c = await DB.get('campaigns/' + id);
    if (!c || c.inviteCode !== code) { root.innerHTML = '<div class="vazio" style="text-align:center">Link de convite inválido ou expirado.</div>'; return; }
    if (c.owner !== DB.user.uid && !(c.players || []).includes(DB.user.uid)) {
      const pi = Object.assign({}, c.playersInfo || {}); pi[DB.user.uid] = { nome: DB.user.nome, foto: DB.user.foto || '' };
      await DB.update('campaigns/' + id, { players: [...(c.players || []), DB.user.uid], playersInfo: pi });
      UI.toast('Você entrou em ' + c.nome + '.');
    }
    location.hash = '#/campanha/' + id;
  },

  // ---------- Página da campanha ----------
  pagina(root, id) {
    let c = null, agentes = [], aba = 'Agentes', combates = [];
    const unC = DB.watchDoc('campaigns/' + id, d => { c = d; desenhar(); });
    const unA = DB.watchQuery('agents', [['campanhaId', '==', id]], l => { agentes = l; desenhar(); });
    const unB = DB.watchQuery('campaigns/' + id + '/combats', [], l => { combates = l; if (aba === 'Combates') desenhar(); });
    App.aoSair = () => { unC(); unA(); unB(); };
    const desenhar = () => {
      if (!c) { root.innerHTML = '<div class="vazio" style="text-align:center">Campanha não encontrada.</div>'; return; }
      const dm = c.owner === DB.user.uid;
      if (!dm && !(c.players || []).includes(DB.user.uid)) { root.innerHTML = '<div class="vazio" style="text-align:center">Você não faz parte desta campanha.</div>'; return; }
      const abas = dm ? ['Agentes', 'Jogadores'] : ['Agentes', 'Jogadores'].concat((c.investigacoes || []).some(i => i.visivel) ? ['Investigação'] : []);
      if (!abas.includes(aba)) aba = 'Agentes';
      const botoes = dm
        ? [['capa', 'Foto de Capa'], ['addag', 'Adicionar Agentes'], ['convite', 'Convidar Jogadores'], ['editar', 'Editar Campanha'], ['combate', 'Criar Combate'], ['escudo', 'Escudo do Mestre']]
        : [['sair', 'Sair da Campanha'], ['addag', 'Adicionar Agentes'], ['convite', 'Convidar Jogadores']].concat(c.escudoPrivado ? [] : [['escudo', 'Escudo do Mestre']]);
      root.innerHTML = `<div class="wrap" style="max-width:1000px"><div class="camp-botoes">${botoes.map(([k, n]) => `<button class="btn-sec" data-b="${k}">${n}</button>`).join('')}</div>
        <div class="camp-tit">${esc(c.nome)}</div>
        <div class="camp-desc-row"><img class="camp-capa" src="${esc(c.capa || CAPA_PADRAO)}"><div class="camp-desc">${c.desc || ''}</div></div>
        <div class="tabs grandes">${abas.map(x => `<button class="${x === aba ? 'on' : ''}">${x}</button>`).join('')}</div><div class="aba"></div></div>`;
      $$('[data-b]', root).forEach(b => b.onclick = () => this.botao(b.dataset.b, c, agentes));
      $$('.tabs button', root).forEach(b => b.onclick = () => { aba = b.textContent; desenhar(); });
      const box = $('.aba', root);
      if (aba === 'Agentes') {
        const g = document.createElement('div'); g.className = 'camp-cards-ag'; box.appendChild(g);
        if (!agentes.length) g.innerHTML = '<div class="vazio">Nenhum agente na campanha. Use "Adicionar Agentes".</div>';
        agentes.forEach(a => g.appendChild(cardAgente(a, { menu: (dm || a.owner === DB.user.uid) ? ag => [
          { ic: IC.share, txt: 'Compartilhar', fn: () => { navigator.clipboard && navigator.clipboard.writeText(location.href.split('#')[0] + '#/ficha/' + ag.id); UI.toast('Link copiado.'); } },
          { ic: IC.sair, txt: 'Remover da campanha', cls: 'del', fn: async () => { await DB.update('agents/' + ag.id, { campanhaId: '', campanhaNome: '' }); } }] : null })));
      }
      if (aba === 'Jogadores') {
        const g = document.createElement('div'); g.className = 'camp-cards-ag'; box.appendChild(g);
        const jog = [[c.owner, { nome: (c.ownerNome || 'Mestre') + ' (Mestre)', foto: '' }], ...(c.players || []).map(u => [u, (c.playersInfo || {})[u] || { nome: 'Jogador' }])];
        jog.forEach(([u, p]) => { const d = document.createElement('div'); d.className = 'jog-card'; d.innerHTML = `${UI.avatar(p.foto)}<div style="flex:1"><b>${esc(p.nome)}</b><div style="font-size:11px;color:#aaa">${agentes.filter(a => a.owner === u).map(a => esc(a.nome)).join(', ') || 'sem agente'}</div></div>${dm && u !== c.owner ? `<button class="icon-btn" title="Remover">${IC.lixo}</button>` : ''}`;
          const rb = $('.icon-btn', d); if (rb) rb.onclick = async () => { if (!(await UI.confirmar('Remover ' + esc(p.nome) + ' da campanha?', 'Remover', true))) return; const pi = Object.assign({}, c.playersInfo); delete pi[u]; await DB.update('campaigns/' + id, { players: c.players.filter(x => x !== u), playersInfo: pi }); agentes.filter(a => a.owner === u).forEach(a => DB.update('agents/' + a.id, { campanhaId: '', campanhaNome: '' }).catch(() => {})); };
          g.appendChild(d); });
      }
      if (aba === 'Combates') {
        const g = document.createElement('div'); g.style.cssText = 'display:flex;gap:20px;flex-wrap:wrap;margin-top:16px'; box.appendChild(g);
        if (!combates.length) g.innerHTML = '<div class="vazio">Nenhum combate criado. Use "Criar Combate".</div>';
        combates.forEach(cb => g.appendChild(Combate.cardCombate(c, cb)));
      }
      if (aba === 'Investigação') {
        (c.investigacoes || []).filter(i => i.visivel).forEach(i => { const d = document.createElement('div'); d.className = 'nota-card'; d.innerHTML = `<h3 style="font-size:15px;font-weight:500">${esc(i.titulo)}</h3>${i.imagem ? `<img src="${esc(i.imagem)}" style="max-width:100%;margin-top:8px">` : ''}<p style="white-space:pre-wrap;font-size:13px;line-height:1.6">${esc(i.texto)}</p>`; box.appendChild(d); });
      }
    };
  },

  async botao(k, c, agentes) {
    const id = c.id;
    if (k === 'capa') { const im = await UI.escolherImagem(900, 16 / 9); if (im) await DB.update('campaigns/' + id, { capa: im }); }
    if (k === 'editar') location.hash = '#/campanha/' + id + '/editar';
    if (k === 'combate') location.hash = '#/campanha/' + id + '/combate/novo';
    if (k === 'escudo') location.hash = '#/campanha/' + id + '/escudo';
    if (k === 'sair') { if (!(await UI.confirmar('Sair da campanha? Seus agentes serão removidos dela.', 'Sair', true))) return;
      for (const a of agentes.filter(a => a.owner === DB.user.uid)) await DB.update('agents/' + a.id, { campanhaId: '', campanhaNome: '' });
      const pi = Object.assign({}, c.playersInfo); delete pi[DB.user.uid];
      await DB.update('campaigns/' + id, { players: (c.players || []).filter(u => u !== DB.user.uid), playersInfo: pi }); location.hash = '#/campanhas'; }
    if (k === 'convite') {
      const link = () => location.href.split('#')[0] + '#/entrar/' + id + '/' + c.inviteCode;
      const corpo = document.createElement('div');
      const des = () => { corpo.innerHTML = `<p style="text-align:center;font-size:11px;word-break:break-all"><a href="${esc(link())}" style="color:#ddd">${esc(link())}</a></p>${DB.modo === 'local' ? '<p style="font-size:11px;color:#c9a4ff">Modo local: o convite só funciona neste navegador. Com o Firebase configurado, qualquer pessoa com o link entra.</p>' : ''}`; };
      des();
      const m = UI.modal({ titulo: 'Link para entrar na Campanha', corpo, classe: 'pequeno', rodape: `${c.owner === DB.user.uid ? '<button class="btn-txt res" style="margin-right:auto">Resetar</button>' : ''}<button class="btn cp" style="width:78px">Copiar</button>` });
      $('.cp', m.el).onclick = () => { navigator.clipboard && navigator.clipboard.writeText(link()); UI.toast('Link copiado.'); };
      const r = $('.res', m.el); if (r) r.onclick = async () => { c.inviteCode = DB.id(); await DB.update('campaigns/' + id, { inviteCode: c.inviteCode }); des(); UI.toast('Novo link gerado; o anterior deixou de funcionar.'); };
    }
    if (k === 'addag') {
      const meus = (await DB.query('agents', [['owner', '==', DB.user.uid]])).filter(a => a.campanhaId !== id);
      const corpo = document.createElement('div');
      if (!meus.length) corpo.innerHTML = '<div class="vazio">Todos os seus agentes já estão nesta campanha (ou você ainda não criou nenhum).</div>';
      meus.forEach(a => { const d = document.createElement('div'); d.className = 'jog-card'; d.style.marginBottom = '8px';
        d.innerHTML = `${UI.avatar(a.foto)}<div style="flex:1"><b>${esc(a.nome || '[Sem nome]')}</b><div style="font-size:11px;color:#aaa">${esc(a.classe)}${a.campanhaId ? ' · em ' + esc(a.campanhaNome) : ''}</div></div><button class="btn">Adicionar</button>`;
        $('.btn', d).onclick = async () => { await DB.update('agents/' + a.id, { campanhaId: id, campanhaNome: c.nome }); d.remove(); UI.toast(a.nome + ' adicionado.'); };
        corpo.appendChild(d); });
      UI.modal({ titulo: 'Adicionar Agentes', corpo, classe: 'medio' });
    }
  },

  // ---------- Escudo do Mestre ----------
  escudo(root, id) {
    let c = null, agentes = [], rolls = [], combates = [], aba = Campanhas._abaEscudo || (Ficha.mobile() ? 'LOG' : 'AGENTES'), mostrarRes = true, publico = true; Campanhas._abaEscudo = null;
    const unC = DB.watchDoc('campaigns/' + id, d => { const antes = c; c = d; if (!antes || !document.activeElement || !root.contains(document.activeElement) || !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) desenhar(); });
    const unA = DB.watchQuery('agents', [['campanhaId', '==', id]], l => { agentes = l; if (aba === 'AGENTES' || aba === 'COMBATES') desenharAba(); });
    const unR = DB.watchQuery('campaigns/' + id + '/rolls', [], l => { rolls = l; desenharRes(); });
    const unB = DB.watchQuery('campaigns/' + id + '/combats', [], l => { combates = l; if (aba === 'COMBATES') desenharAba(); });
    App.aoSair = () => { unC(); unA(); unR(); unB(); Combate.sel = null; };
    const dm = () => c && c.owner === DB.user.uid;
    const desenhar = () => {
      if (!c) { root.innerHTML = '<div class="vazio" style="text-align:center">Campanha não encontrada.</div>'; return; }
      if (!dm() && (c.escudoPrivado || !(c.players || []).includes(DB.user.uid))) { root.innerHTML = '<div class="vazio" style="text-align:center">O Escudo do Mestre desta campanha é privado.</div>'; return; }
      const abas = dm() ? ['AGENTES', 'COMBATES', 'INVESTIGAÇÃO', 'RELATÓRIOS', 'DADOS', 'ANOTAÇÕES'] : ['AGENTES', 'COMBATES', 'DADOS'];
      const mob = Ficha.mobile(); if (mob) abas.unshift('LOG'); else if (aba === 'LOG') aba = 'AGENTES';
      const res = mostrarRes && !mob;
      root.innerHTML = `<div class="escudo-wrap"><h2><a href="#/campanha/${id}" style="text-decoration:none">${esc(c.nome)}</a></h2><div class="escudo-grid ${res ? '' : 'sem-res'}">
        ${res ? `<div class="resultados"><div class="rh">Resultados <button class="icon-btn xr">${IC.x}</button></div><div class="res-lista"></div></div>` : ''}
        <div class="escudo-main"><div class="tabs maius">${abas.map(x => `<button class="${x === aba ? 'on' : ''}">${x}</button>`).join('')}${res || mob ? '' : '<button class="mres" style="margin-left:auto">RESULTADOS</button>'}</div><div class="ec"></div></div></div></div>`;
      $$('.tabs button', root).forEach(b => b.onclick = () => { if (b.classList.contains('mres')) { mostrarRes = true; return desenhar(); } aba = b.textContent; desenhar(); });
      const xr = $('.xr', root); if (xr) xr.onclick = () => { mostrarRes = false; desenhar(); };
      desenharRes(); desenharAba();
    };
    const desenharRes = () => {
      const el = $('.res-lista', root); if (!el || !c) return;
      const vis = rolls.filter(r => !r.privado || r.uid === DB.user.uid || dm()).sort((x, y) => x.t - y.t).slice(-60);
      if (vis.length) vis[vis.length - 1].destaque = true;
      el.innerHTML = vis.map(r => Rolagens.card(r)).join(''); el.scrollTop = 1e6;
    };
    const desenharAba = () => {
      const el = $('.ec', root); if (!el || !c) return; el.innerHTML = '';
      if (aba === 'LOG') { el.innerHTML = '<div class="resultados log-mob"><div class="rh">Resultados</div><div class="res-lista"></div></div>'; desenharRes(); return; }
      if (aba === 'AGENTES') {
        if (dm()) { const t = document.createElement('div'); t.style.cssText = 'display:flex;justify-content:flex-end;margin-bottom:12px'; t.innerHTML = '<div class="fld"><label style="font-weight:700">Ocultar agentes para jogadores</label><div class="tg"></div></div>'; $('.tg', t).appendChild(UI.toggle(c.hideAgents, v => DB.update('campaigns/' + id, { hideAgents: v }))); el.appendChild(t); }
        if (!dm() && c.hideAgents) { el.innerHTML = '<div class="vazio">O mestre ocultou os agentes.</div>'; return; }
        const g = document.createElement('div'); g.style.cssText = 'display:flex;flex-wrap:wrap;gap:22px'; el.appendChild(g);
        if (!agentes.length) g.innerHTML = '<div class="vazio">Nenhum agente na campanha.</div>';
        agentes.forEach(a => g.appendChild(this.miniAgente(a, dm() || a.owner === DB.user.uid)));
      }
      if (aba === 'COMBATES') Combate.abaEscudo(el, c, agentes, combates, dm());
      if (aba === 'INVESTIGAÇÃO') this.notas(el, c, 'investigacoes', 'Fichas de Investigação', true);
      if (aba === 'RELATÓRIOS') this.notas(el, c, 'relatorios', 'Relatórios de missão', false);
      if (aba === 'DADOS') {
        el.innerHTML = `<div style="display:flex;justify-content:flex-end;margin-bottom:24px">${dm() ? '<button class="btn add" style="padding:9px 8px">Adicionar Dados</button>' : ''}</div>
          <div style="display:flex;gap:44px;align-items:flex-end;flex-wrap:wrap"><div class="rolar-row" style="width:376px;margin:0"><input class="sheet-input" placeholder="Rolar dados"><button class="roll-d20">${d20()}</button></div><div class="tg"></div></div><div class="macros" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:24px"></div>`;
        $('.tg', el).appendChild(UI.toggle(!publico, v => publico = !v, ['PUBLICO', 'PRIVADO']));
        const rolar = (expr, nome) => { const r = Dados.expr(expr); if (!r) return UI.toast('Expressão inválida. Use algo como 1d20+5.'); Rolagens.publicar(id, { tipo: 'teste', titulo: nome || 'Resultado', det: r.det, expr, total: r.total, autor: dm() ? 'DM' : DB.user.nome, skin: dm() ? { nome: 'Quartzo', cor: '#fff' } : undefined, privado: !publico }); };
        const i = $('input', el); i.onkeydown = e => { if (e.key === 'Enter' && i.value.trim()) rolar(i.value); }; $('.roll-d20', el).onclick = () => i.value.trim() && rolar(i.value);
        const mc = $('.macros', el);
        (c.macros || []).forEach((m, k) => { const b = document.createElement('div'); b.style.cssText = 'display:flex;align-items:center;gap:4px;background:#1f1f1f;border:1px solid #333;padding:6px 8px;border-radius:3px';
          b.innerHTML = `<button class="roll-d20">${d20('#a347ff')}</button><span style="font-size:13px"><b>${esc(m.nome)}</b> <small style="color:#aaa">${esc(m.expr)}</small></span>${dm() ? `<button class="icon-btn">${IC.x}</button>` : ''}`;
          $('.roll-d20', b).onclick = () => rolar(m.expr, m.nome);
          const x = $('.icon-btn', b); if (x) x.onclick = () => DB.update('campaigns/' + id, { macros: c.macros.filter((_, j) => j !== k) });
          mc.appendChild(b); });
        const ad = $('.add', el); if (ad) ad.onclick = () => {
          const corpo = `<div class="form-grid"><div class="fld"><label>Nome</label><input class="w160 n" placeholder="Ex.: Ataque do cultista"></div><div class="fld"><label>Dados</label><input class="w110 e" placeholder="2d20+5"></div></div>`;
          const m = UI.modal({ titulo: 'Adicionar Dados', corpo, classe: 'medio', rodape: '<button class="btn-txt cancel">Cancelar</button><button class="btn ok">Adicionar</button>' });
          $('.cancel', m.el).onclick = () => m.fechar();
          $('.ok', m.el).onclick = () => { const n = $('.n', m.el).value.trim(), e = $('.e', m.el).value.trim(); if (!Dados.expr(e)) return UI.toast('Expressão inválida.'); DB.update('campaigns/' + id, { macros: [...(c.macros || []), { nome: n || e, expr: e }] }); m.fechar(); };
        };
      }
      if (aba === 'ANOTAÇÕES') {
        el.innerHTML = `<div class="anot">${[['geral', 'Geral', 'Informações gerais ao longo da sessão...'], ['futuras', 'Sessões futuras', 'Notas de possíveis eventos futuros...'], ['anteriores', 'Sessões anteriores', 'Eventos importantes que ocorreram...']].map(([k, n, ph]) => `<div class="fld"><label>${n}</label><textarea data-n="${k}" placeholder="${ph}">${esc((c.notas || {})[k])}</textarea></div>`).join('')}</div>`;
        let t; $$('textarea', el).forEach(x => x.oninput = () => { c.notas = c.notas || {}; c.notas[x.dataset.n] = x.value; clearTimeout(t); t = setTimeout(() => DB.update('campaigns/' + id, { notas: c.notas }), 500); });
      }
    };
  },

  miniAgente(a, podeMexer) {
    const d = document.createElement('div'); d.className = 'mini-ag';
    const bar = (k, rot, cor) => { const v = a[k] || { a: 0, m: 0 }; return `<div class="mini-bar-lbl">${rot}</div><div class="mini-bar" data-b="${k}" title="${podeMexer ? 'Clique para alterar' : ''}"><div class="fill" style="width:${v.m ? Math.max(0, Math.min(100, v.a / v.m * 100)) : 0}%;background:${cor}"></div><span>${v.a} / ${v.m}</span></div>`; };
    const def = defesaTotal(a);
    d.innerHTML = `<div class="top">${UI.avatar(a.foto)}<div><b>${esc(a.nome || '[Sem nome]')}</b><small>${esc(a.classe)}</small><small>${esc(a.origem)}</small><small>${(a.config && a.config.sahNivel) ? 'NÍVEL: <b style="display:inline;color:#fff">' + a.nivel + '</b>' : 'NEX: <b style="display:inline;color:#fff">' + a.nex + '%</b>'}</small></div></div>
      <div class="mini-attrs">${ATRIBUTOS.map(x => `<div>${x.sigla}<b>${a.attrs[x.id]}</b></div>`).join('')}</div>
      ${bar('pv', 'VIDA', 'var(--vida)')}${semSan(a) ? bar('det', 'DETERMINAÇÃO', 'var(--det)') : bar('san', 'SANIDADE', 'var(--san)') + bar('pe', 'ESFORÇO', 'var(--pe)')}
      <div class="mini-linha"><span>PE/TURNO: <b>${a.peTurno}</b></span><span>DESL: <b>${a.desl.m}m / ${a.desl.q}q</b></span></div>
      <div class="mini-def"><div>DEFESA<b>${def}</b></div><div>BLOQUEIO<b>${bloqueioTotal(a)}</b></div><div>ESQUIVA<b>${esquivaTotal(a)}</b></div></div>
      <button class="lnk">Ficha</button>`;
    $('.lnk', d).onclick = () => location.hash = '#/ficha/' + a.id;
    if (podeMexer) $$('[data-b]', d).forEach(b => b.onclick = async () => {
      const k = b.dataset.b, v = await UI.prompt('Alterar ' + ({ pv: 'Vida', san: 'Sanidade', pe: 'Esforço', det: 'Determinação' })[k], a[k].a, `Valor atual (máx. ${a[k].m}). Use -5 ou +3 para somar.`);
      if (v == null || v === '') return; const s = String(v).trim(); const nv = /^[+\-]/.test(s) ? a[k].a + num(s) : num(s);
      try { await DB.update('agents/' + a.id, { [k + '.a']: Math.min(a[k].m, nv) }); } catch (e) { UI.toast('Sem permissão para editar esta ficha.'); }
    });
    return d;
  },

  notas(el, c, campo, titulo, investigacao) {
    const lista = clone(c[campo] || []);
    el.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><b style="font-size:13px">${titulo}</b><button class="btn add" style="width:114px;padding:8px">Adicionar</button></div><div class="painel-preto"></div>`;
    const salvar = () => { clearTimeout(this._nt); this._nt = setTimeout(() => DB.update('campaigns/' + c.id, { [campo]: lista }), 500); };
    const p = $('.painel-preto', el);
    const desenhar = () => {
      p.innerHTML = lista.length ? '' : '<div class="vazio" style="text-align:center">Nada por aqui ainda.</div>';
      lista.forEach((n, i) => {
        const d = document.createElement('div'); d.className = 'nota-card';
        d.innerHTML = `<input class="tit" value="${esc(n.titulo)}" placeholder="Título">${n.imagem ? `<img src="${esc(n.imagem)}" style="max-width:100%;max-height:220px;margin-top:8px;display:block">` : ''}<textarea placeholder="${investigacao ? 'Pistas, descrições, documentos encontrados...' : 'O que aconteceu na missão...'}">${esc(n.texto)}</textarea>
          <div class="nl"><span>${dataBR(n.criado)}</span><span style="display:flex;gap:8px;align-items:center">${investigacao ? '<span>Visível para jogadores</span><span class="tg"></span><button class="btn-sec im">Imagem</button>' : ''}<button class="icon-btn del" title="Excluir">${IC.lixo}</button></span></div>`;
        $('.tit', d).oninput = e => { n.titulo = e.target.value; salvar(); };
        $('textarea', d).oninput = e => { n.texto = e.target.value; salvar(); };
        $('.del', d).onclick = async () => { if (await UI.confirmar('Excluir este registro?', 'Excluir', true)) { lista.splice(i, 1); DB.update('campaigns/' + c.id, { [campo]: lista }); desenhar(); } };
        if (investigacao) { $('.tg', d).appendChild(UI.toggle(n.visivel, v => { n.visivel = v; salvar(); }, ['NÃO', 'SIM'], 'peq')); $('.im', d).onclick = async () => { const im = await UI.escolherImagem(700, null); if (im) { n.imagem = im; salvar(); desenhar(); } }; }
        p.appendChild(d);
      });
    };
    $('.add', el).onclick = () => { lista.unshift({ id: DB.id(), titulo: '', texto: '', criado: Date.now(), visivel: false, imagem: '' }); DB.update('campaigns/' + c.id, { [campo]: lista }); desenhar(); setTimeout(() => { const t = $('.tit', p); t && t.focus(); }, 0); };
    desenhar();
  },
};

// ===== Modais de catálogo (Adicionar habilidades / rituais / itens) e editores =====
const Catalogo = {
  _txt: null,
  livro: 'Ordem Paranormal',
  doLivro(x) { return (x.fonte || 'Ordem Paranormal') === this.livro; },
  _abaLivro(desenhar) { return UI.fontes(this.livro, n => { this.livro = n; desenhar(true); }); },
  _chave: (tipo, nome) => tipo + '_' + normal(nome).replace(/[^a-z0-9]+/g, '-'),
  async carregarTextos() {
    if (this._txt) return this._txt;
    try { const d = await DB.get('textos/' + DB.user.uid); this._txt = (d && d.t) || {}; } catch (e) { this._txt = {}; }
    return this._txt;
  },
  // Devolve a entrada do catálogo com as correções de texto do usuário aplicadas
  aplicar(tipo, obj) { const o = (this._txt || {})[this._chave(tipo, obj.nome)]; return o ? Object.assign(clone(obj), o) : obj; },
  txt(tipo, nome, padrao) { const o = (this._txt || {})[this._chave(tipo, nome)]; return o && o.desc != null ? o.desc : padrao; },
  editarTexto(tipo, obj, depois) {
    const campos = tipo === 'rit' ? [['desc', 'Descrição'], ['discente', 'Discente'], ['verdadeiro', 'Verdadeiro']] : [['desc', 'Descrição']];
    const atual = this.aplicar(tipo, obj), novo = {};
    const corpo = document.createElement('div');
    corpo.innerHTML = `<div style="font-size:12px;color:#aaa;margin-bottom:10px">Corrija ou complete o texto de <b>${esc(obj.nome)}</b>. A alteração fica salva na sua conta e vale para tudo o que você adicionar daqui em diante.</div>` + campos.map(([k, n], i) => `<div class="fld" style="margin-top:8px"><label>${n}</label><div class="tx${i}"></div></div>`).join('');
    campos.forEach(([k], i) => { novo[k] = atual[k] || ''; $('.tx' + i, corpo).appendChild(UI.rte(novo[k], v => novo[k] = v)); });
    const m = UI.modal({ titulo: 'Editar texto', corpo, rodape: `<button class="btn-txt rest">Restaurar original</button><button class="btn-txt cancel">Cancelar</button><button class="btn ok">Salvar</button>` });
    const gravar = async () => { await DB.set('textos/' + DB.user.uid, { t: this._txt }); depois && depois(); };
    $('.cancel', m.el).onclick = () => m.fechar();
    $('.rest', m.el).onclick = async () => { delete this._txt[this._chave(tipo, obj.nome)]; await gravar(); UI.toast('Texto original restaurado.'); m.fechar(); };
    $('.ok', m.el).onclick = async () => { this._txt[this._chave(tipo, obj.nome)] = novo; await gravar(); UI.toast('Texto salvo.'); m.fechar(); };
  },
  _btnEditar(tipo, obj, depois) { const b = document.createElement('button'); b.className = 'btn-edtxt'; b.innerHTML = IC.lapis + ' Editar texto'; b.onclick = e => { e.stopPropagation(); this.editarTexto(tipo, obj, depois); }; return b; },
  _comEditar(accEl, tipo, obj, depois) { const alvo = $('.acc-body', accEl) || accEl; alvo.appendChild(this._btnEditar(tipo, obj, depois)); return accEl; },

  async meus(tipo) { try { return (await DB.query('homebrew', [['owner', '==', DB.user.uid], ['tipo', '==', tipo]])).map(h => Object.assign({}, h.dados, { _hb: h.id })); } catch (e) { return []; } },

  corpoRitual(r) {
    const cor = ELEM_COR[r.elemento] || '#777', claro = r.elemento === 'Medo' || r.elemento === 'Conhecimento';
    const min = v => { v = String(v || ''); return v ? v[0].toLowerCase() + v.slice(1) : ''; };
    const L = (k, v) => v ? `<div class="rl"><span>${k}:</span> ${esc(min(v))}</div>` : '';
    const src = imgRitual(r), img = src ? `<img src="${esc(src)}">` : simboloElemento(r.elemento, r.elemento === 'Morte' ? '#ddd' : cor);
    return `<div class="rit-top"><div class="rit-info"><span class="rit-tag" style="background:${r.elemento === 'Sangue' ? '#d9534f' : cor};color:${claro ? '#000' : '#fff'}">${esc([r.elemento, ...(r.elementos2 || [])].filter(Boolean).join(' / ').toUpperCase())} ${r.circulo || ''}</span>
      ${L('Execução', r.execucao)}${L('Alcance', r.alcance)}${L('Alvo', r.alvo)}${L('Duração', r.duracao)}${L('Resistência', r.resistencia)}${r.dano ? `<div class="rl"><span>Rolagem:</span> ${esc(r.dano)}</div>` : ''}</div>${src ? `<div class="rit-img simb">${img}</div>` : ''}</div>
      <div class="rit-txt">${rico(r.desc)}</div>
      ${r.discente ? `<div class="rit-txt"><span class="rlab">Discente (+${num(r.peDiscente) || (r.peExato ? 0 : 2)} PE):</span> ${rico(r.discente)}</div>` : ''}
      ${r.verdadeiro ? `<div class="rit-txt"><span class="rlab">Verdadeiro (+${num(r.peVerdadeiro) || (r.peExato ? 0 : 3)} PE):</span> ${rico(r.verdadeiro)}</div>` : ''}`;
  },
  // Tarjinha com a cor e o nome do elemento
  tagElem(el) {
    const c = { Conhecimento: ['#ff8c00', '#fff'], Energia: ['#9b30ff', '#fff'], Morte: ['#050505', '#fff'], Sangue: ['#c0161f', '#fff'], Medo: ['#f2f2f2', '#000'], Varia: ['#6f6f6f', '#fff'] }[el] || ['#6f6f6f', '#fff'];
    return `<span class="tag-elem" style="background:${c[0]};color:${c[1]}">${esc(String(el).toUpperCase())}</span>`;
  },
  // Elementos de um item amaldiçoado (o do próprio item e o das maldições aplicadas)
  tagsItem(it) {
    const els = [...new Set([it.elemento, ...(it.melhorias || []).map(m => m.elemento)].filter(Boolean))];
    return els.length ? `<div class="tags-elem">${els.map(e => this.tagElem(e)).join('')}</div>` : '';
  },
  corpoItem(it) {
    const L = (k, v) => v !== undefined && v !== '' && v !== null ? `<div class="linha"><b>${k}:</b> ${esc(v)}</div>` : '';
    let h = '';
    if (it.tipoItem === 'arma') h += `<div style="font-size:10px;font-weight:700;font-style:italic;margin-bottom:4px">${esc(it.proficiencia || '')} - ${esc(it.tipo || '')} - ${esc(it.empunhadura || '')}</div>` + L('Categoria', it.categoria) + L('Alcance', it.alcance) + L('Tipo', it.tipoDano) + L('Espaços', fmtNum(it.espacos)) + L('Munição', it.municao);
    else if (it.tipoItem === 'veneno') h += L('Tipo', it.tipoVeneno) + L('Resistência', 'Fortitude DT ' + (it.dtVeneno || '—')) + L('Categoria', it.categoria) + L('Espaços', fmtNum(it.espacos));
    else h += L('Categoria', it.categoria) + L('Espaços', fmtNum(it.espacos)) + (it.tipoItem === 'protecao' ? L('Defesa', '+' + num(it.defesa)) : '');
    if ((it.melhorias || []).length) h += `<div class="linha"><b>Melhorias:</b> ${it.melhorias.map(m => esc(m.nome)).join(', ')}</div>`;
    return this.tagsItem(it) + h + `<div style="margin-top:6px">${rico(it.desc)}</div>`;
  },

  // Corpo de uma habilidade: etiqueta de elemento (poderes paranormais) e "Afinidade:" destacada
  corpoHab(h) {
    let d = rico(h.desc);
    const el = h.grupo === 'Poderes Paranormais' ? (h.sub === 'Geral' ? 'Varia' : h.sub) : '';
    d = d.replace(/(Pré-requisitos?:[^.]*\.)/g, '<i>$1</i>');
    d = d.replace(/\s*Afinidade:\s*/, '</p><p><span class="roxo">Afinidade:</span> ');
    const tag = el ? this.tagsItem({ elemento: el }) : '';
    return `${tag}<p>${d}</p>`;
  },

  // ---------- Habilidades ----------
  async habilidades(aoAdd) {
    const meus = await this.meus('habilidade');
    await this.carregarTextos();
    let modo = 'base', grupo = 'Combatente', sub = 'Poderes de Combatente', f = '';
    const corpo = document.createElement('div');
    const grupos = ['Combatente', 'Especialista', 'Ocultista', 'Sobrevivente', 'Poderes Gerais', 'Origens', 'Poderes Paranormais'];
    const HL = () => HABILIDADES.filter(h => this.doLivro(h));
    const subs = g => [...new Set(HL().filter(h => h.grupo === g).map(h => h.sub === 'Geral' ? 'Varia' : h.sub))].sort((a, b) => (a === 'Varia') - (b === 'Varia'));
    const desenhar = trocouLivro => {
      if (trocouLivro || !subs(grupo).length) { const gs = grupos.filter(g => subs(g).length); if (!gs.includes(grupo)) grupo = gs[0]; if (!subs(grupo).includes(sub)) sub = subs(grupo)[0]; }
      corpo.innerHTML = '';
      corpo.appendChild(this._abaLivro(desenhar));
      const t = document.createElement('div'); t.className = 'tabs cheias'; t.style.margin = '10px 0';
      t.innerHTML = `<button class="${modo === 'base' ? 'on' : ''}">Habilidades</button><button class="${modo === 'meus' ? 'on' : ''}">Minhas Habilidades</button>`;
      $$('button', t).forEach((b, i) => b.onclick = () => { modo = i ? 'meus' : 'base'; desenhar(); }); corpo.appendChild(t);
      if (modo === 'base') {
        const g = document.createElement('div'); g.className = 'tabs'; g.style.fontSize = '13px';
        g.innerHTML = grupos.filter(x => subs(x).length).map(x => `<button class="${x === grupo ? 'on' : ''}" style="font-size:13px">${x}</button>`).join('');
        $$('button', g).forEach(b => b.onclick = () => { grupo = b.textContent; sub = subs(grupo)[0]; desenhar(); }); corpo.appendChild(g);
        const ch = document.createElement('div'); ch.className = 'chips';
        ch.innerHTML = subs(grupo).map(s => `<button class="${s === sub ? 'on' : ''}">${s}</button>`).join('');
        $$('button', ch).forEach(b => b.onclick = () => { sub = b.textContent; desenhar(); }); corpo.appendChild(ch);
      }
      corpo.appendChild(UI.busca('Buscar', v => { f = normal(v); lista(); }, f));
      const box = document.createElement('div'); box.style.marginTop = '10px'; corpo.appendChild(box);
      const lista = () => {
        box.innerHTML = '';
        let L = modo === 'base' ? HL().filter(h => f ? true : (h.grupo === grupo && (h.sub === sub || (sub === 'Varia' && h.sub === 'Geral')))) : meus;
        if (f) L = L.filter(h => normal(h.nome).includes(f));
        if (!L.length) box.innerHTML = `<div class="vazio">${modo === 'meus' ? 'Crie habilidades na página Homebrew.' : 'Nada encontrado.'}</div>`;
        L.forEach(h0 => { const h = modo === 'base' ? this.aplicar('hab', h0) : h0; const b = document.createElement('button'); b.className = 'add-plus'; b.innerHTML = IC.mais; b.onclick = e => { e.stopPropagation(); aoAdd({ nome: nomeHab(h.nome), desc: h.desc }); UI.toast(nomeHab(h.nome) + ' adicionada.'); }; const el = UI.acc({ titulo: nomeHab(h.nome), sub: nivelHab(h.nome) ? `<span class="nivel-tag">${esc(nivelHab(h.nome))}</span>` : '', corpo: this.corpoHab(h), direita: b }); box.appendChild(modo === 'base' ? this._comEditar(el, 'hab', h0, lista) : el); });
      };
      lista();
    };
    desenhar();
    UI.modal({ titulo: 'Adicionar Habilidades', corpo });
  },

  // ---------- Rituais ----------
  async rituais(aoAdd) {
    const meus = await this.meus('ritual');
    await this.carregarTextos();
    let modo = 'base', el = 'Todos', circ = 0, f = '';
    const corpo = document.createElement('div');
    const desenhar = () => {
      corpo.innerHTML = '';
      corpo.appendChild(this._abaLivro(desenhar));
      const t = document.createElement('div'); t.className = 'tabs cheias'; t.style.margin = '10px 0';
      t.innerHTML = `<button class="${modo === 'base' ? 'on' : ''}">Rituais</button><button class="${modo === 'meus' ? 'on' : ''}">Meus Rituais</button>`;
      $$('button', t).forEach((b, i) => b.onclick = () => { modo = i ? 'meus' : 'base'; desenhar(); }); corpo.appendChild(t);
      const g = document.createElement('div'); g.className = 'tabs';
      g.innerHTML = ['Todos', ...ELEMENTOS, 'Varia'].map(x => `<button class="${x === el ? 'on' : ''}" style="font-size:13px">${x}</button>`).join('');
      $$('button', g).forEach(b => b.onclick = () => { el = b.textContent; desenhar(); }); corpo.appendChild(g);
      const ch = document.createElement('div'); ch.className = 'chips';
      ch.innerHTML = ['Todos', '1º Círculo', '2º Círculo', '3º Círculo', '4º Círculo'].map((x, i) => `<button class="${i === circ ? 'on' : ''}">${x}</button>`).join('');
      $$('button', ch).forEach((b, i) => b.onclick = () => { circ = i; desenhar(); }); corpo.appendChild(ch);
      corpo.appendChild(UI.busca('Buscar', v => { f = normal(v); lista(); }, f));
      const box = document.createElement('div'); box.style.marginTop = '10px'; corpo.appendChild(box);
      const lista = () => {
        box.innerHTML = '';
        let L = (modo === 'base' ? RITUAIS.filter(r => this.doLivro(r)) : meus).filter(r => (el === 'Todos' || r.elemento === el || (r.elementos2 || []).includes(el)) && (!circ || +r.circulo === circ) && (!f || normal(r.nome).includes(f)));
        L = L.slice().sort((a, b) => a.nome.localeCompare(b.nome));
        if (!L.length) box.innerHTML = `<div class="vazio">${modo === 'meus' ? 'Crie rituais na página Homebrew.' : 'Nada encontrado.'}</div>`;
        L.forEach(r0 => { const r = modo === 'base' ? this.aplicar('rit', r0) : r0; const b = document.createElement('button'); b.className = 'add-plus'; b.innerHTML = IC.mais; b.onclick = e => { e.stopPropagation(); const c = clone(r); delete c._hb; aoAdd(c); UI.toast(r.nome + ' adicionado.'); }; const el = UI.acc({ titulo: r.nome, corpo: this.corpoRitual(r), direita: b }); box.appendChild(modo === 'base' ? this._comEditar(el, 'rit', r0, lista) : el); });
      };
      lista();
    };
    desenhar();
    UI.modal({ titulo: 'Adicionar Rituais', corpo });
  },

  editarRitual(r, ok) {
    r = clone(r || { id: DB.id(), nome: 'Novo Ritual', elemento: 'Conhecimento', circulo: 1, execucao: 'Padrão', alcance: 'Curto', alvo: '', duracao: 'Instantânea', resistencia: '', dano: '', desc: '', discente: '', verdadeiro: '', peDiscente: 2, peVerdadeiro: 3, imagem: '' });
    if (!r.id) r.id = DB.id();
    const corpo = document.createElement('div');
    const campo = (k, n, cls = 'w110') => `<div class="fld"><label>${n}</label><input class="${cls}" data-f="${k}" value="${esc(r[k])}"></div>`;
    corpo.innerHTML = `<div class="form-grid">${campo('nome', 'Nome*', 'w240')}<div class="fld"><label>Elemento</label><select class="w110" data-f="elemento">${[...ELEMENTOS, 'Varia'].map(e => `<option ${r.elemento === e ? 'selected' : ''}>${e}</option>`).join('')}</select></div><div class="fld"><label>Círculo</label><select class="w60" data-f="circulo">${[1, 2, 3, 4].map(c => `<option ${+r.circulo === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div></div>
      <div class="form-grid">${campo('execucao', 'Execução')}${campo('alcance', 'Alcance')}${campo('alvo', 'Alvo / Área', 'w160')}${campo('duracao', 'Duração')}${campo('resistencia', 'Resistência', 'w160')}${campo('dano', 'Rolagem normal (ex.: 3d6)', 'w110')}${campo('danoDiscente', 'Rolagem discente', 'w110')}${campo('danoVerdadeiro', 'Rolagem verdadeiro', 'w110')}${campo('peDiscente', 'PE Discente', 'w60')}${campo('peVerdadeiro', 'PE Verdadeiro', 'w60')}</div><div class="fld" style="margin-bottom:8px"><label>Imagem</label><button class="img-pick">${r.imagem ? `<img src="${r.imagem}">` : IC.img}</button></div>
      <div class="fld"><label>Descrição</label><div class="s1"></div></div><div class="fld" style="margin-top:8px"><label>Discente</label><div class="s2"></div></div><div class="fld" style="margin-top:8px"><label>Verdadeiro</label><div class="s3"></div></div>`;
    $$('[data-f]', corpo).forEach(i => i.oninput = i.onchange = () => { r[i.dataset.f] = i.dataset.f === 'circulo' ? +i.value : i.value; });
    $('.img-pick', corpo).onclick = async () => { const im = await UI.escolherImagem(240); if (im) { r.imagem = im; $('.img-pick', corpo).innerHTML = `<img src="${im}">`; } };
    $('.s1', corpo).appendChild(UI.rte(r.desc, v => r.desc = v));
    $('.s2', corpo).appendChild(UI.rte(r.discente, v => r.discente = v));
    $('.s3', corpo).appendChild(UI.rte(r.verdadeiro, v => r.verdadeiro = v));
    const m = UI.modal({ titulo: 'Ritual', corpo, rodape: `<button class="btn-txt cancel">Cancelar</button><button class="btn ok">Salvar</button>` });
    $('.cancel', m.el).onclick = () => m.fechar();
    $('.ok', m.el).onclick = () => { if (!r.nome) return UI.toast('Dê um nome.'); ok(r); m.fechar(); };
  },

  // ---------- Itens ----------
  async itens(aoAdd) {
    const meus = await this.meus('item');
    await this.carregarTextos();
    let modo = 'base', aba = 'Armas', f = '';
    const abas = { Armas: ARMAS, 'Munições': MUNICOES, 'Proteções': PROTECOES, Geral: GERAIS, Venenos: VENENOS, 'Itens Amaldiçoados': AMALDICOADOS };
    const corpo = document.createElement('div');
    const desenhar = () => {
      corpo.innerHTML = '';
      corpo.appendChild(this._abaLivro(desenhar));
      const t = document.createElement('div'); t.className = 'tabs cheias'; t.style.margin = '10px 0';
      t.innerHTML = `<button class="${modo === 'base' ? 'on' : ''}">Itens</button><button class="${modo === 'meus' ? 'on' : ''}">Meus Itens</button>`;
      $$('button', t).forEach((b, i) => b.onclick = () => { modo = i ? 'meus' : 'base'; desenhar(); }); corpo.appendChild(t);
      if (modo === 'base') {
        const g = document.createElement('div'); g.className = 'tabs'; g.style.marginBottom = '10px';
        const abasL = Object.keys(abas).filter(x => abas[x].some(i => this.doLivro(i)));
        if (!abasL.includes(aba)) aba = abasL[0] || 'Armas';
        g.innerHTML = abasL.map(x => `<button class="${x === aba ? 'on' : ''}" style="font-size:12px">${x}</button>`).join('');
        $$('button', g).forEach(b => b.onclick = () => { aba = b.textContent; desenhar(); }); corpo.appendChild(g);
      }
      corpo.appendChild(UI.busca('Buscar', v => { f = normal(v); lista(); }, f));
      const nota = { Armas: REGRAS_ARMAS, 'Proteções': REGRAS_PROTECOES, Geral: REGRAS_GERAIS, 'Itens Amaldiçoados': PRECO_MALDICAO, Venenos: 'O livro não dá categoria nem espaços para os venenos: eles entram como 0, e o mestre pode mudar no botão Editar.' }[aba];
      if (modo === 'base' && nota && (this.livro === 'Ordem Paranormal' || aba === 'Venenos')) { const n = document.createElement('div'); n.className = 'nota-regra'; n.textContent = nota; corpo.appendChild(n); }
      const box = document.createElement('div'); box.style.marginTop = '10px'; corpo.appendChild(box);
      const lista = () => {
        box.innerHTML = '';
        let L = (modo === 'base' ? (f ? [].concat(...Object.values(abas)) : abas[aba]).filter(i => this.doLivro(i)) : meus).filter(i => !f || normal(i.nome).includes(f));
        if (!L.length) box.innerHTML = `<div class="vazio">${modo === 'meus' ? 'Crie itens na página Homebrew.' : aba === 'Itens Amaldiçoados' ? 'Use o botão "Item Amald." do inventário para criar um item amaldiçoado.' : 'Nada encontrado.'}</div>`;
        L.forEach(it0 => {
          const base = !it0._hb, it = base ? this.aplicar('item', it0) : it0;
          const b = document.createElement('button'); b.className = 'add-plus'; b.innerHTML = IC.mais; b.onclick = e => { e.stopPropagation(); const c = clone(it); delete c._hb; aoAdd(c); UI.toast(it.nome + ' adicionado.'); };
          const meta = it.tipoItem === 'arma'
            ? `<span><b>Categoria:</b> ${esc(it.categoria)}</span><span><b>Dano:</b> ${esc(it.dano)}</span><span><b>Crítico:</b> ${txtCritico(it)}</span>${it.alcance ? `<span><b>Alcance:</b> ${esc(it.alcance)}</span>` : ''}<span><b>Tipo:</b> ${esc(it.tipoDano)}</span><span><b>Espaços:</b> ${fmtNum(it.espacos)}</span>${it.municao ? `<span><b>Munição:</b> ${esc(it.municao)}</span>` : ''}`
            : it.tipoItem === 'veneno' ? `<span><b>Tipo:</b> ${esc(it.tipoVeneno)}</span><span><b>Fortitude:</b> DT ${esc(it.dtVeneno)}</span>`
            : `<span><b>Categoria:</b> ${esc(it.categoria)}</span><span><b>Espaços:</b> ${fmtNum(it.espacos)}</span>${it.defesa ? `<span><b>Defesa:</b> +${it.defesa}</span>` : ''}`;
          const el = UI.acc({ titulo: it.nome, sub: it.tipoItem === 'arma' ? `${esc(it.proficiencia)} - <i>${esc(it.tipo)} - ${esc(it.empunhadura)}</i>` : '', meta, corpo: `${this.tagsItem(it)}<div>${rico(it.desc)}</div>`, direita: b });
          box.appendChild(base ? this._comEditar(el, 'item', it0, lista) : el);
        });
      };
      lista();
    };
    desenhar();
    UI.modal({ titulo: 'Adicionar Itens', corpo });
  },

  editarItem(it, tipoNovo, ok) {
    const base = { arma: { tipoItem: 'arma', nome: 'Nova arma', proficiencia: 'Armas Simples', tipo: 'Corpo a Corpo', empunhadura: 'Uma Mão', dano: '1d6', danoSec: '', critico: 20, mult: 2, tipoDano: 'Impacto', alcance: '', categoria: '0', espacos: 1, municao: '' },
      municao: { tipoItem: 'municao', nome: 'Nova munição', categoria: '0', espacos: 1 }, protecao: { tipoItem: 'protecao', nome: 'Nova proteção', defesa: 5, categoria: 'I', espacos: 2 },
      geral: { tipoItem: 'geral', nome: 'Novo item', categoria: '0', espacos: 1 }, amaldicoado: { tipoItem: 'amaldicoado', nome: 'Item amaldiçoado', elemento: 'Conhecimento', categoria: 'I', espacos: 1 },
      veneno: { tipoItem: 'veneno', nome: 'Novo veneno', tipoVeneno: 'Contato', dtVeneno: 20, categoria: '0', espacos: 0 } };
    const novo = !it;
    it = clone(it || Object.assign({ id: DB.id(), equipado: false, melhorias: [], desc: '' }, base[tipoNovo || 'geral']));
    it.melhorias = it.melhorias || [];
    const corpo = document.createElement('div');
    const campo = (k, n, cls = 'w80', tipo = 'text') => tipo === 'decimal'
      ? `<div class="fld"><label>${n}</label><input class="${cls}" type="text" inputmode="decimal" data-dec="1" data-f="${k}" value="${esc(it[k] == null ? '' : fmtNum(it[k]))}" placeholder="ex.: 0,5"></div>`
      : `<div class="fld"><label>${n}</label><input class="${cls}" type="${tipo}" data-f="${k}" value="${esc(it[k] == null ? '' : it[k])}"></div>`;
    const sel = (k, n, ops, cls = 'w80') => `<div class="fld"><label>${n}</label><select class="${cls}" data-f="${k}">${ops.map(o => `<option ${String(it[k]) === String(o) ? 'selected' : ''}>${o}</option>`).join('')}</select></div>`;
    const desenhar = () => {
      let h = `<div class="form-grid">${campo('nome', 'Nome*', 'w240')}</div>`;
      if (it.tipoItem === 'arma') h += `<div class="form-grid">${sel('proficiencia', 'Proficiência', ['Armas Simples', 'Armas Táticas', 'Armas Pesadas'], 'w110')}${sel('tipo', 'Tipo', ['Corpo a Corpo', 'Arma de Disparo', 'Arma de Fogo'], 'w110')}${sel('empunhadura', 'Empunhadura', ['Leve', 'Uma Mão', 'Duas Mãos'], 'w80')}</div>
        <div class="form-grid">${campo('dano', 'Dano*')}${campo('danoSec', 'Dano secundário', 'w60')}${campo('critico', 'Crítico*', 'w40', 'number')}${campo('mult', 'Multiplicador*', 'w40', 'number')}${campo('tipoDano', 'Tipo de Dano')}</div>
        <div class="form-grid">${campo('alcance', 'Alcance', 'w60')}${sel('categoria', 'Categoria', ['0', 'I', 'II', 'III', 'IV'], 'w80 sel-cat')}${campo('espacos', 'Espaços*', 'w60', 'decimal')}${campo('municao', 'Munição', 'w110')}</div>`;
      else h += `<div class="form-grid">${sel('categoria', 'Categoria', ['0', 'I', 'II', 'III', 'IV'], 'w80 sel-cat')}${campo('espacos', 'Espaços*', 'w60', 'decimal')}${it.tipoItem === 'protecao' ? campo('defesa', 'Defesa', 'w40', 'number') : ''}${it.tipoItem === 'amaldicoado' ? sel('elemento', 'Elemento', ELEMENTOS, 'w110') : ''}${it.tipoItem === 'veneno' ? sel('tipoVeneno', 'Tipo', ['Contato', 'Ferimento', 'Ingestão', 'Inalação'], 'w110') + campo('dtVeneno', 'Fortitude DT', 'w60', 'number') : ''}</div>`;
      h += `<div class="sub-titulo">Melhorias <button class="btn add-mel">Adicionar</button></div><div class="mels" style="background:#121212;min-height:32px;padding:6px;display:flex;gap:6px;flex-wrap:wrap">${it.melhorias.map((m, i) => `<span class="chip-mel" style="background:#2a2a2a;padding:4px 8px;font-size:12px;border-left:2px solid ${m.elemento ? ELEM_COR[m.elemento] : 'var(--roxo)'}">${esc(m.nome)} <button class="icon-btn" data-rm="${i}" style="vertical-align:middle">${IC.x}</button></span>`).join('')}</div>
        <div class="fld" style="margin-top:10px"><label>Imagem</label><button class="img-pick">${it.imagem ? `<img src="${it.imagem}">` : IC.img}</button></div>
        <div class="fld" style="margin-top:10px"><label>Descrição <small style="font-weight:400">(utilize negrito, itálico e sublinhado)</small></label><div class="rs"></div></div>`;
      corpo.innerHTML = h;
      $$('[data-f]', corpo).forEach(i => i.oninput = i.onchange = () => { it[i.dataset.f] = i.dataset.dec ? numDec(i.value) : i.type === 'number' ? num(i.value) : i.value; });
      $$('[data-rm]', corpo).forEach(b => b.onclick = () => { const [m] = it.melhorias.splice(+b.dataset.rm, 1); this._ajCat(it, m.elemento && !it.melhorias.some(x => x.elemento) ? -2 : -1); desenhar(); });
      $('.add-mel', corpo).onclick = () => this.melhorias(m => { const jaMald = it.melhorias.some(x => x.elemento); it.melhorias.push(m); this._ajCat(it, m.elemento && !jaMald ? 2 : 1); desenhar(); }, it);
      $('.img-pick', corpo).onclick = async () => { const im = await UI.escolherImagem(240); if (im) { it.imagem = im; desenhar(); } };
      $('.rs', corpo).appendChild(UI.rte(it.desc, v => it.desc = v));
    };
    desenhar();
    const m = UI.modal({ titulo: novo ? 'Novo item' : 'Editar', corpo, rodape: `<button class="btn-txt cancel">Cancelar</button><button class="btn ok">${novo ? 'Adicionar' : 'Editar'}</button>` });
    $('.cancel', m.el).onclick = () => m.fechar();
    $('.ok', m.el).onclick = () => { if (!it.nome) return UI.toast('Dê um nome.'); ok(it); m.fechar(); };
  },
  _ajCat(it, d) { const c = ['0', 'I', 'II', 'III', 'IV'], i = c.indexOf(String(it.categoria)); if (i >= 0) it.categoria = c[Math.max(0, Math.min(4, i + d))]; },

  async melhorias(aoAdd, item) {
    await this.carregarTextos();
    let aba = 0; const corpo = document.createElement('div');
    const med = ehMedicamento(item), t = item && item.tipoItem, fogo = item && item.tipo === 'Arma de Fogo';
    const servMod = x => !t || t === 'amaldicoado' || (t === 'arma' && x.alvos.includes(fogo ? 'fogo' : 'cc')) || (t === 'municao' && x.alvos.includes('mun')) || (t === 'protecao' && x.alvos.includes('prot')) || (t === 'geral' && x.alvos.includes('aces')) || (med && x.alvos.includes('med')) || (item && item.drone && x.alvos.includes('drone'));
    const servMal = x => !t || t === 'amaldicoado' || [].concat(x.alvoItem).some(al => ({ arma: ['arma'], municao: Array.isArray(x.alvoItem) ? ['arma', 'municao'] : ['arma'], protecao: ['protecao'], geral: ['acessorio'] })[t]?.includes(al)) || (med && x.alvoItem === 'medicamento');
    const nomeAlvo = { arma: 'Armas', municao: 'Munições', protecao: 'Proteções', acessorio: 'Acessórios', medicamento: 'Medicamentos' };
    const desenhar = () => {
      corpo.innerHTML = `<div class="tabs cheias" style="margin-bottom:14px"><button class="${!aba ? 'on' : ''}" style="width:116px">Modificações</button><button class="${aba ? 'on' : ''}" style="width:116px">Maldições</button></div><div class="ml" style="background:#121212;padding:10px;max-height:52vh;overflow:auto"></div>`;
      $$('.tabs button', corpo).forEach((b, i) => b.onclick = () => { aba = i; desenhar(); });
      const L = aba ? MALDICOES.filter(servMal) : MODIFICACOES.filter(servMod), ml = $('.ml', corpo);
      ml.insertAdjacentHTML('beforeend', `<div class="nota-regra" style="margin:0 0 10px">${aba ? 'A primeira maldição aumenta a categoria do item em II; as seguintes, em I. Não é possível combinar elementos opressores, e maldições iguais não se acumulam. ' + PRECO_MALDICAO : 'Cada modificação aumenta a categoria do item em I. Modificações iguais não se acumulam.'}</div>`);
      const comu = document.createElement('details'); comu.className = 'cb-comu'; comu.innerHTML = '<summary>CONTEÚDO DA COMUNIDADE <small>não oficial, feito por fãs</small></summary>';
      if (L.some(x => daComunidade(x.fonte))) ml.appendChild(comu);
      L.forEach(x => {
        const d = document.createElement('div'); d.style.cssText = 'background:#232323;border-left:3px solid var(--roxo);padding:10px;margin-bottom:10px';
        d.innerHTML = `<div style="font-size:16px;margin-bottom:4px">${esc(x.nome)}</div>${x.elemento ? `<span class="tag-el" style="background:${ELEM_COR[x.elemento]};color:${x.elemento === 'Medo' ? '#000' : '#fff'}">${x.elemento}</span> <small style="color:#aaa">${[].concat(x.alvoItem).map(al => nomeAlvo[al] || '').join(', ')}</small>` : `<small style="color:#aaa">${esc(x.alvo)}</small>`}<div style="font-size:12px;line-height:1.6;margin-top:4px;text-align:justify">${Catalogo.txt('mel', x.nome, esc(x.desc))}</div><div style="text-align:right;margin-top:6px"><button class="btn">Adicionar</button></div>`;
        $('.btn', d).onclick = () => { aoAdd(this.aplicar('mel', x)); m.fechar(); };
        $('.btn', d).before(this._btnEditar('mel', x, desenhar));
        daComunidade(x.fonte) ? comu.appendChild(d) : comu.isConnected ? comu.before(d) : ml.appendChild(d);
      });
    };
    desenhar();
    const m = UI.modal({ titulo: 'Melhorias para itens', corpo, classe: 'medio' });
  },
};

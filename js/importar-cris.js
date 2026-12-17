// ===== Importar fichas do C.R.I.S. (crisordemparanormal.com) pelo link =====
// O C.R.I.S. encerra em dez/2026; isto lê o agente direto do banco público
// dele (coleção "characters") e monta um agente no formato deste site.
const CRIS_CFG = { projectId: 'cris-ordem-paranormal', apiKey: 'AIzaSyADXkE6U5j_hlSRxK3nfqyylmPXgUeGWsQ' };

const Importar = {
  // Tira o id do link (ou aceita o id puro)
  idDoLink(txt) {
    txt = String(txt || '').trim();
    const m = txt.match(/\/agente\/([A-Za-z0-9_-]{6,})/) || txt.match(/characters\/([A-Za-z0-9_-]{6,})/) || txt.match(/^([A-Za-z0-9_-]{15,})$/);
    return m ? m[1] : '';
  },

  // Converte o JSON "tipado" do Firestore REST em objeto comum
  _uw(v) {
    if (!v || typeof v !== 'object') return v;
    if ('stringValue' in v) return v.stringValue;
    if ('integerValue' in v) return parseInt(v.integerValue, 10);
    if ('doubleValue' in v) return v.doubleValue;
    if ('booleanValue' in v) return v.booleanValue;
    if ('nullValue' in v) return null;
    if ('arrayValue' in v) return (v.arrayValue.values || []).map(x => this._uw(x));
    if ('mapValue' in v) { const o = {}; const f = v.mapValue.fields || {}; for (const k in f) o[k] = this._uw(f[k]); return o; }
    return v;
  },
  _doc(json) { const o = {}; const f = (json && json.fields) || {}; for (const k in f) o[k] = this._uw(f[k]); return o; },

  // HTML dos textos do C.R.I.S. -> texto simples com quebras de parágrafo
  _txt(h) {
    if (!h) return '';
    let s = String(h).replace(/<\/p>|<br\s*\/?>|<\/div>|<\/li>/gi, '\n').replace(/<li[^>]*>/gi, '• ').replace(/<[^>]+>/g, '');
    const d = document.createElement('textarea'); d.innerHTML = s; s = d.value;
    return s.replace(/\n{3,}/g, '\n\n').replace(/[ \t]+\n/g, '\n').trim();
  },

  _nex(s) { const m = String(s || '').match(/\d+/); return m ? +m[0] : 0; },
  _attr(nome) { return ({ 'força': 'for', 'forca': 'for', 'agilidade': 'agi', 'intelecto': 'int', 'presença': 'pre', 'presenca': 'pre', 'vigor': 'vig' })[normal(nome)] || ''; },
  _pericia(nome) { const n = normal(nome); const p = PERICIAS.find(x => normal(x.nome) === n); return p ? p.id : ''; },
  _tipoItem(t) { return ({ weapon: 'arma', protection: 'protecao', ammunition: 'municao', ammo: 'municao', general: 'geral', other: 'geral' })[t] || 'geral'; },
  _simboloRitual(r) {
    const u = r.pictureFullPath || r.pictureURL || '';
    const m = String(u).match(/([a-z0-9-]+)\.webp/i);
    const k = m ? m[1].toLowerCase() : '';
    return (typeof IMG_RITUAL !== 'undefined' && IMG_RITUAL[k]) || '';
  },

  // Baixa a imagem do C.R.I.S. e embute como data URL (pra não morrer quando o site fechar).
  // Se der CORS/erro, mantém a URL original (funciona enquanto o C.R.I.S. estiver no ar).
  async _imagem(url, max) {
    url = String(url || '');
    if (!url || !/^https?:/i.test(url)) return url;
    try {
      const r = await fetch(url); if (!r.ok) return url;
      const blob = await r.blob();
      const bmp = await createImageBitmap(blob);
      let w = bmp.width, h = bmp.height; const sc = Math.min(1, max / Math.max(w, h));
      w = Math.max(1, Math.round(w * sc)); h = Math.max(1, Math.round(h * sc));
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      cv.getContext('2d').drawImage(bmp, 0, 0, w, h);
      return cv.toDataURL('image/webp', 0.85);
    } catch (e) { return url; }
  },

  // C.R.I.S. -> agente deste site
  montar(o) {
    const a = novoAgente();
    a.nome = o.name || 'Agente'; a.jogador = o.player || ''; a.origem = o.backgroundName || '';
    a.foto = o.sheetPictureURL || o.pictureURL || '';
    a.classe = o.className || o.statsClass || ''; a.classeBase = o.statsClass || 'Mundano';
    a.config.classeCalc = o.statsClass || 'Mundano';
    a.nex = this._nex(o.nex || o.nexString); a.nivel = Math.max(0, Math.floor(a.nex / 5));
    const at = o.attributes || {};
    a.attrs = { agi: +at.dex || 1, for: +at.str || 1, int: +at.int || 1, pre: +at.pre || 1, vig: +at.con || 1 };
    a.desl = { m: +o.movement || 9, q: Math.round((+o.movement || 9) / 1.5) };
    a.defEquip = +o.protectionDefense || 0; a.defOutros = +o.bonusDefense || 0;
    a.protecao = o.currentProtection || ''; a.resistencias = o.resistances || ''; a.proficiencias = o.proficiencies || '';
    a.pp = +o.prestigePoints || 0; a.patente = o.patent || 'Recruta'; a.credito = o.creditsLimit || 'Baixo';
    a.cargaMax = +o.maxLoad || a.cargaMax;
    const lim = o.itemsLimit || {}; a.limite = [+lim.I || 0, +lim.II || 0, +lim.III || 0, +lim.IV || 0];
    a.pv = { a: +o.currentPv || 0, m: +o.maxPv || 0 }; a.san = { a: +o.currentSan || 0, m: +o.maxSan || 0 }; a.pe = { a: +o.currentPe || 0, m: +o.maxPe || 0 };
    a.sah = !!o.isSobrevivendoAoHorror;
    a.config.privada = !!o.private; a.config.mestreEdita = o.canDMEdit !== false; a.config.todosEditam = !!o.canAnyoneEdit;
    const d = o.description || {};
    a.desc = { aparencia: d.physical || '', personalidade: d.personal || '', historico: d.history || '', objetivo: d.goal || '', anotacoes: d.anotation || '' };
    // perícias
    (o.skills || []).forEach(s => { const id = this._pericia(s.name); if (id && a.pericias[id]) { a.pericias[id].treino = parseInt(s.trainingDegree, 10) || 0; a.pericias[id].outros = +s.otherBonus || 0; } });
    // habilidades (poderes)
    a.habilidades = (o.powers || []).map(p => ({ id: DB.id(), nome: p.name || 'Habilidade', desc: this._txt(p.description) }));
    // rituais: lê o que o C.R.I.S. tiver (os nomes de campo variam) e completa com o livro pelo nome
    const pega = (r, ...ks) => { for (const k of ks) if (r[k] !== undefined && r[k] !== null && r[k] !== '') return r[k]; return ''; };
    const porChave = (r, re) => { for (const k in r) if (re.test(k) && typeof r[k] === 'string' && r[k].trim()) return r[k]; return ''; };
    const ehDado = v => /^\s*\d*d\d+([+\-*×x]\s*\d+)?\s*$/i.test(String(v || ''));
    a.rituais = (o.rituals || []).map(r => {
      const txtDisc = porChave(r, /discent|student/i), txtVerd = porChave(r, /verdadeir|true/i);
      const dsc = this._txt(r.description), efe = this._txt(r.effect);
      const desc = efe && !dsc.includes(efe) ? (dsc ? efe + '\n\n' + dsc : efe) : dsc;
      const rit = {
        id: DB.id(), nome: r.name || 'Ritual', elemento: r.element || 'Conhecimento', circulo: parseInt(r.circle, 10) || 1,
        execucao: r.execution || '', alcance: r.range || '', alvo: [r.target, r.area].filter(Boolean).join(' · '), duracao: r.duration || '',
        resistencia: pega(r, 'save', 'resistance'), desc,
        dano: ehDado(pega(r, 'normalDice', 'dice', 'damage')) ? pega(r, 'normalDice', 'dice', 'damage') : '',
        discente: ehDado(txtDisc) ? '' : this._txt(txtDisc), verdadeiro: ehDado(txtVerd) ? '' : this._txt(txtVerd),
        peDiscente: 0, peVerdadeiro: 0, imagem: this._simboloRitual(r),
      };
      if (ehDado(txtDisc)) rit.danoDiscente = txtDisc;
      if (ehDado(txtVerd)) rit.danoVerdadeiro = txtVerd;
      completarRitual(rit);
      if (!rit.peDiscente) rit.peDiscente = 2; if (!rit.peVerdadeiro) rit.peVerdadeiro = 3;
      return rit;
    });
    // ataques
    a.ataques = (o.attacks || []).map(x => ({
      id: DB.id(), nome: x.name || 'Ataque', dano: x.damage || '1d4', critico: +x.criticalRange || 20, mult: +x.criticalMult || 2,
      atkBonus: +x.attackBonus || 0, tipoDano: x.damageType || '', alcance: x.range || '-',
      pericia: this._pericia(x.skillUsed) || 'luta', attrDano: this._attr(x.damageAttribute) || 'for',
      extras: [], imagem: '', desc: this._txt(x.description),
    }));
    // inventário
    a.inventario = (o.inventory || []).map(it => {
      const tipo = this._tipoItem(it.itemType);
      return {
        id: DB.id(), tipoItem: tipo, nome: it.name || 'Item', categoria: String(it.category ?? '0'), espacos: parseInt(it.slots, 10) || 0,
        equipado: tipo === 'arma' ? false : !!it.equipped, defesa: +it.defense || 0, desc: this._txt(it.description),
        melhorias: (it.mods || []).map(m => ({ id: DB.id(), nome: m.name || 'Modificação', desc: this._txt(m.description), efeito: {} })),
      };
    });
    aplicarMaximos(a, false);
    // Preserva os valores exatos do C.R.I.S. (não recalcular por cima)
    a.pv = { a: +o.currentPv || 0, m: +o.maxPv || a.pv.m }; a.san = { a: +o.currentSan || 0, m: +o.maxSan || a.san.m }; a.pe = { a: +o.currentPe || 0, m: +o.maxPe || a.pe.m };
    if (o.peTurn) a.peTurno = parseInt(o.peTurn, 10) || a.peTurno;
    if (o.maxLoad) a.cargaMax = +o.maxLoad;
    return a;
  },

  async buscar(id) {
    const url = `https://firestore.googleapis.com/v1/projects/${CRIS_CFG.projectId}/databases/(default)/documents/characters/${encodeURIComponent(id)}?key=${CRIS_CFG.apiKey}`;
    let r; try { r = await fetch(url); } catch (e) { throw new Error('rede'); }
    if (r.status === 403) throw new Error('privada');
    if (r.status === 404) throw new Error('nao-encontrada');
    if (!r.ok) throw new Error('erro');
    return this.montar(this._doc(await r.json()));
  },

  modal() {
    const corpo = document.createElement('div');
    corpo.innerHTML = `<p style="font-size:13px;line-height:1.6;color:#ccc;margin-bottom:12px">Cole o link da ficha no C.R.I.S. (crisordemparanormal.com). Funciona mesmo com ficha privada, desde que seja sua. O C.R.I.S. vai encerrar, então importe o quanto antes.</p>
      <div class="fld"><label>Link ou código da ficha</label><input class="wfull cris-in" placeholder="https://crisordemparanormal.com/agente/..."></div>
      <div class="cris-status" style="font-size:12px;margin-top:10px;min-height:18px"></div>`;
    const m = UI.modal({ titulo: 'Importar do C.R.I.S.', classe: 'medio', corpo, rodape: `<button class="btn-txt cancel">Cancelar</button><button class="btn ok">Importar</button>` });
    const inp = $('.cris-in', corpo), st = $('.cris-status', corpo);
    $('.cancel', m.el).onclick = () => m.fechar();
    $('.ok', m.el).onclick = async () => {
      const id = this.idDoLink(inp.value);
      if (!id) { st.style.color = '#ff8a8a'; st.textContent = 'Não reconheci o link. Cole o endereço completo da ficha.'; return; }
      st.style.color = '#bbb'; st.textContent = 'Buscando ficha no C.R.I.S…';
      try {
        const n = await DB.query('agents', [['owner', '==', DB.user.uid]]);
        if (n.length >= LIMITE_AGENTES) { st.style.color = '#ff8a8a'; st.textContent = 'Você atingiu o limite de agentes.'; return; }
        await Catalogo.carregarTextos();
        const a = await this.buscar(id);
        a.nome = a.nome + ' (C.R.I.S.)';
        st.textContent = 'Baixando imagem…'; a.foto = await this._imagem(a.foto, 400);
        const novoId = await DB.add('agents', a);
        m.fechar(); UI.toast('Ficha importada! Confira os dados.'); location.hash = '#/ficha/' + novoId;
      } catch (e) {
        st.style.color = '#ff8a8a';
        st.textContent = e.message === 'privada' ? 'O C.R.I.S. não liberou essa ficha (403). Tente deixá-la pública nele.'
          : e.message === 'nao-encontrada' ? 'Ficha não encontrada. Confira o link.'
          : e.message === 'rede' ? 'Não consegui acessar o C.R.I.S. Verifique sua conexão.'
          : 'Deu erro ao importar. Confira o link e tente de novo.';
      }
    };
    setTimeout(() => inp.focus(), 50);
  },

  // ---------- Campanhas (coleção "campaigns") ----------
  idCampanhaDoLink(txt) {
    txt = String(txt || '').trim();
    const m = txt.match(/\/campanha\/([A-Za-z0-9_-]{6,})/) || txt.match(/campaigns\/([A-Za-z0-9_-]{6,})/) || txt.match(/^([A-Za-z0-9_-]{15,})$/);
    return m ? m[1] : '';
  },
  montarCampanha(o) {
    const an = o.anotations || {};
    return {
      owner: DB.user.uid, ownerNome: DB.user.nome,
      nome: o.name || 'Campanha importada',
      desc: o.description || '',
      escudoPrivado: !!o.privateMasterScreen,
      capa: o.pictureURL || '',
      criado: Date.now(),
      players: [], playersInfo: {},
      inviteCode: DB.id(), hideAgents: false,
      notas: { geral: an.geral || '', futuras: an.next || '', anteriores: an.previous || '' },
      investigacoes: [], relatorios: [], macros: [], combateAtivo: ''
    };
  },
  async buscarCampanha(id) {
    const url = `https://firestore.googleapis.com/v1/projects/${CRIS_CFG.projectId}/databases/(default)/documents/campaigns/${encodeURIComponent(id)}?key=${CRIS_CFG.apiKey}`;
    let r; try { r = await fetch(url); } catch (e) { throw new Error('rede'); }
    if (r.status === 403) throw new Error('privada');
    if (r.status === 404) throw new Error('nao-encontrada');
    if (!r.ok) throw new Error('erro');
    return this.montarCampanha(this._doc(await r.json()));
  },
  modalCampanha() {
    const corpo = document.createElement('div');
    corpo.innerHTML = `<p style="font-size:13px;line-height:1.6;color:#ccc;margin-bottom:12px">Cole o link da campanha no C.R.I.S. (crisordemparanormal.com/campanha/...). Vêm o nome, a descrição e as anotações do mestre. Os jogadores e os agentes não são transferidos — depois de importar, use "Adicionar Agentes" na campanha.</p>
      <div class="fld"><label>Link ou código da campanha</label><input class="wfull cris-in" placeholder="https://crisordemparanormal.com/campanha/..."></div>
      <div class="cris-status" style="font-size:12px;margin-top:10px;min-height:18px"></div>`;
    const m = UI.modal({ titulo: 'Importar campanha do C.R.I.S.', classe: 'medio', corpo, rodape: `<button class="btn-txt cancel">Cancelar</button><button class="btn ok">Importar</button>` });
    const inp = $('.cris-in', corpo), st = $('.cris-status', corpo);
    $('.cancel', m.el).onclick = () => m.fechar();
    $('.ok', m.el).onclick = async () => {
      const id = this.idCampanhaDoLink(inp.value);
      if (!id) { st.style.color = '#ff8a8a'; st.textContent = 'Não reconheci o link. Cole o endereço completo da campanha.'; return; }
      st.style.color = '#bbb'; st.textContent = 'Buscando campanha no C.R.I.S…';
      try {
        const c = await this.buscarCampanha(id);
        st.textContent = 'Baixando imagem…'; c.capa = await this._imagem(c.capa, 1000);
        const novoId = await DB.add('campaigns', c);
        m.fechar(); UI.toast('Campanha importada!'); location.hash = '#/campanha/' + novoId;
      } catch (e) {
        st.style.color = '#ff8a8a';
        st.textContent = e.message === 'privada' ? 'O C.R.I.S. não liberou essa campanha (403).'
          : e.message === 'nao-encontrada' ? 'Campanha não encontrada. Confira o link.'
          : e.message === 'rede' ? 'Não consegui acessar o C.R.I.S. Verifique sua conexão.'
          : 'Deu erro ao importar. Confira o link e tente de novo.';
      }
    };
    setTimeout(() => inp.focus(), 50);
  },
};

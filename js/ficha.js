// ===== Ficha do agente =====
function novoAgente(base = {}) {
  const pericias = {}; PERICIAS.forEach(p => pericias[p.id] = { attr: p.attr, treino: 0, outros: 0 });
  return Object.assign({
    owner: DB.user.uid, ownerNome: DB.user.nome, criado: Date.now(), nome: '', jogador: '', origem: '', classe: '', classeBase: 'Mundano', foto: '',
    campanhaId: '', campanhaNome: '', attrs: { agi: 1, for: 1, int: 1, pre: 1, vig: 1 }, nex: 5, nivel: 1, peTurno: 1, desl: { m: 9, q: 6 },
    pv: { a: 0, m: 0 }, san: { a: 0, m: 0 }, pe: { a: 0, m: 0 }, det: { a: 0, m: 0 }, sah: false,
    defEquip: 0, defOutros: 0, protecao: '', resistencias: '', proficiencias: '', pericias,
    ataques: [], habilidades: [], rituais: [], inventario: [],
    pp: 0, patente: 'Recruta', limite: [2, 0, 0, 0], credito: 'Baixo', cargaMax: 5,
    desc: { anotacoes: '', aparencia: '', personalidade: '', historico: '', objetivo: '' },
    config: { classeCalc: 'Mundano', privada: false, mestreEdita: true, todosEditam: false },
    skin: { nome: 'Ametista', cor: '#8a2be2' },
  }, base);
}

function aplicarMaximos(a, forcar) {
  migrarSah(a);
  const cl = a.config.classeCalc || a.classeBase;
  const m = calcMaximos(cl, a.nex, a.attrs, passoDoAgente(a));
  const bn = bonusMaximos(a, passoDoAgente(a)); m.pv += bn.pv; m.pe += bn.pe; m.san += bn.san;
  ['pv', 'pe', 'san', 'det'].forEach(k => { a[k] = a[k] || { a: 0, m: 0 }; const extra = a[k].a - a[k].m; a[k].m = m[k]; if (forcar) a[k].a = m[k]; else if (extra >= 0) a[k].a = m[k] + extra; });   // quem está acima do máximo mantém o extra
  a.peTurno = ((cl === 'Mundano' || cl === 'Sobrevivente') ? 1 : passoDoAgente(a)) + bn.peTurno;
  garantirEmpenho(a);
  a.cargaMax = (+a.attrs.for || 0) > 0 ? (+a.attrs.for) * 5 : 2;
}

// Regras opcionais do Sobrevivendo ao Horror ficam em a.config (sahNivel, sahSemSan)
function migrarSah(a) {
  a.config = a.config || {};
  if (a.sah && a.config.sahSemSan === undefined) a.config.sahSemSan = true;
  if (a.config.sahNivel === undefined) a.config.sahNivel = false;
  if (a.config.sahSemSan === undefined) a.config.sahSemSan = false;
  if (a.estagio === undefined) a.estagio = 1;
  if (a.nivel === undefined || a.nivel === null) a.nivel = Math.max(0, Math.floor((Number(a.nex) || 0) / 5));
  a.det = a.det || { a: 0, m: 0 };
}
function semSan(a) { return !!((a.config && a.config.sahSemSan) || (a.sah && !(a.config && a.config.sahSemSan === false))); }
// Pessoas comuns (Mundano / Sobrevivente) recebem a habilidade Empenho automaticamente
function garantirEmpenho(a) {
  const cl = a.config.classeCalc || a.classeBase;
  if (cl !== 'Mundano' && cl !== 'Sobrevivente') return;
  a.habilidades = a.habilidades || [];
  if (a.habilidades.some(h => /empenho/i.test(h.nome))) return;
  const [nx, n, d] = CLASSES[cl].habilidades[0];
  a.habilidades.unshift({ id: DB.id(), nome: n, desc: d });
}

function bonusPericia(a, id) { const p = a.pericias[id] || {}; return num(p.treino) + num(p.outros); }
function corTreino(t) { t = num(t); return t >= 15 ? '#e0a030' : t >= 10 ? '#3a8ee6' : t >= 5 ? '#3d8b40' : '#fff'; }
// Defesa, bloqueio e esquiva: calculados automaticamente, mas o jogador pode digitar outro valor
const manual = v => v !== undefined && v !== null && v !== '';
function defesaAuto(a) { return 10 + num(a.attrs.agi) + num(a.defEquip) + num(a.defOutros); }
function defesaTotal(a) { return manual(a.defManual) ? num(a.defManual) : defesaAuto(a); }
function bloqueioTotal(a) { return manual(a.bloqManual) ? num(a.bloqManual) : bonusPericia(a, 'fortitude'); }
function esquivaTotal(a) { return manual(a.esqManual) ? num(a.esqManual) : defesaTotal(a) + bonusPericia(a, 'reflexos'); }

// Cor clara (pastel, amarelo, branco...): o texto em cima dela fica escuro para dar para ler
function corClara(hex) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return false;
  const n = parseInt(m[1], 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 150;
}

// ---------- Contagem de munição (opcional, manual) ----------
// Cada pacote de munição guarda sua quantidade em item.qtd (padrão 10). As armas mostram o total
// dos pacotes compatíveis (mesmo nome do campo "Munição" da arma). Granadas ficam de fora.
const MUN_POR_PACOTE = 10;
const ehGranada = n => /granada/i.test(String(n || ''));
const qtdMun = it => (it.qtd == null || it.qtd === '') ? MUN_POR_PACOTE : Math.max(0, num(it.qtd));
const chaveMun = n => normal(n).trim();
function pacotesMun(a, nomeMun) {
  const k = chaveMun(nomeMun); if (!k || ehGranada(nomeMun)) return [];
  return (a.inventario || []).filter(i => i.tipoItem === 'municao' && !ehGranada(i.nome) && chaveMun(i.nome) === k);
}
const totalMun = (a, nomeMun) => pacotesMun(a, nomeMun).reduce((s, i) => s + qtdMun(i), 0);
function ajustarMun(a, nomeMun, delta) {
  const ps = pacotesMun(a, nomeMun); if (!ps.length) return false;
  if (delta < 0) { const p = ps.find(i => qtdMun(i) > 0); if (!p) return false; p.qtd = qtdMun(p) - 1; return true; }
  const p = ps.find(i => qtdMun(i) < MUN_POR_PACOTE) || ps[ps.length - 1]; p.qtd = qtdMun(p) + 1; return true;
}
const IC_BALA = '<svg viewBox="0 0 24 24"><path d="M12 1.5c1.9 1.6 3 4 3 6.5v2H9V8c0-2.5 1.1-4.9 3-6.5zM9 11.5h6V21a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 21z"/></svg>';
// Componentes ritualísticos: mesmo contador, com o símbolo do elemento (土 ᥍ ꩜ 🝪) no lugar da bala.
// Os símbolos são desenhos (SVG) porque nem todo celular ou computador tem esses caracteres.
// Formas tiradas das fontes Noto Sans (licença OFL).
const SIMB_ELEM = {
  Sangue: 'M2.6 9.1H21.4V10.9H2.6ZM1 20.9H23V22.7H1ZM11 1.3H12.9V22.1H11Z',
  Conhecimento: 'M10.9 23Q9.1 23 7.6 22.5Q6 22 5.2 20.9Q4.3 19.9 4.3 18.3Q4.3 17.4 5.1 16.4Q5.8 15.4 7.1 14.3Q8.3 13.2 9.7 12Q8.5 11.4 7.4 10.7Q6.3 10 5.7 9Q5 8 5 6.6Q5 5.2 5.9 4.2Q6.8 3.1 8.1 2.4Q9.4 1.7 10.8 1.4Q12.2 1 13.3 1Q13.6 1 13.8 1Q14 1 14.3 1L12.6 2.6Q12.5 2.6 12.3 2.6Q12.1 2.6 12 2.6Q10.5 2.6 9.7 3.1Q8.8 3.5 8.4 4.2Q8.1 4.8 8.1 5.4Q8.1 7 9.3 8.1Q10.5 9.1 12.3 9.9Q13.7 8.6 15 7.3Q16.2 5.9 16.8 4.5L19.7 3.6Q19.5 4.9 18.6 6.1Q17.7 7.3 16.4 8.4Q15.1 9.5 13.7 10.6Q15.2 11.3 16.5 12Q17.9 12.8 18.8 13.8Q19.7 14.9 19.7 16.4Q19.7 17.5 19 18.5Q18.4 19.5 17.3 20.3Q16.3 21.1 15.1 21.7Q13.9 22.3 12.8 22.7Q11.7 23 10.9 23ZM12.1 20.5Q14.3 20.5 15.5 19.6Q16.6 18.6 16.6 17.2Q16.6 16.1 15.8 15.3Q15 14.5 13.7 13.9Q12.4 13.3 11 12.7Q9.5 13.9 8.4 15.1Q7.3 16.3 7.3 17.6Q7.3 18.8 8.1 19.5Q8.8 20.1 10 20.3Q11.1 20.5 12.1 20.5Z',
  Morte: 'M23 11.6Q23 14.8 21.7 17.1Q20.4 19.3 18 20.6Q15.6 21.8 12.3 21.8Q8.8 21.8 6.3 20.5Q3.7 19.1 2.4 16.6Q1 14.1 1 10.6H3Q3 13.6 4.1 15.7Q5.2 17.8 7.3 19Q9.4 20.1 12.3 20.1Q15 20.1 17 19.1Q18.9 18.1 20 16.2Q21 14.3 21 11.7Q21 9.2 20.1 7.5Q19.2 5.7 17.6 4.8Q16 3.8 13.7 3.8Q10.6 3.8 8.9 5.6Q7.1 7.3 7.1 10.3Q7.1 13.1 8.5 14.6Q9.9 16.2 12.4 16.2Q14.6 16.2 15.8 15Q17 13.8 17 11.7Q17 9.9 16.1 8.8Q15.2 7.8 13.6 7.8Q12.2 7.8 11.4 8.5Q10.7 9.3 10.7 10.6Q10.7 11.7 11.2 12.3Q11.7 12.9 12.6 12.9Q13.3 12.9 13.6 12.6Q13.9 12.3 13.9 11.8Q13.9 11.4 13.7 11.1Q13.4 10.8 12.9 10.8Q12.2 10.8 11.7 11.4Q11.3 12 11.2 13L10.2 12.4Q10.4 11.1 11.2 10.5Q12 9.8 13 9.8Q14 9.8 14.6 10.3Q15.1 10.9 15.1 11.8Q15.1 12.8 14.4 13.5Q13.8 14.1 12.6 14.1Q11.1 14.1 10.2 13.1Q9.3 12.1 9.3 10.5Q9.3 8.5 10.5 7.4Q11.7 6.3 13.7 6.3Q16.1 6.3 17.4 7.7Q18.8 9.2 18.8 11.7Q18.8 14.5 17.1 16.1Q15.4 17.7 12.4 17.7Q10.2 17.7 8.5 16.8Q6.9 15.9 6.1 14.2Q5.2 12.5 5.2 10.2Q5.2 7.7 6.2 5.9Q7.3 4.1 9.2 3.1Q11.1 2.2 13.7 2.2Q16.6 2.2 18.7 3.3Q20.8 4.5 21.9 6.6Q23 8.7 23 11.6Z',
  Energia: 'M1 19.8V18.6H3.9L7.6 12L3.3 4.2H5.1L8.6 10.3L11.2 5.7H12.8L15.4 10.3L18.9 4.2H20.7L16.4 12L20.1 18.6H23V19.8H17.2V18.6H18.2L15.4 13.7L12.8 18.3H11.2L8.6 13.7L5.8 18.6H6.8V19.8ZM12 16.3 14.4 12 12 7.7 9.6 12Z',
};
const COR_COMP = { Sangue: '#e5383b', Morte: '#c9c9c9', Conhecimento: '#f2c14e', Energia: '#b26bff' };
const ehComponente = it => /^componentes? ritual/.test(normal(it.nome || '').trim());
function elemComponente(it) {
  if (it.elemComp && SIMB_ELEM[it.elemComp]) return it.elemComp;
  const n = normal(it.nome || ''), l = Object.keys(SIMB_ELEM).filter(e => n.includes(normal(e)));
  return l.length === 1 ? l[0] : '';
}
function icComponente(it, editavel) {
  const e = elemComponente(it);
  if (e) return `<svg viewBox="0 0 24 24" class="ic-comp" style="fill:${COR_COMP[e]}"><path d="${SIMB_ELEM[e]}"/></svg>`;
  return editavel ? '<button class="comp-esc" title="Escolher o elemento">?</button>' : '?';
}
// HTML do contador: modo 'tot' (soma dos pacotes, para a arma) ou 'pac' (um pacote, no inventário)
function htmlContador(modo, chave, valor, rotulo, editavel, icone = IC_BALA) {
  return `<span class="mun-cont ${valor <= 0 ? 'zero' : ''}" data-mun-modo="${modo}" data-mun-chave="${esc(chave)}">`
    + (editavel ? `<button class="mun-b" data-mun-op="-1" title="Tirar uma">−</button>` : '')
    + `<span class="mun-ic">${icone}</span><b class="mun-n">${valor}×</b>${rotulo ? `<small>${esc(rotulo)}</small>` : ''}`
    + (editavel ? `<button class="mun-b" data-mun-op="1" title="Pôr uma">+</button>` : '') + '</span>';
}

// Ataques = ataques próprios + armas equipadas
function ataquesDoAgente(a) {
  const doInv = (a.inventario || []).filter(i => (i.tipoItem === 'arma' || (i.tipoItem === 'amaldicoado' && i.armaAmaldicoada)) && i.equipado).map(i => {
    const ef = (i.melhorias || []).reduce((o, m) => { const e = m.efeito || {}; o.atk += e.atk || 0; o.crit += e.crit || 0; o.dano += e.dano || 0; o.dado += e.dado || 0; o.mult += e.mult || 0; if (e.extra) o.extras.push(clone(e.extra)); return o; }, { atk: 0, crit: 0, dano: 0, dado: 0, mult: 0, extras: [] });
    let dano = String(i.dano || '1d4').split('/')[0];
    if (ef.dado) dano = dano.replace(/^(\d*)d(\d+)/, (_, n, f) => ((n === '' ? 1 : +n) + ef.dado) + 'd' + f);
    const cc = i.tipo === 'Corpo a Corpo';
    return { id: 'inv-' + i.id, invId: i.id, nome: i.nome, dano, critico: i.criticoFixo ? num(i.critico || 20) : Math.max(2, num(i.critico || 20) - ef.crit), criticoFixo: !!i.criticoFixo, mult: (i.mult || 2) + ef.mult, extras: clone(i.extras || []).concat(ef.extras), atkBonus: ef.atk + num(i.atkBonus), danoTabela: i.danoTabela, danoBonus: ef.dano, tipoDano: i.tipoDano, alcance: i.alcance, pericia: i.periciaAtk || (cc ? 'luta' : 'pontaria'), attrDano: i.attrDanoItem || (cc ? 'for' : ''), desc: i.desc, doInventario: true };
  });
  return [...doInv, ...(a.ataques || [])];
}
function txtCritico(at) { if (at.semCritico) return '—'; if (at.criticoFixo) return (num(at.critico) || 20) + '/x' + (at.mult || 2); const c = num(at.critico) || 20; return (c < 20 ? c + '/' : '') + 'x' + (at.mult || 2); }

const Ficha = {
  a: null, id: null, aba: 'COMBATE', editAttr: false, podeEditar: true, souMestre: false, _t: null, _unsub: null, _sujo: false, logLocal: [], secao: 'info',

  async abrir(id, root) {
    this.id = id; this.secao = 'info'; this.aba = 'COMBATE'; this.editAttr = false; this.logLocal = [];
    root.innerHTML = '<div class="vazio" style="text-align:center">Carregando ficha…</div>';
    let a = null;
    try { a = await DB.get('agents/' + id); }
    catch (e) { root.innerHTML = '<div class="vazio" style="text-align:center">Esta ficha é privada ou não existe mais.</div>'; return; }
    if (!a) { root.innerHTML = '<div class="vazio" style="text-align:center">Ficha não encontrada.</div>'; return; }
    let camp = null; if (a.campanhaId) { try { camp = await DB.get('campaigns/' + a.campanhaId); } catch (e) {} }
    this.souMestre = !!(camp && camp.owner === DB.user.uid);
    this.mapaUrl = camp ? linkSeguro(camp.mapa) : '';
    const dono = a.owner === DB.user.uid;
    if (a.config && a.config.privada && !dono && !this.souMestre) { root.innerHTML = '<div class="vazio" style="text-align:center">Esta ficha é privada.</div>'; return; }
    if (!Designar.podeVer(a, camp && camp.owner)) { root.innerHTML = '<div class="vazio" style="text-align:center">Esta é uma ficha de agente da campanha. Só o mestre e o jogador que está com ela podem abrir.</div>'; return; }
    this.podeEditar = dono || (a.config.mestreEdita && this.souMestre) || a.config.todosEditam;
    this.a = Object.assign(novoAgente(), a); delete this.a.id;
    if (!this.a.skinEscolhida && this.a.skin && this.a.skin.nome === 'Esmeralda' && this.podeEditar) { this.a.skin = { nome: 'Ametista', cor: '#8a2be2' }; this.salvar(); }
    if (this.podeEditar && this.preencherProtecao()) this.salvar();
    if ((this.a.inventario || []).map(i => typeof aplicarArmaAmaldicoada === 'function' && aplicarArmaAmaldicoada(i)).some(Boolean) && this.podeEditar) this.salvar();
    if (this.podeEditar && typeof enxugarImagens === 'function' && [enxugarImagens(this.a.rituais), enxugarImagens(this.a.ataques), enxugarImagens(this.a.inventario)].some(Boolean)) this.salvar();
    this._posse = this._pegarPosse(a);
    this.root = root; this.render();
    this._unsub && this._unsub();
    this._unsub = DB.watchDoc('agents/' + id, d => {
      if (!d || App.rotaAtual !== 'ficha' || this.id !== id) return;
      const donoAntes = (this._posse || {}).owner; this._posse = this._pegarPosse(d);
      if (d.owner !== donoAntes) {   // a ficha mudou de dono (designada, devolvida, recolhida)
        const cfg = d.config || {};
        this.podeEditar = d.owner === DB.user.uid || (cfg.mestreEdita && this.souMestre) || cfg.todosEditam;
        this._sujo = false; clearTimeout(this._t);
        this.a = Object.assign(novoAgente(), d); delete this.a.id; this.render(); return;
      }
      if (this._sujo) return;
      const ae = document.activeElement; if (ae && this.root.contains(ae) && /INPUT|TEXTAREA/.test(ae.tagName)) return;
      const novo = Object.assign(novoAgente(), d); delete novo.id;
      // O Firestore devolve os campos em outra ordem: compara sem ligar para a ordem, senão a ficha
      // inteira era redesenhada depois de cada salvamento (dava uma "piscada" no celular)
      if (!mesmosDados(novo, this.a)) { const y = window.scrollY; this.a = novo; this.render(); window.scrollTo(0, y); }
    });
    App.aoSair = () => { this._unsub && this._unsub(); this._unsub = null; this.salvarJa(); };
  },

  // ---------- Ficha destacada (janela flutuante) ----------
  // Chrome, Edge e Firefox novos: Document Picture-in-Picture (fica sempre por cima, como vídeo).
  // Outros navegadores: pop-up comum. A janela carrega a própria ficha (?pip=1) num iframe; esta aba
  // mostra um aviso para não haver duas cópias editando a mesma ficha ao mesmo tempo.
  async destacar() {
    const id = this.id, nome = this.a.nome || 'Ficha';
    const url = location.origin + location.pathname + '?pip=1#/ficha/' + id;
    this.salvarJa();
    const voltar = () => { if (location.hash.replace(/^#\//, '') === 'ficha/' + id) App.rota(); };
    if (window.documentPictureInPicture) {
      try {
        const w = await documentPictureInPicture.requestWindow({ width: 440, height: 800 });
        w.document.title = nome + ' — Sniff3r';
        w.document.body.style.cssText = 'margin:0;background:#111;overflow:hidden';
        const f = w.document.createElement('iframe');
        f.src = url; f.title = nome; f.allow = 'clipboard-write';
        f.style.cssText = 'border:0;width:100vw;height:100vh;display:block';
        w.document.body.append(f);
        w.addEventListener('pagehide', voltar);
        return this.avisoDestacada(() => w.close());
      } catch (e) { console.warn('Picture-in-Picture falhou, usando pop-up', e); }
    }
    const w = window.open(url, 'sniff3r-ficha-' + id, 'popup,width=440,height=800');
    if (!w) return UI.toast('O navegador bloqueou a janela. Libere os pop-ups deste site e tente de novo.');
    const t = setInterval(() => { if (w.closed) { clearInterval(t); voltar(); } }, 700);
    this.avisoDestacada(() => w.close(), true);
  },
  avisoDestacada(fechar, popup) {
    this._unsub && this._unsub(); this._unsub = null;
    const root = this.root; if (!root) return;
    root.innerHTML = `<div class="destacada"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 7h-8v6h8V7zm2-4H3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 16H3V5h18v14z"/></svg>
      <h2>${esc(this.a.nome || 'Ficha')} está na janela ${popup ? 'separada' : 'flutuante'}</h2>
      <p>${popup ? 'Este navegador não tem janela flutuante, então a ficha abriu numa janela separada. Deixe ela ao lado do mapa (ou em outro monitor).' : 'Ela fica por cima das outras janelas: abra o mapa e continue jogando. Arraste a janelinha e mude o tamanho como quiser.'}</p>
      <button class="btn trazer">Trazer a ficha de volta</button></div>`;
    $('.trazer', root).onclick = () => { try { fechar(); } catch (e) {} App.rota(); };
  },
  salvar() { if (!this.podeEditar) return; this._sujo = true; clearTimeout(this._t); this._t = setTimeout(() => this.salvarJa(), 450); },
  // Campos de posse/campanha: a ficha nunca grava por cima do que está no banco (podem mudar por fora, ex.: designar agente)
  CAMPOS_POSSE: ['owner', 'mestre', 'daCampanha', 'designadoPara', 'designadoNome', 'pedidoPor', 'pedidoNome', 'campanhaId', 'campanhaNome'],
  _pegarPosse(d) { const o = {}; this.CAMPOS_POSSE.forEach(k => { if (d[k] !== undefined) o[k] = d[k]; }); return o; },
  salvarJa() { if (!this._sujo) return; clearTimeout(this._t); this._sujo = false; if (!this.podeEditar) return; return DB.set('agents/' + this.id, Object.assign({}, this.a, this._posse || {})).catch(e => UI.toast('Erro ao salvar: ' + e.message)); },

  rolar(r) { r.autor = this.a.nome || 'Agente'; r.agenteId = this.id; r.skin = this.a.skin; r.t = Date.now(); this.logLocal.push(r); Rolagens.publicar(this.a.campanhaId, r); },
  modalPericia(id) {
    const p = PERICIAS.find(x => x.id === id); if (!p) return;
    const d = descPericia(id);
    const corpo = document.createElement('div'); corpo.className = 'peric-desc';
    let html = d ? `<p>${esc(d.t)}</p>` : '<p>Sem descrição cadastrada.</p>';
    if (d && d.u) html += d.u.map(([termo, txt]) => `<p><b>${esc(termo)}.</b> ${esc(txt)}</p>`).join('');
    corpo.innerHTML = html;
    const m = UI.modal({ titulo: p.nome, corpo, rodape: `<button class="btn rolar-per">Rolar perícia</button>` });
    const rb = $('.rolar-per', m.el); if (rb) rb.onclick = () => { m.fechar(); this.rolarPericia(id); };
  },
  rolarPericia(id) {
    const p = PERICIAS.find(x => x.id === id), st = this.a.pericias[id];
    const t = Dados.teste(this.a.attrs[st.attr], bonusPericia(this.a, id));
    this.rolar({ tipo: 'teste', titulo: p.nome, det: t.det, total: t.total, pericia: id });
  },
  rolarAtributo(k) {
    const t = Dados.teste(this.a.attrs[k], 0);
    this.rolar({ tipo: 'teste', titulo: ATRIBUTOS.find(x => x.id === k).nome, det: t.det, total: t.total });
  },
  rolarLivre(expr) {
    const r = Dados.expr(expr); if (!r) return UI.toast('Expressão inválida. Use algo como 2d6+3.');
    this.rolar({ tipo: 'teste', titulo: 'Resultado', det: r.det, expr, total: r.total });
  },
  rolarAtaque(at) {
    const per = at.pericia || 'luta', st = this.a.pericias[per] || { attr: 'for' };
    const t = Dados.teste(this.a.attrs[st.attr], bonusPericia(this.a, per) + num(at.atkBonus));
    const crit = t.dado >= (num(at.critico) || 20);
    const bonusDano = (at.attrDano ? num(this.a.attrs[at.attrDano]) : 0) + num(at.danoBonus);
    let danoBase = at.dano, sorteio = '';
    if (Array.isArray(at.danoTabela) && at.danoTabela.length) { const r = 1 + Math.floor(Math.random() * at.danoTabela.length); danoBase = at.danoTabela[r - 1]; sorteio = `1d${at.danoTabela.length}=${r} → ${danoBase} | `; }
    const d = Dados.dano(danoBase, at.mult, crit, bonusDano);
    let tot = d.total, extraTxt = '';
    (at.extras || []).forEach(e => { const x = Dados.dano(e.dano, e.mult ? at.mult : 1, crit, 0); tot += x.total; extraTxt += ` + ${x.det} ${e.tipo || ''}`; });
    const nomeP = (PERICIAS.find(x => x.id === per) || {}).nome || per;
    this.rolar({ tipo: 'ataque', titulo: at.nome, critico: crit,
      ataque: { total: t.total, tip: `${nomeP} (${st.attr.toUpperCase()}) = ${t.det}` },
      dano: { total: tot, tip: `${sorteio}(${danoBase}${at.tipoDano ? ' - ' + at.tipoDano : ''}) | ${txtCritico(at)} = ${d.det}${extraTxt}${crit ? ' CRÍTICO' : ''}` } });
  },

  render() {
    const a = this.a, r = this.root;
    r.innerHTML = `<div class="ficha" data-sec="${this.secao}"${a.corFicha ? ` style="--roxo:${esc(a.corFicha)}"` : ''}${corClara(a.corFicha) ? ' data-clara' : ''}>
      <div class="ficha-topo">
        <button class="ficha-foto" data-act="foto">${a.foto ? `<img src="${esc(a.foto)}">` : `<div class="avatar-vazio" style="width:100%;height:100%">+</div>`}</button>
        <div class="info-cols">
          <div class="info-line"><h3>PERSONAGEM</h3><input class="sheet-input" data-k="nome" value="${esc(a.nome)}"></div>
          <div class="info-line"><h3>JOGADOR</h3><input class="sheet-input" data-k="jogador" value="${esc(a.jogador)}"></div>
          <div class="info-line"><h3>ORIGEM</h3><input class="sheet-input" data-k="origem" value="${esc(a.origem)}"></div>
          <div class="info-line"><h3>CLASSE</h3><input class="sheet-input" data-k="classe" value="${esc(a.classe)}"></div>
        </div>
      </div>
      <div class="ficha-tools">
        <button class="log-btn" data-act="log" title="Rolagens">${IC.log}</button>
        ${a.campanhaId ? `<a class="camp-link" href="#/campanha/${a.campanhaId}">Campanha: <b>${esc(a.campanhaNome || 'Ver')}</b></a>` : '<span class="camp-link">Sem campanha</span>'}
        <span class="esp"></span>
        <button class="btn-person" data-act="skins">Personalização</button>
        <button class="icon-btn destacar" data-act="pip" title="Destacar ficha: abre numa janela flutuante, por cima do mapa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 7h-8v6h8V7zm2-4H3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 16H3V5h18v14z"/></svg></button><button class="icon-btn" data-act="mapa" title="Mapa da campanha">${IC.mapa}</button><button class="icon-btn" data-act="calc" title="Calculadora">${IC.calc}</button><button class="icon-btn" data-act="mecanicas" title="Mecânicas úteis">${IC.livro}</button>
        <button class="icon-btn" data-act="share" title="Compartilhar">${IC.share}</button>
        <button class="icon-btn" data-act="config" title="Configurações">${IC.gear}</button>
      </div>
      <div class="col-stats"></div>
      <div class="col-pericias"></div>
      <div class="col-tabs"></div>
    </div>
    <div class="mob-fabs"><button class="fab fab-log" data-act="log" aria-label="Resultados">${IC.log}</button><button class="fab fab-sec" data-act="secoes" aria-label="Seções da ficha">${IC.grade}</button></div>`;
    this.renderStats(); this.renderPericias(); this.renderAba();
    $$('[data-k]', r).forEach(i => i.oninput = () => { a[i.dataset.k] = i.value; this.salvar(); });
    const io = $('[data-k="origem"]', r); if (io) { let bOrig = bonusMaximos(a, passoDoAgente(a)); io.onfocus = () => { bOrig = bonusMaximos(a, passoDoAgente(a)); }; io.onchange = () => this.revisarBonus(bOrig); }
    $$('[data-act]', r).forEach(b => b.onclick = () => this.acao(b.dataset.act));
    this.aplicarPermissao(r);
  },
  aplicarPermissao(el) {
    if (this.podeEditar) return;
    $$('input, textarea, select', el).forEach(i => { if (!i.classList.contains('livre')) i.readOnly = i.disabled = true; });
    $$('.so-edicao', el).forEach(b => b.classList.add('hide'));
  },

  // Abre o mapa da campanha (link que o mestre colocou na página da campanha)
  abrirMapa() {
    const a = this.a;
    const modal = html => UI.modal({ titulo: 'Mapa da campanha', corpo: `<div style="font-size:14px;line-height:1.6">${html}</div>`, classe: 'pequeno' });
    if (!a.campanhaId) return modal('Este agente não está em uma campanha. Entre numa campanha (ou peça para o mestre adicionar você) para acessar o mapa da mesa.');
    if (this.mapaUrl) { const w = window.open(this.mapaUrl, '_blank', 'noopener'); if (!w) modal(`<a class="btn btn-mapa" href="${esc(this.mapaUrl)}" target="_blank" rel="noopener">${IC.mapa}Abrir o mapa</a>`); return; }
    DB.get('campaigns/' + a.campanhaId).then(c => {
      this.mapaUrl = c ? linkSeguro(c.mapa) : '';
      if (this.mapaUrl) modal(`<a class="btn btn-mapa" href="${esc(this.mapaUrl)}" target="_blank" rel="noopener">${IC.mapa}Abrir o mapa</a>`);
      else modal('O mestre ainda não colocou o link do mapa nesta campanha.');
    }).catch(() => UI.toast('Não consegui abrir a campanha.'));
  },
  async acao(act) {
    const a = this.a;
    if (act === 'foto') { if (!this.podeEditar) return; const img = await UI.escolherImagem(300); if (img) { a.foto = img; this.salvar(); this.render(); } }
    if (act === 'share') { const url = location.href.split('#')[0] + '#/ficha/' + this.id; copiarTexto(url, 'Link da ficha copiado.'); }
    if (act === 'skins') this.modalSkins();
    if (act === 'mecanicas') Mecanicas.modal();
    if (act === 'calc') Calculadora.modal();
    if (act === 'pip') return this.destacar();
    if (act === 'mapa') this.abrirMapa();
    if (act === 'config') this.modalConfig();
    if (act === 'log') return Ficha.mobile() ? this.gavetaLog() : this.modalLog();
    if (act === 'secoes') this.navSecoes();
  },

  atualizarBarra(k) {
    const v = this.a[k]; if (!v) return;
    const p = v.m ? Math.max(0, Math.min(100, v.a / v.m * 100)) : 0;
    const fill = $(`.fill[data-fill="${k}"]`, this.root); if (fill) fill.style.width = p + '%';
    const inp = $(`input[data-bv="${k}"][data-c="a"]`, this.root); if (inp && document.activeElement !== inp) inp.value = v.a;
  },
  renderStats() {
    const a = this.a, el = $('.col-stats', this.root);
    // 3 bolinhas de morrendo marcadas: a ficha inteira fica em preto e branco
    const fi = $('.ficha', this.root); if (fi) fi.classList.toggle('morta', !!(a.pv && a.pv.a <= 0 && Array.isArray(a.morte) && a.morte.every(Boolean)));
    if (a.pv && a.pv.a < 0) { a.pv.a = 0; if (this.podeEditar) this.salvar(); }
    const barra = (k, rot, cor) => { const v = a[k], p = v.m ? Math.max(0, Math.min(100, v.a / v.m * 100)) : 0;
      // Vida zerada: "morrendo" — 3 bolinhas marcáveis e o botão Curar
      if (k === 'pv' && v.a <= 0) {
        const m = Array.isArray(a.morte) ? a.morte : [false, false, false];
        return `<div class="barra-wrap"><div class="barra-lbl">${rot}</div><div class="barra morrendo${m.every(Boolean) ? ' morto' : ''}"><div class="cont">
          <div class="morte-bolas">${[0, 1, 2].map(i => `<button class="mb ${m[i] ? 'on' : ''}" data-morte="${i}" title="Rodada ${i + 1} morrendo"></button>`).join('')}</div>
          <button class="curar so-edicao-livre" data-act2="curar">CURAR</button>
          <div class="vals"><span class="l">0</span> / <input class="r" type="number" data-bv="pv" data-c="m" value="${v.m}"></div></div></div></div>`;
      }
      return `<div class="barra-wrap"><div class="barra-lbl">${rot}</div><div class="barra"><div class="fill" data-fill="${k}" style="width:${p}%;background:${cor}"></div><div class="cont">
        <div class="bts so-edicao-livre"><button data-bar="${k}" data-d="-5">«</button><button data-bar="${k}" data-d="-1">‹</button></div>
        <div class="vals"><input class="l" type="number" data-bv="${k}" data-c="a" value="${v.a}"> / <input class="r" type="number" data-bv="${k}" data-c="m" value="${v.m}"></div>
        <div class="bts"><button data-bar="${k}" data-d="1">›</button><button data-bar="${k}" data-d="5">»</button></div></div></div></div>`; };
    migrarSah(a);
    const cl = a.config.classeCalc || a.classeBase, sobr = cl === 'Sobrevivente', sem = semSan(a);
    const caixaNivel = sobr ? `<div class="nivel-wrap"><h4>ESTÁGIO</h4><div class="dd"><button class="box" data-act2="estagio" style="min-width:42px">${a.estagio}</button></div></div>`
      : a.config.sahNivel ? `<div class="nivel-wrap"><h4>NÍVEL</h4><div class="dd"><button class="box" data-act2="nivel" style="min-width:42px">${a.nivel}</button></div></div>` : '';
    // Redesenhar sem "pular" a tela: reaproveita as imagens já carregadas, segura a altura e a rolagem
    const imgs = $$('img', el), rolagem = window.scrollY, alt = el.offsetHeight;
    if (alt) el.style.minHeight = alt + 'px';
    el.innerHTML = `
      ${pentagrama(a.attrs, this.editAttr, `<button class="icon-btn attr-edit-btn so-edicao" data-act2="editattr">${IC.lapis}</button>`)}
      <button class="sah ${a.config.sahNivel || sem ? 'on' : ''}" data-act2="sah" title="Regras opcionais de Sobrevivendo ao Horror"><img src="${IMG_BANNER_SAH}" alt="Sobrevivendo ao Horror"></button>
      <div class="info-row1">
        ${caixaNivel}
        <div class="nivel-wrap nex-wrap"><h4>NEX</h4><div class="dd"><button class="box nex-btn" data-act2="nex">${num(a.nex)}%</button></div></div>
        <div class="box-lbl"><div class="box"><input type="number" data-n="peTurno" value="${a.peTurno}"></div><h4>${sem ? 'PD' : 'PE'} / TURNO</h4></div>
        <div class="desl"><div class="box"><input type="number" data-n="desl.m" value="${a.desl.m}"> m / <input type="number" data-n="desl.q" value="${a.desl.q}"> q</div><h4>DESLOCAMENTO</h4></div>
      </div>
      ${barra('pv', 'VIDA', 'var(--vida)')}
      ${sem ? barra('det', 'DETERMINAÇÃO', 'var(--det)') : barra('san', 'SANIDADE', 'var(--san)') + barra('pe', 'ESFORÇO', 'var(--pe)')}
      <div class="def-row">
        <div class="escudo">${IC.escudo}<input class="def-in ${manual(a.defManual) ? 'manual' : ''}" type="number" data-man="defManual" value="${defesaTotal(a)}" title="Digite para trocar o valor; apague para voltar ao cálculo automático"></div>
        <div class="def-txt"><h3>DEFESA</h3><div class="f">= 10 + AGI + <div class="di"><input class="sheet-input" type="number" data-n="defEquip" value="${a.defEquip}"><small>Equip.</small></div> + <div class="di"><input class="sheet-input" type="number" data-n="defOutros" value="${a.defOutros}"><small>Outros.</small></div></div></div>
        <div class="outras-def"><div><label>BLOQUEIO</label><input class="sheet-input ${manual(a.bloqManual) ? 'manual' : ''}" type="number" data-man="bloqManual" value="${bloqueioTotal(a)}" title="Apague para voltar ao cálculo automático"></div><div><label>ESQUIVA</label><input class="sheet-input ${manual(a.esqManual) ? 'manual' : ''}" type="number" data-man="esqManual" value="${esquivaTotal(a)}" title="Apague para voltar ao cálculo automático"></div></div>
      </div>
      <div class="info-line caixa-line"><h3>PROTEÇÃO</h3><div class="caixa-wrap"><textarea class="sheet-input caixa-info" rows="1" data-t="protecao">${esc(a.protecao)}</textarea><button class="caixa-grip" title="Aumentar / diminuir" aria-label="Aumentar ou diminuir a caixa"></button></div></div>
      <div class="info-line caixa-line"><h3>RESISTÊNCIAS</h3><div class="caixa-wrap"><textarea class="sheet-input caixa-info" rows="1" data-t="resistencias">${esc(a.resistencias)}</textarea><button class="caixa-grip" title="Aumentar / diminuir" aria-label="Aumentar ou diminuir a caixa"></button></div></div>
      <div class="info-line caixa-line"><h3>PROFICIÊNCIAS</h3><div class="caixa-wrap"><textarea class="sheet-input caixa-info" rows="1" data-t="proficiencias">${esc(a.proficiencias)}</textarea><button class="caixa-grip" title="Aumentar / diminuir" aria-label="Aumentar ou diminuir a caixa"></button></div></div>`;

    $$('img', el).forEach(n => { const i = imgs.findIndex(v => v.getAttribute('src') === n.getAttribute('src') && v.className === n.className); if (i >= 0) n.replaceWith(imgs.splice(i, 1)[0]); });
    requestAnimationFrame(() => requestAnimationFrame(() => { el.style.minHeight = ''; }));
    $$('[data-attr]', el).forEach(b => {
      b.onclick = () => { if (this.editAttr) this.mudarAttr(b.dataset.attr, 1); else this.rolarAtributo(b.dataset.attr); };
      b.oncontextmenu = e => { if (this.editAttr) { e.preventDefault(); this.mudarAttr(b.dataset.attr, -1); } };
    });
    $$('[data-ai]', el).forEach(i => { i.onfocus = () => i.select(); i.onchange = () => { const k = i.dataset.ai; a.attrs[k] = Math.max(0, Math.min(9, num(i.value))); aplicarMaximos(a); this.salvar(); this.renderStats(); this.renderPericias(); }; });
    $$('[data-act2]', el).forEach(b => b.onclick = e => { e.stopPropagation();
      const k = b.dataset.act2;
      if (k === 'editattr') { this.editAttr = !this.editAttr; this.renderStats(); }
      if (k === 'sah') this.modalSah();
      if (k === 'nivel' && this.podeEditar) UI.dropdown(b, Array.from({ length: 21 }, (_, i) => String(i)), v => { a.nivel = +v; aplicarMaximos(a); this.salvar(); this.renderStats(); });
      if (k === 'nex' && this.podeEditar) {
        const comum = ['Mundano', 'Sobrevivente'].includes(a.config.classeCalc || a.classeBase) || a.config.sahNivel;
        UI.dropdown(b, [...(comum || num(a.nex) === 0 ? [0] : []), ...NEX_VALORES].map(v => v + '%'), v => { a.nex = num(v.replace('%', '')); aplicarMaximos(a); this.salvar(); this.renderStats(); }, false, 'lista-nex');
      }
      if (k === 'estagio' && this.podeEditar) UI.dropdown(b, ['1', '2', '3', '4', '5'], v => { a.estagio = +v; aplicarMaximos(a); this.salvar(); this.renderStats(); });
    });
    // Vida não fica negativa; ao zerar entra em "morrendo", ao subir de 0 sai
    const trocouMorte = (k, antes) => k === 'pv' && ((antes <= 0) !== (a.pv.a <= 0));
    const saiuMorte = () => { if (a.pv.a > 0 && a.morte && a.morte.some(Boolean)) a.morte = [false, false, false]; };
    $$('[data-bar]', el).forEach(b => b.onclick = () => { if (!this.podeEditar) return; const k = b.dataset.bar, v = a[k], antes = v.a; v.a = Math.max(k === 'pv' ? 0 : -99, v.a + +b.dataset.d); if (k === 'pv') saiuMorte(); this.salvar(); if (trocouMorte(k, antes)) this.renderStats(); else this.atualizarBarra(k); });
    $$('[data-bv]', el).forEach(i => i.onchange = () => { const k = i.dataset.bv, antes = a[k].a; a[k][i.dataset.c] = num(i.value); if (k === 'pv') { a.pv.a = Math.max(0, a.pv.a); saiuMorte(); } this.salvar(); if (trocouMorte(k, antes)) this.renderStats(); else this.atualizarBarra(k); });
    $$('[data-morte]', el).forEach(b => b.onclick = () => { if (!this.podeEditar) return; const m = Array.isArray(a.morte) ? a.morte.slice() : [false, false, false]; m[+b.dataset.morte] = !m[+b.dataset.morte]; a.morte = m; this.salvar(); this.renderStats(); });
    const cu = $('[data-act2="curar"]', el); if (cu) cu.onclick = () => { if (!this.podeEditar) return; a.pv.a = Math.min(a.pv.m, 1); a.morte = [false, false, false]; this.salvar(); this.renderStats(); UI.toast('Saiu de morrendo: 1 PV.'); };
    $$('[data-n]', el).forEach(i => i.onchange = () => {
      const k = i.dataset.n;
      if (k === 'nex') { a.nex = num(i.value.replace('%', '')); aplicarMaximos(a); }
      else if (k.startsWith('desl.')) a.desl[k.split('.')[1]] = num(i.value);
      else a[k] = num(i.value);
      this.salvar(); this.renderStats();
    });
    $$('[data-t]', el).forEach(i => i.oninput = () => { a[i.dataset.t] = i.value; this.salvar(); });
    // Caixas de texto (Proteção, Resistências, Proficiências): crescem com o texto e podem ser aumentadas
    $$('.caixa-info', el).forEach(t => {
      const k = t.dataset.t, g = t.nextElementSibling;
      const minH = () => parseFloat(getComputedStyle(t).minHeight) || 28;
      const caber = () => { t.style.height = 'auto'; return t.scrollHeight + 2; };
      // a.caixas[campo] = altura escolhida pela pessoa; sem valor = acompanha o texto
      const ajustar = () => {
        if (!t.offsetParent) return;
        const man = (a.caixas || {})[k], cabe = caber();
        if (man) { const h = Math.max(minH(), man); t.style.height = h + 'px'; t.style.overflowY = cabe > h + 1 ? 'auto' : 'hidden'; }
        else { t.style.height = Math.max(minH(), cabe) + 'px'; t.style.overflowY = 'hidden'; }
        t.classList.toggle('aberta', !!man);
      };
      const guardar = h => { a.caixas = Object.assign({}, a.caixas); if (h) a.caixas[k] = Math.round(h); else delete a.caixas[k]; this.salvar(); ajustar(); };
      t.addEventListener('input', ajustar); ajustar(); requestAnimationFrame(ajustar);
      if (window.IntersectionObserver) new IntersectionObserver(en => { if (en[0].isIntersecting && !t.dataset.medida) { t.dataset.medida = 1; ajustar(); } }, { rootMargin: '100000px 0px' }).observe(t);
      // tocar no cantinho: se está aberta, fecha para uma linha; se está fechada, abre
      // arrastar o cantinho: aumenta ou diminui (celular e computador)
      g.onclick = e => e.preventDefault();
      g.onpointerdown = e => {
        e.preventDefault(); try { g.setPointerCapture(e.pointerId); } catch (_) {}
        const y0 = e.clientY, h0 = t.offsetHeight, esc0 = (t.getBoundingClientRect().height / h0) || 1; let moveu = false, h = h0;
        const mv = ev => { ev.preventDefault(); const d = (ev.clientY - y0) / esc0; if (Math.abs(d) > 4) moveu = true; if (moveu) { h = Math.max(minH(), h0 + d); t.style.height = h + 'px'; t.style.overflowY = 'auto'; } };
        const up = () => {
          g.removeEventListener('pointermove', mv); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up);
          if (moveu) guardar(h);
          else if (t.offsetHeight > minH() + 4) guardar(minH());
          else { const c = caber(); guardar(Math.max(c, 110)); }
        };
        g.addEventListener('pointermove', mv); g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
      };
    });
    if (alt && window.scrollY !== rolagem) window.scrollTo(0, rolagem);
    // valor digitado substitui o automático; campo vazio volta ao cálculo
    $$('[data-man]', el).forEach(i => i.onchange = () => { a[i.dataset.man] = i.value.trim() === '' ? null : num(i.value); this.salvar(); this.renderStats(); });
    this.aplicarPermissao(el);
  },
  modalSah() {
    const a = this.a; migrarSah(a);
    const opcoes = [
      ['sahNivel', 'NEX & Experiência', 'Substitui a opção de NEX pela opção de Nível e NEX separados',
        'O nível de experiência passa a medir o quanto o agente sabe de coisas da Realidade (combate, estudo, técnicas) e substitui o NEX nos benefícios por NEX, nos pré-requisitos de habilidades de classe (menos poderes paranormais) e nos efeitos de origens e habilidades que dependem de NEX — 1 nível equivale a 5% de NEX. Todo personagem começa no nível 1 e sobe um nível a cada missão concluída. O NEX passa a medir só a exposição ao Outro Lado: começa em 0% e aumenta com contato moderado (+1%), profundo (+2%, criaturas até VD 300) e total (+5%, acima de VD 300 ou Membrana arruinada), além de +1% por círculo de cada ritual aprendido, até o limite de 99%. Ele continua valendo para afinidade, poderes paranormais e imunidade à Presença Perturbadora. Transcender deixa de ser poder de classe e passa a ser recebido ao atingir certos valores de NEX.'],
      ['sahSemSan', 'Jogando sem Sanidade', 'Substitui as barras de Sanidade e Esforço pela barra de Determinação',
        'Sanidade e Pontos de Esforço viram uma coisa só: Pontos de Determinação (PD). Combatente começa com 6 + PRE (e +3 + PRE a cada NEX), Especialista com 8 + PRE (+4 + PRE), Ocultista com 10 + PRE (+5 + PRE) e Sobrevivente com 4 + PRE (+2 por estágio). Tudo que custaria PE passa a custar PD, e dano mental ou perda de Sanidade sai dos PD. Dormir recupera só PV; relaxar recupera PD; um prato favorito dá 2 PD temporários. Todo dano mental de criaturas cai um passo por dado e tem os dados divididos pela metade (9d8 vira 5d6). O personagem fica perturbado quando, após dano mental, tem menos da metade dos PD, e enlouquecendo quando sofre dano mental maior que os PD atuais — gastar PD para pagar custos não causa isso.'],
    ];
    const corpo = document.createElement('div');
    const desenhar = () => {
      corpo.innerHTML = opcoes.map(([k, t, sub, txt]) => `<div class="sah-op"><h3>${t}</h3><small>${sub}</small>
        <div class="seg"><button data-k="${k}" data-v="0" class="${a.config[k] ? '' : 'on'}">DESLIGADO</button><button data-k="${k}" data-v="1" class="${a.config[k] ? 'on' : ''}">LIGADO</button></div>
        <details><summary>Como funciona</summary><p>${txt}</p></details></div>`).join('');
      $$('[data-k]', corpo).forEach(b => b.onclick = () => {
        if (!this.podeEditar) return UI.toast('Você não pode editar esta ficha.');
        a.config[b.dataset.k] = b.dataset.v === '1'; a.sah = !!a.config.sahSemSan;
        if (b.dataset.k === 'sahNivel' && a.config.sahNivel && !a.nivel) a.nivel = Math.max(1, Math.floor((Number(a.nex) || 0) / 5));
        aplicarMaximos(a, b.dataset.k === 'sahSemSan'); this.salvar(); this.renderStats(); desenhar();
      });
    };
    desenhar();
    UI.modal({ titulo: 'Regras opcionais - Sobrevivendo ao Horror', corpo, classe: 'medio' });
  },

  mudarAttr(k, d) { const a = this.a; a.attrs[k] = Math.max(0, Math.min(9, num(a.attrs[k]) + d)); aplicarMaximos(a); this.salvar(); this.renderStats(); this.renderPericias(); if (this.aba === 'INVENTÁRIO' || this.aba === 'RITUAIS') this.renderAba(); },

  renderPericias() {
    const a = this.a, el = $('.col-pericias', this.root);
    const linhas = PERICIAS.map((p, idx) => {
      const st = a.pericias[p.id] || (a.pericias[p.id] = { attr: p.attr, treino: 0, outros: 0 });
      const cor = corTreino(st.treino), cima = idx > 18;
      return `<tr style="--cor:${cor}"><td><button class="pr-roll" data-roll="${p.id}">${d20(cor === '#fff' ? '#ddd' : cor)}</button></td>
        <td class="l"><button class="pr-nome" data-desc="${p.id}">${p.nome}${p.treinada ? '*' : ''}${p.carga ? '+' : ''}</button></td>
        <td><div class="dd">( <button class="dd-btn" data-pa="${p.id}" data-cima="${cima ? 1 : ''}">${st.attr.toUpperCase()}</button> )</div></td>
        <td>( ${bonusPericia(a, p.id)} )</td>
        <td><div class="dd"><button class="dd-btn ul" data-pt="${p.id}" data-cima="${cima ? 1 : ''}">${num(st.treino)}</button></div></td>
        <td><input class="pr-outros" type="number" data-po="${p.id}" value="${num(st.outros)}"></td></tr>`;
    }).join('');
    el.innerHTML = `<div class="pericias-tit">PERÍCIAS</div><table class="pericias"><thead><tr><th></th><th class="l">PERÍCIA</th><th>DADOS</th><th>BÔNUS</th><th>Treino</th><th>Outros</th></tr></thead><tbody>${linhas}</tbody></table><div class="pericias-nota">+ Penalidade de carga. * Somente treinada.</div>`;
    $$('[data-roll]', el).forEach(b => b.onclick = () => this.rolarPericia(b.dataset.roll));
    $$('[data-desc]', el).forEach(b => b.onclick = () => this.modalPericia(b.dataset.desc));
    $$('[data-pa]', el).forEach(b => b.onclick = e => { e.stopPropagation(); if (!this.podeEditar) return; UI.dropdown(b, ['AGI', 'FOR', 'INT', 'PRE', 'VIG'], v => { a.pericias[b.dataset.pa].attr = v.toLowerCase(); this.salvar(); this.renderPericias(); }, b.dataset.cima); });
    $$('[data-pt]', el).forEach(b => b.onclick = e => { e.stopPropagation(); if (!this.podeEditar) return; UI.dropdown(b, ['0', '5', '10', '15'], v => { a.pericias[b.dataset.pt].treino = +v; this.salvar(); this.renderPericias(); this.renderStats(); }, b.dataset.cima); });
    $$('[data-po]', el).forEach(i => i.onchange = () => { a.pericias[i.dataset.po].outros = num(i.value); this.salvar(); this.renderPericias(); this.renderStats(); });
    this.aplicarPermissao(el);
  },

  renderAba() {
    const el = $('.col-tabs', this.root), abas = ['COMBATE', 'HABILIDADES', 'RITUAIS', 'INVENTÁRIO', 'DESCRIÇÃO'];
    el.innerHTML = `<div class="tabs maius">${abas.map(x => `<button class="${x === this.aba ? 'on' : ''}">${x}</button>`).join('')}</div><div class="aba-corpo"></div>`;
    $$('.tabs button', el).forEach(b => b.onclick = () => { this.aba = b.textContent; this.renderAba(); });
    const c = $('.aba-corpo', el);
    ({ 'COMBATE': () => this.abaCombate(c), 'HABILIDADES': () => this.abaHabilidades(c), 'RITUAIS': () => this.abaRituais(c), 'INVENTÁRIO': () => this.abaInventario(c), 'DESCRIÇÃO': () => this.abaDescricao(c) })[this.aba]();
    this.aplicarPermissao(c);
  },

  filtro(c, ph, cb, botao) {
    const d = document.createElement('div'); d.className = 'filtro-row';
    d.innerHTML = `<input class="sheet-input livre" placeholder="${ph}">${botao ? `<button class="btn so-edicao">${botao}</button>` : ''}`;
    $('input', d).oninput = e => cb(normal(e.target.value)); c.appendChild(d); return d;
  },

  abaCombate(c) {
    const a = this.a; let f = '';
    this.filtro(c, 'Filtrar ataques', v => { f = v; lista(); });
    const rr = document.createElement('div'); rr.className = 'rolar-row';
    rr.innerHTML = `<input class="sheet-input livre" placeholder="Rolar dados"><button class="roll-d20">${d20()}</button>`;
    const ir = $('input', rr); const go = () => { if (ir.value.trim()) { this.rolarLivre(ir.value); } };
    ir.onkeydown = e => { if (e.key === 'Enter') go(); }; $('button', rr).onclick = go; c.appendChild(rr);
    const dir = document.createElement('div'); dir.className = 'dir'; dir.innerHTML = '<button class="btn-sec so-edicao">Novo Ataque</button>'; c.appendChild(dir);
    $('button', dir).onclick = () => this.modalAtaque();
    const box = document.createElement('div'); c.appendChild(box);
    const lista = () => {
      box.innerHTML = '';
      const ats = ataquesDoAgente(a).filter(x => !f || normal(x.nome).includes(f));
      if (!ats.length) box.innerHTML = '<div class="vazio">Nenhum ataque. Equipe uma arma no inventário ou crie um novo ataque.</div>';
      ats.forEach(at => {
        const rb = document.createElement('button'); rb.className = 'roll-d20'; rb.innerHTML = d20(); rb.onclick = e => { e.stopPropagation(); this.rolarAtaque(at); };
        const corpo = `<div class="linha"><b>Perícia:</b> ${(PERICIAS.find(p => p.id === at.pericia) || {}).nome || '-'} ${at.atkBonus ? `(${at.atkBonus > 0 ? '+' : ''}${at.atkBonus})` : ''}</div>
          ${at.tipoDano ? `<div class="linha"><b>Tipo:</b> ${esc(at.tipoDano)}</div>` : ''}${at.alcance ? `<div class="linha"><b>Alcance:</b> ${esc(at.alcance)}</div>` : ''}
          ${at.attrDano ? `<div class="linha"><b>Atributo no dano:</b> ${at.attrDano.toUpperCase()}</div>` : ''}
          ${(at.extras || []).map(e => `<div class="linha"><b>Dano extra:</b> ${esc(e.dano)} ${esc(e.tipo || '')}</div>`).join('')}
          ${at.desc ? `<div style="margin-top:6px">${at.desc}</div>` : ''}${at.doInventario ? '<div class="linha" style="color:#888;font-size:11px;margin-top:6px">Arma equipada no inventário.</div>' : ''}`;
        const arma = at.invId ? a.inventario.find(i => i.id === at.invId) : null;
        const mun = !(a.config && a.config.semContagem) && arma && arma.municao && !ehGranada(arma.municao) && pacotesMun(a, arma.municao).length ? arma.municao : '';
        const contMun = mun ? `<span class="mun-linha">${htmlContador('tot', chaveMun(mun), totalMun(a, mun), mun, this.podeEditar)}</span>` : '';
        box.appendChild(UI.acc({ titulo: at.nome, meta: `<span><b>Dano:</b> ${esc(at.danoTabela ? at.danoTabela[0] + '–' + at.danoTabela[at.danoTabela.length - 1] + ' (1d6)' : at.dano)}${(at.extras || []).map(e => ' + ' + esc(e.dano)).join('')}</span><span><b>Crítico:</b> ${txtCritico(at)}</span>${contMun}`, corpo, direita: rb,
          aoRemover: this.podeEditar ? () => { if (at.doInventario) { const it = a.inventario.find(i => i.id === at.invId); if (it) it.equipado = false; } else a.ataques = a.ataques.filter(x => x.id !== at.id); this.salvar(); this.renderAba(); } : null,
          aoEditar: this.podeEditar ? () => at.doInventario ? this.modalItem(a.inventario.find(i => i.id === at.invId)) : this.modalAtaque(at) : null }));
      });
      this.ligarMun(box);
    };
    lista();
  },

  // Botões − / + dos contadores de munição (Combate e Inventário mexem no mesmo número)
  ligarMun(box) {
    $$('.mun-cont', box).forEach(el => {
      el.addEventListener('click', e => e.stopPropagation());
      $$('[data-mun-op]', el).forEach(b => b.onclick = e => {
        e.stopPropagation(); if (!this.podeEditar) return;
        const d = +b.dataset.munOp, a = this.a;
        if (el.dataset.munModo === 'pac') { const it = a.inventario.find(i => i.id === el.dataset.munChave); if (!it) return; it.qtd = Math.max(0, qtdMun(it) + d); }
        else if (!ajustarMun(a, el.dataset.munChave, d)) return;
        this.salvar(); this.atualizarMun();
      });
    });
  },
  atualizarMun() {
    const a = this.a, r = this.root || document;
    $$('.mun-cont', r).forEach(el => {
      const v = el.dataset.munModo === 'pac' ? qtdMun(a.inventario.find(i => i.id === el.dataset.munChave) || {}) : totalMun(a, el.dataset.munChave);
      $('.mun-n', el).textContent = v + '×'; el.classList.toggle('zero', v <= 0);
    });
  },

  modalAtaque(at) {
    const novo = !at; at = clone(at || { id: DB.id(), nome: 'Novo Ataque', dano: '1d4', critico: 20, mult: 2, atkBonus: 0, tipoDano: 'Balístico', alcance: '-', pericia: 'luta', attrDano: 'for', extras: [], imagem: '', desc: '' });
    const corpo = document.createElement('div');
    const desenhar = () => {
      corpo.innerHTML = `<div class="form-grid"><div class="fld"><label>Nome*</label><input class="w240" data-f="nome" value="${esc(at.nome)}"></div></div>
        <div class="form-grid"><div class="fld"><label>Dano*</label><input class="w80" data-f="dano" value="${esc(at.dano)}"></div><div class="fld"><label>Crítico*</label><input class="w40" type="number" data-f="critico" value="${at.critico}"></div><div class="fld"><label>Multiplicador*</label><input class="w40" type="number" data-f="mult" value="${at.mult}"></div></div>
        <div class="form-grid"><div class="fld"><label>Ataque Bônus</label><input class="w80" type="number" data-f="atkBonus" value="${at.atkBonus}"></div><div class="fld"><label>Tipo de Dano</label><input class="w80" data-f="tipoDano" value="${esc(at.tipoDano)}"></div></div>
        <div class="form-grid"><div class="fld"><label>Alcance</label><input class="w80" data-f="alcance" value="${esc(at.alcance)}"></div>
          <div class="fld"><label>Perícia</label><select class="w80" data-f="pericia">${['luta', 'pontaria', 'ocultismo', 'atletismo'].map(p => `<option value="${p}" ${at.pericia === p ? 'selected' : ''}>${PERICIAS.find(x => x.id === p).nome}</option>`).join('')}</select></div>
          <div class="fld"><label>Atributo Dano</label><select class="w80" data-f="attrDano"><option value="">Nenhum</option>${ATRIBUTOS.map(x => `<option value="${x.id}" ${at.attrDano === x.id ? 'selected' : ''}>${x.nome}</option>`).join('')}</select></div></div>
        <div class="sub-titulo">Dano extra: <button class="btn add-ex">Adicionar</button></div>
        ${at.extras.map((e, i) => `<div class="row-extra"><input class="inp w80" data-ex="${i}" data-c="dano" value="${esc(e.dano)}" placeholder="1d6"><input class="inp w110" data-ex="${i}" data-c="tipo" value="${esc(e.tipo)}" placeholder="Tipo"><button class="icon-btn" data-rx="${i}">${IC.x}</button></div>`).join('')}
        <div class="fld" style="margin-top:8px"><label>Imagem</label><button class="img-pick">${at.imagem ? `<img src="${at.imagem}">` : IC.img}</button></div>
        <div class="fld" style="margin-top:8px"><label>Descrição</label><div class="rte-slot"></div></div>`;
      $$('[data-f]', corpo).forEach(i => i.oninput = i.onchange = () => { at[i.dataset.f] = i.type === 'number' ? num(i.value) : i.value; });
      $('.add-ex', corpo).onclick = () => { at.extras.push({ dano: '', tipo: '' }); desenhar(); };
      $$('[data-ex]', corpo).forEach(i => i.oninput = () => { at.extras[i.dataset.ex][i.dataset.c] = i.value; });
      $$('[data-rx]', corpo).forEach(b => b.onclick = () => { at.extras.splice(b.dataset.rx, 1); desenhar(); });
      $('.img-pick', corpo).onclick = async () => { const im = await UI.escolherImagem(240); if (im) { at.imagem = im; desenhar(); } };
      $('.rte-slot', corpo).appendChild(UI.rte(at.desc, v => at.desc = v));
    };
    desenhar();
    const m = UI.modal({ titulo: novo ? 'Novo Ataque' : 'Editar', corpo, rodape: `<button class="btn-txt cancel">Cancelar</button><button class="btn ok">${novo ? 'Adicionar' : 'Editar'}</button>` });
    $('.cancel', m.el).onclick = () => m.fechar();
    $('.ok', m.el).onclick = () => {
      if (!at.nome || !at.dano) return UI.toast('Preencha nome e dano.');
      const i = this.a.ataques.findIndex(x => x.id === at.id); if (i >= 0) this.a.ataques[i] = at; else this.a.ataques.push(at);
      this.salvar(); m.fechar(); this.renderAba();
    };
  },

  // Se adicionar/remover/editar uma habilidade muda os bônus de PV/PE/SAN, recalcula os máximos
  revisarBonus(antes) {
    const a = this.a, depois = bonusMaximos(a, passoDoAgente(a)), chave = b => [b.pv, b.pe, b.san, b.peTurno].join();
    if (chave(antes) === chave(depois)) return;
    aplicarMaximos(a); this.salvar(); this.renderStats();
    const d = ['pv', 'pe', 'san'].map(k => [k, depois[k] - antes[k]]).filter(([, v]) => v).map(([k, v]) => (v > 0 ? '+' : '') + v + ' ' + k.toUpperCase());
    if (d.length) UI.toast('Máximos atualizados: ' + d.join(', ') + '.');
  },
  abaHabilidades(c) {
    const a = this.a; let f = '';
    const fr = this.filtro(c, 'Filtrar habilidades', v => { f = v; lista(); }, 'Adicionar');
    $('.btn', fr).onclick = () => Catalogo.habilidades(h => { const bAntes = bonusMaximos(a, passoDoAgente(a)); a.habilidades.push(Object.assign({ id: DB.id() }, h, { nome: nomeHab(h.nome) })); this.salvar(); this.revisarBonus(bAntes); this.renderAba(); });
    // fichas antigas: tira o "NEX 10% - " que ficou salvo no nome
    let mudou = false; a.habilidades.forEach(h => { const n = nomeHab(h.nome); if (n !== h.nome) { h.nome = n; mudou = true; } });
    if (mudou && this.podeEditar) this.salvar();
    const dir = document.createElement('div'); dir.className = 'dir'; dir.innerHTML = '<button class="btn-sec so-edicao">Nova Habilidade</button>'; c.appendChild(dir);
    $('button', dir).onclick = () => this.modalTexto('Nova Habilidade', null, h => { const bAntes = bonusMaximos(a, passoDoAgente(a)); a.habilidades.push(h); this.salvar(); this.revisarBonus(bAntes); this.renderAba(); });
    const box = document.createElement('div'); c.appendChild(box);
    const lista = () => {
      box.innerHTML = '';
      const hs = a.habilidades.filter(h => !f || normal(h.nome).includes(f));
      if (!hs.length) box.innerHTML = '<div class="vazio">Nenhuma habilidade.</div>';
      hs.forEach(h => box.appendChild(UI.acc({ titulo: h.nome, corpo: `<div>${h.desc || ''}</div>`,
        aoRemover: this.podeEditar ? () => { const bAntes = bonusMaximos(a, passoDoAgente(a)); a.habilidades = a.habilidades.filter(x => x.id !== h.id); this.salvar(); this.revisarBonus(bAntes); this.renderAba(); } : null,
        aoEditar: this.podeEditar ? () => this.modalTexto('Editar', h, n => { const bAntes = bonusMaximos(a, passoDoAgente(a)); Object.assign(h, n); this.salvar(); this.revisarBonus(bAntes); this.renderAba(); }) : null })));
    };
    lista();
  },

  modalTexto(titulo, h, ok) {
    h = clone(h || { id: DB.id(), nome: '', desc: '' });
    const corpo = document.createElement('div');
    corpo.innerHTML = `<div class="fld"><label>Nome*</label><input class="wfull" value="${esc(h.nome)}"></div><div class="fld" style="margin-top:10px"><label>Descrição</label><div class="rte-slot"></div></div>`;
    $('input', corpo).oninput = e => h.nome = e.target.value;
    $('.rte-slot', corpo).appendChild(UI.rte(h.desc, v => h.desc = v));
    const m = UI.modal({ titulo, corpo, classe: 'medio', rodape: `<button class="btn-txt cancel">Cancelar</button><button class="btn ok">Salvar</button>` });
    $('.cancel', m.el).onclick = () => m.fechar();
    $('.ok', m.el).onclick = () => { if (!h.nome) return UI.toast('Dê um nome.'); ok(h); m.fechar(); };
  },

  abaRituais(c) {
    const a = this.a; let f = '';
    const fr = this.filtro(c, 'Filtrar rituais', v => { f = v; lista(); }, 'Adicionar');
    $('.btn', fr).onclick = () => Catalogo.rituais(r => { a.rituais.push(Object.assign({ id: DB.id() }, r)); this.salvar(); this.renderAba(); });
    const dt = 10 + num(a.peTurno) + num(a.attrs.pre);
    const d = document.createElement('div'); d.innerHTML = `<div class="dt-row">DT DE RITUAIS <div class="box" style="min-width:38px;height:28px">${dt}</div></div><div class="dir"><button class="btn-sec so-edicao">Novo Ritual</button></div>`; c.appendChild(d);
    $('.btn-sec', d).onclick = () => Catalogo.editarRitual(null, r => { a.rituais.push(r); this.salvar(); this.renderAba(); });
    const box = document.createElement('div'); c.appendChild(box);
    const lista = () => {
      box.innerHTML = '';
      // fichas importadas antes da correção: completa com o livro e salva uma vez
      if (a.rituais.map(r => [Importar.repararRitual(r), completarRitual(r)].some(Boolean)).some(Boolean) && this.podeEditar) this.salvar();
      const rs = a.rituais.filter(r => !f || normal(r.nome).includes(f));
      if (!rs.length) box.innerHTML = '<div class="vazio">Nenhum ritual.</div>';
      rs.forEach(r => {
        const pad = DANO_RITUAL[r.nome] || [];
        const vs = [['NORMAL', r.dano || pad[0] || ''], ['DISCENTE', r.danoDiscente !== undefined ? r.danoDiscente : (pad[1] || '')], ['VERDADEIRO', r.danoVerdadeiro !== undefined ? r.danoVerdadeiro : (pad[2] || '')]];
        const meta = vs.some(v => v[1]) ? `<div class="rit-rolls">${vs.map(([n, v], i) => `<div><small>${n}</small>${v ? `<span>${esc(v).replace("*", "×")}</span><button class="roll-d20 mini" data-rv="${i}">${d20()}</button>` : '<span class="nada">—</span>'}</div>`).join('')}</div>` : '';
        const el = UI.acc({ titulo: r.nome, meta, corpo: Catalogo.corpoRitual(r),
          aoRemover: this.podeEditar ? () => { a.rituais = a.rituais.filter(x => x.id !== r.id); this.salvar(); this.renderAba(); } : null,
          aoEditar: this.podeEditar ? () => Catalogo.editarRitual(r, n => { Object.assign(r, n); this.salvar(); this.renderAba(); }) : null });
        $$('[data-rv]', el).forEach(b => b.onclick = e => {
          e.stopPropagation(); const [n, v] = vs[+b.dataset.rv]; const x = Dados.expr(v);
          if (x) this.rolar({ tipo: 'teste', titulo: r.nome + (n === 'NORMAL' ? '' : ' (' + n.toLowerCase() + ')'), det: x.det, total: x.total });
          else UI.toast('Não consegui rolar "' + v + '". Use algo como 3d6+2.');
        });
        box.appendChild(el);
      });
    };
    lista();
  },

  abaInventario(c) {
    const a = this.a; let f = '';
    const fr = this.filtro(c, 'Filtrar itens', v => { f = v; lista(); }, 'Adicionar');
    $('.btn', fr).onclick = () => Catalogo.itens(it => { a.inventario.push(Object.assign({ id: DB.id(), equipado: false, melhorias: [] }, it)); this.recalcDef(); this.salvar(); this.renderAba(); });
    const cont = [0, 0, 0, 0]; let carga = 0;
    let mochila = false;
    a.inventario.forEach(i => {
      const k = ['I', 'II', 'III', 'IV'].indexOf(String(i.categoria)); if (k >= 0) cont[k]++;
      // Mochila Militar: não ocupa espaço e dá +2 de capacidade (conta como –2); só uma vale
      if (normal(i.nome) === 'mochila militar') { if (!mochila) { carga -= 2; mochila = true; } return; }
      carga += numDec(i.espacos);
    });
    const pat = PATENTES.find(p => p.nome === a.patente);
    const d = document.createElement('div');
    d.innerHTML = `<div class="inv-grid">
        <span>PONTOS DE PRESTÍGIO</span><div class="vals"><div class="box"><input type="number" data-i="pp" value="${a.pp}"></div><span style="margin-left:14px">PATENTE</span><div class="box larga"><select data-i="patente">${PATENTES.map(p => `<option ${p.nome === a.patente ? 'selected' : ''}>${p.nome}</option>`).join('')}</select></div></div>
        <span>LIMITE DE ITENS</span><div class="vals">${a.limite.map((v, k) => `<div class="box"><input type="number" data-lim="${k}" value="${v}"></div>`).join('')}</div>
        <span>NO INVENTÁRIO</span><div class="vals">${cont.map((v, k) => `<div class="box ${v > a.limite[k] ? 'over' : ''}">${v}</div>`).join('')}</div>
        <span>LIMITE DE CRÉDITO</span><div class="vals"><div class="box media"><input style="width:64px" data-i="credito" value="${esc(a.credito)}"></div><span style="margin-left:14px">CARGA MÁX.</span><div class="box ${carga > a.cargaMax ? 'over' : ''}">${fmtNum(carga)}</div><div class="box"><input type="number" data-i="cargaMax" value="${a.cargaMax}"></div></div>
      </div>
      <div class="novo-row so-edicao"><label>NOVO</label>${[['arma', 'Arma'], ['municao', 'Munição'], ['protecao', 'Proteção'], ['geral', 'Geral'], ['veneno', 'Veneno'], ['amaldicoado', 'Item Amald.']].map(([k, n]) => `<button class="btn-sec" data-novo="${k}">${n}</button>`).join('')}</div>`;
    c.appendChild(d);
    $$('[data-i]', d).forEach(i => i.onchange = () => {
      const k = i.dataset.i;
      if (k === 'patente') { a.patente = i.value; const p = PATENTES.find(x => x.nome === i.value); if (p) { a.limite = p.limite.slice(); a.credito = p.credito; } }
      else a[k] = i.type === 'number' ? num(i.value) : i.value;
      this.salvar(); this.renderAba();
    });
    $$('[data-lim]', d).forEach(i => i.onchange = () => { a.limite[i.dataset.lim] = num(i.value); this.salvar(); this.renderAba(); });
    $$('[data-novo]', d).forEach(b => b.onclick = () => this.modalItem(null, b.dataset.novo));
    const box = document.createElement('div'); c.appendChild(box);
    const lista = () => {
      box.innerHTML = '';
      const its = a.inventario.filter(i => !f || normal(i.nome).includes(f)).sort((x, y) => x.nome.localeCompare(y.nome));
      if (!its.length) box.innerHTML = '<div class="vazio">Inventário vazio.</div>';
      its.forEach(it => {
        let dir = null;
        if (it.tipoItem === 'arma' || it.tipoItem === 'protecao' || (it.tipoItem === 'amaldicoado' && it.armaAmaldicoada)) {
          dir = document.createElement('button'); dir.className = 'check-equip so-edicao-livre'; dir.title = 'Equipar'; dir.innerHTML = it.equipado ? IC.check : '';
          dir.onclick = e => { e.stopPropagation(); if (!this.podeEditar) return; it.equipado = !it.equipado; this.recalcDef(); this.salvar(); this.renderAba(); this.renderStats(); };
        }
        const meta = (it.tipoItem === 'arma' ? `<span><b>Dano:</b> ${esc(it.dano)}</span><span><b>Crítico:</b> ${txtCritico(it)}</span>` : it.tipoItem === 'veneno' ? `<span><b>Tipo:</b> ${esc(it.tipoVeneno)}</span><span><b>Fortitude:</b> DT ${esc(it.dtVeneno)}</span>` : `<span><b>Categoria:</b> ${esc(it.categoria)}</span><span><b>Espaços:</b> ${fmtNum(it.espacos)}</span>`)
;
        // Munição: contador no canto direito, na mesma linha do nome
        if (it.tipoItem === 'municao' && !ehGranada(it.nome)) {
          dir = document.createElement('span'); dir.className = 'mun-dir'; dir.title = 'Balas neste pacote';
          dir.innerHTML = htmlContador('pac', it.id, qtdMun(it), '', this.podeEditar);
        }
        // Componentes ritualísticos: contador igual, com o símbolo do elemento
        if (it.tipoItem !== 'municao' && ehComponente(it)) {
          const el = elemComponente(it);
          // Descrição antiga do catálogo (não editada pela pessoa): mostra a nova do elemento
          if (el && (!it.desc || /^Objetos necessários para conjurar rituais de/.test(it.desc))) { const g = GERAIS.find(x => x.nome === 'Componentes Ritualísticos de ' + el); if (g) it.desc = g.desc; }
          dir = document.createElement('span'); dir.className = 'mun-dir'; dir.title = 'Componentes' + (el ? ' de ' + el : '') + ' neste pacote';
          dir.innerHTML = htmlContador('pac', it.id, qtdMun(it), '', this.podeEditar, icComponente(it, this.podeEditar));
          const esc1 = $('.comp-esc', dir);   // item antigo sem elemento: toca no "?" e escolhe
          if (esc1) esc1.onclick = e => {
            e.stopPropagation(); const cp = document.createElement('div'); cp.className = 'comp-lista';
            cp.innerHTML = Object.keys(SIMB_ELEM).map(x => `<button class="btn-sec" data-e="${x}"><svg viewBox="0 0 24 24" style="fill:${COR_COMP[x]}"><path d="${SIMB_ELEM[x]}"/></svg>${x}</button>`).join('');
            const m = UI.modal({ titulo: 'Componentes de qual elemento?', corpo: cp });
            $$('[data-e]', cp).forEach(b => b.onclick = () => { it.elemComp = b.dataset.e; it.nome = it.nome.replace(/\(elemento\)/i, b.dataset.e); m.fechar(); this.salvar(); this.renderAba(); });
          };
        }
        // Contagem desligada nas configurações da ficha: some o contador (os números continuam guardados)
        if (a.config && a.config.semContagem && dir && dir.classList.contains('mun-dir')) dir = null;
        const refazer = () => { this.recalcDef(); this.salvar(); this.renderAba(); this.renderStats(); };
        const remover = () => { a.inventario = a.inventario.filter(x => x.id !== it.id); refazer(); };
        const linha = UI.acc({ titulo: it.nome, meta, corpo: Catalogo.corpoItem(it), direita: dir,
          aoRemover: this.podeEditar ? remover : null,
          aoEditar: this.podeEditar ? () => this.modalItem(it) : null });
        // X pequeno no canto: remove na hora, com "Desfazer" no aviso para o caso de toque sem querer
        if (this.podeEditar) {
          const x = document.createElement('button'); x.className = 'item-x'; x.title = 'Remover item'; x.setAttribute('aria-label', 'Remover ' + it.nome);
          x.innerHTML = '<svg viewBox="0 0 10 10"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7"/></svg>';
          x.onclick = e => {
            e.stopPropagation(); remover();
            UI.toastDesfazer('Removido: ' + it.nome, () => {
              if (!this.a || this.a.id !== a.id || this.a.inventario.some(i => i.id === it.id)) return;
              this.a.inventario.push(it); refazer();
            });
          };
          linha.classList.add('com-x'); linha.appendChild(x);
        }
        box.appendChild(linha);
      });
      this.ligarMun(box);
    };
    lista();
  },
  recalcDef() { const a = this.a; const prot = a.inventario.filter(i => i.tipoItem === 'protecao' && i.equipado); if (prot.length || a._defAuto) { a.defEquip = prot.reduce((s, i) => s + num(i.defesa) + (i.melhorias || []).filter(m => m.nome === 'Reforçada').length * 2, 0); a._defAuto = true; }
    this.preencherProtecao(); },
  // Campo PROTEÇÃO (embaixo dos atributos) mostra as proteções equipadas
  preencherProtecao() {
    const a = this.a, nomes = a.inventario.filter(i => i.tipoItem === 'protecao' && i.equipado).map(i => i.nome).join(', ');
    if (nomes) { if (a.protecao !== nomes) { a.protecao = nomes; a._protAuto = nomes; return true; } }
    else if (a._protAuto && a.protecao === a._protAuto) { a.protecao = ''; a._protAuto = ''; return true; }
    return false;
  },

  modalItem(it, tipoNovo) {
    Catalogo.editarItem(it, tipoNovo, n => {
      const a = this.a, i = a.inventario.findIndex(x => x.id === n.id);
      if (i >= 0) a.inventario[i] = n; else a.inventario.push(n);
      this.recalcDef(); this.salvar(); this.renderAba(); this.renderStats();
    });
  },

  abaDescricao(c) {
    const a = this.a;
    const campos = [['anotacoes', 'Anotações', ''], ['aparencia', 'Aparência', 'Nome, gênero, idade, descrição física...'], ['personalidade', 'Personalidade', 'Traços marcantes, opiniões, ideais...'], ['historico', 'Histórico', 'Infância, relação com a família, contato com o Paranormal, eventos bons e ruins...'], ['objetivo', 'Objetivo', 'Por que ele faz parte da Ordem? Porque luta contra o Outro Lado?']];
    const d = document.createElement('div'); d.className = 'desc-tab';
    d.innerHTML = campos.map(([k, n, ph]) => `<div class="fld"><label>${n}</label><textarea data-d="${k}" placeholder="${ph}">${esc(a.desc[k])}</textarea></div>`).join('');
    $$('[data-d]', d).forEach(t => t.oninput = () => { a.desc[t.dataset.d] = t.value; this.salvar(); });
    c.appendChild(d);
  },

  modalSkins() {
    const a = this.a, corpo = document.createElement('div'); corpo.className = 'skins-sec';
    const cores = [['Roxo', ''], ['Violeta', '#7c4dff'], ['Azul', '#3b82f6'], ['Azul céu', '#38bdf8'], ['Ciano', '#06b6d4'], ['Verde-água', '#14b8a6'], ['Verde', '#22c55e'], ['Verde-limão', '#a3e635'], ['Amarelo', '#facc15'], ['Dourado', '#d9a520'], ['Laranja', '#f97316'], ['Coral', '#ff6b5e'], ['Vermelho', '#ef4444'], ['Vinho', '#b0243f'], ['Rosa', '#ec4899'], ['Magenta', '#e026d9'], ['Marrom', '#a9714b'], ['Cinza', '#9ca3af'], ['Branco', '#e5e7eb']];
    const corAtual = a.corFicha || '';
    const corCss = (v) => v || '#B24DED';
    corpo.innerHTML = `<h3>Cor da ficha</h3><div class="cores-ficha">${cores.map(([nome, hex]) =>
      `<button class="cor-fic ${corAtual === hex ? 'on' : ''}" data-cor="${hex}" title="${nome}"><span class="cor-bola" style="background:${corCss(hex)}"></span><span>${nome}</span></button>`).join('')}</div>`
      + Object.entries(SKINS).map(([grp, lista]) => `<h3>${grp}</h3><div class="skins">${lista.map(s => {
      const sk = { nome: s[0], cor: grp === 'Elementos' ? s[1] : s[1], cor2: grp === 'Relíquias' ? s[2] : undefined, elemento: grp === 'Elementos' ? s[0] : undefined };
      return `<button class="skin ${a.skin && (({ 'Arco-íris': 'LGBTQIAPN+', Trans: 'Transgênero', Bi: 'Bissexual' })[a.skin.nome] || a.skin.nome) === s[0] ? 'on' : ''}" data-s='${esc(JSON.stringify(sk))}'>${hexSkin(sk)}<span>| ${esc(s[0])}</span></button>`; }).join('')}</div>`).join('');
    const m = UI.modal({ titulo: 'Personalização', corpo });
    $$('.cor-fic', corpo).forEach(b => b.onclick = () => {
      a.corFicha = b.dataset.cor; this.salvar();
      $$('.cor-fic', corpo).forEach(x => x.classList.remove('on')); b.classList.add('on');
      const f = $('.ficha', this.root); if (f) { if (a.corFicha) f.style.setProperty('--roxo', a.corFicha); else f.style.removeProperty('--roxo'); f.toggleAttribute('data-clara', corClara(a.corFicha)); }
    });
    $$('.skin', corpo).forEach(b => b.onclick = () => { a.skin = JSON.parse(b.dataset.s); a.skinEscolhida = true; this.salvar(); $$('.skin', corpo).forEach(x => x.classList.remove('on')); b.classList.add('on'); Rolagens.mostrar({ tipo: 'teste', titulo: 'Prévia', det: '[20]', total: 20, skin: a.skin }); });
  },

  modalConfig() {
    const a = this.a, cfg = a.config, corpo = document.createElement('div');
    let aba = 'Ficha';
    const desenhar = () => {
      corpo.innerHTML = `<div class="tabs" style="margin-bottom:18px"><button class="${aba === 'Ficha' ? 'on' : ''}">Ficha</button><button class="${aba === 'Stream' ? 'on' : ''}">Stream</button></div><div class="cc"></div>`;
      $$('.tabs button', corpo).forEach(b => b.onclick = () => { aba = b.textContent; desenhar(); });
      const cc = $('.cc', corpo);
      if (aba === 'Ficha') {
        cc.innerHTML = `<div class="fld"><label style="font-size:15px">Classe para cálculo de atributos</label><select class="w110" style="width:96px">${['Combatente', 'Especialista', 'Ocultista', 'Sobrevivente', 'Mundano'].map(x => `<option ${cfg.classeCalc === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
          <div class="fld" style="margin-top:16px"><label style="font-size:15px">Ficha privada</label><small style="font-size:10px;color:#bbb">Apenas você e o mestre da campanha poderão visualizar a ficha. A ficha ainda aparece no Escudo do Mestre para outros jogadores</small><div class="t1"></div></div>
          <div class="fld" style="margin-top:16px"><label style="font-size:15px">Permitir que o Mestre da campanha edite minha ficha</label><div class="t2"></div></div>
          <div class="fld" style="margin-top:16px"><label style="font-size:15px">Permitir que qualquer pessoa edite minha ficha</label><small style="font-size:10px;color:#bbb">Atenção: com essa opção ligada qualquer pessoa pode editar sua ficha. É recomendado deixar essa opção ligada por apenas um curto período de tempo</small><div class="t3"></div></div>
          <div class="fld" style="margin-top:16px"><label style="font-size:15px">Contagem de munição e componentes</label><small style="font-size:10px;color:#bbb">Mostra os contadores de balas e de componentes ritualísticos no inventário e no combate. Se desligar, os números ficam guardados</small><div class="t4"></div></div>
          <div style="margin-top:18px"><button class="btn-sec recalc">Recalcular PV, PE e Sanidade pela classe e NEX</button></div>`;
        $('select', cc).onchange = e => { cfg.classeCalc = e.target.value; aplicarMaximos(a); this.salvar(); this.renderStats(); if (this.aba === 'HABILIDADES') this.renderAba(); };
        $('.t1', cc).appendChild(UI.toggle(cfg.privada, v => { cfg.privada = v; this.salvar(); }));
        $('.t2', cc).appendChild(UI.toggle(cfg.mestreEdita, v => { cfg.mestreEdita = v; this.salvar(); }));
        $('.t3', cc).appendChild(UI.toggle(cfg.todosEditam, v => { cfg.todosEditam = v; this.salvar(); }));
        $('.t4', cc).appendChild(UI.toggle(!cfg.semContagem, v => { cfg.semContagem = !v; this.salvar(); this.renderAba(); }));
        $('.recalc', cc).onclick = () => { aplicarMaximos(a, true); this.salvar(); this.renderStats(); UI.toast('Valores recalculados.'); };
        if (a.owner !== DB.user.uid) $$('button, select', cc).forEach(b => { if (!b.closest('.tabs')) b.disabled = true; });
      } else {
        const url = location.href.split('#')[0] + '#/portrait/' + this.id;
        cc.innerHTML = `<p style="font-size:13px;line-height:1.6">Use este link como <b>fonte de navegador</b> no OBS para mostrar o retrato do agente com as barras de vida, sanidade e esforço atualizando em tempo real.</p>
          <div class="fld"><input class="wfull" readonly value="${esc(url)}"></div><div style="margin-top:10px;display:flex;gap:10px"><button class="btn cp">Copiar</button><a class="btn-sec" href="${esc(url)}" target="_blank" style="text-decoration:none">Abrir</a></div>`;
        $('.cp', cc).onclick = () => { copiarTexto(url, 'Link copiado.'); };
      }
    };
    desenhar();
    UI.modal({ titulo: 'Configurações', corpo, classe: 'grande' });
  },

  mobile() { return window.matchMedia('(max-width: 760px)').matches; },
  SECOES: [['info', 'INFORMAÇÕES'], ['desc', 'DESCRIÇÃO'], ['attr', 'ATRIBUTOS'], ['per', 'PERÍCIAS'], ['comb', 'COMBATE'], ['inv', 'INVENTÁRIO'], ['hab', 'HABILIDADES'], ['rit', 'RITUAIS']],
  irSecao(id) {
    this.secao = id;
    const aba = { desc: 'DESCRIÇÃO', comb: 'COMBATE', inv: 'INVENTÁRIO', hab: 'HABILIDADES', rit: 'RITUAIS' }[id];
    const f = $('.ficha', this.root); if (f) f.dataset.sec = id;
    if (aba && aba !== this.aba) { this.aba = aba; this.renderAba(); }
    window.scrollTo(0, 0);
  },
  navSecoes() {
    $$('.sec-nav').forEach(x => x.remove());
    const d = document.createElement('div'); d.className = 'sec-nav';
    d.innerHTML = `<div class="sec-grid">${this.SECOES.map(([k, n]) => `<button data-s="${k}" class="${k === this.secao ? 'on' : ''}">${n}</button>`).join('')}</div><button class="fab fab-fechar" aria-label="Fechar">${IC.x}</button>`;
    const fechar = () => d.remove();
    d.onclick = e => { if (e.target === d) fechar(); };
    $('.fab-fechar', d).onclick = fechar;
    $$('[data-s]', d).forEach(b => b.onclick = () => { fechar(); this.irSecao(b.dataset.s); });
    document.body.appendChild(d);
  },
  gavetaLog() {
    const aberto = $('.res-gaveta'); const fab = $('.fab-log');
    if (aberto) { aberto._fechar(); return; }
    const g = document.createElement('div'); g.className = 'res-gaveta';
    g.innerHTML = `<div class="rg-painel"><h3>Resultados</h3><div class="res-lista"></div></div>`;
    const corpo = $('.res-lista', g); let unsub = null;
    g._fechar = () => { unsub && unsub(); g.remove(); if (fab) fab.innerHTML = IC.log; };
    g.onclick = e => { if (e.target === g) g._fechar(); };
    if (fab) fab.innerHTML = IC.x;
    document.body.appendChild(g);
    const pintar = rs => { corpo.innerHTML = rs.length ? rs.map(r => Rolagens.card(r)).join('') : '<div class="vazio">Nenhuma rolagem ainda.</div>'; corpo.scrollTop = 1e6; };
    if (this.a.campanhaId) unsub = DB.watchQuery('campaigns/' + this.a.campanhaId + '/rolls', [], rs => pintar(rs.filter(r => !r.privado || r.uid === DB.user.uid || this.souMestre).sort((x, y) => x.t - y.t).slice(-40)));
    else pintar(this.logLocal);
  },
  modalLog() {
    const corpo = document.createElement('div'); corpo.className = 'res-lista';
    let unsub = null;
    const m = UI.modal({ titulo: 'Rolagens', corpo, classe: 'medio', aoFechar: () => unsub && unsub() });
    if (this.a.campanhaId) {
      unsub = DB.watchQuery('campaigns/' + this.a.campanhaId + '/rolls', [], rs => {
        rs = rs.filter(r => !r.privado || r.uid === DB.user.uid || this.souMestre).sort((x, y) => x.t - y.t).slice(-40);
        corpo.innerHTML = rs.length ? rs.map(r => Rolagens.card(r)).join('') : '<div class="vazio">Nenhuma rolagem na campanha ainda.</div>';
        corpo.scrollTop = 1e6;
      });
    } else corpo.innerHTML = this.logLocal.length ? this.logLocal.map(r => Rolagens.card(r)).join('') : '<div class="vazio">Nenhuma rolagem nesta sessão. Adicione o agente a uma campanha para compartilhar as rolagens.</div>';
  },
};

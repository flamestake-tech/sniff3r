// ===== Rolagens =====
const Dados = {
  d(f) { return 1 + Math.floor(Math.random() * f); },

  // Expressão livre: "2d8+3", "1d20+1d6-2", "4d6"
  expr(txt) {
    let s = String(txt || '').replace(/\s+/g, '').toLowerCase();
    // "3d10*10" ou "3d10x10": rola e multiplica o total
    const mm = s.match(/^(.+?)[*x](\d+)$/);
    if (mm) { const b = this.expr(mm[1]); return b && { total: b.total * num(mm[2]), det: '(' + b.det + ')×' + num(mm[2]) }; }
    if (!s || !/^[0-9d+\-]+$/.test(s)) return null;
    const termos = s.match(/[+\-]?[^+\-]+/g); if (!termos) return null;
    let total = 0; const det = [];
    for (let t of termos) {
      const sinal = t[0] === '-' ? -1 : 1; t = t.replace(/^[+\-]/, '');
      if (t.includes('d')) {
        let [n, f] = t.split('d'); n = n === '' ? 1 : num(n); f = num(f);
        if (!f || n > 200 || f > 1000) return null;
        const r = Array.from({ length: n }, () => this.d(f));
        total += sinal * r.reduce((a, b) => a + b, 0);
        det.push((sinal < 0 ? '-' : (det.length ? '+' : '')) + '[' + r.join(', ') + ']');
      } else { total += sinal * num(t); det.push((sinal < 0 ? '-' : '+') + num(t)); }
    }
    return { total, det: det.join('').replace(/^\+/, '') };
  },

  // Teste: qtd d20 (pega o maior); com 0 ou menos rola 2 e pega o menor
  teste(qtd, bonus) {
    qtd = num(qtd); const pior = qtd <= 0; const n = pior ? 2 - qtd : qtd;
    const r = Array.from({ length: Math.max(1, n) }, () => this.d(20));
    const alvo = pior ? Math.min(...r) : Math.max(...r);
    let usado = false;
    const marc = r.map(v => { if (!usado && v === alvo) { usado = true; return String(v); } return v + 'd'; });
    const b = num(bonus);
    return { total: alvo + b, dado: alvo, det: '[' + marc.join(', ') + ']' + (b ? (b > 0 ? '+' : '') + b : '') };
  },

  // Teste de ameaça escrito como "3d20+10": rola 3d20, fica com o maior e soma 10.
  // Aceita também só o bônus ("5" ou "+5" = 1d20+5) ou qualquer outra expressão.
  testeTxt(txt) {
    const s = String(txt ?? '').replace(/\s+/g, '').toLowerCase().replace(/^\+/, '');
    let m = s.match(/^(\d*)d20([+\-]\d+)?$/);
    if (m) return this.teste(m[1] === '' ? 1 : num(m[1]), num(m[2] || 0));
    // "-2d20" (atributo 0 ou negativo): rola N dados e fica com o pior
    m = s.match(/^[-\u2013](\d*)d20([+\-]\d+)?$/);
    if (m) return this.teste(2 - (m[1] === '' ? 1 : num(m[1])), num(m[2] || 0));
    if (/^[+\-]?\d+$/.test(s)) return this.teste(1, num(s));
    const e = this.expr(s); return e && Object.assign(e, { dado: 0 });
  },

  // Dano com crítico: multiplica os dados (não os bônus)
  dano(expr, mult, critou, bonusFixo) {
    const s = String(expr || '0').replace(/\s+/g, '').toLowerCase().split('/')[0];
    const termos = s.match(/[+\-]?[^+\-]+/g) || [];
    let total = 0; const res = []; const m = critou ? Math.max(1, num(mult) || 2) : 1;
    termos.forEach(t => {
      const sinal = t[0] === '-' ? -1 : 1; t = t.replace(/^[+\-]/, '');
      if (t.includes('d')) { let [n, f] = t.split('d'); n = (n === '' ? 1 : num(n)) * m; f = num(f); for (let i = 0; i < n; i++) { const v = this.d(f); res.push(v); total += sinal * v; } }
      else total += sinal * num(t);
    });
    total += num(bonusFixo);
    return { total: Math.max(0, total), det: '[' + res.join(',') + ']' + (num(bonusFixo) ? (num(bonusFixo) > 0 ? '+' : '') + num(bonusFixo) : '') };
  },
};

// Exibe e publica rolagens
const Rolagens = {
  skinPadrao: { nome: 'Esmeralda', cor: '#90ee90' },
  mostrar(r) {
    if (typeof tocarDado === 'function') tocarDado();
    const c = UI.toastBox(); const t = document.createElement('div'); t.className = 'toast-roll';
    const sk = r.skin || this.skinPadrao; t.style.setProperty('--skin', sk.cor && sk.cor.startsWith('#') ? sk.cor : '#a347ff');
    if (r.tipo === 'ataque') {
      t.innerHTML = `${hexSkin(sk)}<div><div class="tr-tit" style="margin-bottom:2px">${esc(r.titulo)}</div><div class="tr-atk">
        <div class="cel ${r.critico ? 'crit' : ''}"><b>${r.ataque.total}</b><small>ATAQUE</small><div class="tip">${esc(r.ataque.tip)}</div></div>
        <div class="cel"><b>${r.dano.total}</b><small>DANO</small><div class="tip">${esc(r.dano.tip)}</div></div></div></div>
        <button class="icon-btn x">${IC.x}</button>`;
    } else {
      t.innerHTML = `${hexSkin(sk)}<div><div class="tr-tit">${esc(r.titulo)}</div><div class="tr-det">${esc(r.det)}</div></div><div class="tr-eq">=</div><div class="tr-res">${r.total}</div><button class="icon-btn x">${IC.x}</button>`;
    }
    $('.x', t).onclick = () => t.remove();
    c.appendChild(t); setTimeout(() => t.classList.add('sai'), 4700); setTimeout(() => t.remove(), 5000);
    while (c.children.length > 4) c.firstChild.remove();
  },
  async publicar(campanhaId, r) {
    this.mostrar(r);
    if (!campanhaId) return;
    try { await DB.add('campaigns/' + campanhaId + '/rolls', Object.assign({ t: Date.now(), uid: DB.user.uid }, r)); } catch (e) { console.warn(e); }
  },
  // Card na lista de resultados do escudo
  card(r) {
    const sk = r.skin || this.skinPadrao;
    const corpo = r.tipo === 'ataque'
      ? `<div class="t"><b>${esc(r.titulo)}</b><small>${esc(r.ataque.tip)}</small><small>${esc(r.dano.tip)}</small></div><div class="ad"><div><b>${r.ataque.total}</b><small>ATAQUE</small></div><div><b>${r.dano.total}</b><small>DANO</small></div></div>`
      : `<div class="t"><b>${esc(r.titulo)}</b><small>${esc(r.det)}</small>${r.expr ? `<small>${esc(r.expr)}</small>` : ''}</div><span class="eq">=</span><span class="r">${r.total}</span>`;
    return `<div class="res-item"><div class="autor">${esc(r.autor)}${r.privado ? '<span class="res-priv">privado</span>' : ''}</div><div class="res-card" style="${r.destaque ? 'border-color:#fff' : ''}">${hexSkin(sk)}${corpo}</div><div class="res-data">${horaBR(r.t)}</div></div>`;
  },
};

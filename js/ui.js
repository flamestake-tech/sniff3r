// ===== Utilitários de interface =====
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Deixa só a formatação simples (negrito, itálico, sublinhado, listas e parágrafos). O resto do HTML sai, inclusive scripts.
const TAGS_RICO = { B: 'b', STRONG: 'b', I: 'i', EM: 'i', U: 'u', BR: 'br', P: 'p', DIV: 'div', UL: 'ul', OL: 'ol', LI: 'li', SMALL: 'small', H1: 'div', H2: 'div', H3: 'div', H4: 'div', H5: 'div', H6: 'div', TR: 'div', BLOCKQUOTE: 'div' };
function limparHtml(html) {
  const no = n => {
    if (n.nodeType === 3) return esc(n.textContent);
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE|TITLE|TEXTAREA|IFRAME|OBJECT|SVG|TEMPLATE|NOSCRIPT)$/i.test(n.tagName)) return '';
    let t = TAGS_RICO[n.tagName], h = Array.from(n.childNodes).map(no).join('');
    if (t === 'br') return '<br>';
    // Google Docs e Word marcam o negrito pelo estilo, não pela tag
    const st = n.style || {}, peso = st.fontWeight;
    if (t === 'b' && /^(normal|400)$/.test(peso)) t = '';
    if (h && t !== 'b' && /^(bold|bolder|[6-9]00)$/.test(peso)) h = `<b>${h}</b>`;
    if (h && t !== 'i' && st.fontStyle === 'italic') h = `<i>${h}</i>`;
    if (h && t !== 'u' && /underline/.test((st.textDecorationLine || '') + (st.textDecoration || '')) && n.tagName !== 'A') h = `<u>${h}</u>`;
    if (!t) return h;
    return `<${t}${n.classList.contains('autor-com') ? ' class="autor-com"' : ''}>${h}</${t}>`;
  };
  return Array.from(new DOMParser().parseFromString(String(html), 'text/html').body.childNodes).map(no).join('');
}
// Texto para mostrar: com formatação (limpa) ou, se for texto simples antigo, com as quebras de linha
function rico(s) {
  s = String(s == null ? '' : s);
  return /<\/?(b|strong|i|em|u|br|p|div|ul|ol|li|small|span|h[1-6])(\s[^>]*)?\/?>|&(amp|lt|gt|quot|nbsp|#\d+);/i.test(s) ? limparHtml(s) : esc(s).replace(/\r?\n/g, '<br>');
}
const dataBR = t => { const d = new Date(t || Date.now()); return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' }); };
const horaBR = t => { const d = new Date(t || Date.now()); return dataBR(t) + ' ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); };
const clone = o => JSON.parse(JSON.stringify(o));
// Compara dois objetos pelo conteúdo, sem ligar para a ordem dos campos
const emOrdem = o => Array.isArray(o) ? o.map(emOrdem) : o && typeof o === 'object' ? Object.fromEntries(Object.keys(o).sort().map(k => [k, emOrdem(o[k])])) : o;
const mesmosDados = (a, b) => JSON.stringify(emOrdem(a)) === JSON.stringify(emOrdem(b));
// Copia texto para a área de transferência sem quebrar quando o navegador nega a permissão
function copiarTexto(t, aviso = 'Link copiado.') {
  const reserva = () => { try { const x = document.createElement('textarea'); x.value = t; x.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(x); x.select(); const ok = document.execCommand('copy'); x.remove(); return ok; } catch (e) { return false; } };
  const fim = ok => { if (typeof UI !== 'undefined') UI.toast(ok ? aviso : 'Não consegui copiar. Link: ' + t); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(() => fim(true), () => fim(reserva()));
  else fim(reserva());
}
const num = v => { const n = parseInt(v, 10); return isNaN(n) ? 0 : n; };
// Número com casas decimais (aceita vírgula): espaços de itens como 0,5 ou 0,25
// Link externo seguro (só http/https); devolve '' se inválido
const linkSeguro = v => { let u = String(v || '').trim(); if (!u) return ''; if (!/^https?:\/\//i.test(u)) u = 'https://' + u; try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch (e) { return ''; } };
const numDec = v => { const n = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isNaN(n) ? 0 : n; };
const fmtNum = v => String(Math.round(numDec(v) * 100) / 100).replace('.', ',');

const IC = {
  perfil: '<svg viewBox="0 0 24 24"><path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z"/></svg>',
  sino: '<svg viewBox="0 0 24 24"><path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22zm7-6v-5a7 7 0 0 0-5-6.7V3.5a2 2 0 1 0-4 0v.8A7 7 0 0 0 5 11v5l-2 2v1h18v-1l-2-2z"/></svg>',
  sairp: '<svg viewBox="0 0 24 24"><path d="M10 17v-2H5V9h5V7l5 5-5 5zm2-15a9.9 9.9 0 0 1 7 2.9l-1.4 1.5A8 8 0 1 0 12 20a8 8 0 0 0 5.6-2.3L19 19.2A10 10 0 1 1 12 2z"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><path d="M3 6h18v2.2H3zm0 5h18v2.2H3zm0 5h18v2.2H3z"/></svg>',
  grade: '<svg viewBox="0 0 24 24"><path d="M4 4h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 10h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 16h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4z"/></svg>',
  busca: '<svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>',
  gear: '<svg viewBox="0 0 24 24"><path d="M19.14 12.94a7.07 7.07 0 0 0 0-1.88l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.61-.22l-2.39.96a7.03 7.03 0 0 0-1.63-.94l-.36-2.54A.5.5 0 0 0 13.9 2h-3.84a.5.5 0 0 0-.49.42l-.36 2.54c-.59.24-1.13.56-1.63.94l-2.39-.96a.5.5 0 0 0-.61.22L2.66 8.48a.5.5 0 0 0 .12.64l2.03 1.58a7.07 7.07 0 0 0 0 1.88L2.78 14.16a.5.5 0 0 0-.12.64l1.92 3.32c.13.22.39.3.61.22l2.39-.96c.5.38 1.04.7 1.63.94l.36 2.54c.05.24.25.42.49.42h3.84c.24 0 .44-.18.49-.42l.36-2.54c.59-.24 1.13-.56 1.63-.94l2.39.96c.22.08.48 0 .61-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"/></svg>',
  mapa: '<svg viewBox="0 0 24 24"><path d="M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z"/></svg>',
  calc: '<svg viewBox="0 0 24 24"><path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 2v4h10V4H7zm0 6v10h10V10H7zm1.5 1.5h2v2h-2v-2zm3.5 0h2v2h-2v-2zm3.5 0h1.5v5.5h-1.5v-5.5zM8.5 15h2v2h-2v-2zm3.5 0h2v2h-2v-2zm-3.5 3h2v1.5h-2V18zm3.5 0h2v1.5h-2V18zm3.5 0h1.5v1.5h-1.5V18z"/></svg>',
  livro: '<svg viewBox="0 0 24 24"><path d="M6 2h11a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 2v12.05c.32-.03.66-.05 1-.05h8V4H6zm0 14a1 1 0 0 0 0 2h9v-2H7c-.34 0-.68.02-1 .05V18zm2.5-11h6v1.6h-6zm0 3h6v1.6h-6z"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>',
  seta: '<svg viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"/></svg>',
  mais: '<svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11A2.99 2.99 0 1 0 15 5c0 .24.04.47.09.7L8.04 9.81A3 3 0 1 0 6 15c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65A2.92 2.92 0 1 0 18 16.08z"/></svg>',
  copia: '<svg viewBox="0 0 24 24"><path d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z"/></svg>',
  video: '<svg viewBox="0 0 24 24"><path d="M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 4v-11l-4 4z"/></svg>',
  lixo: '<svg viewBox="0 0 24 24"><path d="M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>',
  lapis: '<svg viewBox="0 0 24 24"><path d="M14.06 9.02l.92.92L5.92 19H5v-.92l9.06-9.06M17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83a1 1 0 0 0 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29zm-3.6 3.19L3 17.25V21h3.75L17.81 9.94l-3.75-3.75z"/></svg>',
  log: '<svg viewBox="0 0 24 24"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm0 14H5.17L4 17.17V4h16v12zM6 12h8v2H6zm0-3h12v2H6zm0-3h12v2H6z"/></svg>',
  img: '<svg viewBox="0 0 24 24"><path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>',
  grupo: '<svg viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>',
  sair: '<svg viewBox="0 0 24 24"><path d="M10.09 15.59 11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5a2 2 0 0 0-2 2v4h2V5h14v14H5v-4H3v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"/></svg>',
  escudo: '<svg viewBox="0 0 44 50"><path d="M22 2 L40 8 V24 C40 36 32 44 22 48 C12 44 4 36 4 24 V8 Z" fill="none" stroke="#fff" stroke-width="2.4"/></svg>',
};

function d20(cor = '#fff') {
  return `<svg viewBox="0 0 24 24"><g fill="none" stroke="${cor}" stroke-width="1.5" stroke-linejoin="round"><path d="M12 2 21 7v10l-9 5-9-5V7z" fill="${cor}" fill-opacity=".15"/><path d="M12 6.5 17 15H7z"/><path d="M12 2v4.5M21 7l-4 8M3 7l4 8M7 15l-4 2M17 15l4 2M7 15l5 7 5-7"/></g></svg>`;
}

// Hexágono do dado conforme skin
// f: faixas de cima para baixo [cor, altura relativa]; x: desenho extra por cima
const ORGULHO = {
  progresso: { f: [['#e40303'], ['#ff8c00'], ['#ffed00'], ['#008026'], ['#004dff'], ['#750787']],
    x: [['#000', 17], ['#784f17', 14], ['#5bcefa', 11], ['#f5a9b8', 8], ['#fff', 5]].map(([c, w]) => `<path d="M0 ${17 - w}L${w} 17L0 ${17 + w}z" fill="${c}"/>`).join('') },
  arco: { f: [['#e40303'], ['#ff8c00'], ['#ffed00'], ['#008026'], ['#004dff'], ['#750787']] },
  lesbica: { f: [['#d52d00'], ['#ff9a56'], ['#fff'], ['#d362a4'], ['#a30262']] },
  gay: { f: [['#078d70'], ['#26ceaa'], ['#98e8c1'], ['#fff'], ['#7bade2'], ['#5049cc'], ['#3d1a78']] },
  bi: { f: [['#d60270', 2], ['#9b4f96', 1], ['#0038a8', 2]] },
  trans: { f: [['#5bcefa'], ['#f5a9b8'], ['#fff'], ['#f5a9b8'], ['#5bcefa']] },
  queer: { f: [['#b57edc'], ['#fff'], ['#4a8123']] },
  inter: { f: [['#ffd800']], x: '<circle cx="15" cy="17" r="6.5" fill="none" stroke="#7902aa" stroke-width="2.2"/>' },
  ace: { f: [['#000'], ['#a3a3a3'], ['#fff'], ['#800080']] },
  pan: { f: [['#ff218c'], ['#ffd800'], ['#21b1ff']] },
  nb: { f: [['#fcf434'], ['#fff'], ['#9c59d1'], ['#2c2c2c']] },
  agenero: { f: [['#000'], ['#bcc4c7'], ['#fff'], ['#b7f684'], ['#fff'], ['#bcc4c7'], ['#000']] },
  aro: { f: [['#3da542'], ['#a7d379'], ['#fff'], ['#a9a9a9'], ['#000']] },
  demi: { f: [['#fff', 5], ['#6e0070', 2], ['#d2d2d2', 5]], x: '<path d="M0 3 11 17 0 31z" fill="#000"/>' },
  fluido: { f: [['#ff75a2'], ['#fff'], ['#be18d6'], ['#2c2c2c'], ['#333ebd']] },
};
function hexSkin(skin) {
  const s = skin || { nome: 'Ametista', cor: '#8a2be2' };
  let fill = s.cor || '#8a2be2', extra = '', defs = '';
  const gid = 'g' + Math.random().toString(36).slice(2, 7);
  // Bandeiras do orgulho: faixas retas recortadas no hexágono ('linear', 'trans' e 'bi' são os nomes antigos)
  const band = ORGULHO[String(s.cor || '').startsWith('orgulho:') ? s.cor.slice(8) : ({ linear: 'arco', trans: 'trans', bi: 'bi' })[s.cor]];
  if (band) {
    const tot = band.f.reduce((t, f) => t + (f[1] || 1), 0); let y = 1;
    const faixas = band.f.map(f => { const h = 32 * (f[1] || 1) / tot, r = `<rect x="0" y="${y.toFixed(2)}" width="30" height="${(h + .15).toFixed(2)}" fill="${f[0]}"/>`; y += h; return r; }).join('');
    return `<svg class="hex" viewBox="0 0 30 34"><defs><clipPath id="${gid}"><path d="M15 1 29 9v16l-14 8-14-8V9z"/></clipPath></defs><g clip-path="url(#${gid})">${faixas}${band.x || ''}</g>${band.f.some(f => f[0] === '#000') ? '<path d="M15 1 29 9v16l-14 8-14-8V9z" fill="none" stroke="#666" stroke-width=".6"/>' : ''}</svg>`;
  }
  const face = (s.nome && typeof SKIN_FACE !== 'undefined') ? SKIN_FACE[s.nome] : '';
  if (face) {
    const cid = 'c' + Math.random().toString(36).slice(2, 7);
    return `<svg class="hex" viewBox="0 0 30 34"><defs><clipPath id="${cid}"><path d="M15 1 29 9v16l-14 8-14-8V9z"/></clipPath></defs><image href="${face}" x="1" y="1" width="28" height="32" preserveAspectRatio="xMidYMid slice" clip-path="url(#${cid})"/><path d="M15 1 29 9v16l-14 8-14-8V9z" fill="none" stroke="${s.cor2 || '#fff'}" stroke-width="1.2"/></svg>`;
  }
  if (s.cor2) extra = `<circle cx="15" cy="17" r="6" fill="none" stroke="${s.cor2}" stroke-width="1.6"/><path d="M15 11v12M9 17h12" stroke="${s.cor2}" stroke-width="1.2"/>`;
  if (s.elemento) { const sym = (typeof SKIN_SYMBOL !== 'undefined') ? SKIN_SYMBOL[s.elemento] : ''; extra = sym ? `<image href="${sym}" x="6" y="7" width="18" height="20" preserveAspectRatio="xMidYMid meet"/>` : `<path d="M15 10v14M10 15h10" stroke="#fff" stroke-width="1.6" opacity=".85"/>`; }
  const stroke = (s.cor === '#111' || s.cor === '#0b0b3a') ? 'stroke="#fff" stroke-width=".8"' : '';
  return `<svg class="hex" viewBox="0 0 30 34"><defs>${defs}</defs><path d="M15 1 29 9v16l-14 8-14-8V9z" fill="${fill}" ${stroke}/>${extra}</svg>`;
}

// Símbolo genérico de elemento (desenho próprio)
function simboloElemento(el, cor) {
  if (typeof SKIN_SYMBOL !== 'undefined' && SKIN_SYMBOL[el]) return `<img class="ame-sym" src="${SKIN_SYMBOL[el]}" alt="">`;
  const c = cor || ELEM_COR[el] || '#888';
  const formas = {
    Conhecimento: `<circle cx="26" cy="26" r="14" fill="none" stroke="${c}" stroke-width="3"/><path d="M26 12v28M14 26h24" stroke="${c}" stroke-width="2"/>`,
    Energia: `<path d="M26 6 L44 40 H8 Z" fill="none" stroke="${c}" stroke-width="3"/><path d="M20 30l6-12 6 12" fill="none" stroke="${c}" stroke-width="2"/>`,
    Morte: `<circle cx="26" cy="26" r="16" fill="none" stroke="#bbb" stroke-width="3"/><circle cx="26" cy="26" r="6" fill="#bbb"/>`,
    Sangue: `<path d="M26 8c8 12 12 18 12 24a12 12 0 0 1-24 0c0-6 4-12 12-24z" fill="none" stroke="${c}" stroke-width="3"/><path d="M26 20v18M19 30h14" stroke="${c}" stroke-width="2"/>`,
    Medo: `<path d="M26 6 L46 26 L26 46 L6 26 Z" fill="none" stroke="${c}" stroke-width="3"/><circle cx="26" cy="26" r="5" fill="${c}"/>`,
  };
  return `<svg viewBox="0 0 52 52">${formas[el] || formas.Medo}</svg>`;
}

// Pentagrama de atributos (desenho próprio)
function pentagramaSVG(tam) {
  const cx = 118, cy = 118, R = 86, r = 27;
  const ang = [-90, -18, 54, 126, 198].map(a => a * Math.PI / 180);
  const pos = ang.map(a => [cx + R * Math.cos(a), cy + R * Math.sin(a)]);
  let runas = '';
  pos.forEach(([x, y], i) => {
    for (let k = 0; k < 26; k++) {
      const a = (k / 26) * Math.PI * 2, rr = r + 8 + ((k * 7 + i) % 3);
      const x1 = x + rr * Math.cos(a), y1 = y + rr * Math.sin(a), x2 = x + (rr + 3 + (k % 2) * 2) * Math.cos(a + .05), y2 = y + (rr + 3 + (k % 2) * 2) * Math.sin(a + .05);
      runas += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}"/>`;
    }
  });
  let linhas = '';
  for (let i = 0; i < 5; i++) { const [x1, y1] = pos[i], [x2, y2] = pos[(i + 1) % 5]; linhas += `<path d="M${x1} ${y1}L${x2} ${y2}"/>`; }
  const circ = pos.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#121212" stroke="#fff" stroke-width="3.4"/>`).join('');
  return `<svg class="pent" viewBox="0 0 236 236">
    <g stroke="#fff" stroke-width="3" fill="none" opacity=".95">${linhas}</g>
    <g stroke="#fff" stroke-width="1.6" fill="none" opacity=".8">${runas}</g>
    <circle cx="${cx}" cy="${cy}" r="44" fill="#fff"/>
    <path d="M${cx - 44} ${cy - 4}c8 -6 10 4 16 -2M${cx + 30} ${cy + 30}l10 6M${cx - 34} ${cy + 28}l-8 8" stroke="#fff" stroke-width="3"/>
    <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="14" fill="#121212">ATRIBUTOS</text>
    ${circ}
  </svg>`;
}
const PENT_POS = (() => { const cx = 118, cy = 118, R = 86; return [-90, -18, 54, 126, 198].map(a => [cx + R * Math.cos(a * Math.PI / 180), cy + R * Math.sin(a * Math.PI / 180)]); })();
// ordem no desenho: topo=AGI, direita=INT, baixo-dir=VIG, baixo-esq=PRE, esquerda=FOR
const PENT_ORDEM = ['agi', 'int', 'vig', 'pre', 'for'];

const UI = {
  modal({ titulo, corpo, rodape, classe = '', aoFechar, semFechar }) {
    const ov = document.createElement('div'); ov.className = 'overlay';
    ov.innerHTML = `<div class="modal ${classe}"><div class="modal-head"><h2>${titulo || ''}</h2>${semFechar ? '' : `<button class="icon-btn fechar">${IC.x}</button>`}</div><div class="modal-body"></div>${rodape ? '<div class="modal-foot"></div>' : ''}</div>`;
    const body = $('.modal-body', ov);
    if (typeof corpo === 'string') body.innerHTML = corpo; else if (corpo) body.appendChild(corpo);
    if (rodape) { const f = $('.modal-foot', ov); if (typeof rodape === 'string') f.innerHTML = rodape; else f.appendChild(rodape); }
    const fechar = () => { ov.remove(); aoFechar && aoFechar(); document.removeEventListener('keydown', k); };
    const k = e => { if (e.key === 'Escape' && document.querySelector('.overlay:last-of-type') === ov) fechar(); };
    document.addEventListener('keydown', k);
    ov.addEventListener('mousedown', e => { if (e.target === ov) fechar(); });
    const fb = $('.fechar', ov); if (fb) fb.onclick = fechar;
    document.body.appendChild(ov);
    return { el: ov, body, fechar };
  },
  confirmar(msg, txtOk = 'Confirmar', perigo) {
    return new Promise(res => {
      const m = UI.modal({ titulo: 'Confirmar', classe: 'pequeno', corpo: `<p style="font-size:14px;line-height:1.5">${msg}</p>`, rodape: `<button class="btn-txt cancel">Cancelar</button><button class="btn ${perigo ? 'btn-red' : ''} ok">${txtOk}</button>`, aoFechar: () => res(false) });
      $('.cancel', m.el).onclick = () => m.fechar();
      $('.ok', m.el).onclick = () => { m.el.remove(); res(true); };
    });
  },
  prompt(titulo, valor = '', label = '') {
    return new Promise(res => {
      const m = UI.modal({ titulo, classe: 'pequeno', corpo: `<div class="fld">${label ? `<label>${label}</label>` : ''}<input class="wfull" value="${esc(valor)}"></div>`, rodape: `<button class="btn-txt cancel">Cancelar</button><button class="btn ok">OK</button>`, aoFechar: () => res(null) });
      const i = $('input', m.el); i.focus(); i.select();
      i.onkeydown = e => { if (e.key === 'Enter') $('.ok', m.el).click(); };
      $('.cancel', m.el).onclick = () => m.fechar();
      $('.ok', m.el).onclick = () => { m.el.remove(); res(i.value); };
    });
  },
  toast(msg) {
    const c = UI.toastBox(); const t = document.createElement('div'); t.className = 'toast-msg'; t.textContent = msg; c.appendChild(t);
    setTimeout(() => t.remove(), 3200);
  },
  toastBox() { let c = $('.toasts'); if (!c) { c = document.createElement('div'); c.className = 'toasts'; document.body.appendChild(c); } return c; },
  menu(ancora, itens) {
    $$('.menu-pop').forEach(m => m.remove());
    const m = document.createElement('div'); m.className = 'menu-pop';
    itens.forEach(it => { const b = document.createElement('button'); b.className = it.cls || ''; b.innerHTML = (it.ic || '') + esc(it.txt); b.onclick = e => { e.stopPropagation(); m.remove(); it.fn(); }; m.appendChild(b); });
    document.body.appendChild(m);
    // Mede o menu no canto (largura real, sem espremer) e depois posiciona sem sair da tela
    m.style.left = '0px'; m.style.top = '0px'; m.style.whiteSpace = 'nowrap'; m.style.maxWidth = (innerWidth - 16) + 'px';
    const r = ancora.getBoundingClientRect(), w = m.offsetWidth, h = m.offsetHeight;
    let left = r.left - 4;
    if (left + w > innerWidth - 8) left = r.right - w;          // abre para a esquerda, alinhado ao botão
    left = Math.max(8, Math.min(left, innerWidth - w - 8));
    let top = r.bottom + 4;
    if (top + h > innerHeight - 8 && r.top - h - 4 > 8) top = r.top - h - 4;   // sem espaço embaixo: abre para cima
    m.style.left = (left + window.scrollX) + 'px'; m.style.top = (top + window.scrollY) + 'px';
    setTimeout(() => document.addEventListener('click', function f() { m.remove(); document.removeEventListener('click', f); }), 0);
  },
  dropdown(ancora, opcoes, aoEscolher, cima, extra = '') {
    $$('.dd-menu').forEach(m => m.remove());
    const m = document.createElement('div'); m.className = 'dd-menu' + (cima ? ' cima' : '') + (extra ? ' ' + extra : '');
    opcoes.forEach(o => { const b = document.createElement('button'); b.textContent = o; b.onclick = e => { e.stopPropagation(); m.remove(); aoEscolher(o); }; m.appendChild(b); });
    ancora.parentElement.appendChild(m);
    setTimeout(() => document.addEventListener('click', function f() { m.remove(); document.removeEventListener('click', f); }), 0);
  },
  toggle(valor, aoMudar, rotulos = ['DESLIGADO', 'LIGADO'], cls = '') {
    const d = document.createElement('div'); d.className = 'toggle ' + cls;
    const render = v => { d.innerHTML = `<button class="${!v ? 'on' : ''}">${rotulos[0]}</button><button class="${v ? 'on' : ''}">${rotulos[1]}</button>`; const [a, b] = $$('button', d); a.onclick = () => { render(false); aoMudar(false); }; b.onclick = () => { render(true); aoMudar(true); }; };
    render(!!valor); return d;
  },
  // Escolhe uma imagem do computador. Com "proporcao" (1 = quadrado, 16/9 = capa) abre o recorte antes de salvar;
  // com proporcao null, só comprime como antes.
  // Abre a galeria/arquivos. O campo precisa ficar dentro da página (invisível, mas sem display:none):
  // solto na memória, o iPhone às vezes não abre a galeria ou perde a foto escolhida.
  seletorArquivo(accept, multiple, aoEscolher) {
    $$('.arq-oculto').forEach(x => x.remove());
    const i = document.createElement('input'); i.type = 'file'; i.className = 'arq-oculto'; i.accept = accept; i.multiple = !!multiple; i.tabIndex = -1; i.setAttribute('aria-hidden', 'true');
    document.body.appendChild(i);
    i.onchange = () => { const fs = [...i.files]; i.remove(); aoEscolher(fs); };
    i.addEventListener('cancel', () => { i.remove(); aoEscolher([]); });
    i.click();
  },
  escolherImagem(max = 320, proporcao = 1) {
    return new Promise(res => {
      this.seletorArquivo('image/*', false, async fs => {
        const f = fs[0]; if (!f) return res(null);
        try { res(proporcao ? await UI.recortarImagem(f, max, proporcao) : await comprimirImagem(f, max)); }
        catch (e) { UI.toast('Não consegui ler essa imagem. Tente uma foto em JPG ou PNG, ou tire um print dela.'); res(null); }
      });
    });
  },
  recortarImagem(file, max = 320, proporcao = 1) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('imagem')); };
      img.onload = () => {
        const iw = img.naturalWidth, ih = img.naturalHeight;
        const W = Math.min(proporcao >= 1 ? 440 : 340, window.innerWidth - 70), H = Math.round(W / proporcao);
        const dpr = window.devicePixelRatio || 1;
        const corpo = document.createElement('div'); corpo.className = 'crop-wrap';
        corpo.innerHTML = `<div class="crop-stage" style="width:${W}px;height:${H}px"><canvas width="${W * dpr}" height="${H * dpr}" style="width:${W}px;height:${H}px"></canvas><div class="crop-grade"></div></div>
          <div class="crop-zoom"><span>−</span><input type="range" min="1" max="4" step="0.01" value="1"><span>+</span></div>
          <p class="crop-dica">Arraste para posicionar e use o controle (ou a rodinha do mouse) para dar zoom.</p>`;
        const rod = document.createElement('div'); rod.className = 'crop-botoes';
        rod.innerHTML = '<button class="btn-sec cancelar">Cancelar</button><button class="btn usar">Usar imagem</button>';
        let pronto = false;
        const m = UI.modal({ titulo: proporcao === 1 ? 'Recortar imagem (1:1)' : 'Recortar imagem', corpo, rodape: rod, classe: 'medio', aoFechar: () => { URL.revokeObjectURL(url); if (!pronto) { pronto = true; res(null); } } });
        const cv = $('canvas', corpo), ctx = cv.getContext('2d'), zr = $('input', corpo);
        const base = Math.max(W / iw, H / ih);
        let zoom = 1, esc = base, ox = (W - iw * esc) / 2, oy = (H - ih * esc) / 2;
        const prender = () => { ox = Math.min(0, Math.max(W - iw * esc, ox)); oy = Math.min(0, Math.max(H - ih * esc, oy)); };
        const desenhar = () => { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = '#111'; ctx.fillRect(0, 0, W, H); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(img, ox, oy, iw * esc, ih * esc); };
        const setZoom = (z, cx = W / 2, cy = H / 2) => {
          z = Math.min(4, Math.max(1, z)); const ns = base * z;
          ox = cx - (cx - ox) * ns / esc; oy = cy - (cy - oy) * ns / esc; esc = ns; zoom = z; zr.value = z; prender(); desenhar();
        };
        zr.oninput = () => setZoom(+zr.value);
        const st = $('.crop-stage', corpo); let arr = null;
        st.addEventListener('pointerdown', e => { arr = { x: e.clientX, y: e.clientY, ox, oy }; st.setPointerCapture(e.pointerId); st.classList.add('arrastando'); });
        st.addEventListener('pointermove', e => { if (!arr) return; ox = arr.ox + e.clientX - arr.x; oy = arr.oy + e.clientY - arr.y; prender(); desenhar(); });
        const solta = () => { arr = null; st.classList.remove('arrastando'); };
        st.addEventListener('pointerup', solta); st.addEventListener('pointercancel', solta);
        st.addEventListener('wheel', e => { e.preventDefault(); const r = st.getBoundingClientRect(); setZoom(zoom * (e.deltaY < 0 ? 1.1 : 1 / 1.1), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
        $('.cancelar', rod).onclick = () => m.fechar();
        $('.usar', rod).onclick = () => {
          const sw = W / esc, sh = H / esc, sx = -ox / esc, sy = -oy / esc;
          const ow = Math.max(1, Math.round(Math.min(max, sw))), oh = Math.max(1, Math.round(ow / proporcao));
          const c = document.createElement('canvas'); c.width = ow; c.height = oh;
          const cx = c.getContext('2d'); cx.fillStyle = '#111'; cx.fillRect(0, 0, ow, oh); cx.imageSmoothingQuality = 'high';
          cx.drawImage(img, sx, sy, sw, sh, 0, 0, ow, oh);
          pronto = true; res(c.toDataURL('image/jpeg', 0.85)); m.fechar();
        };
        desenhar();
      };
      img.src = url;
    });
  },
  // Editor de texto com negrito, itálico e sublinhado. Usado em toda descrição e anotação do site.
  rte(html, aoMudar, ph = '') {
    const d = document.createElement('div'); d.className = 'rte';
    d.innerHTML = `<div class="rte-bar">${[['bold', 'Negrito', 'b', 'B'], ['italic', 'Itálico', 'i', 'I'], ['underline', 'Sublinhado', 'u', 'U']].map(([c, n, t, l]) => `<button type="button" data-c="${c}" title="${n}" aria-label="${n}" aria-pressed="false"><${t}>${l}</${t}></button>`).join('')}</div><div class="rte-area" contenteditable="true" role="textbox" aria-multiline="true" data-ph="${esc(ph)}"></div>`;
    const a = $('.rte-area', d), bts = $$('.rte-bar button', d); a.innerHTML = rico(html);
    const vazio = () => a.classList.toggle('vazia', !a.textContent.trim() && !a.querySelector('li') && a.querySelectorAll('br,div,p').length < 2);
    const mudou = () => { vazio(); aoMudar && aoMudar(d.valor()); };
    // Botão aceso = o que for digitado (ou o texto marcado) está com aquela formatação
    const estado = () => { const dentro = document.activeElement === a; bts.forEach(b => { let on = false; try { on = dentro && document.queryCommandState(b.dataset.c); } catch (e) {} b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); };
    const aplicar = c => {
      // Clicou no botão antes de tocar no texto: põe o cursor no fim, senão o comando não faz nada
      if (document.activeElement !== a) { a.focus(); const s = getSelection(); s.selectAllChildren(a); s.collapseToEnd(); }
      document.execCommand('styleWithCSS', false, false); document.execCommand(c); mudou(); estado();
    };
    bts.forEach(b => { b.onmousedown = e => { e.preventDefault(); if (e.button === 0) aplicar(b.dataset.c); }; b.onclick = e => { if (e.detail === 0) aplicar(b.dataset.c); }; });
    a.oninput = () => { mudou(); estado(); };
    a.onfocus = () => document.addEventListener('selectionchange', estado);
    a.onblur = () => { document.removeEventListener('selectionchange', estado); estado(); };
    // Colar: mantém só a formatação simples (sem cor, fonte e tamanho de outros sites)
    a.onpaste = e => {
      const cd = e.clipboardData; if (!cd) return;
      const h = cd.getData('text/html'), t = cd.getData('text/plain'); if (!h && !t) return;
      e.preventDefault(); document.execCommand('insertHTML', false, h ? limparHtml(h) : esc(t).replace(/\r?\n/g, '<br>'));
    };
    vazio();
    d.valor = () => a.classList.contains('vazia') ? '' : limparHtml(a.innerHTML); return d;
  },
  // abertos + chave: guarda quais estão abertos, para continuarem assim se a lista for redesenhada
  acc({ titulo, sub, meta, corpo, direita, aberto, aoRemover, aoEditar, abertos, chave }) {
    if (abertos) aberto = abertos.has(chave);
    const d = document.createElement('div'); d.className = 'acc' + (aberto ? ' aberto' : '');
    d.innerHTML = `<div class="acc-head"><button class="seta">${IC.seta}</button><div class="acc-tit"><h3>${esc(titulo)}${sub ? `<span class="sub">${sub}</span>` : ''}</h3>${meta ? `<div class="meta">${meta}</div>` : ''}</div><div class="dir-slot"></div></div><div class="acc-body">${corpo || ''}${(aoRemover || aoEditar) ? `<div class="acc-foot"><button class="rem">${aoRemover ? 'Remover' : ''}</button><button class="edi">${aoEditar ? 'Editar' : ''}</button></div>` : ''}</div>`;
    const tg = () => { const on = d.classList.toggle('aberto'); if (abertos) abertos[on ? 'add' : 'delete'](chave); };
    $('.seta', d).onclick = tg; $('.acc-tit', d).onclick = tg; $('.acc-tit', d).style.cursor = 'pointer';
    if (direita) { const s = $('.dir-slot', d); if (typeof direita === 'string') s.innerHTML = direita; else s.appendChild(direita); }
    if (aoRemover) $('.rem', d).onclick = aoRemover;
    if (aoEditar) $('.edi', d).onclick = aoEditar;
    return d;
  },
  busca(placeholder, aoDigitar, valor = '') {
    const d = document.createElement('div'); d.className = 'busca';
    d.innerHTML = `${IC.busca}<input placeholder="${placeholder || 'Buscar'}" value="${esc(valor)}">`;
    $('input', d).oninput = e => aoDigitar(e.target.value); return d;
  },
  avatar(url, cls = '') { return url ? `<img src="${esc(url)}" class="${cls}" alt="">` : `<div class="avatar-vazio ${cls}">?</div>`; },
  // Abas de livro (navega entre o conteúdo de cada livro)
  fontes(sel, aoEscolher) {
    const d = document.createElement('div'); d.className = 'fontes';
    const extras = window.LIVROS_EXTRA || [];
    // Chave Oficial / Comunidade: cada lado do carrossel mostra só os livros dele
    const comu = extras.some(l => l.nome === sel && l.comunidade), temComu = extras.some(l => l.comunidade);
    const opts = [...(comu ? [] : [['Ordem Paranormal', 'op', IMG_LIVRO_OP], [SAH, 'fsah', IMG_LIVRO_SAH]]), ...extras.filter(l => !!l.comunidade === comu).map(l => [l.nome, l.cls, l.img])];
    const lado = c => c ? 'comu' : 'ofi';
    UI._fontesUlt = UI._fontesUlt || {}; UI._fontesUlt[lado(comu)] = sel;
    const ex = extras.find(l => l.nome === sel);
    const nota = ex ? ex.nota : sel === SAH ? 'Sobrevivendo ao Horror: suplemento de Ordem Paranormal RPG, descrito com palavras próprias.' : 'Ordem Paranormal RPG (livro de regras), descrito com palavras próprias.';
    const seta = dir => `<button class="fontes-seta ${dir}" aria-label="${dir === 'dir' ? 'Próximos livros' : 'Livros anteriores'}" hidden><svg viewBox="0 0 24 24"><path d="${dir === 'dir' ? 'M9.3 5.3a1 1 0 0 0 0 1.4L14.6 12l-5.3 5.3a1 1 0 1 0 1.4 1.4l6-6a1 1 0 0 0 0-1.4l-6-6a1 1 0 0 0-1.4 0z' : 'M14.7 5.3a1 1 0 0 1 0 1.4L9.4 12l5.3 5.3a1 1 0 1 1-1.4 1.4l-6-6a1 1 0 0 1 0-1.4l6-6a1 1 0 0 1 1.4 0z'}"/></svg></button>`;
    d.innerHTML = (temComu ? `<div class="fontes-chave" role="group" aria-label="Tipo de conteúdo"><button data-c="" class="${comu ? '' : 'on'}" aria-pressed="${!comu}">Oficial</button><button data-c="1" class="${comu ? 'on' : ''}" aria-pressed="${comu}">Comunidade</button></div>` : '') + `<div class="fontes-car">${seta('esq')}<div class="fontes-trilho">` + opts.map(([n, c, img]) => `<button class="fonte capa ${c} ${sel === n ? 'on' : ''}" data-n="${esc(n)}" title="${esc(n)}" style="background-image:url('${img}')"></button>`).join('') + `</div>${seta('dir')}</div><div class="fontes-nota">${nota} Use "Editar texto" para corrigir ou completar qualquer descrição.</div>`;
    $$('.fonte', d).forEach(f => f.onclick = () => aoEscolher(f.dataset.n));
    $$('.fontes-chave button', d).forEach(b => b.onclick = () => {
      const c = !!b.dataset.c; if (c === comu) return;
      UI._fontesScroll = 0; aoEscolher(UI._fontesUlt[lado(c)] || (c ? extras.find(l => l.comunidade).nome : 'Ordem Paranormal'));
    });
    // Carrossel: capas lado a lado, deslizando com o dedo/mouse ou pelas setas
    const tr = $('.fontes-trilho', d), esq = $('.fontes-seta.esq', d), dir = $('.fontes-seta.dir', d);
    const atualizar = () => {
      const max = tr.scrollWidth - tr.clientWidth;
      esq.hidden = tr.scrollLeft <= 4; dir.hidden = tr.scrollLeft >= max - 4;
      UI._fontesScroll = tr.scrollLeft;
    };
    const passo = () => Math.max(120, tr.clientWidth * 0.8);
    esq.onclick = e => { e.stopPropagation(); tr.scrollBy({ left: -passo(), behavior: 'smooth' }); };
    dir.onclick = e => { e.stopPropagation(); tr.scrollBy({ left: passo(), behavior: 'smooth' }); };
    tr.addEventListener('scroll', atualizar, { passive: true });
    window.addEventListener('resize', atualizar);
    // Arrastar com o mouse no computador
    let arr = null;
    tr.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; arr = { x: e.clientX, s: tr.scrollLeft, mov: false }; });
    tr.addEventListener('pointermove', e => { if (!arr) return; const dx = e.clientX - arr.x; if (Math.abs(dx) > 5) arr.mov = true; if (arr.mov) tr.scrollLeft = arr.s - dx; });
    const fim = () => { if (arr && arr.mov) { const bloq = ev => { ev.stopPropagation(); ev.preventDefault(); }; tr.addEventListener('click', bloq, { capture: true, once: true }); setTimeout(() => tr.removeEventListener('click', bloq, { capture: true }), 50); } arr = null; };
    tr.addEventListener('pointerup', fim); tr.addEventListener('pointerleave', () => { arr = null; });
    // Mantém a posição ao trocar de livro e garante que o livro escolhido apareça
    requestAnimationFrame(() => {
      tr.style.scrollBehavior = 'auto';
      if (UI._fontesScroll) tr.scrollLeft = UI._fontesScroll;
      const on = $('.fonte.on', tr);
      if (on && (on.offsetLeft < tr.scrollLeft || on.offsetLeft + on.offsetWidth > tr.scrollLeft + tr.clientWidth)) tr.scrollLeft = on.offsetLeft - 8;
      tr.style.scrollBehavior = '';
      atualizar();
    });
    return d;
  },
};
// Tira o prefixo automático de nível ("NEX 10% - ", "Nível 0 - ", "Estágio 1 - ") do nome de uma habilidade
const RE_NIVEL = /^\s*(NEX\s*\d+\s*%|N[íi]vel\s*\d+|Est[áa]gio\s*\d+)\s*[-–]\s*/i;
const nomeHab = n => String(n || '').replace(RE_NIVEL, '');
// Conteúdo não oficial (livros marcados com comunidade: true)
const daComunidade = fonte => (window.LIVROS_EXTRA || []).some(l => l.comunidade && l.nome === fonte);
const nivelHab = n => { const m = String(n || '').match(RE_NIVEL); return m ? m[1].replace(/NEX\s*/i, 'NEX ') : ''; };
const normal = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// Pentagrama de atributos usando a arte enviada (centros medidos na imagem de 720 px; raio interno ~87)
const ATTR_CIRC = { agi: [361, 154], int: [587, 313], vig: [506, 578], pre: [210, 578], for: [139, 313] };
function pentagrama(attrs, edit, extra = '') {
  const pc = v => (v / 720 * 100).toFixed(3) + '%';
  const btns = Object.entries(ATTR_CIRC).map(([k, [x, y]]) => {
    const nome = ATRIBUTOS.find(a => a.id === k).nome;
    return edit
      ? `<div class="attr-btn edit" style="left:${pc(x)};top:${pc(y)}"><input class="attr-in" data-ai="${k}" type="number" inputmode="numeric" min="0" max="9" value="${attrs[k]}" aria-label="${nome}"></div>`
      : `<button class="attr-btn" data-attr="${k}" style="left:${pc(x)};top:${pc(y)}" title="Rolar ${nome}"><span class="v">${attrs[k]}</span></button>`;
  }).join('');
  return `<div class="attr-wrap"><img class="attr-img" src="${IMG_ATRIBUTOS}" alt="Atributos" draggable="false">${btns}${extra}</div>`;
}

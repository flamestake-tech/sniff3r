// ===== Lista de agentes, criação e portrait =====
const LIMITE_AGENTES = 50, LIMITE_CAMPANHAS = 20;

function cardAgente(a, opts = {}) {
  const d = document.createElement('div'); d.className = 'card-agente' + (agenteMorto(a) ? ' morto-pb' : '');
  d.innerHTML = `${a.foto ? `<img class="ca-img" src="${esc(a.foto)}">` : ''}<div class="ca-info">
    <button class="gear">${IC.gear}</button>
    <div class="ca-nome" title="${esc(a.nome || "")}">${esc(a.nome || "[Sem nome]")}</div><div class="ca-classe">${esc(a.classe || a.classeBase || '')}</div>
    <div class="ca-data">Registrado em ${dataBR(a.criado)}</div>
    <div class="ca-acoes">${opts.semFicha ? '' : '<button class="btn">Acessar Ficha</button>'}</div></div>`;
  const bf = $('.ca-acoes .btn', d); if (bf) bf.onclick = () => location.hash = '#/ficha/' + a.id;
  const g = $('.gear', d);
  if (opts.menu) g.onclick = e => { e.stopPropagation(); UI.menu(g, opts.menu(a)); }; else g.remove();
  return d;
}

const Agentes = {
  async lista(root) {
    root.innerHTML = `<div class="wrap"><div class="designados" hidden></div><div class="lista-topo"><button class="btn-sec organizar">Organizar</button><button class="btn novo">Novo Agente</button></div><div class="aviso-cris" role="note" hidden><b>As fotos do C.R.I.S. se perderam.</b> Quando o C.R.I.S. saiu do ar, as fotos dos agentes importados de lá foram junto. O resto da ficha continua salvo. Para pôr uma foto nova, abra a ficha e toque na imagem.</div><div class="contador"></div><div class="org-aviso" hidden>Arraste os cards pela alça <b>⠿</b> ou use as setas para mudar a ordem. A ordem é salva na hora e vale em todos os seus aparelhos.</div><div class="bslot"></div><div class="cards"></div></div>`;
    let todos = null, f = '', organizando = false, ordem = [], ordemPronta = false;
    // Ordem salva no perfil do usuário (users/{uid}.ordemAgentes). Agentes novos aparecem primeiro.
    // Nada aqui espera a rede antes de montar a tela: lista e ordem chegam por "watch" e redesenham quando chegam.
    const ordenados = () => {
      const pos = new Map(ordem.map((id, i) => [id, i]));
      const novos = todos.filter(a => !pos.has(a.id)).sort((x, y) => (y.criado || 0) - (x.criado || 0));
      const conhecidos = todos.filter(a => pos.has(a.id)).sort((x, y) => pos.get(x.id) - pos.get(y.id));
      return novos.concat(conhecidos);
    };
    $('.bslot', root).appendChild(UI.busca('Buscar', v => { f = normal(v); desenhar(); }));
    const c = $('.cards', root);
    const idsNaTela = () => $$('.card-agente', c).map(el => el.dataset.id);
    // Salva a ordem automaticamente a cada mudança (não depende de clicar em Concluir)
    let tSalvar = null;
    const salvarOrdem = (avisar) => {
      clearTimeout(tSalvar);
      tSalvar = setTimeout(async () => {
        ordem = idsNaTela();
        try { await DB.set('users/' + DB.user.uid, { ordemAgentes: ordem }, true); if (avisar) UI.toast('Ordem salva.'); }
        catch (e) { UI.toast('Não consegui salvar a ordem. Verifique a conexão.'); }
      }, 350);
    };
    const mover = (el, dir) => {
      const alvo = dir < 0 ? el.previousElementSibling : el.nextElementSibling;
      if (!alvo) return;
      if (dir < 0) c.insertBefore(el, alvo); else c.insertBefore(alvo, el);
      salvarOrdem();
    };
    const desenhar = () => {
      if (!root.isConnected) return;
      if (todos === null || !ordemPronta) { $('.cards', root).innerHTML = '<div class="vazio">Carregando agentes…</div>'; return; }
      $('.contador', root).textContent = `Agentes: ${todos.length}/${LIMITE_AGENTES}`;
      // Só para quem tem agente com a foto ainda apontando para outro site (as escolhidas aqui ficam dentro da ficha)
      $('.aviso-cris', root).hidden = !todos.some(a => /^https?:/i.test(a.foto || ''));
      $('.novo', root).disabled = todos.length >= LIMITE_AGENTES;
      $('.organizar', root).textContent = organizando ? 'Concluir' : 'Organizar';
      $('.organizar', root).classList.toggle('on', organizando);
      $('.org-aviso', root).hidden = !organizando;
      $('.bslot', root).style.display = organizando ? 'none' : '';
      c.classList.toggle('organizando', organizando);
      c.innerHTML = '';
      const lista = organizando ? ordenados() : ordenados().filter(a => !f || normal(a.nome + ' ' + a.classe).includes(f));
      lista.forEach(a => {
        const card = cardAgente(a, { menu: organizando ? null : this.menuAgente.bind(this) });
        card.dataset.id = a.id;
        if (organizando) {
          const h = document.createElement('div'); h.className = 'org-ctrl';
          h.innerHTML = `<button class="org-seta" data-d="-1" title="Mover para antes">‹</button><span class="org-alca" title="Arrastar">⠿</span><button class="org-seta" data-d="1" title="Mover para depois">›</button>`;
          $$('.org-seta', h).forEach(b => b.onclick = e => { e.stopPropagation(); mover(card, +b.dataset.d); });
          card.appendChild(h);
          const btn = $('.ca-acoes', card); if (btn) btn.style.visibility = 'hidden';
        }
        c.appendChild(card);
      });
      if (!todos.length) c.innerHTML = '<div class="vazio">Nenhum agente ainda. Clique em "Novo Agente" para criar o primeiro.</div>';
    };
    // Arrastar (mouse e toque) pela alça
    let arr = null;
    c.addEventListener('pointerdown', e => {
      const alca = e.target.closest('.org-alca'); if (!alca || !organizando) return;
      const card = alca.closest('.card-agente'); e.preventDefault();
      arr = { card, id: e.pointerId }; card.classList.add('arrastando'); alca.setPointerCapture(e.pointerId);
    });
    c.addEventListener('pointermove', e => {
      if (!arr) return;
      const sob = document.elementFromPoint(e.clientX, e.clientY);
      const alvo = sob && sob.closest('.card-agente');
      if (!alvo || alvo === arr.card || alvo.parentElement !== c) return;
      const r = alvo.getBoundingClientRect();
      const depois = (e.clientY > r.top + r.height / 2 && Math.abs(e.clientY - (r.top + r.height / 2)) > r.height / 4) || (e.clientX > r.left + r.width / 2 && Math.abs(e.clientY - (r.top + r.height / 2)) <= r.height / 4);
      c.insertBefore(arr.card, depois ? alvo.nextElementSibling : alvo);
    });
    const soltar = () => { if (!arr) return; arr.card.classList.remove('arrastando'); arr = null; salvarOrdem(); };
    c.addEventListener('pointerup', soltar); c.addEventListener('pointercancel', soltar);

    $('.organizar', root).onclick = async () => {
      if (!organizando) { organizando = true; desenhar(); return; }
      ordem = idsNaTela(); organizando = false; desenhar(); salvarOrdem(true);
    };
    $('.novo', root).onclick = () => { try { sessionStorage.removeItem('s1-campNova'); } catch (e) {} location.hash = '#/agentes/novo'; };
    let enxugado = false;
    const un = DB.watchQuery('agents', [['owner', '==', DB.user.uid]], l => {
      todos = Designar.proprios(l); if (!arr) desenhar();
      // Uma vez por visita: troca imagens antigas embutidas nas fichas (símbolos de rituais etc.) pelo arquivo, deixando a lista mais leve
      if (!enxugado && typeof enxugarImagens === 'function') { enxugado = true; l.forEach(a => {
        const r = clone(a.rituais || []), at = clone(a.ataques || []), inv = clone(a.inventario || []);
        if ([enxugarImagens(r), enxugarImagens(at), enxugarImagens(inv)].some(Boolean)) DB.update('agents/' + a.id, { rituais: r, ataques: at, inventario: inv }).catch(() => {});
      }); }
    });
    // A ordem chega do perfil; se mudar em outro aparelho, a lista se atualiza sozinha
    let unU = () => {};
    const ordemOk = o => { ordemPronta = true; if (o && !organizando && !arr && o.join() !== ordem.join()) ordem = o; desenhar(); };
    try { unU = DB.watchDoc('users/' + DB.user.uid, u => ordemOk(u && Array.isArray(u.ordemAgentes) ? u.ordemAgentes : null)) || (() => {}); } catch (e) { ordemOk(null); }
    // Reforço: busca a ordem uma vez direto (caso o "watch" demore ou não avise)
    DB.get('users/' + DB.user.uid).then(u => { if (u && Array.isArray(u.ordemAgentes)) ordemOk(u.ordemAgentes); }).catch(() => {});
    setTimeout(() => { if (!ordemPronta) ordemOk(null); }, 1500);   // sem resposta do perfil: mostra mesmo assim
    // Agentes que o mestre de alguma campanha designou para mim (preciso aceitar)
    const unD = DB.watchQuery('agents', [['designadoPara', '==', DB.user.uid]], l => {
      const box = $('.designados', root); if (!box) return;
      l = l.filter(a => Designar.comCampanha(a));
      box.hidden = !l.length; box.innerHTML = l.length ? `<h3>Agentes designados para você</h3><p>O mestre da campanha preparou ${l.length > 1 ? 'estes agentes' : 'este agente'} para você. Ao aceitar, a ficha vem para cá.</p><div class="dsg-lista"></div>` : '';
      l.forEach(a => {
        const d = document.createElement('div'); d.className = 'jog-card';
        d.innerHTML = `${UI.avatar(a.foto)}<div style="flex:1;min-width:0"><b>${esc(a.nome || '[Sem nome]')}</b><div style="font-size:11px;color:#aaa">${esc([a.classe, a.origem].filter(Boolean).join(' · '))}${a.campanhaNome ? ' · campanha ' + esc(a.campanhaNome) : ''}</div></div><div class="dsg-bts"><button class="btn-sec ver">Ver ficha</button><button class="btn-sec rec">Recusar</button><button class="btn ace">Aceitar</button></div>`;
        $('.ver', d).onclick = () => location.hash = '#/ficha/' + a.id;
        $('.rec', d).onclick = () => Designar.recusar(a);
        $('.ace', d).onclick = () => Designar.aceitar(a);
        $('.dsg-lista', box).appendChild(d);
      });
    });
    App.aoSair = () => { un && un(); unU && unU(); unD && unD(); };
  },
  menuAgente(a) {
    return [
      { ic: IC.share, txt: 'Compartilhar', fn: () => { copiarTexto(location.href.split('#')[0] + '#/ficha/' + a.id, 'Link da ficha copiado.'); } },
      { ic: IC.copia, txt: 'Duplicar', fn: async () => {
        await Catalogo.carregarTextos(); if (!(await Designar.cabe(DB.user.uid))) return UI.toast('Limite de agentes atingido.');
        const c = clone(a); delete c.id; c.nome = (c.nome || 'Agente') + ' (cópia)'; c.criado = Date.now(); c.campanhaId = ''; c.campanhaNome = ''; Object.assign(c, Designar.LIMPO, { daCampanha: false, mestre: '' }); await DB.add('agents', c); } },
      { ic: IC.video, txt: 'Portrait', fn: () => window.open(location.href.split('#')[0] + '#/portrait/' + a.id, '_blank') },
      ...(Designar.comJogador(a) ? [{ ic: IC.sair, txt: 'Devolver à campanha', fn: () => Designar.devolver(a) }] : []),
      { ic: IC.lixo, txt: 'Deletar', cls: 'del', fn: async () => { if (await UI.confirmar(`Deletar <b>${esc(a.nome || 'este agente')}</b>? Isso não pode ser desfeito.`, 'Deletar', true)) await DB.del('agents/' + a.id); } },
    ];
  },

  // ---------- Criação em 4 etapas ----------
  async criar(root) {
    await Catalogo.carregarTextos();
    let cn = null; try { cn = JSON.parse(sessionStorage.getItem('s1-campNova') || 'null'); } catch (e) {}
    if (!(cn && cn.daCampanha) && !(await Designar.cabe(DB.user.uid))) { UI.toast('Limite de agentes atingido.'); location.hash = '#/agentes'; return; }
    const st = { passo: 0, attrs: { agi: 1, for: 1, int: 1, pre: 1, vig: 1 }, origem: null, classe: null, nome: '', jogador: '', desc: {} };
    const comum = () => st.classe === 'Mundano' || st.classe === 'Sobrevivente';
    const pts = () => (comum() ? 3 : 4) - Object.values(st.attrs).reduce((s, v) => s + v - 1, 0);
    const passos = ['Atributos', 'Origem', 'Classe', 'Toques Finais'];
    const desenhar = () => {
      root.innerHTML = `${cn && cn.daCampanha ? `<div class="cria-camp">Criando um <b>agente da campanha ${esc(cn.nome || '')}</b>. Ele não entra nos seus Agentes: fica na campanha até você designar para um jogador ou um jogador pedir para assumir.</div>` : ''}<div class="passos">${passos.map((p, i) => `${i ? '<span class="linha"></span>' : ''}<button class="${i === st.passo ? 'on' : ''}" data-p="${i}">${p}</button>`).join('')}</div><div class="cp"></div>`;
      $$('[data-p]', root).forEach(b => b.onclick = () => { st.passo = +b.dataset.p; desenhar(); });
      const c = $('.cp', root);
      [this.pAttr, this.pOrigem, this.pClasse, this.pToques][st.passo].call(this, c, st, pts, desenhar);
    };
    desenhar();
  },
  pAttr(c, st, pts, desenhar) {
    c.innerHTML = `<div class="cria-attr"><p>Quando você cria um personagem, todos os seus atributos começam em 1 e você recebe 4 pontos para distribuir entre eles como quiser. Você também pode reduzir um atributo para 0 para receber 1 ponto adicional. Se o personagem for uma pessoa comum (Mundano ou Sobrevivente), são só 3 pontos. O valor máximo inicial que você pode ter em cada atributo é 3.<br><br><small style="color:#aaa;font-size:13px">Digite o valor de cada atributo no círculo.</small></p>
      <div>${pentagrama(st.attrs, true)}<div class="pontos-rest">Pontos restantes: <b class="pr">${pts()}</b></div><div class="aviso-attr" style="text-align:center;color:#ff8a8a;font-size:12px;min-height:16px;margin-top:4px"></div><div style="text-align:center;margin-top:10px"><button class="btn prox">Próximo</button></div></div></div>`;
    const aviso = t => { $('.aviso-attr', c).textContent = t || ''; };
    $$('[data-ai]', c).forEach(i => {
      i.max = 3; i.onfocus = () => i.select();
      const aplicar = final => {
        const k = i.dataset.ai, antigo = st.attrs[k];
        if (i.value === '' && !final) return;
        let v = Math.max(0, Math.min(3, num(i.value)));
        if (v === 0 && Object.entries(st.attrs).some(([x, y]) => x !== k && y === 0)) { v = 1; aviso('Só um atributo pode ser reduzido a 0.'); }
        st.attrs[k] = v;
        if (pts() < 0) { st.attrs[k] = Math.max(0, v + pts()); aviso('Você não tem mais pontos para distribuir.'); }
        else if (num(i.value) > 3) aviso('O valor máximo inicial é 3.');
        else if (st.attrs[k] === v) aviso('');
        if (final || String(st.attrs[k]) !== i.value) i.value = st.attrs[k];
        $('.pr', c).textContent = pts();
        return antigo;
      };
      i.oninput = () => aplicar(false);
      i.onchange = () => aplicar(true);
      i.onkeydown = e => { if (e.key === 'Enter') { i.blur(); } };
    });
    $('.prox', c).onclick = () => { st.passo = 1; desenhar(); };
  },
  pOrigem(c, st, pts, desenhar) {
    c.innerHTML = `<div class="cria-txt"><p>O que seu personagem fazia antes de se envolver com o paranormal e ingressar na Ordem da Realidade? A origem representa como a vida pregressa influencia sua carreira de investigador. Escolha uma origem que se encaixe com o conceito de seu personagem ou escolha uma aleatoriamente.</p><p><b>Ao escolher uma origem, você recebe duas perícias treinadas e um poder da origem.</b></p><p>Cada origem apresentada a seguir é intencionalmente vaga, apenas uma ideia por onde começar. Você pode usá-la como está, para jogar rapidamente, ou colorir com quantos detalhes quiser, conforme o conceito de seu agente.</p><p style="font-size:11px;font-weight:700">Perícias concedidas serão adicionadas automaticamente. Perícias opcionais podem ser adicionadas ao agente após sua criação.</p></div><div class="cria-lista"></div>`;
    const L = $('.cria-lista', c);
    st.livroOrig = st.livroOrig || 'Ordem Paranormal';
    const fx = UI.fontes(st.livroOrig, n => { st.livroOrig = n; desenhar(); }); L.appendChild(fx);
    const bb = UI.busca('Buscar', v => { f = normal(v); lista(); }); bb.style.margin = '8px 0 22px'; L.appendChild(bb);
    const box = document.createElement('div'); L.appendChild(box); let f = '';
    const lista = () => {
      box.innerHTML = '';
      ORIGENS.filter(o => o.fonte === st.livroOrig && (!f || normal(o.nome).includes(f))).forEach((o, i) => {
        const b = document.createElement('button'); b.className = 'btn'; b.textContent = st.origem === o.nome ? 'Escolhida' : 'Escolher';
        b.onclick = e => { e.stopPropagation(); st.origem = o.nome; st.passo = 2; desenhar(); };
        const per = o.periciasTxt || o.pericias.map(p => PERICIAS.find(x => x.id === p).nome).join(' e ');
        const oo = Catalogo.aplicar('orig', o);
        const el = UI.acc({ titulo: o.nome, aberto: i === 0 && !f, corpo: `<div>${oo.desc}</div><p><span class="roxo">Perícias treinadas.</span> ${esc(per)}.</p><p><span class="roxo">${esc(o.poder)}.</span> ${Catalogo.txt('hab', o.poder, esc(o.poderDesc))}</p>`, direita: b });
        box.appendChild(Catalogo._comEditar(el, 'orig', o, lista));
      });
    };
    lista();
  },
  pClasse(c, st, pts, desenhar) {
    const acc = (t, corpo) => `<div class="acc mini"><div class="acc-head"><button class="seta">${IC.seta}</button><div class="acc-tit"><h3>${esc(nomeHab(t))}${nivelHab(t) ? `<span class="nivel-tag">${esc(nivelHab(t))}</span>` : ''}</h3></div></div><div class="acc-body">${corpo}</div></div>`;
    const card = k => {
      const I = CLASSE_INFO[k], C = CLASSES[k], min = k.toLowerCase();
      const feat = (rot, [main, sub]) => `<div class="feat"><h4>${rot}</h4><span class="main">${main}</span><div class="lin"></div><h6>A cada novo nível de exposição</h6><span class="sub">${sub}</span></div>`;
      const poderes = HABILIDADES.filter(h => h.grupo === k && h.sub === 'Poderes de ' + k && h.nome !== 'Engenhosidade' && !daComunidade(h.fonte));
      const podCom = HABILIDADES.filter(h => h.grupo === k && h.sub === 'Poderes de ' + k && daComunidade(h.fonte));
      const trilha = ([n, [d]]) => `<div class="trilha"><h3>${esc(n)}</h3><p>${esc(d)}</p>${HABILIDADES.filter(h => h.grupo === k && h.sub === n).map(h => acc(h.nome, Catalogo.txt('hab', h.nome, h.desc))).join('')}</div>`;
      const tri = Object.entries(I.trilhas), triCom = tri.filter(([, t]) => daComunidade(t[2]));
      const grau = { Combatente: '2 + Int', Especialista: '5 + Int', Ocultista: '3 + Int' }[k];
      const extras = [['Aumento de Atributo', HABS_CLASSE_EXTRA['Aumento de Atributo']], ['Grau de Treinamento', HABS_CLASSE_EXTRA['Grau de Treinamento'](grau)],
        ...(k === 'Especialista' ? [['Engenhosidade', HABILIDADES.find(h => h.nome === 'Engenhosidade').desc.replace('Habilidade de classe. ', '')]] : []), ['Versatilidade', HABS_CLASSE_EXTRA.Versatilidade(min)]];
      return `<div class="classe-card"><h2>${k}</h2><div class="txt">
        <p class="curta">${esc(I.curta)}</p>${I.desc.map(p => `<p>${esc(p)}</p>`).join('')}<p><span class="roxo">${k}s Famosos:</span> ${esc(I.famosos)}</p>
        <div class="cb-black"><h3>CARACTERÍSTICAS</h3>${feat('PONTOS DE VIDA INICIAIS', I.pv)}${feat('PONTOS DE ESFORÇO INICIAIS', I.pe)}${feat('SANIDADE INICIAL', I.san)}
          <div class="feat"><h4>PERÍCIAS TREINADAS</h4><div class="lin"></div><h6>${esc(I.pericias)}</h6></div><div class="feat"><h4>PROFICIÊNCIAS</h4><div class="lin"></div><h6>${esc(I.prof)}</h6></div></div>
        <div class="cb-black"><table class="nex-t"><tr><th>NEX</th><th class="l">Habilidades</th></tr>${I.tabela.map(([n, t]) => `<tr><td>${n}</td><td class="l">${esc(t)}</td></tr>`).join('')}</table></div>
        <div class="cb-black"><h3>HABILIDADES DE ${k.toUpperCase()}</h3>${C.habilidades.map(([, n, d]) => `<p><b>${esc(n)}.</b> ${esc(d)}</p>`).join('')}
          <p><b>Habilidade de Trilha.</b> ${esc(HAB_TRILHA_TXT(min))}</p><p><b>Poder de ${k}.</b> ${esc(HAB_PODER_TXT(min))}</p>
          ${poderes.map(h => acc(h.nome, Catalogo.txt('hab', h.nome, h.desc))).join('')}
          ${extras.map(([n, d]) => `<p style="margin-top:10px"><b>${n}.</b> ${esc(d)}</p>`).join('')}</div>
        <div class="cb-black"><h3>TRILHAS DE ${k.toUpperCase()}</h3>${tri.filter(([, t]) => !daComunidade(t[2])).map(trilha).join('')}</div>
        ${triCom.length || podCom.length ? `<details class="cb-black cb-comu"><summary>CONTEÚDO DA COMUNIDADE <small>não oficial, feito por fãs</small></summary>
          ${podCom.length ? `<h3>PODERES</h3>${podCom.map(h => acc(h.nome, Catalogo.txt('hab', h.nome, h.desc))).join('')}` : ''}
          ${triCom.length ? `<h3>TRILHAS</h3>${triCom.map(trilha).join('')}` : ''}</details>` : ''}
        </div><button class="btn" data-c="${k}">${st.classe === k ? 'Escolhida' : 'Escolher'}</button></div>`;
    };
    const cardSobr = () => {
      const I = SOBREVIVENTE_INFO, k = 'Sobrevivente';
      const feat = (rot, [main, sub]) => `<div class="feat"><h4>${rot}</h4><span class="main">${main}</span><div class="lin"></div><h6>A cada novo estágio</h6><span class="sub">${sub}</span></div>`;
      const habs = HABILIDADES.filter(h => h.grupo === k && h.sub === 'Habilidades de Sobrevivente');
      return `<div class="classe-card"><h2>${k} <span class="tag-fonte">Sobrevivendo ao Horror</span></h2><div class="txt">
        <p class="curta">${esc(I.curta)}</p>${I.desc.map(p => `<p>${esc(p)}</p>`).join('')}
        <div class="cb-black"><h3>CARACTERÍSTICAS</h3>${feat('PONTOS DE VIDA INICIAIS', I.pv)}${feat('PONTOS DE ESFORÇO INICIAIS', I.pe)}${feat('SANIDADE INICIAL', I.san)}
          <div class="feat"><h4>PERÍCIAS TREINADAS</h4><div class="lin"></div><h6>${esc(I.pericias)}</h6></div><div class="feat"><h4>PROFICIÊNCIAS</h4><div class="lin"></div><h6>${esc(I.prof)}</h6></div></div>
        <div class="cb-black"><table class="nex-t"><tr><th>ESTÁGIO</th><th class="l">Habilidades</th></tr>${I.tabela.map(([n, t]) => `<tr><td>${n}</td><td class="l">${esc(t)}</td></tr>`).join('')}</table><p style="margin-top:8px">${esc(I.limite)}</p></div>
        <div class="cb-black"><h3>HABILIDADES DE SOBREVIVENTE</h3>${habs.map(h => acc(h.nome.replace(/^Estágio \d - /, ''), Catalogo.txt('hab', h.nome, h.desc))).join('')}
          <p style="margin-top:10px"><b>Treinamento Especial.</b> ${esc(I.treino)}</p></div>
        <div class="cb-black"><h3>TRILHAS DE SOBREVIVENTE</h3>${Object.entries(I.trilhas).map(([n, d]) =>
          `<div class="trilha"><h3>${esc(n)}</h3><p>${esc(d)}</p>${HABILIDADES.filter(h => h.grupo === k && h.sub === n).map(h => acc(h.nome, Catalogo.txt('hab', h.nome, h.desc))).join('')}</div>`).join('')}</div>
        ${I.trilhasCom ? `<details class="cb-black cb-comu"><summary>CONTEÚDO DA COMUNIDADE <small>não oficial, feito por fãs</small></summary><h3>TRILHAS</h3>${Object.entries(I.trilhasCom).map(([n, d]) =>
          `<div class="trilha"><h3>${esc(n)}</h3><p>${esc(d)}</p>${HABILIDADES.filter(h => h.grupo === k && h.sub === n).map(h => acc(h.nome, Catalogo.txt('hab', h.nome, h.desc))).join('')}</div>`).join('')}</details>` : ''}
        </div><button class="btn" data-c="${k}">${st.classe === k ? 'Escolhida' : 'Escolher'}</button></div>`;
    };
    c.innerHTML = `<div class="cria-txt" style="max-width:840px"><p>Sua classe indica o treinamento que você recebeu na Ordem para enfrentar os perigos do Outro Lado.<br>Em termos de jogo, é a sua característica mais importante, pois define o que você faz e qual é o seu papel no grupo de investigadores.</p><p style="font-size:11px;font-weight:700">Perícias concedidas serão adicionadas automaticamente. Perícias opcionais podem ser adicionadas ao agente após sua criação.</p><p>Como uma alternativa, você pode não escolher uma classe e começar como uma pessoa comum. Começar como <button class="btn mund" style="margin-left:6px;padding:5px 16px">Mundano</button></p></div>
      <div class="classes">${['Combatente', 'Especialista', 'Ocultista'].map(card).join('')}${cardSobr()}</div>
      <div class="cria-txt" style="max-width:840px;font-size:12px;color:#bbb;margin-top:14px"><b class="roxo">Mundano.</b> ${esc(MUNDANO_INFO)}</div>`;
    $$('.acc.mini .acc-head', c).forEach(h => h.onclick = () => h.parentElement.classList.toggle('aberto'));
    const escolher = k => { st.classe = k; if (pts() < 0) { st.passo = 0; desenhar(); UI.toast('Pessoas comuns distribuem só 3 pontos de atributo. Ajuste os atributos.'); return; } st.passo = 3; desenhar(); };
    $$('[data-c]', c).forEach(b => b.onclick = () => escolher(b.dataset.c));
    $('.mund', c).onclick = () => escolher('Mundano');
  },
  pToques(c, st, pts, desenhar) {
    c.innerHTML = `<div class="toques"><p style="font-size:13px;line-height:1.5;text-align:justify">Até aqui, você definiu as características mecânicas de sua ficha — mas um bom personagem é mais do que apenas números. Agora, vamos trabalhar na descrição de seu agente, definindo aspectos como nome, gênero e idade. Esses aspectos não possuem efeito em regras, mas deixam o jogo mais envolvente e divertido.</p>
      <div style="display:flex;justify-content:flex-end;margin-bottom:6px"><button class="btn fin" style="padding:8px 14px">Finalizar</button></div>
      <div class="form-grid"><div class="fld"><label>Personagem</label><input data-k="nome" placeholder="Nome do personagem" value="${esc(st.nome)}" style="width:140px"></div><div class="fld"><label>Jogador</label><input data-k="jogador" placeholder="Nome do jogador" value="${esc(st.jogador)}" style="width:140px"></div></div>
      ${[['aparencia', 'Aparência', 'Nome, gênero, idade, descrição física...'], ['personalidade', 'Personalidade', 'Traços marcantes, opiniões, ideais...'], ['historico', 'Histórico', 'Infância, relação com a família, contato com o Paranormal, eventos bons e ruins...'], ['objetivo', 'Objetivo', 'Por que ele faz parte da Ordem? Porque luta contra o Outro Lado?']].map(([k, n, ph]) => `<div class="fld"><label>${n}</label><div data-d="${k}" data-p="${ph}"></div></div>`).join('')}
      <p style="font-size:12px;color:#aaa">Resumo: ${esc(st.origem || 'sem origem')} · ${esc(st.classe || 'sem classe')} · atributos ${ATRIBUTOS.map(a => a.sigla + ' ' + st.attrs[a.id]).join(', ')}</p></div>`;
    $$('[data-k]', c).forEach(i => i.oninput = () => st[i.dataset.k] = i.value);
    $$('[data-d]', c).forEach(i => i.appendChild(UI.rte(st.desc[i.dataset.d], v => st.desc[i.dataset.d] = v, i.dataset.p)));
    $('.fin', c).onclick = async () => {
      if (!st.classe) { st.passo = 2; return desenhar(); }
      const comum = () => st.classe === 'Mundano' || st.classe === 'Sobrevivente';
      const cls = CLASSES[st.classe], org = ORIGENS.find(o => o.nome === st.origem);
      const a = novoAgente({ nome: st.nome, jogador: st.jogador || DB.user.nome, origem: st.origem || '', classe: st.classe, classeBase: st.classe, attrs: clone(st.attrs), proficiencias: cls.prof });
      if (pts() < 0) { st.passo = 0; desenhar(); return UI.toast('Pessoas comuns distribuem só 3 pontos de atributo. Ajuste os atributos.'); }
      a.config.classeCalc = st.classe; a.nex = comum() ? 0 : 5; a.nivel = comum() ? 0 : 1; a.estagio = 1; a.desc = Object.assign(a.desc, st.desc);
      [...(org ? org.pericias : []), ...cls.pericias].forEach(p => a.pericias[p].treino = 5);
      if (org) { const oo = Catalogo.aplicar('hab', { nome: org.poder, desc: org.poderDesc }); a.habilidades.push({ id: DB.id(), nome: org.poder, desc: oo.desc }); }
      cls.habilidades.forEach(([nx, n, d]) => a.habilidades.push({ id: DB.id(), nome: n, desc: d }));
      a.habilidades.sort((x, y) => /Empenho/.test(y.nome) - /Empenho/.test(x.nome));
      try { const cn = JSON.parse(sessionStorage.getItem('s1-campNova') || 'null'); if (cn && cn.id) { a.campanhaId = cn.id; a.campanhaNome = cn.nome || ''; if (cn.daCampanha) Object.assign(a, Designar.LIMPO, { daCampanha: true, mestre: DB.user.uid, jogador: st.jogador || '' }); } sessionStorage.removeItem('s1-campNova'); } catch (e) {}
      aplicarMaximos(a, true);
      const id = await DB.add('agents', a);
      location.hash = '#/ficha/' + id;
    };
  },

  // ---------- Portrait para stream ----------
  portrait(root, id) {
    document.body.classList.add('portrait-mode');
    const un = DB.watchDoc('agents/' + id, a => {
      if (!a) { root.innerHTML = ''; return; }
      const bar = (v, cor, rot) => `<div class="pb"><div class="fill" style="width:${v.m ? Math.max(0, Math.min(100, v.a / v.m * 100)) : 0}%;background:${cor}"></div><span>${rot} ${v.a}/${v.m}</span></div>`;
      root.innerHTML = `<div class="portrait">${UI.avatar(a.foto)}<div><h2>${esc(a.nome)}</h2>${bar(a.pv, 'var(--vida)', 'PV')}${semSan(a) ? bar(a.det, 'var(--det)', 'DET') : bar(a.san, 'var(--san)', 'SAN') + bar(a.pe, 'var(--pe)', 'PE')}</div></div>`;
    });
    App.aoSair = () => { un(); document.body.classList.remove('portrait-mode'); };
  },
};

// ===== Aplicativo: cabeçalho e rotas =====
const SITE_NOME = window.SITE_NOME || 'Sniff3r';
const App = {
  iniciado: false, rotaAtual: '', aoSair: null,
  async init() {
    // Ficha destacada (janela flutuante / pop-up): sem cabeçalho, só a ficha
    if (/[?&]pip=1/.test(location.search)) document.documentElement.classList.add('modo-pip');
    await DB.init();
    window.addEventListener('hashchange', () => this.rota());
    document.addEventListener('click', () => $$('.dd-menu').forEach(m => m.remove()));
    this.iniciado = true; this.rota();
  },
  header(ativo) {
    const S2 = `<a class="link-s2" href="https://flamestake-tech.github.io/sniffer-2/" target="_blank" rel="noopener" title="Abrir o Sniff3r 2 (Ordem 2) em outra aba">Sniff3r 2<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3zM5 5h6v2H5v12h12v-6h2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/></svg></a>`;
    const nav = [['home', 'Início'], ['agentes', 'Agentes'], ['campanhas', 'Campanhas'], ['ameacas', 'Ameaças'], ['homebrew', 'Homebrew'], ['mecanicas', 'Mecânicas']];
    const u = DB.user;
    return `<button class="hamb" aria-label="Menu">${IC.menu}</button><div class="header"><a class="logo" href="#/home"><img class="logo-img" src="${IMG_HOME.logo}" alt=""><span class="glitch-sm">${esc(SITE_NOME)}</span></a>
      <nav class="nav">${nav.map(([k, n]) => `<a href="#/${k}" class="${k === ativo ? 'ativo' : ''}">${n}</a>`).join('')}${S2}</nav>
      ${u ? `<button class="user-btn">${u.foto ? `<img src="${esc(u.foto)}">` : `<span class="avatar-vazio" style="width:34px;height:34px;border-radius:50%">${esc((u.nome || '?')[0])}</span>`}</button>` : (DB.modo === 'indisponivel' ? '' : `<button class="login-top">Fazer login</button>`)}</div>
      <div class="header-line"></div>${!u && DB.modo !== 'indisponivel' ? `<button class="login-top login-mob">Fazer login</button>` : ''}${DB.modo === 'local' ? `<div class="aviso-local">Modo local: os dados ficam só neste navegador. Configure o Firebase (firebase-config.js) para login com Google e mesas compartilhadas.</div>` : ''}`;
  },
  gaveta(ativo) {
    const S2 = `<a class="link-s2" href="https://flamestake-tech.github.io/sniffer-2/" target="_blank" rel="noopener" title="Abrir o Sniff3r 2 (Ordem 2) em outra aba">Sniff3r 2<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3zM5 5h6v2H5v12h12v-6h2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/></svg></a>`;
    const nav = [['home', 'Início'], ['agentes', 'Agentes'], ['campanhas', 'Campanhas'], ['ameacas', 'Ameaças'], ['homebrew', 'Homebrew'], ['mecanicas', 'Mecânicas']];
    const u = DB.user, bg = document.createElement('div'); bg.className = 'gaveta-bg';
    bg.innerHTML = `<div class="gaveta"><div class="gv-top"><button class="gv-x" aria-label="Fechar">${IC.x}</button>
        ${u ? `<button class="gv-user">${u.foto ? `<img src="${esc(u.foto)}">` : `<span class="avatar-vazio">${esc((u.nome || '?')[0])}</span>`}</button>` : (DB.modo === 'indisponivel' ? '' : `<button class="login-top">Fazer login</button>`)}</div>
      <div class="gv-logo"><img class="logo-img" src="${IMG_HOME.logo}" alt=""><span class="glitch-sm">${esc(SITE_NOME)}</span></div>
      <nav>${nav.map(([k, n]) => `<a href="#/${k}" class="${k === ativo ? 'ativo' : ''}">${n}</a>`).join('')}${S2}</nav></div>`;
    const fechar = () => { bg.classList.remove('on'); setTimeout(() => bg.remove(), 200); };
    bg.onclick = e => { if (e.target === bg) fechar(); };
    $('.gv-x', bg).onclick = fechar;
    $$('nav a', bg).forEach(a => a.onclick = fechar);
    const gu = $('.gv-user', bg); if (gu) gu.onclick = e => { e.stopPropagation(); fechar(); Notif.abrir(); };
    const gl = $('.login-top', bg); if (gl) gl.onclick = () => { fechar(); DB.login(); };
    document.body.appendChild(bg); requestAnimationFrame(() => bg.classList.add('on'));
  },
  userMenu(btn) {
    const m = document.createElement('div'); m.className = 'user-menu';
    const itens = [
      ['perfil', 'Ver Perfil', () => location.hash = '#/perfil'],
      ['sino', 'Notificações', () => UI.toast('Você não tem notificações.')],
      ['sairp', 'Desconectar', () => DB.logout().then(() => location.hash = '#/home')],
    ];
    itens.forEach(([ic, t, fn]) => { const b = document.createElement('button'); b.innerHTML = `<span class="um-ic">${IC[ic]}</span>${t}`; b.onclick = () => { m.remove(); fn(); }; m.appendChild(b); });
    document.body.appendChild(m);
    setTimeout(() => document.addEventListener('click', function f(e) { if (!m.contains(e.target)) { m.remove(); document.removeEventListener('click', f); } }), 0);
  },

  telaLogin(secao) {
    return `<div class="login"><div class="login-card">
      <div class="login-logo"><img class="logo-img" src="${IMG_HOME.logo}" alt=""></div>
      <h1>${esc(SITE_NOME)}</h1>
      ${DB.modo === 'indisponivel' ? `<p class="login-erro">${({
        config: 'O login com Google ainda não foi configurado neste site. Falta o arquivo <b>firebase-config.js</b> com a configuração do Firebase.',
        sdk: 'Não foi possível carregar o login do Google. Confira a conexão e recarregue a página.',
        falhou: 'A configuração do Firebase deste site tem algum erro. Confira o arquivo <b>firebase-config.js</b>.',
      })[DB.erroLogin] || 'O login não está disponível agora.'}</p>` : `<p>${secao ? `Faça login para acessar ${secao}.` : 'Entre com a sua conta Google para acessar seus agentes, campanhas e ameaças.'}</p>
      <button class="g-btn"><span class="g-ic"><svg viewBox="0 0 48 48"><path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.7-2 5-4.4 6.6v5.5h7.1c4.1-3.8 6.6-9.4 6.6-16.1z"/><path fill="#34A853" d="M24 46c6 0 11-2 14.6-5.4l-7.1-5.5c-2 1.3-4.5 2.1-7.5 2.1-5.8 0-10.7-3.9-12.5-9.1H4.2v5.7C7.8 41.1 15.3 46 24 46z"/><path fill="#FBBC05" d="M11.5 28.1c-.5-1.3-.7-2.7-.7-4.1s.3-2.8.7-4.1v-5.7H4.2A22 22 0 0 0 2 24c0 3.5.8 6.9 2.2 9.8l7.3-5.7z"/><path fill="#EA4335" d="M24 10.8c3.2 0 6.2 1.1 8.5 3.3l6.3-6.3C35 4.1 30 2 24 2 15.3 2 7.8 6.9 4.2 14.2l7.3 5.7c1.8-5.2 6.7-9.1 12.5-9.1z"/></svg></span>Entrar com Google</button>`}
    </div></div>`;
  },

  perfil(main) {
    const u = DB.user;
    main.innerHTML = `<div class="perfil-wrap">
      <button class="btn deslogar">Deslogar</button>
      <div class="perfil-card">
        <button class="perfil-foto">${u.foto ? `<img src="${esc(u.foto)}">` : `<span class="avatar-vazio" style="width:100%;height:100%">${esc((u.nome || '?')[0])}</span>`}</button>
        <div class="perfil-info">
          <div class="pf-linha"><h3>Nome</h3><input class="pf-nome" value="${esc(u.nome || '')}" ${DB.modo === 'firebase' ? '' : ''}></div>
        </div>
      </div>
      ${DB.modo === 'local' ? `<div class="perfil-extra"><button class="btn-sec exp">Exportar backup</button><button class="btn-sec imp">Importar backup</button></div>` : ''}
    </div>`;
    $('.deslogar', main).onclick = () => DB.logout().then(() => location.hash = '#/home');
    const nome = $('.pf-nome', main);
    nome.onchange = () => { const v = nome.value.trim() || 'Agente'; nome.value = v; DB.atualizarPerfil({ nome: v }).then(() => Campanhas.sincronizarTodas()); UI.toast('Nome salvo.'); };
    $('.perfil-foto', main).onclick = async () => { const img = await UI.escolherImagem(300); if (img) { DB.atualizarPerfil({ foto: img }).then(() => Campanhas.sincronizarTodas()); this.perfil(main); } };
    const ex = $('.exp', main); if (ex) ex.onclick = () => { const b = new Blob([DB.exportar()], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'fichas-backup.json'; a.click(); };
    const im = $('.imp', main); if (im) im.onclick = () => { const i = document.createElement('input'); i.type = 'file'; i.accept = '.json'; i.onchange = () => { const r = new FileReader(); r.onload = () => { try { DB.importar(r.result); UI.toast('Backup importado.'); } catch (e) { UI.toast('Arquivo inválido.'); } }; r.readAsText(i.files[0]); }; i.click(); };
  },
  home(main) {
    const nome = esc(SITE_NOME);
    main.innerHTML = `
    <div class="home">
      <section class="hero" style="background-image:linear-gradient(180deg,rgba(10,6,20,.15),rgba(10,6,18,.92)),url('${IMG_HOME.banner}')">
        <div class="hero-in">
          <span class="hero-tag">Comunidade • Ordem Paranormal RPG</span>
          <h1 class="glitch" data-text="${nome}">${nome}</h1>
          <p>Crie seus agentes, jogue a ficha em tempo real e mestre suas campanhas — tudo em um só lugar, rápido e feito por quem ama a mesa.</p>
          <div class="hero-btns">
            <a class="btn" href="#/agentes/novo">Criar agente</a>
            <a class="btn-sec" href="#/agentes">Ver meus agentes</a>
          </div>
        </div>
      </section>

      <section class="home-sec">
        <h2>O que é este site</h2>
        <p class="home-lead">Uma plataforma simples para criar, salvar e <b>jogar</b> fichas de Ordem Paranormal RPG. A ideia é ter tudo à mão durante a sessão: atributos, perícias, rituais, inventário e rolagens, sem papel e sem planilha bagunçada.</p>
        <div class="home-cards">
          <div class="hc"><h3>Agentes</h3><p>Monte a ficha completa, role os dados direto nela e acompanhe PV, SAN e PE enquanto joga.</p></div>
          <div class="hc"><h3>Campanhas</h3><p>Crie mesas como mestre, convide seus agentes e use o painel de combate e o escudo do mestre.</p></div>
          <div class="hc"><h3>Ameaças</h3><p>Um catálogo pronto de criaturas e NPCs — do livro base ao Sobrevivendo ao Horror — pra jogar na hora.</p></div>
          <div class="hc"><h3>Homebrew</h3><p>Crie suas próprias ameaças e conteúdos e use nas suas campanhas do seu jeito.</p></div>
        </div>
        <div class="home-import">
          <div><h3>Veio do C.R.I.S.?</h3><p>Dá pra importar suas fichas antigas pelo link, sem precisar refazer tudo.</p></div>
          <a class="btn-sec" href="#/agentes">Importar do C.R.I.S.</a>
        </div>
      </section>

      <section class="home-nome">
        <img class="nome-art" src="${typeof IMG_AMEACA !== 'undefined' ? (IMG_AMEACA['sniff3r'] || '') : ''}" alt="Sniff3r">
        <div class="nome-txt">
          <h2>De onde vem o nome "Sniff3r"</h2>
          <p>O Sniff3r, ou Desfragmentador, é uma <b>criatura de Energia homebrew</b>, criada pela desenvolvedora do site. Ela nasceu de um medo bem atual: o de ter os próprios dados expostos — senhas vazadas, conversas privadas lidas por estranhos, rostos reconhecidos sem permissão. Cada vez que alguém sente esse arrepio, um pouco da angústia escorre pro Outro Lado; somada, ganhou forma.</p>
          <p>Ela se manifesta como um vulto instável de metal e fibra ótica, com uma tela no lugar do rosto onde pisca um quadrado de luz roxa. Não quer matar: quer <b>coletar</b>. Invade memórias, arranca segredos e fica mais forte a cada dado roubado. O nome do site é uma homenagem a ela — e um lembrete de cuidar dos seus dados. A ficha completa do Sniff3r está na aba <b>Ameaças</b>, no elemento Energia.</p>
        </div>
      </section>

      <section class="home-sobre">
        <img class="selo" src="${IMG_HOME.selo}" alt="Selo não-oficial">
        <div class="sobre-txt">
          <h2>Sobre o projeto</h2>
          <p>O <b>C.R.I.S.</b> foi, por anos, uma das principais ferramentas da comunidade para montar e jogar fichas de Ordem Paranormal, e está sendo encerrado por seu criador. Fica registrado o <b>agradecimento aos desenvolvedores do C.R.I.S.</b> pelo trabalho e por todo o tempo em que a plataforma ajudou tantos jogadores.</p>
          <p>Este projeto foi desenvolvido de forma independente, com código próprio e textos reescritos, utilizando o C.R.I.S. apenas como referência de interface. O objetivo é preservar esse modelo de ficha após o encerramento do site original.</p>
          <p>Projeto <b>não oficial</b>, sem vínculo com a Jambô Editora, o Cellbit, a equipe de Ordem Paranormal ou o criador do C.R.I.S. <b>Sem fins lucrativos</b>: não há venda, anúncio ou qualquer forma de monetização. Uso destinado apenas aos participantes das mesas.</p>
          <p class="uso-restrito"><b>Uso restrito:</b> não é permitido usar este site sem a autorização da desenvolvedora.</p>
        </div>
      </section>
    </div>`;
  },
  rota() {
    if (this.aoSair) { try { this.aoSair(); } catch (e) {} this.aoSair = null; }
    $$('.overlay, .menu-pop, .user-menu, .gaveta-bg, .sec-nav, .res-gaveta').forEach(x => x.remove()); try { Notif.fechar(); } catch (e) {}
    const h = (location.hash || '#/home').replace(/^#\//, '').split('/');
    const app = $('#app');
    if (h[0] === 'portrait') { this.rotaAtual = 'portrait'; app.innerHTML = '<div class="pr"></div>'; return Agentes.portrait($('.pr', app), h[1]); }
    const ativo = { home: 'home', agentes: 'agentes', ficha: 'agentes', campanhas: 'campanhas', campanha: 'campanhas', entrar: 'campanhas', ameacas: 'ameacas', homebrew: 'homebrew', mecanicas: 'mecanicas', patente: 'mecanicas', perfil: '' }[h[0]] ?? 'home';
    // data-pag: usado no CSS para o tamanho da interface de cada página (computador)
    const pag = h[0] === 'agentes' && h[1] === 'novo' ? 'novo' : h[0] === 'campanha' && h[2] ? 'mesa' : (h[0] || 'home').replace(/[^a-z]/g, '');
    app.innerHTML = this.header(ativo) + `<div class="main" data-pag="${pag}"></div>`;
    const ub = $('.user-btn', app); if (ub) ub.onclick = e => { e.stopPropagation(); Notif.abrir(); };
    try { Notif.iniciar(); Notif.pintarBadge(); } catch (e) { console.warn('Notificações', e); }
    const hb = $('.hamb', app); if (hb) hb.onclick = () => this.gaveta(ativo);
    $$('.login-top', app).forEach(lt => lt.onclick = () => DB.login());
    const main = $('.main', app);
    if (!DB.user && (h[0] || 'home') !== 'home') {
      const secao = { agentes: 'os agentes', ficha: 'esta ficha', campanhas: 'as campanhas', campanha: 'esta campanha', entrar: 'esta campanha', ameacas: 'as ameaças', homebrew: 'os homebrews', hb: 'este homebrew', mecanicas: 'as mecânicas', patente: 'as mecânicas', perfil: 'o seu perfil' }[h[0]];
      if (!secao) { location.hash = '#/home'; return; }
      this.rotaAtual = 'login'; main.innerHTML = this.telaLogin(secao); const gb = $('.g-btn', main); if (gb) gb.onclick = () => DB.login(); return;
    }
    this.rotaAtual = h[0];
    window.scrollTo(0, 0);
    switch (h[0]) {
      case 'home': return this.home(main);
      case 'agentes': return h[1] === 'novo' ? Agentes.criar(main) : Agentes.lista(main);
      case 'ficha': return Ficha.abrir(h[1], main);
      case 'campanhas': return h[1] === 'nova' ? Campanhas.criar(main) : Campanhas.lista(main);
      case 'entrar': return Campanhas.entrar(main, h[1], h[2]);
      case 'campanha':
        if (h[2] === 'escudo') return Campanhas.escudo(main, h[1]);
        if (h[2] === 'combate') return Combate.montador(main, h[1], h[3]);
        if (h[2] === 'editar') return DB.get('campaigns/' + h[1]).then(c => c && c.owner === DB.user.uid ? Campanhas.criar(main, c) : (main.innerHTML = '<div class="vazio">Sem permissão.</div>'));
        return Campanhas.pagina(main, h[1]);
      case 'perfil': return this.perfil(main);
      case 'ameacas': return Ameacas.pagina(main);
      case 'homebrew': return Homebrew.pagina(main);
      case 'hb': return Homebrew.verCompartilhado(main, h[1]);
      case 'mecanicas':
      case 'patente':
        return Mecanicas.pagina(main);
      default: location.hash = '#/home';
    }
  },
};
window.addEventListener('DOMContentLoaded', () => App.init());

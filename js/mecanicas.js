// ===== Mecânicas Úteis (regras reescritas com palavras próprias) =====
const Mecanicas = {
  _aba: 'Básicas',
  pagina(root) {
    root.innerHTML = `<div class="wrap mec" style="max-width:900px">
      <h2 class="mec-h1">Mecânicas Úteis</h2>
      <p class="mec-sub">Um resumo rápido das regras de Ordem Paranormal RPG, com palavras próprias, para consultar durante o jogo.</p>
      <div class="mec-host"></div></div>`;
    this.montar($('.mec-host', root));
    window.scrollTo(0, 0);
  },
  modal() {
    const corpo = document.createElement('div'); corpo.className = 'mec mec-modal';
    this.montar(corpo);
    UI.modal({ titulo: 'Mecânicas Úteis', corpo, classe: 'grande' });
  },
  montar(host) {
    const abas = ['Básicas', 'Elementos', 'Interlúdio', 'Patentes', 'Doenças e Venenos', 'Regras Opcionais'];
    host.innerHTML = `<div class="tabs grandes mec-tabs"></div><div class="mec-corpo"></div>`;
    const tabs = () => {
      const t = $('.mec-tabs', host);
      t.innerHTML = abas.map(a => `<button class="${a === this._aba ? 'on' : ''}">${a}</button>`).join('');
      $$('button', t).forEach(b => b.onclick = () => { this._aba = b.textContent; tabs(); corpo(); });
    };
    const corpo = () => {
      const c = $('.mec-corpo', host);
      c.innerHTML = this._aba === 'Básicas' ? this.basicas()
        : this._aba === 'Elementos' ? this.elementos()
        : this._aba === 'Interlúdio' ? this.interludio()
        : this._aba === 'Doenças e Venenos' ? this.doencas()
        : this._aba === 'Regras Opcionais' ? this.opcionais()
        : this.patentes();
      c.scrollTop = 0;
    };
    tabs(); corpo();
  },

  bloco(titulo, html) { return `<div class="mec-bloco"><h3>${titulo}</h3>${html}</div>`; },

  // Arquivos Secretos 06 (as Indústrias Panacea)
  doencas() {
    const D = [
      ['Crise Alérgica', 'Fortitude DT 20', 'O sistema imunológico reage com exagero a algo de fora do corpo.', ['–2 em testes, com sintomas leves.', '–5 em testes, com sintomas intensos.', '–5 em testes e fica <b>enjoado</b>.', '–5 em testes e fica <b>enjoado</b> e <b>asfixiado</b>.']],
      ['Crise Hipertensiva', 'Vontade DT 20', 'Vem de ataques de pânico, sustos extremos ou ansiedade grave.', ['Fica <b>trêmulo</b> (AS #03, p. 124).', 'Fica <b>trêmulo</b> e <b>abalado</b>.', 'Fica <b>trêmulo</b>, <b>abalado</b> e <b>enjoado</b>.', 'Sofre um infarto e <b>morre</b>.']],
      ['Crise Hipocondríaca', 'o livro não informa a DT', 'Um pavor paralisante de ter pegado uma doença perigosa.', ['Fica <b>abalado</b>.', 'Fica <b>abalado</b> e <b>confuso</b>.', 'Toma todos os medicamentos do grupo sem receber nenhum efeito positivo, perde <b>2d12 PV</b> e fica <b>abalado</b> e <b>confuso</b>.', '<b>Morre</b> intoxicado pela mistura de remédios.']],
      ['Infecção Cerebral', 'Fortitude DT 20', 'Microrganismos atacam as membranas do cérebro.', ['Fica <b>frustrado</b>.', 'Fica <b>esmorecido</b>.', 'Fica <b>esmorecido</b>, o Intelecto cai para 0 e não consegue mais se comunicar nem raciocinar.', 'Sofre <b>morte</b> cerebral.']],
      ['Infecção Generalizada', 'Fortitude DT 20', 'Microrganismos atacam vários órgãos ao mesmo tempo.', ['Fica <b>fatigado</b>.', 'Fica <b>exausto</b>.', 'Fica <b>exausto</b> e <b>inconsciente</b>.', 'Os órgãos infectados falham e o personagem <b>morre</b>.']],
    ];
    const linhas = VENENOS.map(v => `<tr><td><b>${esc(v.nome)}</b></td><td>${esc(v.tipoVeneno)}</td><td>${v.dtVeneno}</td><td>${v.desc}</td></tr>`).join('');
    return `<div class="mec-destaque">Conteúdo do Arquivos Secretos 06 (as Indústrias Panacea).</div>
    ${D.map(([n, dt, d, e]) => this.bloco(n, `<p>${d} <b>Teste:</b> ${dt}.</p><table class="mec-tab"><tr><th>Estágio</th><th>Efeito</th></tr>${['I', 'II', 'III', 'IV ou superior'].map((x, i) => `<tr><td>${x}</td><td>${e[i]}</td></tr>`).join('')}</table>`)).join('')}
    ${this.bloco('Venenos', `<p>Também dá para colocar no inventário: na ficha, Inventário → Adicionar → Arquivos Secretos 06 → Venenos.</p><div style="overflow-x:auto"><table class="mec-tabela"><thead><tr><th>Veneno</th><th>Tipo</th><th>DT</th><th>Efeito</th></tr></thead><tbody>${linhas}</tbody></table></div>`)}`;
  },

  opcionais() {
    return `${this.bloco('Evolução Modular', `
      <p>Regra opcional do <b>Arquivos Secretos 06</b>, criada por um fã e publicada no pacote (não oficial e não canônica). Serve para mesas que querem agentes úteis tanto em combate quanto nas outras cenas: cada personagem ganha <b>um poder por NEX</b> a partir de 10%, alternando entre dois grupos.</p>
      <p>Troque a habilidade "Poder" da classe por <b>Poder de Classe</b>:</p>
      <table class="mec-tab"><tr><th>NEX</th><th>Você recebe</th></tr>
        <tr><td>10% e a cada NEX par depois</td><td>1 poder de <b>utilidade</b> da classe</td></tr>
        <tr><td>15% e a cada NEX ímpar depois</td><td>1 poder de <b>combate</b> da classe</td></tr></table>
      <p>Com NEX 55%, por exemplo, são 5 poderes de utilidade e 5 de combate.</p>
      <p><b>Versatilidade</b> também muda: em NEX 50%, você recebe o primeiro poder de outra trilha da sua classe.</p>`)}
    ${this.bloco('Os dois grupos', `
      <p><b>Poderes de combate:</b> os que ajudam a enfrentar um perigo. Proficiência com armas ou proteções, bônus em ataque, resistência, Defesa, dano ou DT, ignorar penalidades em cenas de ação e fazer mais ataques ou ações mais rápidas.</p>
      <p><b>Poderes de utilidade:</b> os que não são gerais, paranormais nem de combate. Achar pistas, baixar a visibilidade em furtividade, ganhar dados em testes sociais e por aí vai.</p>
      <p>Os dois continuam sendo poderes da classe, e no lugar de qualquer um deles você pode pegar um <b>poder geral</b> (SaH, p. 33).</p>
      <p class="mec-obs">No nível 20, isso dá 9 poderes de combate e 10 de utilidade, contra 7 no total da regra normal. O mestre pode diminuir a quantidade até ficar bom para a mesa.</p>`)}
    ${this.bloco('Regalias para veículos', `
      <p>Do <b>Arquivos Secretos 09</b>, para mesas que usam a regra opcional de Veículos Operacionais (AS #03, p. 125).</p>
      <ul class="mec-lista">
        <li><b>Central de Drones:</b> controles, carregadores e compartimentos de lançamento. Quem está dentro do veículo recebe +5 em Tecnologia para operar drones. Uma vez por rodada, guardar ou pegar um drone na central é ação livre.</li>
        <li><b>Estação de Armas:</b> um suporte no teto ou na lateral para uma arma de fogo de duas mãos. Um passageiro a opera com a própria Pontaria, sem a penalidade por atirar de um veículo em movimento, mas fica sem a cobertura do veículo. Arma e munição são requisitadas à parte e ficam na carga do veículo.</li>
        <li><b>Lançadores de Fumaça:</b> uma vez por cena, um tripulante gasta uma ação de movimento para cobrir os arredores do veículo de fumaça, com os efeitos de uma granada de fumaça (OPRPG, p. 64).</li>
      </ul>
      <p>Do <b>Arquivos Secretos 11</b>. As marcadas como <b>menor</b> valem um terço: escolha três para completar uma regalia inteira.</p>
      <ul class="mec-lista">
        <li><b>Computador de Bordo:</b> funciona como notebook e GPS. Com internet, +2 em testes para conseguir informações. Relaxar com ele num interlúdio recupera 1 de Sanidade a mais. Com internet ou satélite, permite navegar usando Tecnologia.</li>
        <li><b>Carrinho Lateral:</b> o side-car. A moto passa a levar mais um ser Médio ou 10 espaços de itens.</li>
        <li><b>Painéis Solares Avançados:</b> recarregam baterias e outros componentes. O carro não tem mais problemas elétricos ou eletrônicos e, se for elétrico, a autonomia dobra.</li>
        <li><b>Airbag (menor):</b> para o motorista e o passageiro da frente. Pegue de novo para cobrir todos os outros assentos.</li>
        <li><b>Ar-condicionado (menor):</b> controla a temperatura dentro do veículo.</li>
        <li><b>Carregador de aparelhos (menor):</b> recarrega celulares e outros eletrônicos no painel.</li>
        <li><b>Estepe (menor):</b> um pneu reserva. Pegue de novo para ter mais um, até 3 extras.</li>
        <li><b>Extintor (menor):</b> um extintor para apagar incêndios. Pegue de novo para ter mais um, até 3 extras.</li>
        <li><b>GPS (menor):</b> permite navegar usando Tecnologia.</li>
        <li><b>Sensores e câmeras (menor):</b> +2 em Pilotagem.</li>
        <li><b>Travas elétricas e alarme (menor):</b> controlados pela chave; o alarme se ouve em alcance extremo.</li>
      </ul>`)}
    ${this.bloco('Limite de Dados', `
      <p>Regra opcional do <b>Arquivos Secretos 11</b>, criada pela comunidade (não oficial e não canônica). Nenhum teste rola mais de <b>5d20</b>, mesmo com atributo e bônus maiores que isso.</p>
      <ul class="mec-lista">
        <li>Com atributo e bônus passando de 5, você rola 5 dados, e as penalidades são descontadas desses 5.</li>
        <li>Com 0, role 2d20 e fique com o menor. Cada ponto abaixo de zero soma mais um dado, até 5d20 em –3, sempre ficando com o menor.</li>
        <li>Atributos acima de 5 continuam valendo para PV, PE, Defesa, perícias treinadas etc.</li>
        <li>Vale também para ameaças, menos as que têm Enigma de Medo: até o enigma ser resolvido, elas usam o atributo inteiro.</li>
      </ul>`)}
    ${this.bloco("Debaixo d'água", `
      <p>Regra não oficial da Dragão Brasil, republicada no <b>Arquivos Secretos 07</b>. Pessoas e animais precisam prender a respiração para não se afogar (OPRPG, p. 42). Criaturas paranormais normalmente não dependem de oxigênio, a critério do mestre.</p>
      <ul class="mec-lista">
        <li><b>Nadar:</b> teste de Atletismo, com a DT das condições da água. Em água calma e sem risco, o mestre pode deixar escolher 10.</li>
        <li><b>Proteção pesada:</b> dá para andar no fundo com deslocamento de 3m, sem testar Atletismo, desde que a pessoa consiga respirar ou prender a respiração.</li>
        <li><b>Sentidos:</b> não dá para falar normalmente. Percepção para ver e ouvir sofre –10. Achar pistas visuais em água turva ou escura sofre mais –5, a não ser com lanterna subaquática, infravermelho ou sonar.</li>
        <li><b>Rituais:</b> só dá para conjurar se você conseguir fazer o ritual sem fala e sem gestos.</li>
      </ul>`)}
    ${this.bloco('Combate submerso', `
      <ul class="mec-lista">
        <li>–5 em testes de ataque, e só se desloca testando Atletismo para nadar. Quem tem deslocamento de natação ignora os dois.</li>
        <li>Armas de fogo têm o alcance reduzido para 3m. Outras armas à distância não funcionam, menos as de arremesso de perfuração, balestras e redes.</li>
        <li>Armas de corte e impacto que não sejam naturais causam metade do dano.</li>
        <li>Quem está submerso tem camuflagem e cobertura leve contra quem está fora d'água.</li>
      </ul>
      <p class="mec-obs">O mestre pode ignorar isso quando o ataque envolver efeitos paranormais.</p>`)}
    ${this.bloco('Pressão', `
      <table class="mec-tab"><tr><th>Profundidade</th><th>Efeito</th></tr>
        <tr><td>50m a 99m</td><td>Fica <b>fatigado</b> (Fortitude DT 20 evita).</td></tr>
        <tr><td>100m a 299m</td><td>Perde <b>1d6 PV</b> no início de cada turno e fica <b>exausto</b> (Fortitude DT 25, +1 por teste anterior, reduz a perda à metade e evita a condição).</td></tr>
        <tr><td>300m ou mais</td><td>Fortitude por rodada (DT 25, +5 por teste anterior). Falhando, fica <b>inconsciente</b> e perde <b>1d6 PV</b> por rodada.</td></tr></table>`)}`;
  },

  basicas() {
    return `
    ${this.bloco('Testes', `
      <p>Quase tudo no jogo é resolvido por um <b>teste</b>: role <b>1d20</b>, some o valor do <b>atributo</b> ligado à perícia e o <b>bônus da perícia</b> (treinamento + outros), e compare com uma <b>DT</b> (Dificuldade). Se igualar ou passar da DT, você teve sucesso.</p>
      <p>Alguns testes são <b>opostos</b>: em vez de uma DT fixa, os dois lados rolam e o maior vence (como Furtividade contra Percepção).</p>`)}
    ${this.bloco('Graus de treinamento', `
      <p>Ser treinado numa perícia soma um bônus fixo, que cresce conforme o seu NEX:</p>
      <table class="mec-tab"><tr><th>Grau</th><th>Bônus</th></tr>
        <tr><td>Destreinado</td><td>+0</td></tr>
        <tr><td>Treinado</td><td>+5</td></tr>
        <tr><td>Veterano (NEX 35%+)</td><td>+10</td></tr>
        <tr><td>Expert (NEX 70%+)</td><td>+15</td></tr></table>
      <p>Algumas perícias (marcadas com <b>*</b> na ficha) só podem ser usadas se você for treinado nelas.</p>`)}
    ${this.bloco('Dificuldades (DT) comuns', `
      <table class="mec-tab"><tr><th>Dificuldade</th><th>DT</th></tr>
        <tr><td>Muito fácil</td><td>10</td></tr>
        <tr><td>Fácil</td><td>15</td></tr>
        <tr><td>Média</td><td>20</td></tr>
        <tr><td>Difícil</td><td>25</td></tr>
        <tr><td>Muito difícil</td><td>30</td></tr>
        <tr><td>Quase impossível</td><td>40</td></tr></table>`)}
    ${this.bloco('Acerto crítico', `
      <p>Ataques têm uma <b>margem de ameaça</b> (por padrão, 20) e um <b>multiplicador</b> (por padrão, ×2). Se o dado de ataque cair dentro da margem e o ataque acertar, o dano é multiplicado. Armas e habilidades podem melhorar a margem (ex.: 19–20) ou o multiplicador (×3).</p>`)}
    ${this.bloco('NEX — Nível de Exposição', `
      <p>O <b>NEX</b> mede o quanto você já foi exposto ao paranormal, de <b>5%</b> a <b>99%</b>. Quanto maior, mais poderoso (e mais em risco) o agente: ele abre novos graus de treinamento, habilidades e círculos de ritual, mas também aproxima a pessoa do Outro Lado.</p>`)}
    ${this.bloco('Vida, Sanidade e Esforço', `
      <p><b>PV (Vida):</b> sua saúde física. Chegar a 0 te deixa morrendo.</p>
      <p><b>SAN (Sanidade):</b> sua estabilidade mental. Perder sanidade causa traumas; chegar a 0 enlouquece o personagem.</p>
      <p><b>PE (Pontos de Esforço):</b> o combustível para habilidades e rituais. Você gasta PE para ativar poderes, e tem um limite de PE por turno.</p>`)}
    ${this.bloco('Ações no turno', `
      <p>No seu turno você pode fazer, por padrão, <b>uma ação padrão</b>, <b>uma ação de movimento</b> e <b>ações livres</b>. Fora do seu turno, pode usar <b>uma reação</b> por rodada.</p>
      <ul class="mec-lista">
        <li><b>Padrão:</b> atacar, lançar um ritual, usar uma habilidade.</li>
        <li><b>Movimento:</b> se deslocar, sacar um item, levantar.</li>
        <li><b>Completa:</b> ocupa a ação padrão e a de movimento juntas.</li>
        <li><b>Livre:</b> coisas rápidas, como falar uma frase.</li>
        <li><b>Reação:</b> responde a um gatilho, como uma esquiva ou um ataque de oportunidade.</li>
      </ul>
      <p>O deslocamento padrão de um humano é <b>9 metros</b> (6 quadrados) por ação de movimento.</p>`)}
    `;
  },

  elementos() {
    const E = [
      { nome: 'Conhecimento', cor: '#e6a800', tx: '#000', tema: 'A verdade proibida e a loucura de saber além do que a mente humana aguenta.', manif: 'Língua da Verdade — sigilos e símbolos impossíveis de ler sem enlouquecer.', sub: 'Sonho', subm: 'Gás de Morpheus (portal ao mundo dos sonhos).', bate: 'Energia', fraco: 'Sangue' },
      { nome: 'Energia', cor: '#9b30ff', tx: '#fff', tema: 'O caos e a transformação — o elemento que não segue regra nenhuma, nem a própria.', manif: 'Desordem Prismática — plasma sólido prismático que distorce tudo ao redor.', sub: 'Paradoxo', subm: 'Vapor Causal (plasma paradoxal).', bate: 'Morte', fraco: 'Conhecimento' },
      { nome: 'Morte', cor: '#1a1a1a', tx: '#fff', tema: 'O fim, o apodrecimento e a entropia que consome toda a existência.', manif: 'Lodo Parasita — lodo entrópico que corrói, apodrece e mata.', sub: 'Tinta', subm: 'Força Criativa (tinta física).', bate: 'Sangue', fraco: 'Energia' },
      { nome: 'Sangue', cor: '#8b0000', tx: '#fff', tema: 'A vida, a violência, o desejo e o instinto levados ao extremo.', manif: 'Sangue de Demônio — sangue lascivo, vivo e corrompido.', sub: 'Música', subm: 'Instrumentos de Âmago (instrumentos semirreais).', bate: 'Conhecimento', fraco: 'Morte' },
    ];
    const sym = (n) => (typeof SKIN_SYMBOL !== 'undefined' && SKIN_SYMBOL[n]) ? `<img src="${SKIN_SYMBOL[n]}" alt="">` : '';
    const cards = E.map(e => `
      <div class="elem-card" style="--ec:${e.cor}">
        <div class="elem-top"><div class="elem-sim">${sym(e.nome)}</div><h4>${e.nome}</h4></div>
        <p class="elem-tema">${e.tema}</p>
        <p class="elem-l"><b>Manifestação física:</b> ${e.manif}</p>
        <p class="elem-l"><b>Sub-elemento:</b> ${e.sub} — ${e.subm}</p>
        <p class="elem-l"><b>Afinidade:</b> forte contra <b>${e.bate}</b>, vulnerável a <b>${e.fraco}</b>.</p>
      </div>`).join('');
    return `
    ${this.bloco('Os quatro elementos', `
      <p>O paranormal se divide em quatro elementos principais. Cada um tem um tema, uma forma de se manifestar no mundo físico e um <b>sub-elemento</b> que faz a ponte para o próximo. Eles formam um ciclo: cada elemento é forte contra um e vulnerável a outro (quem é vulnerável sofre <b>dano dobrado</b>).</p>
      <div class="elem-grid">${cards}</div>`)}
    ${this.bloco('O ciclo', `
      <div class="ciclo"><img class="ciclo-sig" src="${typeof IMG_OCULTISTA !== 'undefined' ? IMG_OCULTISTA : ''}" alt="">
        <p><b>Conhecimento → Energia → Morte → Sangue → Conhecimento.</b></p>
        <p>Cada elemento é forte contra o próximo da seta e vulnerável ao anterior. Então: Conhecimento vence Energia, Energia vence Morte, Morte vence Sangue e Sangue vence Conhecimento.</p></div>`)}
    ${this.bloco('Medo e Realidade', `
      <p><b>Medo:</b> não é um quinto elemento "puro", mas a soma de todos eles — o terror primordial que nasce quando o Outro Lado se mostra por inteiro. Criaturas de Medo raramente podem ser só combatidas: é preciso <b>desvendar o enigma</b> por trás delas.</p>
      <p><b>Realidade:</b> é o nosso lado, o mundo comum e as pessoas normais. Na ficha de ameaças, as entradas de Realidade são pessoas e animais mundanos — o oposto do paranormal, e muitas vezes as vítimas dele. Sua manifestação "impossível" é o <b>Vislumbre de Deus</b> (matéria impossível), o que surge quando a Realidade é dobrada ao limite.</p>`)}
    `;
  },

  interludio() {
    const acao = (nome, tag, html) => `<div class="mec-acao"><div class="mec-acao-top"><h4>${nome}</h4>${tag ? `<span class="mec-tag">${tag}</span>` : ''}</div>${html}</div>`;
    const prato = (nome, combo, efeito, txt) => `<div class="mec-prato"><div class="mec-prato-nome">${nome}</div><p>${txt}</p><div class="mec-combo"><span>+ ${combo}</span>${efeito}</div></div>`;
    return `
    <div class="mec-destaque">Em cada interlúdio, cada personagem escolhe <b>até duas</b> das ações abaixo.</div>
    ${this.bloco('Alimentar-se', `
      <p>Não é um lanche qualquer: é uma refeição caprichada. Pode ser algo que o personagem cozinha com cuidado, uma encomenda de um lugar bom ou uma ida a um restaurante específico. Você escolhe <b>um prato</b> e recebe o efeito dele.</p>
      <p>Cada personagem só aproveita <b>uma refeição por interlúdio</b>. O mestre pode pedir que exista um lugar onde conseguir a comida, como um mercado ou o restaurante da pousada.</p>
      <div class="mec-pratos">
        ${prato('Prato Favorito', 'Relaxar', '<b>+2 SAN</b> a mais na recuperação.', 'A comida preferida do personagem, um pouco de conforto no meio do horror.')}
        ${prato('Prato Nutritivo', 'Dormir', 'A recuperação de <b>PV</b> sobe um nível (ex.: dobrada vira triplicada).', 'Uma refeição variada e saudável.')}
        ${prato('Prato Energético', 'Dormir', 'A recuperação de <b>PE</b> sobe um nível (ex.: dobrada vira triplicada).', 'Comida que deixa a mente desperta e concentrada.')}
        ${prato('Prato Rápido', 'Revisar Caso', '<b>+5</b> em um teste de perícia.', 'Fácil de preparar, mas ainda nutritivo: sobra mais tempo pro trabalho.')}
      </div>
      <p class="mec-obs">O efeito do prato só vale se o personagem também fizer a ação indicada no mesmo interlúdio.</p>`)}
    ${this.bloco('Dormir', `
      <p>Uma noite de sono ou um cochilo. O personagem recupera <b>PV e PE</b> a partir do seu <b>limite de PE por rodada</b> (Tabela 1.2), e a qualidade do lugar multiplica esse valor. Exemplo: com NEX 35% o limite é 7, então uma noite normal devolve 7 PV e 7 PE.</p>
      <table class="mec-tabela">
        <thead><tr><th>Condição</th><th>Recupera</th><th>Exemplo de lugar</th></tr></thead>
        <tbody>
          <tr><td><b>Precária</b></td><td>Metade</td><td>Dentro do carro, barraca de acampamento</td></tr>
          <tr><td><b>Normal</b></td><td>Igual ao limite de PE</td><td>Quarto simples com cama e banheiro</td></tr>
          <tr><td><b>Confortável</b></td><td>O dobro</td><td>Hotel ou pousada três estrelas</td></tr>
          <tr><td><b>Luxuosa</b></td><td>O triplo</td><td>Hotel de luxo, serviço vip, comida de alto nível</td></tr>
        </tbody>
      </table>
      <p>A condição disponível depende do <b>limite de crédito</b> do grupo e de onde vocês estão. Numa cidade pequena, por exemplo, nem com crédito alto dá pra ter luxo.</p>
      <p class="mec-obs">Só dá pra dormir uma vez por interlúdio.</p>`)}
    <div class="mec-acoes">
      ${acao('Relaxar', 'SAN', `<p>O personagem faz algo que acha gostoso pra descansar a cabeça. Funciona como <b>Dormir</b>, com a mesma tabela de condições, mas recupera <b>Sanidade</b> no lugar de PV e PE.</p><p>Em grupo rende mais: cada personagem que também relaxar no mesmo interlúdio dá <b>+1 SAN</b> extra a todos os participantes.</p><p class="mec-obs">Uma vez por interlúdio.</p>`)}
      ${acao('Exercitar-se', '+1d6', `<p>Correr, puxar ferro, treinar golpes. Rende um bônus de <b>+1d6</b> pra usar em um teste de <b>Agilidade, Força ou Vigor</b> até o fim da missão.</p><p class="mec-obs">Dá pra juntar vários bônus, até um total igual ao seu Vigor, mas só um por teste.</p>`)}
      ${acao('Ler', '+1d6', `<p>Um livro, artigo ou material útil pras suas perícias ou pro caso (meme da internet não conta). Rende <b>+1d6</b> pra usar em um teste de <b>Intelecto ou Presença</b> até o fim da missão.</p><p class="mec-obs">Dá pra juntar vários bônus, até um total igual ao seu Intelecto, mas só um por teste.</p>`)}
      ${acao('Manutenção', 'Itens', `<p>Consertar um item quebrado. Os PV do item voltam ao máximo.</p>`)}
      ${acao('Revisar Caso', 'Pistas', `<p>Repassar anotações e pistas. Escolha uma cena de investigação que já aconteceu e faça o teste de perícia que fizer sentido, como se estivesse lá de novo. Por exemplo: rever as fotos do local com Percepção. A DT segue as regras de <b>Ações de Investigação</b>.</p><p>Se passar, o personagem acha uma pista daquela cena que tinha escapado. Se não sobrou nenhuma, o mestre confirma que vocês já encontraram tudo.</p><p class="mec-obs">Dá pra usar essa ação duas vezes no mesmo interlúdio.</p>`)}
    </div>
    ${this.bloco('Combos que valem a pena', `
      <p>Como são só duas ações, o jeito de render mais é juntar um prato com a ação que ele potencializa:</p>
      <ul class="mec-lista">
        <li><b>Prato Favorito + Relaxar:</b> recupera mais Sanidade.</li>
        <li><b>Prato Nutritivo + Dormir:</b> recupera mais Vida.</li>
        <li><b>Prato Energético + Dormir:</b> recupera mais Esforço.</li>
        <li><b>Prato Rápido + Revisar Caso:</b> +5 no teste pra achar a pista.</li>
      </ul>`)}
    `;
  },
  patentes() {
    return `
    ${this.bloco('Patentes da Ordem', `
      <p>Conforme você acumula <b>Prestígio</b> (PP) cumprindo missões, sobe de patente dentro da Ordem. Cada patente libera um <b>limite de itens</b> por categoria (I a IV) e um nível de <b>crédito</b> para requisitar equipamento.</p>
      <table class="mec-tab"><tr><th>Patente</th><th>Prestígio</th><th>Itens (I / II / III / IV)</th><th>Crédito</th></tr>
      ${PATENTES.map(p => `<tr><td>${esc(p.nome)}</td><td>${p.pp}</td><td>${p.limite.join(' / ')}</td><td>${esc(p.credito)}</td></tr>`).join('')}</table>
      <p class="mec-obs">Ao escolher a patente na aba Inventário da ficha, os limites de itens e o crédito são preenchidos automaticamente.</p>`)}
    `;
  },
};

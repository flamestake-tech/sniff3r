// ===== Arquivos Secretos 07 (Vampiros e os terrores da fé) =====
// Conteúdo de jogo do pacote: origens, ritual Vampirismo, itens, as trilhas Monstruoso para Especialista e Ocultista
// e as criaturas. As fichas dos vampiros com nome próprio ficaram de fora, a pedido.
// O novo uso de Religião está em js/pericias-desc.js e as regras debaixo d'água em js/mecanicas.js.
// Textos escritos com palavras próprias; custos, dados, DTs, pré-requisitos e condições conforme o livro.
const AS7 = 'Arquivos Secretos 07';

window.LIVROS_EXTRA = window.LIVROS_EXTRA || [];
LIVROS_EXTRA.push({ nome: AS7, cls: 'fas7', img: 'img/livros/arquivos-secretos-07.jpg', nota: 'Arquivos Secretos 07 (Vampiros): pacote de conteúdo oficial de Ordem Paranormal, descrito com palavras próprias.' });

(function () {
  const add = (grupo, sub, nome, desc) => HABILIDADES.push({ grupo, sub, nome, desc, fonte: AS7 });

  // ---------- Origens ----------
  [
    ['Exorcizado', AS7,
      'Uma força sobrenatural enorme já tomou conta de você e usou seu corpo para fazer coisas que ninguém consegue explicar. Ela foi expulsa. Quase toda.',
      ['fortitude', 'ocultismo'], '', 'O Que Restou',
      'Um pedaço da criatura que possuiu você continua aí dentro. Escolha um elemento (menos Medo): você recebe RD 5 contra o dano dele. Em troca, na primeira vez que tiver contato com esse elemento em cada cena (presenciar um ritual, item amaldiçoado, criatura ou poder paranormal), perde 2 de Sanidade.'],
    ['Sensitivo Rebelde', AS7,
      'Você passou a vida lutando contra a própria sensibilidade paranormal, e ela nunca foi embora. As visões sempre voltam. Para você, o sobrenatural não depende de fé: é o dia a dia.',
      ['intuicao', 'vontade'], '', 'Sussurros e Vultos',
      'Quando lida com pessoas, vozes e vultos aparecem na sua cabeça e, por mais assustadores que sejam, ajudam você a entendê-las. Ao fazer um teste de Diplomacia, Enganação, Intimidação ou Intuição, você pode perder 2 de Sanidade para receber +5 nesse teste.'],
  ].forEach(o => {
    ORIGENS.push({ nome: o[0], fonte: o[1], desc: o[2], pericias: o[3], periciasTxt: o[4], poder: o[5], poderDesc: o[6] });
    add('Origens', 'Origens', o[5], `(${o[0]}) ${o[6]}`);
  });

  // ---------- Trilhas: Monstruoso (Especialista e Ocultista) ----------
  const TRILHA = 'Monstruoso (AS)';
  const ESPECIAL = ' Especial: é uma variante da trilha Monstruoso dos combatentes (SaH, pp. 17-21) e usa a Progressão de NEX da regra opcional Nível de Experiência e Nível de Exposição (SaH, p. 98), mesmo que o grupo não use essa regra. Você sofre todas as alterações do seu NEX nessa progressão e, se a regra estiver em uso, recebe o dobro de NEX sempre que se expõe ao paranormal.';
  const E = (s, m, c, e) => `<br><br><b>Sangue:</b> ${s}<br><br><b>Morte:</b> ${m}<br><br><b>Conhecimento:</b> ${c}<br><br><b>Energia:</b> ${e}`;
  const trilha = (classe, intro, poderes) => {
    if (typeof CLASSE_INFO !== 'undefined' && CLASSE_INFO[classe]) CLASSE_INFO[classe].trilhas[TRILHA] = [intro + ESPECIAL, poderes.map(p => p[0])];
    ['NEX 10%', 'NEX 40%', 'NEX 65%', 'NEX 99%'].forEach((nx, i) => add(classe, TRILHA, `${nx} - ${poderes[i][0]}`, poderes[i][1]));
  };

  const SEM_PV = 'Isso não muda seus PV, PE, Sanidade nem o número de perícias treinadas, e só vale para pontos seus, não os dados por itens ou rituais.';
  trilha('Especialista', 'A Realidade impõe limites ao seu corpo, e você não aceita nenhum deles. Com método e estratégia, usa o que o Outro Lado oferece para se transformar naquilo que acredita que deveria ser.', [
    ['Ser Experimentado', 'Você se torna treinado em Ocultismo (se já for, recebe +2). Escolha Sangue, Morte, Conhecimento ou Energia e sofra as consequências: –2 em Diplomacia, Enganação e Intuição. Uma vez por dia, você precisa fazer um experimento no próprio corpo, com uma ação completa, consumindo um componente ritualístico desse elemento. Fazendo, você recupera 1d8+1 PV e, até o fim do dia, recebe o efeito do seu elemento. Sem o experimento, passa o dia com efeitos parecidos com fome e sede (OPRPG, p. 292). Só dá para fazer um por dia. Se ganhar afinidade, tem de ser com esse elemento.'
      + E('seus músculos crescem. Você conta como Grande (+2 em manobras e –2 em Furtividade), soma sua Força em testes baseados nela e usa Força no lugar de Presença para calcular os PE.',
        'sua pele fica cinza e os olhos escurecem. Você recebe 2d6 PV temporários, uma ação padrão adicional por cena, soma seu Vigor em testes baseados nele e usa Vigor no lugar de Presença para calcular os PE.',
        'você força na mente um saber que não é seu. Escolha duas perícias: você conta como treinado nelas. Também soma seu Intelecto em testes baseados nele e usa Intelecto no lugar de Presença para calcular os PE.',
        'seu corpo reage mais rápido. Uma vez por rodada, saca um item como ação livre (soma com itens como a bandoleira), seus deslocamentos aumentam em 6m, soma sua Agilidade em testes baseados nela e usa Agilidade no lugar de Presença para calcular os PE.')],
    ['Ser Testado', 'Seu corpo se acostumou, e agora é preciso ir mais longe. A penalidade em Diplomacia, Enganação e Intuição vira –5. O experimento passa a recuperar 2d8+2 PV e dá também, até o fim do dia, o efeito do seu elemento. Em todos eles, você pode sacrificar pontos de um atributo (até ele chegar a 0) para ficar mais forte. ' + SEM_PV
      + E('seus ataques causam +1d6 de dano de Sangue e você recebe RD 2. Para cada ponto de Intelecto devorado, mais +1d6 de dano de Sangue e +2 de RD.',
        'você aguenta 1 turno a mais morrendo e recebe 2d8 PV temporários no início de cada cena. Para cada ponto de Força necrosado, mais 1 turno morrendo e +2d8 PV temporários no início de cada cena.',
        'você recebe +1d6 em testes baseados em Intelecto. Para cada ponto de Agilidade inexistido, mais +1d6 nesses testes.',
        'você recebe +1d6 em testes de ataque e +2 na Defesa. Para cada ponto de Vigor queimado, mais +1d6 em testes de ataque e +2 na Defesa.')],
    ['Ser Expurgado', 'Um dos seus braços dá lugar a algo superior, feito de componentes ritualísticos e alimentado pelos experimentos. Sua Presença cai 1 permanentemente e a penalidade em Diplomacia, Enganação e Intuição vira –1d20. O experimento passa a recuperar 3d8+3 PV e, até o fim do dia, ativa o braço do seu elemento. Sem o experimento, a parte paranormal fica inútil e você sofre as consequências (se for uma perna, por exemplo, fica lento).'
      + E('braço de carne viva, espinhos e lâminas. Força +1, +1d8 em ataques corpo a corpo, e o dano dado por Ser Testado vira +1d8. Uma vez por rodada, ao atacar com outra arma, gaste 1 PE para fazer também um ataque desarmado com esse braço.',
        'braço de ossos, madeira podre, lodo e cinzas. Vigor +1. Ao tocar um item com ele pela primeira vez, gaste 3 PE e escolha: envelhecer o item, que sofre 50 de dano de Morte (se alguém o segura e resiste, é preciso vencer a manobra quebrar), ou ver o passado dele, uma visão nebulosa de 1 minuto da última pessoa que o pegou e do que ela fez com ele.',
        'braço de ouro maldito coberto de Sigilos. Intelecto +1. Com uma ação completa e 3 PE, toque a sua cabeça para ficar sob Detecção de Ameaças discente até o fim da cena, ou a de outro ser para deixá-lo sob Mergulho Mental por 3 rodadas: sem sustentar PE, sem teste de resistência, sem poder aumentar a duração, e acaba se perder o contato. Quem resiste ao toque exige um ataque corpo a corpo bem-sucedido, e seres sem cabeça não são afetados.',
        'prótese metálica de cabos em sobrecarga. Agilidade +1. Com uma ação de movimento e 2 PE, você controla a matéria do braço até o fim da cena, atravessando superfícies sólidas, por exemplo: +5 em testes em que isso ajude, a critério do mestre. Com uma ação de interlúdio, pode acoplar nele um item de uma mão e usá-lo sem ocupar a mão.')],
    ['Ser Apavorante', 'Você chegou à fronteira entre gente e monstro, e a entidade cabe em você. Sua Presença cai mais 1 permanentemente e a penalidade em Diplomacia, Enganação e Intuição vira –2d20. O experimento passa a recuperar 4d8+4 PV e, até o fim do dia, o efeito de Ser Experimentado muda para:'
      + E('você conta como Enorme (+5 em manobras e –5 em Furtividade), soma sua Força em testes baseados nela e usa Força no lugar de Presença para calcular os PE. Além disso, Força +1 e aprende o ritual Vínculo de Sangue.',
        'você recebe 4d6 PV temporários, duas ações padrão adicionais por cena, soma seu Vigor em testes baseados nele e usa Vigor no lugar de Presença para calcular os PE. Além disso, Vigor +1 e aprende o ritual Distorção Temporal.',
        'escolha três perícias: você conta como expert nelas. Soma seu Intelecto em testes baseados nele e usa Intelecto no lugar de Presença para calcular os PE. Além disso, Intelecto +1 e aprende o ritual Controle Mental.',
        'três vezes por rodada, saca um item como ação livre (soma com itens como a bandoleira), seus deslocamentos aumentam em 12m, soma sua Agilidade em testes baseados nela e usa Agilidade no lugar de Presença para calcular os PE. Além disso, Agilidade +1 e aprende o ritual Teletransporte.')],
  ]);

  const ATR = { Sangue: 'Força', Morte: 'Vigor', Conhecimento: 'Intelecto', Energia: 'Agilidade' };
  const porEl = f => E(...['Sangue', 'Morte', 'Conhecimento', 'Energia'].map(f));
  trilha('Ocultista', 'Falar com a Realidade sempre foi mais difícil para você do que falar com o incompreensível. Então você fez do próprio corpo um canal, em conversa constante com uma entidade do Outro Lado.', [
    ['Ser Escarificado', 'Você recebe +2 em Ocultismo. Escolha Sangue, Morte, Conhecimento ou Energia e sofra as consequências: –2 em Diplomacia, Enganação e Intuição. Uma vez por dia, com uma ação completa, você precisa marcar no corpo os símbolos desse elemento, consumindo um componente ritualístico dele. Fazendo, você recupera 1d4 PE e, até o fim do dia, recebe o efeito do seu elemento. Sem isso, passa o dia com efeitos parecidos com fome e sede (OPRPG, p. 292). Só dá para fazer uma vez por dia. Se ganhar afinidade, tem de ser com esse elemento.'
      + porEl(el => `você usa ${ATR[el]} no lugar de Presença para calcular os PE e a DT dos seus rituais. Além disso, ${ATR[el]} +1.`)],
    ['Ser Perfurado', 'Os símbolos já fazem parte de você e exigem ficar à mostra. A penalidade em Diplomacia, Enganação e Intuição vira –5. A marcação diária passa a recuperar 1d6 PE e dá também, até o fim do dia, o efeito do seu elemento. Em todos eles, você recebe o poder Tatuagem Ritualística, que passa a valer para todos os rituais do elemento marcados na sua pele, e não só para os de alcance pessoal que têm você como alvo (se já tinha o poder, ele só muda para essa versão), e +5 em testes de concentração com esses rituais. Uma vez por cena, na situação indicada, você pode conjurar um ritual marcado na pele como reação:'
      + porEl(el => ({ Sangue: 'se estiver machucado ou sob uma condição de fadiga.', Morte: 'se estiver morrendo ou sob uma condição de sentidos.', Conhecimento: 'se estiver sob uma condição mental ou de medo.', Energia: 'se estiver sob uma condição de paralisia ou de sentidos.' })[el])],
    ['Ser Rasgado', 'A entidade não só escuta você: vive e respira aí dentro. Sua Presença cai 1 permanentemente e a penalidade em Diplomacia, Enganação e Intuição vira –1d20. A marcação diária passa a recuperar 1d8 PE e dá também, até o fim do dia, +2 na DT dos rituais do seu elemento marcados na pele e o efeito dele:'
      + E('ao conjurar um ritual de Sangue, você pode gastar uma ação de movimento e 2d8+2 PV para oferecer seu sangue a um aliado adjacente. Se ele aceitar e beber como reação, recebe +1d20 em testes baseados em Agilidade, Força e Vigor até o fim da cena.',
        'você aprende o ritual Cicatrização (se já o conhece, ele custa –1 PE, somando com outras reduções). Ao conjurar outro ritual de Morte, pode conjurar Cicatrização como ação de movimento.',
        'ao conjurar um ritual de Conhecimento, você pode gastar uma ação de movimento e 2 PE para ter revelações sobre o alvo: o mestre responde com sim ou não a 5 perguntas sobre a ficha, a história ou a personalidade dele. Se o alvo for você, em vez disso passa a ver coisas incorpóreas, invisíveis ou escondidas pelo paranormal até o fim da cena.',
        'ao conjurar um ritual de Energia, você pode gastar uma ação de movimento e 3 PE para se teletransportar até um espaço desocupado a 3m e receber, por 1 rodada, um bônus na Defesa igual aos PE gastos no ritual.')],
    ['Ser Mutilado', 'Os rituais marcados em você já não precisam ser chamados: estão sempre acordados, e só param com a sua morte. Sua Presença cai mais 1 permanentemente e a penalidade em Diplomacia, Enganação e Intuição vira –2d20. A marcação diária passa a recuperar 1d12 PE e dá também, até o fim do dia, o efeito do seu elemento:'
      + porEl(el => `${ATR[el]} +1. Você conjura rituais de ${el} marcados na pele sem fala, gestos nem componentes. Também aprende um ritual de ${el} de 4º círculo e um ritual de Medo de 4º círculo à sua escolha; esse de Medo recebe todos os benefícios da trilha, como se fosse de ${el}.`)],
  ]);

  // ---------- Ritual ----------
  const vasos = (atk, circ, pv, grau, treino) => '<ul style="margin:6px 0 0 18px">'
    + `<li><b>Visão:</b> lampejos da pessoa lutando pela vida. +${atk} em testes de ataque.</li>`
    + `<li><b>Audição:</b> você entende um pouco da linguagem dela. Se ela conjurava rituais de ${circ}º círculo, escolha um para conseguir conjurar normalmente.</li>`
    + `<li><b>Paladar:</b> a vitalidade dela passa para você. Recupera ${pv} PV.</li>`
    + `<li><b>Olfato:</b> você distingue o rastro de um único ser ligado a ela. +${atk} em testes para rastreá-lo.</li>`
    + `<li><b>Tato:</b> você repete o que ela sabia fazer. Se ela ${grau} em perícias, escolha uma para ficar ${treino} (se já for, recebe +2 nela).</li></ul>`;
  RITUAIS.push({
    fonte: AS7, nome: 'Vampirismo', elemento: 'Sangue', circulo: 2,
    execucao: 'Completa', alcance: 'Toque', alvo: '1 pessoa', duracao: 'Cena', resistencia: '',
    dano: '2d8+2', danoDiscente: '3d8+3', danoVerdadeiro: '4d8+4',
    desc: 'Você transforma o corpo de uma pessoa, viva ou morta, numa refeição paranormal até o fim da cena, e absorve dela memórias e instintos que o Sangue guardou. Quem gastar 1 minuto se alimentando recebe os efeitos dos vasos sanguíneos que escolher consumir, até o fim da cena. Cada tipo de vaso só pode ser consumido uma vez, e o mesmo corpo não pode ser alvo deste ritual de novo depois da cena. A rolagem do ritual é a cura dos Vasos do Paladar.'
      + vasos(5, 1, '2d8+2', 'era treinada', 'treinado'),
    peDiscente: 5, discente: 'Os efeitos dos vasos mudam. Requer 3º círculo.' + vasos(10, 2, '3d8+3', 'era veterana', 'veterano'),
    peVerdadeiro: 10, verdadeiro: 'Os efeitos dos vasos mudam. Requer 4º círculo e afinidade.' + vasos(15, 3, '4d8+4', 'era expert', 'expert'),
  });

  // ---------- Itens ----------
  [
    ['Carranca Caçadora', 'II', 2, 'Item paranormal. Uma cabeça de fera esculpida num tronco, com olhos que parecem se mexer quando você olha de lado. Coloque na boca dela algum material ligado a uma criatura paranormal (roupa rasgada por um zumbi de sangue, cabelo sujo do Lodo de um esqueleto) e os olhos apontam o caminho até a criatura, ou até o último lugar onde ela esteve antes de sumir da Realidade. O caminho indicado é sempre o mais perigoso. O efeito dura 10 minutos; depois, a carranca consome o material e nunca mais serve para achar essa mesma criatura, mas ainda serve para outras.'],
    ['Pé de Coelho', 'I', 1, 'Item paranormal, vestimenta. Uma pata de bicho que promete sorte a trapaceiros, à custa de sangue inocente. Uma vez por cena, com uma ação de movimento, você a esfrega e sopra: até o fim da cena, recebe +1d4 em todos os seus testes. Mas, sempre que esse d4 der ímpar, acontece algum acidente com o seu pé (bate o dedinho, cai um tijolo, torce de leve) e você perde 1d4 PV.'],
    ['Sal Dourado', 'I', 1, 'Item paranormal. Sal feito com ouro usado em rituais de Conhecimento, receita antiga da Ordo Realitas para afastar criaturas de Sangue. Faça uma linha numa porta ou janela (3 usos esvaziam o saleiro) ou um círculo (1 uso esvazia o saleiro). Criaturas de Sangue de VD 80 ou menos que tentem cruzar o sal testam Vontade (DT 20). Passando, cruzam, mas ficam frustradas até o fim da cena. Falhando, ficam frustradas e não conseguem atravessar até o fim da cena.'],
  ].forEach(g => GERAIS.push({ tipoItem: 'geral', fonte: AS7, nome: g[0], categoria: g[1], espacos: g[2], desc: g[3] }));
  [
    ['Cajado da Cruz de Sangue', 'Sangue', 'III', 2, 'Um cajado antigo e pesado, forjado com metal tirado de sangue humano, com uma cruz de lâminas na ponta. Arma simples, corpo a corpo e de duas mãos: 1d12 de corte, crítico 20/x2. É ágil e pode ser usada com Combater com Duas Armas (e poderes parecidos) para ataques adicionais, como se fosse uma arma de uma mão e uma leve. Nas mãos de um ocultista que conheça pelo menos um ritual de Sangue, seus rituais e poderes de Sangue custam –1 PE, têm +1 na DT e causam +1 dado de dano do mesmo tipo.'],
    ['Terço Maculado', 'Sangue', 'II', 1, 'Vestimenta. Um símbolo religioso corrompido por uma promessa falsa, de contas vermelhas afiadas como espinhos numa corrente que irrita a pele. Ao vesti-lo, você herda uma súplica do dono original, definida pelo mestre (como o pedido para proteger uma filha). Sempre que agir a favor dela e isso envolver um teste, recebe +2d10 nele. O preço: enquanto estiver vivo, você não consegue mais tirá-lo; tentar falha sempre e custa 2d10 PV. Agir diretamente contra a súplica, a critério do mestre, também custa 2d10 PV. Só há duas saídas: outra pessoa decepar a parte do corpo onde ele está, ou cumprir a súplica, o que faz dele um terço comum.'],
  ].forEach(a => AMALDICOADOS.push({ tipoItem: 'amaldicoado', fonte: AS7, nome: a[0], elemento: a[1], categoria: a[2], espacos: a[3], desc: a[4] }));
  if (typeof ARMAS_AMALDICOADAS !== 'undefined') {
    ARMAS_AMALDICOADAS['Cajado da Cruz de Sangue'] = { proficiencia: 'Armas Simples', tipo: 'Corpo a Corpo', empunhadura: 'Duas Mãos', dano: '1d12', critico: 20, mult: 2, tipoDano: 'Corte', alcance: '' };
    AMALDICOADOS.forEach(aplicarArmaAmaldicoada);
  }

  // ---------- Criaturas ----------
  const at = (tipo, nome, ataque, teste, dano, desc = '', critico = '') => ({ tipo, nome, ataque, teste, dano, critico, desc });
  const hab = (tipo, nome, desc, dano = '') => ({ tipo, nome, ataque: '', teste: '', dano, critico: '', desc });
  const A = o => AMEACAS_BASE.push(Object.assign(novaAmeaca(), { base: true, fonte: AS7, deslocamento: '9m / 6q', duploElemento: true }, o));

  A({ id: 'as7-incinerado', imagem: 'img/ameacas/incinerado.webp', nome: 'Incinerado', elemento: 'Energia', elementos2: ['Sangue'], vd: 60,
    presenca: 'DT 19 · 3d6 mental · NEX 35% é imune', presencaDano: '3d6',
    percepcao: '-2d20', iniciativa: '3d20+10', defesa: 21, fortitude: '2d20+5', reflexos: '3d20+10', vontade: '-2d20', pv: 100,
    imunidades: 'Fogo', resistencias: 'Balístico, corte e perfuração 5 · Sangue 10 · Energia 20', vulnerabilidades: 'Balístico, fogo e Morte',
    attrs: { agi: 3, for: 3, int: 0, pre: 0, vig: 2 },
    habilidades: [
      { nome: 'Combustão Caótica', desc: 'As chamas que o sustentam também o consomem: no início de cada turno, perde 10 PV. Machucado (50 PV ou menos), a dor o deixa ainda mais caótico e ele passa a ter duas ações padrão por turno.' },
      { nome: 'Consumido pelo Caos', desc: 'Quem ficar com 0 de Sanidade ou 0 PV enquanto está em chamas e em alcance curto do incinerado morre na hora, tomado pelo fogo, e vira outro incinerado, que age a partir da rodada seguinte.' },
      { nome: 'Natureza Incendiária', desc: 'Prefere sempre botar fogo nas coisas: mira as labaredas no que queima ou explode, como combustíveis, explosivos e munições.' },
    ],
    acoes: [
      at('Padrão', 'Disparo de Labaredas', 'Distância · curto x2', '3d20+10', '2d8+5', 'Dano de fogo, e o alvo fica em chamas.'),
      hab('Reação', 'Alimentar as Chamas', 'Quando um ser em alcance curto sofre dano da condição em chamas, recupera PV iguais à metade desse dano.'),
      hab('Reação', 'Instabilidade Ígnea', 'Ao chegar a 0 PV, o corpo é consumido e explode num raio de 6m: 5d10 pontos de dano (metade mental, metade Energia) e os seres na área ficam em chamas (Reflexos DT 19 reduz à metade e evita a condição).', '5d10'),
      hab('Padrão', 'Agonia Incandescente', 'Solta um berro que ecoa pelas chamas e invade a mente das pessoas num raio de 18m: 3d6 pontos de dano mental (Vontade DT 19 reduz à metade). Quem estiver em chamas sofre –5 nesse teste.', '3d6'),
    ],
    desc: 'Surge quando um corpo é queimado num lugar onde a Energia enfraqueceu a Membrana. O cadáver se levanta ainda ardendo, em agonia extrema, derretendo e virando mais fogo a cada instante. Aparece por pouco tempo: quanto mais as chamas consomem o corpo, mais instável ele fica, até desabar num plasma caótico que explode.' });

  A({ id: 'as7-stryzga', imagem: 'img/ameacas/stryzga.webp', nome: 'Stryzga', elemento: 'Sangue', elementos2: ['Morte'], vd: 120,
    presenca: 'DT 23 · 4d6 mental · NEX 50% é imune', presencaDano: '4d6',
    sentidos: 'Visão no escuro', percepcao: '4d20+10', iniciativa: '3d20+10', defesa: 28, fortitude: '2d20+5', reflexos: '3d20+10', vontade: '4d20+10', pv: 240,
    resistencias: 'Balístico, impacto e perfuração 10 · Químico e Sangue 20', vulnerabilidades: 'Balístico, fogo e Morte',
    deslocamento: '9m / 6q · Escalada 12m / 8q · Voo 12m / 8q', attrs: { agi: 3, for: 2, int: 3, pre: 4, vig: 2 },
    periciasL: [['Acrobacia', '3d20+10'], ['Furtividade', '3d20+20']],
    habilidades: [
      { nome: 'Absorver Essência', desc: 'Depois de se alimentar três vezes ou mais de um alvo, recebe +1d20 em testes contra ele.' },
      { nome: 'Dois Corações', desc: 'Quando mata uma pessoa, começa uma maldição: se a stryzga não for morta e queimada em 1d4+3 dias, outra stryzga surge na sepultura mais próxima do lugar da morte.' },
      { nome: 'Ecos de Essência', desc: 'Guarda pedaços do inconsciente de quem teve o sangue consumido (nomes, personalidade, trejeitos, emoções) e usa isso para achar novas presas. Contra alguém ligado a uma dessas pessoas, recebe +1d20 em testes.' },
    ],
    acoes: [
      at('Padrão', 'Mordida e Garras', 'Corpo a corpo x2', '3d20+15', '4d10+10', 'Dano de corte.'),
      hab('Livre', 'Imitar Voz', 'Imita a voz de alguém de quem já se alimentou. Contra um ser em alcance curto que a voz possa abalar, causa 4d6 pontos de dano mental (Vontade DT 23 reduz à metade).', '4d6'),
      hab('Reação', 'Alimentar-se', 'Ao acertar mordida e garras, se alimenta de parte do alvo (conta para Absorver Essência).'),
      hab('Reação', 'Constrição', 'Ao acertar mordida e garras num alvo Médio ou menor, pode agarrá-lo (teste 3d20+15). Se já estiver voando com um alvo agarrado, uma vez por rodada pode apertá-lo: 4d10+10 pontos de dano de corte (Fortitude DT 23 reduz à metade). Não pode usar Constrição e Quebra-Ossos na mesma rodada.', '4d10+10'),
      hab('Reação', 'Quebra-Ossos', 'Ao acertar mordida e garras num alvo Médio ou menor, pode agarrá-lo (teste 3d20+15). Se já estiver voando com um alvo agarrado, uma vez por rodada pode soltá-lo da altura que quiser: dano de queda pela altura (OPRPG, p. 292) mais 4d6. Não pode usar Quebra-Ossos e Constrição na mesma rodada.', '4d6'),
      hab('Reação', 'Rasante Silencioso', 'Ao atingir um alvo desprevenido ligado a alguém de quem já absorveu a essência, o susto causa mais 4d6 pontos de dano mental e o deixa apavorado até o fim da cena (Vontade DT 23 reduz o dano à metade e a condição para abalado).', '4d6'),
    ],
    desc: 'Vem das lendas polonesas: quem nasce com dois corações não morre de verdade e volta, na segunda vida, como uma ave monstruosa. À noite, só se veem os olhos, dois pontos de luz que somem no escuro. Ela conhece as vítimas por dentro, fala com a voz delas na janela e usa a saudade de quem ficou para escolher a próxima presa.' });

  // Apóstata: uma ficha pronta para cada estágio (os bônus de cada rito já somados)
  const ENIGMA_AP = 'Escondida atrás dos seus ídolos, a apóstata é uma maldição que cria raízes na fé e no medo e se fortalece a cada cerimônia em seu nome. Enquanto os ídolos a protegem, ela mantém as imunidades e não pode ser derrotada de vez. A única forma de expô-la é interromper um dos ritos antes do fim. Aí a verdadeira forma aparece: por 3 rodadas, ela perde todas as imunidades e ganha deslocamento 9m / 6q, podendo ser enfrentada normalmente. Depois disso, volta para trás dos ídolos e recupera as imunidades e os PV perdidos. Se o último rito for concluído, ela perde as imunidades e abandona os ídolos por vontade própria, na forma completa, moldada pelos medos e crenças de cada vítima. Seu único objetivo passa a ser matar todos os seguidores; se conseguir, volta ao VD 80 e o ciclo recomeça.';
  const DESC_AP = 'Uma entidade nascida do esquecimento. Ela planta nas pessoas a lembrança de uma fé que nunca existiu e se esconde no vazio atrás de uma parede rachada, coberta de imagens de divindades que ninguém mais conhece. Quem é tocado por ela jura que sempre foi devoto e faz de tudo para trazer mais gente para diante dos ídolos.';
  [
    { n: 1, nome: 'Apóstata', vd: 80, b: 0, def: 23, pv: 111, pres: 'DT 20 · 3d8 mental · NEX 40% é imune', pd: '3d8' },
    { n: 2, nome: 'Apóstata (após o 1º rito)', vd: 160, b: 10, def: 34, pv: 333, pres: 'DT 25 · 4d8 mental · NEX 55% é imune', pd: '4d8' },
    { n: 3, nome: 'Apóstata (após o 2º rito)', vd: 240, b: 15, def: 42, pv: 555, pres: 'DT 31 · 6d8 mental · NEX 75% é imune', pd: '6d8' },
    { n: 4, nome: 'Apóstata (forma completa)', vd: 320, b: 20, def: 50, pv: 777, pres: 'DT 40 · 9d6 mental · NEX 95% é imune', pd: '9d6' },
  ].forEach(s => {
    const t = (d, k) => d + (k + s.b ? '+' + (k + s.b) : ''), dn = d => d + (s.b ? '+' + s.b : '');
    const acoes = [
      at('Padrão', 'Flagellum', 'Distância · curto' + (s.n > 2 ? ' x' + (s.n - 1) : ''), t('3d20', 10), dn('6d10'), 'Dano mental.'),
      s.n >= 2 && hab('Reação', 'Idololatria', 'Sempre que acerta um flagellum, absorve a devoção da vítima e recupera PV iguais à metade do dano causado.'),
      s.n >= 4 && hab('Reação', 'Gnosis Absoluta', 'Quando sofre dano, entende na hora a natureza dele e nunca mais esquece o agressor: recebe +5 de RD contra aquele tipo de dano, de forma cumulativa e permanente.'),
      hab('Livre', 'Funes Ligantes', `Uma vez por rodada, ao acertar um flagellum, pode agarrar o alvo com seus fios (teste ${t('3d20', 15)}), até dois personagens por vez. Cada fio pode ser atacado (mesmas estatísticas da apóstata, mas com 22 PV). Destruir um fio solta o agarrado e faz a apóstata perder PV iguais aos PV máximos do fio.`),
      s.n >= 4 && hab('Livre', 'Gnosis Implicata', 'Ao acertar um flagellum, o alvo fica vulnerável a dano mental até o fim da cena.'),
      hab('Livre', 'Potentiam Absorbere', `Drena cada ser agarrado por ela: ${dn('2d8')} pontos de dano mental. Além disso, para cada ser agarrado, pode fazer um flagellum adicional.`, dn('2d8')),
      s.n >= 3 && hab('Movimento', 'Visio Vetita', `Uma aura de horror absoluto atinge todos num raio de 18m que possam vê-la: ${dn('6d8')} pontos de dano mental (Vontade DT 35 reduz à metade). Uma falha crítica nesse teste deixa o alvo cego para sempre.`, dn('6d8')),
      s.n >= 3 && hab('Completa', 'Vacuitatem Observa', 'A parede se abre com o contorno exato de um ser em alcance médio. O alvo fica fascinado e, enquanto estiver assim, gasta todas as ações tentando atravessar a abertura (Vontade DT 30 evita; +5 na DT se estiver agarrado pelos fios).'),
    ].filter(Boolean);
    A({ id: 'as7-apostata-' + s.n, imagem: 'img/ameacas/apostata.webp', nome: s.nome, elemento: 'Conhecimento', elementos2: ['Morte'], vd: s.vd,
      presenca: s.pres, presencaDano: s.pd, percepcao: t('3d20', 10), iniciativa: t('2d20', 0), defesa: s.def, fortitude: t('2d20', 5), reflexos: t('2d20', 0), vontade: t('3d20', 10), pv: s.pv,
      imunidades: s.n < 4 ? 'Dano e todas as condições (veja o Enigma de Medo)' : '', resistencias: `Balístico, corte, impacto e Morte ${5 + s.b} · Conhecimento ${20 + s.b}`, vulnerabilidades: 'Sangue',
      deslocamento: s.n < 4 ? '0m / 0q' : 'Voo 12m / 8q', attrs: { agi: 2, for: 2, int: 3, pre: 4, vig: 2 },
      habilidades: [
        { nome: 'Estágios', desc: `Esta é a ficha de VD ${s.vd}${s.b ? `, já com +${s.b} em testes, rolagens de dano e RD` : ''}. A apóstata muda de ficha a cada rito concluído: VD 80, 160 (1º rito), 240 (2º rito) e 320 (3º rito).` },
        { nome: 'Mentem Corrumpere', desc: `Quando alguém falha contra a presença perturbadora, ela pode trocar o dano mental por uma contaminação, que funciona como uma doença (OPRPG, p. 291) sem teste para evitar. Nesta ficha, novos infectados começam no estágio ${['I', 'II', 'III', 'IV'][s.n - 1]}. Os estágios avançam com os ritos, e a cura só vem com a morte da criatura. No início de cada dia, o infectado testa Vontade (DT 20 +1 por dia infectado). Falhando, não consegue se afastar mais de 90m da apóstata e, se estiver mais longe, faz de tudo para voltar. Ela pode deixar um infectado sair para atrair mais vítimas.` },
        { nome: 'Estágio I', desc: 'Acredita que sempre foi devoto de uma crença esquecida. Fica treinado em Religião (se já for, +2). Falhando no teste diário por 2 dias seguidos, é obrigado a começar o primeiro rito.' },
        { nome: 'Estágio II', desc: 'Surgem lacunas na memória. Recebe +5 em Religião, fica alquebrado e começa toda cena desprevenido por 1 rodada. Falhando por 3 dias seguidos, é obrigado a começar o segundo rito.' },
        { nome: 'Estágio III', desc: 'Além dos efeitos anteriores, se não tiver falhado no teste diário, não consegue atacar a apóstata até ser atacado por ela. Falhando por 4 dias seguidos, é obrigado a começar o último rito.' },
        { nome: 'Estágio IV', desc: 'A apóstata não precisa mais dos fiéis e os abandona. O infectado se sente rejeitado por qualquer divindade e fica esmorecido e abalado.' },
        { nome: 'Murus Idolorum', desc: 'Ela se esconde no vazio atrás da parede de ídolos. Qualquer ser ou objeto que a atravesse sofre 20d12 pontos de dano de Conhecimento; se chegar a 0 PV, é inexistido e morre na hora. Todos diante da parede sabem que não devem tocar no vazio.' },
        { nome: 'Ritus', desc: 'Ela obriga os fiéis a fazer ritos que danificam a Membrana e a fortalecem. Cada um é um teste estendido de Religião de complexidade baixa (OPRPG, p. 77). Todos os infectados que falharam no teste diário são forçados a participar e ajudam automaticamente até o rito acabar ou ser interrompido.' },
        { nome: 'Primeiro Rito (Religião DT 25)', desc: 'Os fiéis cobrem pisos e paredes com símbolos e trechos de crenças que ninguém lembra. No fim, todos os infectados passam ao estágio II e a apóstata vai para VD 160.' },
        { nome: 'Segundo Rito (Religião DT 30)', desc: 'Um vazio com contorno humano se abre entre os ídolos. Os fiéis escolhem e enfeitam uma vítima, que é forçada a atravessá-lo. No fim, todos os infectados passam ao estágio III e a apóstata vai para VD 240.' },
        { nome: 'Terceiro Rito (Religião DT 35)', desc: 'Várias aberturas se abrem, uma para cada pessoa. Os participantes fazem um teste estendido de Vontade de complexidade baixa para resistir; quem falha caminha por vontade própria até a sua e a atravessa. Se pelo menos metade falhar, o rito se completa: os infectados passam ao estágio IV e a apóstata vai para VD 320.' },
      ],
      acoes, enigma: ENIGMA_AP, desc: DESC_AP });
  });
})();

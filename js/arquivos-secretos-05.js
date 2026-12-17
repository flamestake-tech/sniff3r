// ===== Arquivos Secretos 05 (a Transmissão / TV Varminho e os Alheios) =====
// Conteúdo de jogo do pacote: origens, poderes de classe, poderes gerais, poderes paranormais
// (incluindo os de Transmissão), trilha Criptologista do Oculto, itens e as criaturas Alheias.
// Textos escritos com palavras próprias; custos, dados, DTs, pré-requisitos e condições conforme o livro.
// Criaturas de Transmissão pertencem a Conhecimento e Energia ao mesmo tempo.
const AS5 = 'Arquivos Secretos 05';

window.LIVROS_EXTRA = window.LIVROS_EXTRA || [];
LIVROS_EXTRA.push({ nome: AS5, cls: 'fas5', img: 'img/livros/arquivos-secretos-05.jpg', nota: 'Arquivos Secretos 05 (a Transmissão e os Alheios): pacote de conteúdo oficial de Ordem Paranormal, descrito com palavras próprias.' });

(function () {
  const add = (grupo, sub, nome, desc) => HABILIDADES.push({ grupo, sub, nome, desc, fonte: AS5 });

  // ---------- Origens ----------
  [
    ['Ufólogo', AS5,
      'Você sempre soube que não estamos sozinhos no universo. Muita gente já chamou você de lunático, mas algo dizia que suas teorias estavam no caminho certo. De tanto pesquisar o espaço, sinais no céu e seres de outros planetas, você acabou percebendo que o oculto não mede distâncias: onde há medo, há algo incompreensível à espreita.',
      ['ciencias', 'ocultismo'], '', 'Minha Teoria Absurda',
      'Uma vez por missão em que haja algo a investigar, você pode gastar 10 minutos expondo ao grupo sua tese sobre as prováveis respostas da investigação — obviamente, antes de terem todas as respostas. Se, no fim da missão, a tese se provar correta, você recebe +3 PE máximos e atuais.'],
    ['Funcionário de Beira de Estrada', AS5,
      'Longe das grandes cidades, em paradas de viagem e postos de gasolina, você dava o seu melhor atendendo viajantes cansados. Entre madrugadas adentro e caminhões barulhentos, lendas urbanas e relatos horripilantes foram chegando aos seus ouvidos e atiçando sua curiosidade.',
      ['fortitude', 'intuicao'], '', 'Turno Invertido',
      'Uma vez por missão, numa cena de interlúdio, você recebe os benefícios da ação dormir sem precisar realizá-la. Além disso, recebe +2 em testes contra qualquer efeito que tente deixá-lo inconsciente.'],
  ].forEach(o => {
    ORIGENS.push({ nome: o[0], fonte: o[1], desc: o[2], pericias: o[3], periciasTxt: o[4], poder: o[5], poderDesc: o[6] });
    add('Origens', 'Origens', o[5], `(${o[0]}) ${o[6]}`);
  });

  // ---------- Poderes de classe ----------
  [
    ['Aura de Confiança', 'Ter você do lado no combate é inspirador. Todos os seus aliados num raio de 18m recebem +5 em testes de Iniciativa e em testes contra presença perturbadora (você mesmo não recebe esses bônus).'],
    ['Fôlego de Emergência', 'Uma vez por cena, com uma ação de movimento, você se recompõe no meio do conflito e recupera 1d8 + Vigor PV ou PE, à sua escolha. Só pode ser usado se houver alguma ameaça presente.'],
    ['Parede de Carne', 'Seu corpo robusto fornece cobertura leve (+5 na Defesa) para aliados em espaços adjacentes a você. Pré-requisito: Vig 3 ou For 3.'],
  ].forEach(([n, d]) => add('Combatente', 'Poderes de Combatente', n, d));
  [
    ['Adepto do Escuro', 'Você ignora camuflagem leve e total causada por escuridão. Além disso, recebe +2 em testes de Investigação feitos em ambientes de penumbra (pouca luz, só lanternas ou velas, pôr do sol etc.).'],
    ['Saudosista Hi-Tech', 'Você recebe +5 em testes de Tecnologia com aparelhos eletrônicos anteriores aos anos 2000. Além disso, consegue fazer gambiarras e bizarrices tecnológicas para que eles funcionem junto com aparelhos digitais do novo milênio.'],
    ['Treinado nas Telas', 'As horas de videogame deram a você olhos treinados e um tempo de reação muito melhor. Ao fazer um teste de Iniciativa ou de Reflexos, você pode gastar 2 PE para usar Intelecto no lugar de Agilidade nesse teste.'],
  ].forEach(([n, d]) => add('Especialista', 'Poderes de Especialista', n, d));
  [
    ['Catálogo de Criaturas Ambulante', 'Sua memória para criaturas é imbatível. Você recebe +5 em testes de Ocultismo para identificar criaturas paranormais e pode fazer isso sem vê-las pessoalmente, só analisando algum vestígio deixado no ambiente.'],
    ['Meditação Ocultista', 'Você ganha uma nova ação de interlúdio: meditação. Com ela, recupera pontos de esforço conforme seu limite de PE por rodada e a condição da meditação, uma vez por interlúdio. Normal: recupera o dobro do seu limite de PE (com NEX 35%, limite 7, recupera 14 PE). Precária: metade disso. Confortável: o triplo. Luxuosa: o quádruplo.'],
    ['Ruído de Comunicação', 'Nem tudo é o que parece. Quando um alvo em alcance curto recebe um efeito (bônus ou penalidade) em dados rolados — dados a mais em testes de perícia, em rolagens de dano, uma condição como frustrado etc. —, você pode gastar uma reação e 4 PE para inverter esse efeito, transformando bônus em penalidade ou vice-versa, até o fim da cena.'],
  ].forEach(([n, d]) => add('Ocultista', 'Poderes de Ocultista', n, d));

  // ---------- Poderes gerais ----------
  [
    ['Apaixonado por Veículos', 'Você se tornou um amante de veículos. Você se torna treinado em Pilotagem (se já for, recebe +2 nela). Além disso, a critério do mestre, qualquer teste que fizer para garantir a segurança do veículo em si recebe +1d20. Se a mesa usar a regra de Veículos Operacionais (AS #03, p. 125), você pode adicionar 1 regalia ao seu veículo sem contar no limite de regalias dele. Pré-requisito: Agi 2.'],
    ['Desafiar o Ego', 'Uma vez por rodada, quando vê um aliado atacar, você pode usar uma reação e 1 PE para gritar palavras de incentivo ou provocação. Se o ataque acertar, ele causa dano extra igual à sua Presença; se errar, você recupera o PE gasto. Pré-requisito: Pre 2.'],
    ['Direção Defensiva', 'Você é um motorista precavido. Você se torna treinado em Pilotagem (se já for, recebe +2 nela). Além disso, enquanto você dirige, todos os seres dentro do veículo, incluindo você, recebem +2 na Defesa e em testes de resistência. Com a regra de Veículos Operacionais (AS #03, p. 125), o veículo também recebe +2 na Defesa.'],
  ].forEach(([n, d]) => add('Poderes Gerais', 'Poderes Gerais', n, d));

  // ---------- Poderes paranormais ----------
  [
    ['Energia', 'Ácido Corrosivo', 'Gastando 1 PE, você expele pelas mãos um ácido grosso e corrosivo. Até o fim da cena, recebe +2 em testes de ataque desarmado e +5 em rolagens de dano desarmado, e seu dano desarmado passa a ser químico. Se estiver usando uma arma corpo a corpo, pode aplicar o poder nela (+2 nos ataques, +5 no dano e dano químico), mas, se ela não for um item amaldiçoado, o ácido a destrói no fim da cena. Afinidade: os bônus mudam para +4 nos testes de ataque e +10 nas rolagens de dano.'],
    ['Conhecimento', 'Dead Man Switch', 'Perto da morte, seu conhecimento passa a ser transmitido como um sinal para a mente de quem você confia. Enquanto estiver machucado, você pode escolher um alvo em alcance médio e uma perícia em que seja treinado: ele recebe o mesmo grau de treinamento que você nela. O efeito acaba quando você voltar a ter mais da metade dos PV máximos ou quando morrer. Afinidade: você escolhe até três alvos e uma perícia adicional; e, se morrer depois de usar o poder, os últimos alvos mantêm as perícias transmitidas até o fim da missão.'],
    ['Conhecimento', 'Paralinguística Ampliada', 'Há mais verdade na sua mente do que você gostaria. Você recebe +5 em testes para tentar compreender "linguagens" do Outro Lado, como os Sigilos de Conhecimento, e aprende o ritual Compreensão Paranormal (se já o conhece, ele passa a custar –1 PE). Afinidade: o bônus muda para +10 e você fica sempre sob efeito de Compreensão Paranormal na forma discente.'],
  ].forEach(([el, n, d]) => add('Poderes Paranormais', el, n, d));

  // Poderes de Transmissão: só funcionam quando dois ou mais seres têm o mesmo poder
  add('Poderes Paranormais', 'Transmissão', 'Sobre os poderes de Transmissão', 'Transmissão é o elemento ligado aos Sinos de Tenebris, que une Conhecimento e Energia. Um poder paranormal de Transmissão segue a mesma lógica dos outros, com duas diferenças: para recebê-lo, é preciso ter se conectado com o Sino de Transmissão, e ele só funciona quando dois ou mais seres têm o mesmo poder. Os poderes do livro servem também de inspiração para criar outros.');
  [
    ['Conexão Comunicativa', 'Você se comunica telepaticamente com qualquer ser que tenha este poder num raio de 90m, como se estivessem na mesma chamada de rádio, e sabe onde estão os seres com este poder nesse raio. Além disso, recebe +2 em testes de resistência contra efeitos negativos vindos da comunicação de Alheios para cada outro ser com este poder dentro do raio.'],
    ['Sincronia Conectiva', 'Se você e outros seres têm este poder, todos podem gastar uma reação e 3 PE para ficar em sincronia até o fim da cena. Para todos em sincronia: ao testar Iniciativa, você pode ficar com o seu resultado ou com o de qualquer outro ser sincronizado que fez o mesmo teste; você sabe todos os itens que os outros sincronizados carregam; sabe o que cada um vai fazer antes que faça e pode opinar nessas ações; pode gastar PE dos outros sincronizados nas suas habilidades; e pode assumir uma perda ou dano que outro ser sincronizado sofreria, resolvendo como se você fosse o alvo (não vale para efeitos que afetam Sanidade, como dano mental).'],
    ['Transmissão de Perícia', 'Uma vez por cena, com uma ação de movimento e 2 PE, você se conecta às perícias de um único outro ser em alcance curto que tenha este poder. Escolha uma perícia dele: até o fim da cena, você testa essa perícia usando os valores dele no lugar dos seus. Bônus temporários que ele tenha na perícia (de um ritual, por exemplo) não são transmitidos, só os valores permanentes.'],
    ['Transmissão de Poder', 'Uma vez por cena, com uma ação de movimento e 3 PE, você se conecta aos poderes de um único outro ser em alcance curto que tenha este poder. Escolha um poder dele cujos pré-requisitos você cumpra: você pode usá-lo, como se estivesse na sua ficha, até o fim da cena.'],
    ['Transmissão de Ritual', 'Uma vez por cena, com uma ação de movimento e 3 PE, você se conecta aos rituais de um único outro ser em alcance curto que tenha este poder. Escolha um ritual dele cujos pré-requisitos para conjurar você cumpra: você pode usá-lo, como se estivesse na sua ficha, até o fim da cena.'],
  ].forEach(([n, d]) => add('Poderes Paranormais', 'Transmissão', n, d));

  // ---------- Trilha de Ocultista: Criptologista do Oculto ----------
  const TRILHA = 'Criptologista do Oculto (AS)';
  const cripto = [
    ['Método Intuitivo', 'Você recebe o poder Criar Selo (OPRPG, p. 33). Se recebê-lo de novo, dobra a quantidade máxima de selos que pode ter ao mesmo tempo. Você cria 2 selos com uma ação de interlúdio, em vez de 1, e esse número aumenta em +1 para cada outra habilidade desta trilha que você tiver.'],
    ['Caligrafia Eficiente', 'Seus selos são mais fáceis de usar: o teste para usar o selo de um ritual que o usuário não conhece passa a ser Ocultismo (DT 10 + custo em PE do ritual). Além disso, você recebe +5 em testes para identificar rituais.'],
    ['Decifrar à Distância', 'Ao usar um Selo Paranormal, você não precisa empunhá-lo nem lê-lo em voz alta: basta conseguir lê-lo, mesmo que só mentalmente, desde que o selo esteja no máximo em alcance curto. Além disso, recebe +5 em testes para compreender "linguagens" do Outro Lado, como Sigilos e Sinais.'],
    ['Selo Supremo', 'Seus selos dispensam testes de Ocultismo para serem usados. Além disso, os rituais dos seus selos mudam: se pedirem teste de resistência, a DT aumenta em +5; se causarem dano, a rolagem ganha +3 dados do mesmo tipo; e, se forem usados numa forma avançada (discente ou verdadeira), quem usa o selo não paga o custo adicional de PE dessa forma.'],
  ];
  if (typeof CLASSE_INFO !== 'undefined' && CLASSE_INFO.Ocultista) CLASSE_INFO.Ocultista.trilhas[TRILHA] = [
    'Você estuda as linguagens usadas para se comunicar com o Outro Lado. Mesmo desconfiando que não exista uma solução definitiva, analisa padrões, desenvolve técnicas e ensina seus aliados a aprimorar as próprias súplicas ao paranormal.',
    cripto.map(p => p[0])];
  ['NEX 10%', 'NEX 40%', 'NEX 65%', 'NEX 99%'].forEach((nx, i) => add('Ocultista', TRILHA, `${nx} - ${cripto[i][0]}`, cripto[i][1]));

  // ---------- Itens ----------
  GERAIS.push({ tipoItem: 'geral', fonte: AS5, nome: 'Câmera Filmadora', categoria: '0', espacos: 1, desc: 'Utensílio. Uma filmadora antiga que registra o que os olhos muitas vezes deixam passar. Dá +2 em testes de Investigação e Percepção, pode ser usada como lanterna (ilumina um cone de 9m) e tem a função de visão noturna de fósforo verde, que funciona como visão no escuro (OPRPG, p. 180).' });
  [
    ['Faixas da Vidência', 'Morte', 'III', 1, 'Uma faixa de tecido preto com pequenas espirais gravadas nas bordas. Vestimenta que distorce a percepção do tempo ao redor de quem a usa, deixando-o atento ao que está perto e alheio ao que está longe: você recebe +5 na Defesa e em testes de resistência contra ataques e habilidades que venham de alcance curto, mas sofre –5 na Defesa e em testes de resistência contra os que venham de mais de 9m. Além disso, recebe +2 em Intimidação.'],
    ['Joias da Mente', 'Conhecimento', 'III', 1, 'Um piercing e um brinco dourados cobertos de Sigilos de Conhecimento. Vestimenta que dá +2 em Diplomacia e resistência mental 10. Só funciona se o usuário estiver com as duas peças, que contam como uma única vestimenta.'],
    ['Larva da Fúria', 'Sangue', 'II', 1, 'Uma larva de Sangue gosmenta, com 15cm de comprimento e dentes longos. Item operacional maldito: com uma ação de movimento, você a engole (o item é consumido) e é tomado de ódio até o fim da cena. Você recebe +4 em testes de ataque e rolagens de dano corpo a corpo, mas não pode fazer nenhuma ação que exija calma e concentração (como usar Furtividade ou conjurar rituais). A fúria termina se, no fim da rodada, você não tiver atacado nem sido alvo de um efeito hostil (ataque, habilidade etc.).'],
    ['Skate Caótico', 'Energia', 'II', 2, 'Um skate com sigilos e raios verdes embaixo, com várias utilidades. Como transporte: quem sabe andar nele (treinado em Acrobacia, Atletismo ou Pilotagem) recebe +3m de deslocamento usando-o nos pés. Como arma improvisada (OPRPG, p. 57): corpo a corpo, de duas mãos, dano 1d12 de impacto, crítico x2. Como escudo, com uma espécie de "consciência caótica" dentro: +5 na Defesa de quem o usa. Para modificações e maldições, ele conta apenas como uma proteção.'],
    ['Tênis Lépidos', 'Energia', 'III', 1, 'Um par de tênis de skate com partes queimadas e cabos neon em volta. Vestimenta que dá +12 em testes de Atletismo e +3m de deslocamento. Gastando 2 PE, você se move de forma sobrenatural: até o fim do turno, ignora terreno difícil, recebe deslocamento de escalada igual ao terrestre e fica imune a dano de queda de até 9m.'],
  ].forEach(a => AMALDICOADOS.push({ tipoItem: 'amaldicoado', fonte: AS5, nome: a[0], elemento: a[1], categoria: a[2], espacos: a[3], desc: a[4] }));

  // ---------- Criaturas Alheias (Transmissão: Conhecimento e Energia) ----------
  const at = (tipo, nome, ataque, teste, dano, desc = '', critico = '') => ({ tipo, nome, ataque, teste, dano, critico, desc });
  const hab = (tipo, nome, desc) => ({ tipo, nome, ataque: '', teste: '', dano: '', critico: '', desc });
  const comDano = (h, dano) => Object.assign(h, { dano });
  const T = { base: true, fonte: AS5, elemento: 'Conhecimento', elementos2: ['Energia'], duploElemento: true, tipo: 'Criatura', tamanho: 'Médio', deslocamento: '9m / 6q', vulnerabilidades: 'Sangue', sentidos: 'Visão no escuro' };
  const A = o => AMEACAS_BASE.push(Object.assign(novaAmeaca(), T, o));
  const TRANS = 'Criatura de Transmissão (Conhecimento e Energia). ';

  const guincho = n => comDano(hab('Padrão', 'Guincho Gutural', `${n} solta um som estridente que causa 5d10 pontos de dano (metade Conhecimento, metade Energia) em todos os seres num raio de 9m; hospedeiros e Alheios são imunes. Cada alvo atingido escolhe, como reação: tapar os ouvidos — larga tudo o que estiver segurando, sofre metade do dano e fica surdo por 1 rodada; ou não tapar — sofre o dano inteiro e fica surdo por 1d4+1 rodadas.`), '5d10');

  A({ id: 'as5-hospedeiro-aflorado', imagem: 'img/ameacas/hospedeiro-aflorado.webp', nome: 'Hospedeiro Aflorado', vd: 60,
    presenca: 'DT 19 · 3d6 mental · NEX 35% é imune', presencaDano: '3d6',
    sentidos: 'Percepção às cegas, visão no escuro', percepcao: '2d20', iniciativa: '2d20+5',
    defesa: 25, fortitude: '3d20+10', reflexos: '2d20+5', vontade: '2d20', pv: 100,
    resistencias: 'Balístico, corte, impacto e perfuração 5 · Conhecimento, Energia e químico 10', vulnerabilidades: 'Fogo, frio e Sangue',
    attrs: { agi: 2, for: 2, int: 1, pre: 2, vig: 3 },
    habilidades: [{ nome: 'Aflorado', desc: 'O hospedeiro já está morto: é um cadáver ocupado por um interflorado no seu estado mais agressivo. Matar o corpo mata o interflorado, e vice-versa.' }],
    acoes: [
      at('Padrão', 'Pancada', 'Corpo a corpo x2', '2d20+10', '1d6+5+2d6', 'Dano 1d6+5 de impacto mais 2d6 químico.'),
      hab('Movimento', 'Disparada Errante', 'Uma corrida descontrolada que as pernas mal acompanham: percorre o dobro do deslocamento, mas testa Acrobacia (DT 20, com 2d20+5); se falhar, termina o movimento caído.'),
      guincho('O hospedeiro aflorado'),
    ],
    desc: TRANS + 'Quando o interflorado percebe que corre perigo, ele "aflora": toma o controle total do corpo do hospedeiro, matando-o, e se expõe de forma grotesca a partir do pescoço. Os sinais de que alguém está parasitado (antes de aflorar) são sangue trocado por um plasma verde e ácido, dificuldade para reconhecer cores e o hábito de piscar um olho de cada vez. Para fazer o parasita sair sem matar a pessoa, é preciso um choque térmico forte — esquentar o corpo e depois mergulhá-lo em água gelada —, e o hospedeiro não pode se sentir ameaçado, nervoso ou consciente de que há algo dentro dele; caso contrário, o parasita aflora.' });

  A({ id: 'as5-interflorado', imagem: 'img/ameacas/interflorado.webp', nome: 'Interflorado', vd: 40, tamanho: 'Pequeno',
    presenca: 'DT 15 · 2d8 mental · NEX 30% é imune', presencaDano: '2d8',
    percepcao: '1d20+5', iniciativa: '2d20+5',
    defesa: 19, fortitude: '1d20', reflexos: '2d20+5', vontade: '1d20+5', pv: 70,
    resistencias: 'Balístico, corte, impacto e perfuração 5 · Conhecimento, Energia e químico 10', vulnerabilidades: 'Fogo, frio e Sangue',
    attrs: { agi: 2, for: 2, int: 1, pre: 1, vig: 1 },
    periciasL: [['Acrobacia', '2d20+5'], ['Atletismo', '2d20+5'], ['Furtividade', '2d20+10']],
    acoes: [
      comDano(hab('Movimento', 'Contorcer Perturbador', 'Percorre o deslocamento contorcendo o corpo e se lançando em direção a uma pessoa ou animal, debatendo os membros numa euforia aterrorizante. O alvo sofre 2d8 pontos de dano mental e fica apavorado e trêmulo até o fim da cena (Vontade DT 15 reduz o dano à metade e evita apavorado e trêmulo, mas o alvo fica abalado até o fim da cena). Quem passar no teste fica imune a esta habilidade por 1 dia.'), '2d8'),
      guincho('O interflorado'),
      hab('Completa', 'Incubar', 'Depois de ocupar um hospedeiro por 1 dia, uma vez por dia, incuba 1 ovo de interflorado, até 2d4 ovos por hospedeiro. Para cada ovo, a vítima perde 1d6 de Sanidade máxima permanentemente. Quando o limite de ovos é atingido ou a Sanidade da vítima chega a 0 (o que vier primeiro), todos os ovos eclodem em novos interflorados, matando o hospedeiro de dentro para fora. A critério do mestre, os ovos podem eclodir antes, se a cena pedir.'),
      hab('Completa', 'Investida Sufocante', 'Percorre o dobro do deslocamento em direção a uma pessoa ou animal e salta para parasitá-lo, agarrando a cabeça com as "mãos" e enrolando a cauda no pescoço (manobra agarrar, teste 2d20+10). Se vencer o teste oposto, o alvo fica agarrado, cego, surdo e asfixiado; ele pode gastar uma ação padrão para tentar de novo e arrancar a criatura. Se a vítima ficar inconsciente, o interflorado invade o corpo e a transforma num hospedeiro parasitado. As condições acabam se o alvo se soltar ou for parasitado. Também pode parasitar pessoas ou animais já inconscientes sem acordá-los.'),
    ],
    desc: TRANS + 'Um Alheio da categoria Parasita, verde-musgo, com duas mãos asquerosas cheias de dedos longos e finos, uma cauda muito forte e um corpo cinzento repleto de olhos frenéticos. Usa animais para chegar aos humanos, sua vítima final. Invade a pessoa durante o sono profundo, entrando pela boca, espalhando as mãos pelo cérebro e descendo a cauda pela coluna; a vítima vira um hospedeiro que mal percebe o que aconteceu — só uma dor de cabeça persistente, dor nas costas, incômodo na nuca e cansaço — e, aos poucos, uma casca controlada pelo parasita para infiltração e reprodução. É inteligente e costuma se fingir de morto até alguém chegar perto o bastante para saltar no pescoço. Máscaras e outras formas de impedir a entrada pela boca ajudam a evitar a incubação.' });

  A({ id: 'as5-fummu', nome: 'Fummu', vd: 100, imagem: 'img/ameacas/fummu.webp',
    presenca: 'DT 21 · 4d6 mental · NEX 45% é imune', presencaDano: '4d6',
    percepcao: '2d20+5', iniciativa: '3d20+10',
    defesa: 25, fortitude: '2d20', reflexos: '3d20+10', vontade: '2d20+5', pv: 200,
    imunidades: 'Fogo', resistencias: 'Balístico, corte, impacto e perfuração 10 · Conhecimento, Energia e químico 20',
    attrs: { agi: 3, for: 2, int: 2, pre: 2, vig: 2 },
    periciasL: [['Atletismo', '2d20+10'], ['Furtividade', '3d20+10']],
    habilidades: [
      { nome: 'Camuflagem Alheia', desc: 'O fummu é invisível: tem camuflagem total, +15 em Furtividade contra ouvir, e seres que não podem vê-lo ficam desprevenidos contra seus ataques. Também recebe +2d20 em ataques contra alvos que não estejam cegos (alvos cegos, em vez disso, sofrem –5 na Defesa). Num ambiente cheio de gás ou fumaça, perde a invisibilidade, mas fica com camuflagem leve.' },
      { nome: 'Chamas Ferventes', desc: 'Qualquer ser que esteja agarrando o fummu sofre 2d10 pontos de dano de fogo, uma vez por rodada.' },
      { nome: 'Estudo de Terráqueos', desc: 'Se passar uma semana observando um terráqueo, o fummu aprende algo novo, a critério do mestre: treinamento numa perícia, uma habilidade nova ou o uso de algum equipamento terráqueo.' },
    ],
    acoes: [
      at('Padrão', 'Toque Ácido', 'Corpo a corpo x2', '3d20+15', '2d10+10', 'Dano químico.'),
      hab('Movimento', 'Cintilação Estelar', 'Uma vez por rodada, se não estiver agarrado, se teletransporta para um espaço desocupado num raio de 9m.'),
      hab('Padrão', 'Acionar Explosão', 'Faz explodir um objeto inflamável em alcance médio. Se o objeto já tem regras de explosão (como uma granada), use-as. Se não tem, um objeto Minúsculo causa 2d6 pontos de dano de fogo e deixa em chamas outros seres e objetos num raio de 3m (Reflexos DT 4d10 reduz o dano à metade e evita a condição); o dano aumenta em +2d6 e o raio em +1,5m para cada categoria de tamanho acima de Minúsculo (um objeto Médio causa 6d6 em 6m de raio).'),
      comDano(hab('Padrão', 'Chama Viridente', 'Lança fogo contra 1 ser em alcance médio: 4d10+20 pontos de dano de fogo e o alvo fica em chamas (Reflexos DT 21 reduz o dano à metade e evita a condição).'), '4d10+20'),
    ],
    desc: TRANS + 'Um Alheio da categoria Camuflado, extremamente inteligente, que se esconde e planeja usar o ambiente a seu favor. Marca um alvo por vez e o persegue de perto, estudando seu comportamento e fazendo "testes de aptidão". Os sinais da sua presença são impressões digitais com padrões que lembram sigilos, plantas queimadas ou ressecadas mesmo sem sol e, principalmente, cheiro forte de queimado ou enxofre. Para enfrentá-lo, use máscara de gás, procure portas e janelas e encha o ambiente de fumaça ou gás — só assim aparece seu corpo esguio e acinzentado, coberto por uma fumaça verde que sai dos sulcos da cabeça oval, das costas e das pernas finas, como se ele estivesse sempre pegando fogo verde. Apelidado de "boca de mangueira", tem um tubo de carne cinza ligando o rosto ao tórax. Controla objetos inflamáveis com a mente.' });

  const dopHabs = [
    { nome: 'Disfarce Alheio', desc: 'O doppelganger se esforça para passar por um cidadão comum — ou, no máximo, por uma pessoa esquisita. Em testes de Enganação, rola duas vezes e fica com o melhor resultado.' },
    { nome: 'Somos Todos Um', desc: 'O doppelganger sabe onde estão os outros doppelgangers e sempre age em prol de um único objetivo, sem se importar se precisar se sacrificar.' },
    { nome: 'Forma Monstruosa', desc: 'Ao assumir a forma monstruosa (ação de movimento, quando se sente ameaçado), recebe +10 PV máximos e atuais, +2 na Defesa, +5 em testes, +5 em rolagens de dano e +2 na DT de ações e habilidades.' },
  ];
  const dopForma = hab('Movimento', 'Assumir Forma Monstruosa', 'Quando se sente ameaçado, revela sua natureza monstruosa (veja Forma Monstruosa).');
  const dopDesc = TRANS + 'O Alheio mais comum. Tem semelhanças com Camuflados e Parasitas, mas não pertence a nenhuma das duas categorias: esconde sua forma original copiando ao máximo a aparência de uma pessoa morta. Tem acesso total às memórias e até à personalidade da vítima, mas não consegue reproduzi-las de forma convincente — movimentos travados, falas robóticas e repetitivas, olhos pequenos de esclera preta, traços e fendas pelo corpo, pele áspera e rígida que pouco lembra a humana. Mesmo de longe causa estranheza. São numerosos e sempre seguem as ordens de alguma criatura superior.';
  const RES_D1 = 'Balístico, corte, impacto e perfuração 5 · Conhecimento e Energia 10';
  const RES_D2 = 'Balístico, corte, impacto e perfuração 10 · Conhecimento e Energia 20';

  A({ id: 'as5-doppelganger-civil', imagem: 'img/ameacas/doppelganger-civil.webp', nome: 'Doppelganger Civil', vd: 20,
    presenca: 'DT 15 · 1d6 mental · NEX 20% é imune', presencaDano: '1d6',
    percepcao: '2d20+5', iniciativa: '1d20', defesa: 14, fortitude: '1d20', reflexos: '1d20', vontade: '2d20+5', pv: 14,
    resistencias: RES_D1, attrs: { agi: 1, for: 1, int: 3, pre: 2, vig: 1 },
    periciasL: [['Atualidades', '3d20+5'], ['Ciências', '3d20+5'], ['Crime', '1d20+5'], ['Enganação', '2d20+5'], ['Furtividade', '1d20+5'], ['Pilotagem', '1d20+5'], ['Profissão', '3d20+5'], ['Religião', '2d20+5'], ['Sobrevivência', '3d20+5'], ['Tecnologia', '3d20+5']],
    habilidades: dopHabs,
    acoes: [
      at('Padrão', 'Pancada', 'Corpo a corpo', '1d20+5', '1d4+2', 'Dano de impacto.'),
      at('Padrão', 'Pistola de Plasma', 'Distância · curto', '1d20+5', '2d6+2', 'Dano de Energia.', '18'),
      dopForma,
    ],
    desc: 'Simula um civil com pouca experiência. ' + dopDesc });

  A({ id: 'as5-doppelganger-combatente', imagem: 'img/ameacas/doppelganger-combatente.webp', nome: 'Doppelganger Combatente', vd: 60,
    presenca: 'DT 20 · 3d6 mental · NEX 35% é imune', presencaDano: '3d6',
    percepcao: '2d20+5', iniciativa: '2d20+5', defesa: 19, fortitude: '1d20+5', reflexos: '2d20+5', vontade: '2d20+5', pv: 70,
    resistencias: RES_D2, attrs: { agi: 2, for: 2, int: 3, pre: 2, vig: 1 },
    periciasL: [['Atletismo', '2d20+5'], ['Ciências', '3d20+5'], ['Crime', '2d20+5'], ['Enganação', '2d20+5'], ['Furtividade', '2d20+5'], ['Pilotagem', '2d20+5'], ['Religião', '2d20+5'], ['Sobrevivência', '3d20+5'], ['Tecnologia', '3d20+5']],
    habilidades: [{ nome: 'Close Quarter Combat', desc: 'Domina um estilo de luta militar para espaços fechados, com ou sem armas, focado em golpes curtos e rápidos, desarmes, imobilizações e controle do corpo. Recebe +1d20 em ataques em alcance corpo a corpo (inclusive com armas de ataque à distância) e em testes de manobra, e pode mirar, recarregar, sacar e guardar itens como ação livre (os bônus já estão nas estatísticas).' }].concat(dopHabs),
    acoes: [
      at('Padrão', 'Pancada', 'Corpo a corpo x2', '2d20+10', '1d10+5', 'Dano de impacto.'),
      at('Padrão', 'Pistola de Plasma', 'Distância · curto x2', '2d20+10', '2d6+5', 'Dano de Energia.', '18'),
      hab('Reação', 'Proteger', 'Uma vez por rodada, vira o alvo de um dano ou outro efeito negativo que atingiria um aliado adjacente.'),
      hab('Livre', 'Especialista em Manobras', 'Uma vez por rodada, ao acertar um ataque desarmado, pode tentar agarrar, derrubar ou desarmar o oponente como ação livre (teste 2d20+12).'),
      dopForma,
    ],
    desc: 'Simula um combatente com experiência em batalha. ' + dopDesc });

  A({ id: 'as5-doppelganger-cultista', imagem: 'img/ameacas/doppelganger-cultista.webp', nome: 'Doppelganger Cultista', vd: 160,
    presenca: 'DT 25 · 4d8 mental · NEX 55% é imune', presencaDano: '4d8',
    percepcao: '4d20+10', iniciativa: '3d20+10', defesa: 28, fortitude: '2d20+5', reflexos: '3d20+10', vontade: '4d20+10', pv: 240,
    resistencias: RES_D2, attrs: { agi: 3, for: 2, int: 3, pre: 4, vig: 2 },
    periciasL: [['Artes', '4d20+10'], ['Ciências', '3d20+10'], ['Crime', '3d20+10'], ['Diplomacia', '4d20+10'], ['Enganação', '4d20+10'], ['Furtividade', '3d20+10'], ['Intimidação', '4d20+10'], ['Ocultismo', '3d20+10'], ['Pilotagem', '3d20+10'], ['Religião', '4d20+10'], ['Sobrevivência', '3d20+10'], ['Tecnologia', '3d20+10']],
    habilidades: [{ nome: 'Rituais (DT 23)', desc: 'Conjura os rituais das ações sem pagar o custo em PE, até um limite de 6 PE por conjuração, usando a ação de cada ritual.' }].concat(dopHabs),
    acoes: [
      at('Padrão', 'Pancada', 'Corpo a corpo x2', '2d20+10', '1d4+5', 'Dano de impacto.'),
      at('Padrão', 'Pistola de Plasma', 'Distância · curto x2', '3d20+10', '2d6+10', 'Dano de Energia.', '18'),
      dopForma,
      hab('Padrão', 'Ritual: Enfeitiçar (Conhecimento 1)', 'Torna 1 pessoa em alcance curto prestativa pela cena (Vontade anula). Ela não fica sob controle, mas interpreta as palavras e ações do doppelganger da forma mais favorável possível, e ele recebe +10 em Diplomacia com ela. Um alvo hostil ou em combate recebe +5 no teste. Qualquer ação hostil do doppelganger ou dos aliados contra o alvo dissipa o efeito, e ele volta à atitude anterior (ou pior, a critério do mestre). Discente: em vez disso, sugere uma ação aceitável para 1 pessoa em alcance curto, que obedece (Vontade anula); o efeito termina quando ela executa a ação.'),
      comDano(hab('Padrão', 'Ritual: Invadir Mente — discente (Conhecimento 2)', 'Escolha um efeito. Rajada mental: infecta a mente de 1 ser em alcance de toque com o Conhecimento proibido, causando 10d6 pontos de dano de Conhecimento e deixando-o atordoado por 1 rodada (Vontade parcial: metade do dano e não fica atordoado; um alvo só pode ser atordoado por este ritual uma vez por cena). Ligação telepática: cria um elo que permite gastar uma ação de movimento para ver e ouvir pelos sentidos de 1 ser tocado, por 1 dia, a qualquer distância; um alvo involuntário pode testar Vontade para suprimir o ritual por uma hora.'), '10d6'),
      comDano(hab('Padrão', 'Ritual: Perturbação — discente (Conhecimento 1)', 'Dá uma ordem de 1 rodada a 1 pessoa em alcance curto que consiga ouvir (não precisa entender); se falhar em Vontade, ela obedece no próprio turno da melhor forma possível. Fuja: gasta o turno se afastando. Largue: solta o que segura e não pode pegar de volta até o próximo turno. Pare: fica pasma. Sente-se: senta no chão (ou desce, se estiver no ar) e não pode levantar até o próximo turno. Venha: gasta o turno se aproximando. Sofra: sofre 3d8 pontos de dano de Conhecimento e fica abalada por 1 rodada.'), '3d8'),
      hab('Padrão', 'Ritual: Tela de Ruído — discente (Energia 1)', 'Cobre o corpo com uma película de Energia que absorve energia cinética até o fim da cena: 60 PV temporários, só contra dano balístico, de corte, de impacto ou de perfuração. Como alternativa, pode conjurá-lo como reação ao sofrer dano, recebendo resistência 30 só contra esse dano. Pode usar este ritual três vezes por cena.'),
    ],
    desc: 'Simula um cultista com experiência em se conectar com o Outro Lado. ' + dopDesc });

  A({ id: 'as5-bilu', nome: 'Bilu', vd: 42, imagem: 'img/ameacas/bilu.webp',
    presenca: 'DT 15 · 1d4 mental · NEX 30% é imune', presencaDano: '1d4',
    percepcao: '3d20+10', iniciativa: '3d20+10', defesa: 12, fortitude: '1d20', reflexos: '3d20+10', vontade: '3d20+10', pv: 42,
    resistencias: 'Balístico, corte, impacto e perfuração 5 · Conhecimento, Energia e químico 10',
    attrs: { agi: 3, for: 2, int: 3, pre: 4, vig: 2 },
    periciasL: [['Artes', '3d20+10'], ['Ciências', '3d20+10'], ['Furtividade', '3d20+10'], ['Ocultismo', '3d20+10'], ['Religião', '3d20+10'], ['Tecnologia', '3d20+10']],
    acoes: [
      hab('Reação', 'Até Breve', 'Se ficar machucado, Bilu se teletransporta para um espaço extradimensional. O mestre decide quando ele volta a aparecer.'),
      comDano(hab('Reação', 'Embaralhamento Mental', 'Se Bilu se sente ameaçado por alguém (sendo atacado, por exemplo), fica furioso e revida com uma onda neural: 4d10 pontos de dano mental e o alvo fica esmorecido até o fim da cena (Vontade DT 20 reduz à metade e muda a condição para frustrado).'), '4d10'),
      hab('Movimento', 'Comer Cimento', 'Come um pouco de cimento adjacente e recupera 10 pontos de vida.'),
      comDano(hab('Movimento', 'Salto para a Frente', 'Salta rapidamente para um espaço desocupado a até 12m. Se é a primeira vez que se revela para alguém desse jeito, a pessoa se assusta: 4d4 pontos de dano mental e fica abalada até o fim da cena (Vontade DT 15 reduz à metade e evita a condição).'), '4d4'),
      comDano(hab('Padrão', 'Fala Enigmática', 'Não ser hostil não significa não causar dano: Bilu diz algo sem o menor sentido para 1 pessoa em alcance curto, que sofre 3d6 pontos de dano mental e fica frustrada até o fim da cena (Vontade DT 15 reduz à metade e evita a condição).'), '3d6'),
      hab('Padrão', 'Luz Própria', 'Liga ou desliga todos os aparelhos eletrônicos num raio de 9m. Também pode usar a habilidade para emitir luz verde de si mesmo na mesma área.'),
    ],
    desc: TRANS + 'Bilu não se encaixa em nenhuma categoria conhecida de Alheios. Tem em comum com eles o corpo humanoide cinza-esverdeado e os olhos verdes grandes e brilhantes, sem pupila; o crânio é rachado no meio e às vezes emite uma luz amarelada. Apesar da aparência, não costuma assustar: é carismático, tenta se comunicar o tempo todo, propõe enigmas e gosta de conversar sobre as grandes perguntas da vida e do universo. Ufólogos vivem atrás dele, mas ele foge quando não tem interesse na conversa — e só se aproxima se todos os equipamentos eletrônicos, principalmente rádios, estiverem desligados. É raro vê-lo furioso, quando fica rápido, forte e pode até atacar alvos aleatórios.' });

  A({ id: 'as5-rastropoda', nome: 'Rastropoda', vd: 140, imagem: 'img/ameacas/rastropoda.webp',
    presenca: 'DT 24 · 4d8 mental · NEX 50% é imune', presencaDano: '4d8',
    percepcao: '3d20+10', iniciativa: '2d20+5', defesa: 31, fortitude: '4d20+10', reflexos: '2d20+5', vontade: '3d20+10', pv: 200,
    resistencias: 'Balístico, corte, impacto e perfuração 10 · Conhecimento, Energia, fogo e químico 20', deslocamento: '12m / 8q',
    attrs: { agi: 2, for: 2, int: 1, pre: 3, vig: 4 },
    habilidades: [
      { nome: 'Ácidos Ferventes', desc: 'Qualquer ser que esteja agarrando o rastropoda sofre 2d10 pontos de dano químico, uma vez por rodada.' },
      { nome: 'Camuflagem Alheia', desc: 'O rastropoda é invisível: tem camuflagem total, +15 em Furtividade contra ouvir, e seres que não podem vê-lo ficam desprevenidos contra seus ataques. Também recebe +2d20 em ataques contra alvos que não estejam cegos (alvos cegos, em vez disso, sofrem –5 na Defesa). Porém, ele aparece em aparelhos digitais que capturam imagens — e, quando é registrado, faz de tudo para destruir e corromper os dados.' },
      { nome: 'Imune a Gases', desc: 'Não sofre efeitos negativos de nenhum tipo de fumaça, gás ou similar.' },
    ],
    acoes: [
      at('Padrão', 'Toque Ácido', 'Corpo a corpo x2', '2d20+15', '5d8+15', 'Dano químico.'),
      at('Padrão', 'Gosma Plasmática', 'Distância · curto x2', '2d20+15', '4d10+15', 'Dano de Energia.'),
      comDano(hab('Livre', 'Agarrão Corrosivo', 'Uma vez por rodada, ao acertar um toque ácido, pode tentar agarrar como ação livre (teste 2d20+17). Um ser agarrado por ele sofre 2d10 pontos de dano químico, uma vez por rodada.'), '2d10'),
      comDano(hab('Livre', 'Rastro Pestilento', 'Uma vez por rodada, ao fazer uma ação de movimento, deixa um rastro corrosivo e fedorento que dura 1 rodada. Quem tocar o rastro sofre 2d10 pontos de dano químico (Reflexos DT 24 reduz à metade), uma vez por rodada.'), '2d10'),
      hab('Movimento', 'Rastro Deslizante', 'Expele uma gosma plasmática e desliza sobre ela, movendo-se o dobro do deslocamento, mas só em linha reta.'),
      comDano(hab('Padrão', 'Fumocinese', 'Absorve todo o gás e a fumaça num raio de até 9m e, em seguida, solta um gás alucinógeno na mesma área: os alvos perdem 4d8 de Sanidade e ficam confusos (Fortitude DT 24 reduz à metade e evita a condição).'), '4d8'),
      hab('Padrão', 'Telecinese de Plasma', 'Afeta um ser Médio ou menor, ou um objeto de até 10 espaços, em alcance médio. Ao usar, e uma vez em cada rodada seguinte, pode mover o alvo até 6m em qualquer direção dentro do alcance. Um ser anula o efeito sobre si (ou sobre um objeto seu) passando em Vontade (DT 24). Manter a habilidade custa uma ação padrão por rodada.'),
    ],
    desc: TRANS + 'Por trás de boa parte das abduções em que as pessoas não voltam está um rastropoda. Muito perigoso, o único contato que busca com humanos é direto: agarra as vítimas com os braços longos, coloca-as dentro de si e as absorve até sumirem. Há quem acredite que os abduzidos são só teletransportados para o lugar de onde ele veio, mas o jato plasmático que ele expele depois de engolir alguém derruba essa teoria. É um Camuflado capaz de ficar invisível, apesar do cheiro forte e sufocante; parece lento como uma lesma, mas mostra sua verdadeira velocidade quando percebe que está sendo filmado. Para achá-lo, procure lugares com cheiro de queimado ou enxofre, plantas queimadas ou ressecadas e objetos que flutuam ou mudam de lugar.' });

  A({ id: 'as5-memofligico', nome: 'Memoflígico', vd: 200, imagem: 'img/ameacas/memofligico.webp',
    presenca: 'DT 29 · 6d6 mental · NEX 65% é imune', presencaDano: '6d6',
    sentidos: 'Percepção às cegas, visão no escuro', percepcao: '4d20+15', iniciativa: '3d20+15',
    defesa: 38, fortitude: '2d20+10', reflexos: '3d20+15', vontade: '4d20+15', pv: 400,
    resistencias: RES_D2, attrs: { agi: 3, for: 0, int: 3, pre: 4, vig: 2 },
    habilidades: [
      { nome: 'Camuflagem Alheia', desc: 'O memoflígico é invisível: tem camuflagem total, +15 em Furtividade contra ouvir, e seres que não podem vê-lo ficam desprevenidos contra seus ataques. Também recebe +2d20 em ataques contra alvos que não estejam cegos (alvos cegos, em vez disso, sofrem –5 na Defesa). Pode ficar visível quando quiser, com uma ação livre.' },
      { nome: 'Círculo de Transmissão', desc: 'Se for cercado por um círculo de dispositivos eletrônicos funcionando, com 10m de raio, perde a invisibilidade e a incorporeidade. Se 1 ou mais dispositivos pararem de funcionar, recupera a invisibilidade; se metade ou mais pararem, recupera também a incorporeidade.' },
      { nome: 'Incorporeidade Alheia', desc: 'Não tem corpo físico: só pode ser afetado por itens amaldiçoados, rituais ou outras ameaças incorpóreas. Atravessa objetos sólidos, mas não pode manipulá-los. Não tem valor de Força e usa Agilidade para calcular os ataques.' },
    ],
    acoes: [
      at('Padrão', 'Toque Psicônico', 'Corpo a corpo x2', '3d20+25', '6d6', 'Dano mental.'),
      at('Padrão', 'Raio Psicônico', 'Distância · curto x2', '3d20+25', '6d6', 'Dano mental.'),
      hab('Movimento', 'Teletransporte Psicônico', 'Enquanto estiver incorpóreo e invisível, se teletransporta para qualquer espaço desocupado a até 18m.'),
      comDano(hab('Padrão', 'Manipulação Psicônica', 'Afeta 1 pessoa em alcance médio com uma onda psicônica (Vontade DT 29). Abater a mente: 6d6 mental e alquebrado até o fim da cena (passando: metade e só 1 rodada). Afetar os sentidos: 6d6 mental, cego e surdo até o fim da cena (passando: metade e o alvo escolhe ficar só cego ou só surdo). Causar pesadelo: 6d6 mental e apavorado até o fim da cena (passando: metade e abalado). Confundir sinapses: 6d6 mental e confuso até o fim da cena (passando: metade e só 1 rodada). Comunicação alheia: 1d6 mental e o alvo pode responder à comunicação, que só acontece através de aparelhos eletrônicos, de forma ilusória, no cérebro dele (passando: evita o dano) — é como ele estuda e avalia os terráqueos. Destruir ânimos: 6d6 mental e esmorecido até o fim da cena (passando: metade e frustrado). Fazer alianças: 6d6 mental e pasmo até o fim da cena (passando: metade e fascinado). Ler pensamentos: 6d6 mental e –5 em Vontade contra todos os outros efeitos de Manipulação Psicônica (passando: metade e sem a penalidade).'), '6d6'),
    ],
    desc: TRANS + 'Um Alheio da categoria Psicônico que, diferente dos outros do seu tipo, não entende emoções — ou entende e simplesmente não se importa, e usa isso contra você. Ataca um alvo por vez, lendo pensamentos e memórias e criando ilusões com base neles para atrair a vítima até o dispositivo eletrônico funcionando mais próximo. Na presença dele, eletrônicos falham em horários específicos, transmissões captam mensagens misteriosas e a vítima tem alucinações visuais e sonoras intensas, com mortos voltando para culpá-la. Só mostra a verdadeira forma quando está a sós com o alvo e acredita que já o corrompeu o bastante — praticamente a única chance de contra-atacar. Para isso, é preciso dispor todos os dispositivos eletrônicos num raio de 10m em volta dele, sem danificá-los (menos fontes de transmissão fortalecem o sinal dele); se todos os aparelhos forem quebrados, ele se transfere para outro lugar e escapa.' });
})();

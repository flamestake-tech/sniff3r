// ===== Arquivos Secretos 09 (Hell Hunters) =====
// Conteúdo de jogo do pacote: origens, poderes de combatente, trilhas Incursor e Piloto de Drone, armas, proteções,
// itens, drones e suas modificações. As fichas dos Hell Hunters ficaram de fora, a pedido (o pacote não traz criaturas).
// O novo uso de Tática está em js/pericias-desc.js e as regalias para veículos em js/mecanicas.js.
// Textos escritos com palavras próprias; custos, dados, DTs, pré-requisitos e condições conforme o livro.
const AS9 = 'Arquivos Secretos 09';

window.LIVROS_EXTRA = window.LIVROS_EXTRA || [];
LIVROS_EXTRA.push({ nome: AS9, cls: 'fas9', img: 'img/livros/arquivos-secretos-09.jpg', nota: 'Arquivos Secretos 09 (Hell Hunters): pacote de conteúdo oficial de Ordem Paranormal, descrito com palavras próprias.' });

(function () {
  const add = (grupo, sub, nome, desc) => HABILIDADES.push({ grupo, sub, nome, desc, fonte: AS9 });

  // ---------- Origens ----------
  // "Treinado pela Hell Hunters" tem duas opções no livro: cada uma é uma entrada, com as perícias e o bônus certos
  const HH = 'A Hell Hunters treinou você para enfrentar o paranormal. Foi duro, doloroso e cruel, e nenhuma outra organização teria deixado você tão pronto.';
  [
    ['Treinado pela Hell Hunters (Luta e Fortitude)', AS9, HH + ' No livro, esta origem deixa escolher entre duas opções; esta é a de Luta e Fortitude.',
      ['luta', 'fortitude'], '', 'Resistência do Treinamento (PV)',
      'O maior resultado do treinamento foi o fôlego extra para continuar na briga. Você recebe +2 PV em NEX 5% e +1 PV para cada 10% de NEX. O site já soma esse bônus nos PV máximos.'],
    ['Treinado pela Hell Hunters (Pontaria e Reflexos)', AS9, HH + ' No livro, esta origem deixa escolher entre duas opções; esta é a de Pontaria e Reflexos.',
      ['pontaria', 'reflexos'], '', 'Resistência do Treinamento (PE)',
      'O maior resultado do treinamento foi o fôlego extra para continuar na briga. Você recebe +1 PE em NEX 5% e +1 PE para cada 10% de NEX. O site já soma esse bônus nos PE máximos.'],
    ['Veterano de Conflito Armado', AS9,
      'Tiroteios fizeram parte da sua vida, seja numa equipe como a SWAT, seja numa juventude em zona de conflito. Tanta violência mudou sua forma de ver o mundo e fez de você alguém que aguenta a dor e segue em frente, mesmo carregando o peso dos amigos que ficaram pelo caminho.',
      ['luta', 'pontaria'], '', 'Full Metal Jacket',
      'Por fora, você é duro como metal, não importa o que sinta por dentro. Ao fazer um teste de Luta ou Pontaria com alguma penalidade, você pode gastar 2 PE para ignorá-la nesse teste.'],
  ].forEach(o => {
    ORIGENS.push({ nome: o[0], fonte: o[1], desc: o[2], pericias: o[3], periciasTxt: o[4], poder: o[5], poderDesc: o[6] });
    add('Origens', 'Origens', o[5], `(${o[0].replace(/ \(.*\)$/, '')}) ${o[6]}`);
  });

  // ---------- Poderes de Combatente ----------
  [
    ['Municiador Ambulante', 'Você sabe guardar munição nos lugares mais criativos. Você ganha uma nova ação de interlúdio, municiar: prepare 1d6 pacotes de munição que estejam com você para cada ponto de Intelecto que tiver. Os pacotes preparados não ocupam espaço. Pré-requisito: Int 2.'],
    ['Ripostar Ousado', 'Seu jeito de lutar é arriscado. Quando for alvo de um ataque corpo a corpo, antes de saber se ele acertou, você pode gastar sua reação especial de defesa e 2 PE para fazer um contra-ataque. Você recebe +5 na Defesa contra esse ataque e, se o atacante errar, +5 no teste de ataque para contra-atacar. Pré-requisitos: Agi 2 e treinado em Luta.'],
    ['Tática de Abordagem', 'Você prefere entrar em ação com um plano. Você ganha uma nova ação de interlúdio, tática de abordagem: proponha como o grupo vai lidar com uma ameaça futura específica (cena de combate, furtividade, perseguição ou parecida, a critério do mestre) e teste Tática (DT 10). Passando, recebe 1 dado de tática (d6), +1 para cada 5 pontos acima da DT. Ao lidar com essa ameaça, cada dado gasto dá +1d6 num teste, numa rolagem de dano ou numa rolagem de cura. Você gasta quantos quiser como reação, inclusive juntos, com você ou com qualquer aliado que participou do plano, a qualquer distância. Os que sobrarem se perdem no começo do próximo interlúdio. Só dá para fazer essa ação uma vez por cena. Pré-requisitos: Int 1 e veterano em Tática.'],
    ['Tiro Intuitivo', 'Você confia mais no instinto do que na mira. Ao fazer um ataque à distância sem usar a ação mirar, você pode gastar 2 PE para receber +2 na margem de ameaça desse ataque. Pré-requisito: veterano em Pontaria.'],
  ].forEach(([n, d]) => add('Combatente', 'Poderes de Combatente', n, d));

  // ---------- Trilhas ----------
  const trilha = (classe, nome, intro, poderes) => {
    if (typeof CLASSE_INFO !== 'undefined' && CLASSE_INFO[classe]) CLASSE_INFO[classe].trilhas[nome] = [intro, poderes.map(p => p[0])];
    ['NEX 10%', 'NEX 40%', 'NEX 65%', 'NEX 99%'].forEach((nx, i) => add(classe, nome, `${nx} - ${poderes[i][0]}`, poderes[i][1]));
  };
  trilha('Combatente', 'Incursor (AS)', 'Você é treinado para invadir complexos, tirar ameaças de trás de paredes e escombros e quebrar os planos do inimigo. Quando a missão pede precisão e velocidade, é você que chamam.', [
    ['CQB', 'Você sabe usar armas de fogo em lugares apertados sem ferir quem não deve. Você se torna treinado em Pontaria; se já for, em Luta; se já for nas duas, recebe +2 em ambas. Além disso, pode gastar 1 PE para anular a penalidade de –5 em Pontaria contra um alvo que esteja em combate corpo a corpo.'],
    ['Entrada Explosiva', 'Você usa explosivos com rapidez e eficiência. Recebe +5 em testes para implantar ou usar explosivos (Tática para posicionar uma carga de C4, ataque com granadas etc.). Além disso, pode gastar 1 PE para implantar uma mina antipessoal ou carga de arrombamento com uma ação de movimento, em vez de ação completa.'],
    ['Proteger Reféns', 'Não basta tirar a pessoa do perigo: é preciso levá-la a um lugar seguro. Se um refém que você protege estiver a até 3m e for alvo de um efeito negativo, você pode gastar 2 PE, como reação, para virar o alvo no lugar dele. Se o efeito for dano, pode gastar mais 2 PE para reduzir à metade o que vai sofrer. Dá para usar várias vezes por rodada, mas só com até três reféns diferentes.'],
    ['Alvo-prioritário', 'A experiência ensinou você a achar a ameaça certa e eliminá-la a tempo. O mestre informa o VD de qualquer inimigo na sua linha de visão. Você pode gastar 5 PE para marcar um inimigo que possa ver como alvo-prioritário. Se ele tiver VD 200 ou menos, qualquer dano que você causar o leva direto a 0 PV. Se tiver VD 201 ou mais, você recebe +5 nas margens de ameaça contra ele. Dura até o inimigo ser eliminado ou você marcar outro.'],
  ]);
  trilha('Especialista', 'Piloto de Drone (AS)', 'Muita gente acha que drone é brinquedo. Você fez dele uma ferramenta para qualquer situação.', [
    ['Companheiro Drone', 'Você recebe um drone de combate tático como companheiro, de um tipo à sua escolha (veja os drones na aba Geral dos itens deste livro). Ele segue as regras de aliados (OPRPG, p. 170). Se quebrar, você gasta 1 ação de interlúdio para consertá-lo, tendo as peças, ou 2 para conseguir outro.'],
    ['Protetor dos Drones', 'Você aplica uma modificação no seu drone, que não conta no limite de categoria de itens. Além disso, quando ele sofreria um efeito negativo (dano ou algo parecido na narrativa), você pode gastar 3 PE para evitar.'],
    ['Ás dos Drones', 'Você aplica mais duas modificações no seu drone (3 no total), que não contam no limite de categoria de itens. Além disso, ao falhar num teste feito com um drone, pode gastar 3 PE para tentar de novo, só mais uma vez.'],
    ['Mestre dos Drones', 'Você aplica mais três modificações no seu drone (6 no total), que não contam no limite de categoria de itens; se preferir, em vez disso recebe um segundo drone com 3 modificações. Além disso, evitar que o drone sofra um efeito negativo passa a custar só 1 PE.'],
  ]);

  // ---------- Armas e munição ----------
  const arma = (nome, proficiencia, tipo, empunhadura, dano, mult, tipoDano, alcance, categoria, espacos, municao, desc, critico = 20) =>
    ARMAS.push({ tipoItem: 'arma', fonte: AS9, nome, proficiencia, tipo, empunhadura, dano, critico, mult, tipoDano, alcance, categoria, espacos, municao, desc });
  arma('Designated Marksman Rifle (DMR)', 'Armas Táticas', 'Arma de Fogo', 'Duas Mãos', '2d10', 3, 'Balístico', 'Médio', 'III', 3, 'Balas Longas',
    'Rifle de atirador designado: preciso de longe, sem ficar inútil de perto. Permite usar Ataque Furtivo até o alcance médio. Se você for veterano em Pontaria e mirar com ela (OPRPG, p. 87), recebe +5 na margem de ameaça do ataque.', 19);
  arma('Espingarda Serrada', 'Armas Táticas', 'Arma de Fogo', 'Uma Mão', '3d6', 3, 'Balístico', 'Curto', 'I', 1, 'Cartuchos',
    'Versão portátil da escopeta, muito usada em arrombamentos, com o cano serrado. É mais leve e compacta, mas tem menos alcance e faz menos estrago: causa só metade do dano em alcance médio ou maior.');
  arma('Machado Tático', 'Armas Táticas', 'Corpo a Corpo', 'Uma Mão', '1d8', 3, 'Corte', 'Curto', 'II', 1, '',
    'Ferramenta e arma, com estrutura interna toda de aço. Arma ágil; pode ser arremessada em alcance curto. No contra-ataque, dá +2 no teste de ataque. No bloqueio, você pode gastar 2 PE e sacrificar o machado para aumentar a RD em +20.');
  arma('Pistola Taser', 'Armas Simples', 'Arma de Disparo', 'Uma Mão', '2d6', 3, 'Eletricidade', 'Curto', 'II', 1, 'Dardos Condutores',
    'Dispara dardos presos a fios de cobre que descarregam alta tensão; é mais letal que o taser comum. Quem é atingido fica atordoado por 1 rodada (Fortitude DT Agi evita), só uma vez por cena para cada alvo; o grupo pode tirar esse limite ou aplicá-lo também ao taser comum. Comporta 10 dardos. O livro não diz a proficiência: aqui ela está como arma simples, e o mestre pode mudar.');
  ARMAS.push({ tipoItem: 'arma', fonte: AS9, nome: 'Lançador de Granadas Portátil', proficiencia: 'Armas Pesadas', tipo: 'Arma de Fogo', empunhadura: 'Duas Mãos', dano: '—', critico: 20, mult: 2, tipoDano: 'Conforme a granada', semCritico: true, alcance: 'Longo', categoria: 'II', espacos: 1, municao: 'Granada 40mm',
    desc: 'Granadeira compacta, comum em tropas que marcham longas distâncias. Funciona como o Lançador de Granadas (Arquivos Secretos 04), mas só comporta uma granada por vez.' });
  MUNICOES.push({ tipoItem: 'municao', fonte: AS9, nome: 'Dardos Condutores', categoria: 'I', espacos: 1, qtd: 20, desc: 'Dardos metálicos ligados por fios finos à arma que os dispara, usados na pistola taser. Na contagem de munição, cada pacote vale 20 ataques.' });

  // ---------- Proteções ----------
  PROTECOES.push(
    { tipoItem: 'protecao', fonte: AS9, nome: 'Capacete Tático', defesa: 0, categoria: 'II', espacos: 1, desc: 'Capacete de liga leve. É vestido e conta como proteção pesada. Não aumenta a Defesa, mas dá 25% de chance (1 em 1d4) de ignorar o dano extra de um acerto crítico ou ataque furtivo.' },
    { tipoItem: 'protecao', fonte: AS9, nome: 'Escudo Balístico LED', defesa: 2, categoria: 'II', espacos: 2, desc: 'Escudo largo e reforçado, com lanterna na frente. Conta como proteção pesada, é empunhado em uma mão e dá +2 na Defesa e resistência a balístico 10. Com uma ação de movimento, dá cobertura leve a você e a qualquer ser Médio ou menor atrás de você, até você se deslocar. A lanterna ilumina um cone de 9m e, com uma ação de movimento, você pode mirá-la nos olhos de um ser em alcance curto: ele fica ofuscado por 1 rodada e depois imune à lanterna até o fim da cena.' },
  );

  // ---------- Itens gerais ----------
  GERAIS.push(
    { tipoItem: 'geral', fonte: AS9, nome: 'Aríete Portátil', categoria: 'I', espacos: 2, desc: 'Cilindro pesado de aço com empunhaduras, para derrubar portas, fechaduras e barricadas. Exige as duas mãos e dá +10 em testes para arrombar um objeto com ele.' },
    { tipoItem: 'geral', fonte: AS9, nome: 'Boroscópio Articulado', categoria: 'I', espacos: 1, desc: 'Visor com uma câmera na ponta de um cabo flexível de 3m, para espiar por frestas. Exige as duas mãos. Você vê um ambiente sem entrar nele e pode testar Investigação e Percepção pela câmera, que tem visão no escuro.' },
  );

  // Drones: um item pronto para cada tipo; as mesmas opções servem de modificação
  const DRONES = [
    ['Atirador', 'Leva uma arma de fogo e ajuda nos disparos.', '+1d20 em testes de ataque.', 'Metralhar Tudo', 'ao atacar, gaste 2 PE; se acertar, causa +2d8 de dano balístico.'],
    ['Espião', 'Feito para espionagem.', '+1d20 em testes de Investigação e Percepção em que o drone possa ajudar, e a câmera ganha visão no escuro.', 'Captação Térmica e de Áudio', 'gaste 2 PE para, até o fim da cena, a câmera ter visão térmica (ignora camuflagem) e você poder testar Tecnologia pelo drone para captar ondas de rádio, como ouvir uma ligação ao vivo (dificuldade a critério do mestre).'],
    ['Hacker', 'Feito para invadir sistemas.', '+1d20 em testes de Tecnologia em que o drone possa ajudar. Você também pode hackear por ele, sem fio ou no local, ficando a uma distância segura.', 'Acelerar e Ocultar', 'ao hackear como ação completa, gaste 2 PE para evitar a penalidade. Se falhar, pode tentar de novo com a mesma informação, só mais uma vez (OPRPG, p. 49). E, ao falhar por 5 ou mais, gaste 3 PE para não ser rastreado.'],
    ['Inteligente', 'Tem uma inteligência ainda mais avançada.', 'obedece a comandos de voz dados pelo controle, sem precisar das mãos para operá-lo.', 'Braços Articulados', 'gaste 2 PE para, até o fim da cena, o drone usar braços: ele carrega até 5 espaços de itens e faz trabalhos manuais simples e lentos (não folheia um livro, mas consegue pegá-lo e trazê-lo).'],
    ['Médico', 'Faz primeiros socorros.', 'você conta como treinado em Medicina; se já for, recebe +1d20 em testes dela.', 'Robô ao Resgate', 'gaste 2 PE para recuperar 2d8+2 PV de um alvo adjacente ao drone.'],
    ['Protetor', 'Feito para defender você.', '+5 na Defesa.', 'Alerta de Ameaça', 'ao fazer um teste de resistência, gaste 2 PE para receber +5 nele.'],
    ['Utilitário', 'Facilita a vida numa tarefa específica.', 'escolha uma perícia (menos Fortitude, Luta, Pontaria, Reflexos e Vontade): +1d20 em testes dela. A escolha não pode mais ser trocada.', 'Meu Amigo Drone', 'ao falhar num teste dessa perícia, gaste 3 PE para tentar de novo, só mais uma vez.'],
  ];
  const REGRAS_DRONE = '<br><br><b>Regras do drone:</b> é um aliado (OPRPG, p. 171) com câmera: você vê ambientes sem entrar neles e testa Investigação e Percepção por ela. Operá-lo exige as duas mãos. O bônus vale sempre; a habilidade só funciona enquanto você o opera com as duas mãos, e usá-la é ação livre. Ele pode ser danificado ou quebrar, conforme a cena. Para mesas que controlam distâncias: deslocamento 6m, voo 12m, uma única ação de movimento por rodada (só para se deslocar) e precisa ficar a até 5km do controle.';
  DRONES.forEach(([n, d, b, h, t]) => {
    const efeito = `<b>Bônus:</b> ${b}<br><b>${h}:</b> ${t}`;
    GERAIS.push({ tipoItem: 'geral', fonte: AS9, drone: true, nome: 'Drone de Combate Tático: ' + n, categoria: 'III', espacos: 2, desc: `${d}<br>${efeito}${REGRAS_DRONE}` });
    MODIFICACOES.push({ fonte: AS9, nome: 'Drone ' + n, alvos: ['drone'], alvo: 'Drone de combate tático', desc: `O drone também recebe este tipo. Bônus: ${b} ${h}: ${t}`, efeito: {} });
  });
  GERAIS.push({ tipoItem: 'geral', fonte: AS9, nome: 'Modificações para Drones', categoria: '+I', espacos: 0, desc: 'Ao ser modificado, um drone de combate tático recebe mais um tipo de drone e passa a dar os bônus e as habilidades dos dois (um drone espião com a modificação inteligente, por exemplo). Cada modificação aumenta a categoria em I, até o limite de IV. Efeitos parecidos não se acumulam. Para aplicar, edite o drone no inventário e use Melhorias.' });
})();

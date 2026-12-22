// ===== Suplemento da Comunidade β-0.5.17 (organizado por MidnightDH) — CONTEÚDO NÃO OFICIAL =====
// Feito por fãs antes dos Arquivos Secretos. Fica separado do oficial pela chave Oficial / Comunidade do carrossel.
// A pedido, ficaram de fora: tudo do elemento Vazio, a classe Ordinário, as regras/mecânicas, o que já existe nos livros
// oficiais (Psicólogo, Soqueira, Escudo, Arco, Lança, Katana, Bazuca, Lança-granadas) e o que vem de outras obras
// (Fantasmagórico e Invocar Fantasma, Lança-teias). As criaturas ficam em js/comunidade-1-ameacas.js.
// Textos com palavras próprias; custos, dados, DTs e condições conforme o suplemento. O autor vai no fim de cada texto.
const COM1 = 'Suplemento da Comunidade';

window.LIVROS_EXTRA = window.LIVROS_EXTRA || [];
LIVROS_EXTRA.push({ nome: COM1, cls: 'fcom1', comunidade: true, img: 'img/livros/comunidade-1.jpg', nota: 'Suplemento da Comunidade β-0.5.17: conteúdo NÃO OFICIAL, feito por fãs e organizado por MidnightDH, descrito com palavras próprias. Combine com o mestre antes de usar.' });

(function () {
  const por = a => a ? ` <i class="autor-com">Autor: ${a}.</i>` : '';
  const add = (grupo, sub, nome, desc, autor) => HABILIDADES.push({ grupo, sub, nome, desc: desc + por(autor), fonte: COM1 });

  // ---------- Origens ----------
  const TRIZ = 'triz.mp3', ELVI = 'Elvirgulino', HAM = 'Hamlet', DUFF = 'BIrduff7', KAYO = 'Kayo_pnts_', MUD = 'muddaee', KZ = 'Kz', DICE = 'JustOneDice';
  [
    ['Assombrado', ['intuicao'], 'Intuição e Religião ou Ocultismo', 'Algo paranormal marcou você ainda jovem. Desde então, você sente quando uma coisa ruim está para acontecer, e a Ordem viu utilidade nisso.', 'Premonição', 'Uma vez por cena de investigação, gaste 2 PE e teste Intuição para saber quantas rodadas ainda restam (DT 5 +5 por rodada restante). Se o que está por vir for paranormal, o mestre pode dar +5 em segredo; passando por 10 ou mais, ele pode revelar um detalhe.', DUFF],
    ['Devoto', ['intuicao', 'religiao'], '', 'Você cresceu dentro de uma fé: igreja, mosteiro ou até um culto. Seu conhecimento sobre crenças e divindades ajuda contra criaturas que nasceram delas.', 'Comunicar-se com Divindade', 'Num interlúdio, use uma ação para rezar. Até o fim do dia (ou do próximo, se o interlúdio for no fim do dia), você recebe +5 em testes ligados a Religião e Intuição e +1d20 em perícias à sua escolha, um número de vezes igual à sua Presença (mínimo 1).', DUFF],
    ['Apagado', ['vontade', 'profissao'], '', 'Boa parte da sua vida sumiu da memória, talvez até o seu nome. Em compensação, você aprende coisas novas com muita facilidade.', 'Folha Vazia', 'Antes de cada missão, escolha uma perícia em que não é treinado: você fica treinado nela até o fim da missão. Em NEX 35%, escolha duas ou suba uma mais um grau; em NEX 70%, três ou uma como expert.', DUFF],
    ['Artesão', ['percepcao', 'profissao'], '', 'Suas mãos fazem armas e armaduras. Quando percebeu, a Ordem já tratava você como parte da casa.', 'Gambiarra a Gente Aceita', 'Num interlúdio, gaste uma ação para transformar uma arma improvisada em arma comum ou montar uma armadura improvisada, que conta como vestimenta e dá +2 na Defesa.', ELVI],
    ['Gamer', ['tecnologia', 'reflexos'], '', 'Procurando jogos em cantos escuros da internet, você achou a Ordo Realitas. Pouco depois, chegou o convite.', 'Dormir Não Dá XP', 'Uma vez por interlúdio, gaste 2 PE para usar a ação relaxar como ação livre.', ELVI],
    ['Mestre de RPG', ['intuicao', 'enganacao'], '', 'Buscando inspiração para a próxima campanha, você achou uma organização secreta que parece saída das suas próprias sessões.', 'Improviso', 'Você não faz ideia do que está fazendo, mas disfarça bem. Uma vez por cena, gaste 1 PE para receber +5 num teste de Enganação.', ELVI],
    ['Otimista', ['vontade', 'diplomacia'], '', 'Você sempre vê o lado bom. Foi tentando ajudar os outros que acabou na Ordem.', 'Apoiador', 'Uma vez por cena de combate, gaste 3 PE para animar a equipe: todos os aliados recebem +1d20 em testes de Vontade.', ELVI],
    ['Rei Demônio', ['enganacao', 'ocultismo'], '', 'Você diz ser o Rei Demônio e as pessoas riem. A Ordo Realitas não riu.', 'Poder Oculto', 'Uma vez por cena, gaste 2 PE para copiar um ritual que viu alguém usar há até 1 rodada (+2 PE por círculo acima do 1º). Você precisa cumprir os requisitos de círculo.', ELVI],
    ['Incitador do Paranormal', ['enganacao', 'artes'], '', 'Artista, religioso, político ou só mentiroso: suas histórias assustaram tanta gente que enfraqueceram a Membrana.', 'Eu Fiz Você!', 'Na criação, escolha um dos 4 elementos, o tema das suas histórias. Você recebe +5 em Vontade contra criaturas dele.', ELVI],
    ['Amante de Terror', ['artes', 'intuicao'], '', 'De tanto consumir terror, você se acostumou com ele. Hoje enfrenta as criaturas por gosto, ou por um motivo que não conta.', 'Vi Isso em um Filme', 'Uma vez por cena, gaste 2 PE para anular um efeito que deixaria você pasmo ou apavorado.', ELVI],
    ['Homem do Mar', ['fortitude', 'vontade'], '', 'Você passou a vida no mar e viu coisas que não esquece. Alguma delas, ou uma lenda antiga, trouxe você à Ordem.', 'Trabalho Pesado', 'Você recebe +2 espaços de carga.', MUD],
    ['Assassino', ['luta', 'enganacao'], '', 'A morte sempre esteve por perto. Com ou sem arrependimento, a Ordem deu um uso melhor às suas habilidades.', 'Golpe Fatal', 'Uma vez por cena, ao atacar um alvo desprevenido ou flanqueado, gaste 2 PE para causar +1 dado de dano.', MUD],
    ['Motorista de Aplicativo', ['pilotagem', 'vontade'], '', 'Entre uma corrida e outra, você levou ocultistas ou um agente da Ordem, que gostou do atendimento.', 'Quer uma Balinha?', 'Num interlúdio, gaste uma ação para dar um doce a um aliado, que recebe +2 ao usar a ação relaxar.', KAYO],
    ['Piloto', ['pilotagem', 'iniciativa'], '', 'Carro, avião, o que tiver motor. Nada dava mais adrenalina, até você conhecer o paranormal.', 'Com Emoção!', 'Quando estiver num veículo em movimento, você recebe +1d20 no seu próximo teste.', TRIZ],
    ['Terapeuta', ['diplomacia', 'profissao'], '', 'Você cuida de mentes, e nada interessa mais do que o que o Outro Lado faz com elas.', 'Sessão de Terapia', 'Uma vez por cena, ao testar para tirar alguém de enlouquecendo, gaste 2 PE para a pessoa recuperar +1d3 de Sanidade. Se falhar no teste, você sofre 1d3 de dano mental.', TRIZ],
    ['Aventureiro', ['sobrevivencia', 'atletismo'], '', 'Montanhas e bichos selvagens já são rotina. Faltava enfrentar o que não é deste mundo.', 'Modo Sobrevivente', 'Você está acostumado com o perigo. Uma vez por missão, numa cena de combate, pode receber uma ação de movimento a mais na primeira rodada.', TRIZ],
    ['Caçador', ['furtividade', 'luta'], '', 'Você caçava por esporte, trabalho ou necessidade, até encontrar presas bem diferentes.', 'Sentido de Predador', 'Gaste 3 PE e teste Percepção (DT 20) para achar o melhor ponto ou posição: você recebe +5 no próximo teste de ataque.', TRIZ],
    ['Filho da Ordem', ['ocultismo', 'investigacao'], '', 'Sua família já era da Ordem. O paranormal faz parte da sua infância.', 'Cria do Outro Lado', 'Você começa com 15 Pontos de Prestígio, em vez de 0.', TRIZ],
    ['Influencer Digital', ['enganacao', 'tecnologia'], '', 'Um post seu mexe com muita gente nas redes.', 'Arrasta para Cima', 'Quando usa o celular, você recebe +2 em testes baseados em Presença.', TRIZ],
    ['Bartender', ['intuicao', 'profissao'], '', 'Atrás de um balcão, você ouviu de tudo, inclusive o que não devia. Os agentes não perdem um happy hour seu.', 'Vai um Drink?', 'Prepare uma bebida. Quem beber recebe um bônus escolhido pelo mestre, como +2 PE temporários ou +1d20 no próximo teste.', TRIZ],
    ['Analista de Artes', ['artes', 'investigacao'], '', 'Numa exposição, uma peça chamou sua atenção: era amaldiçoada. Investigando, você achou a Ordem.', 'Olhar Artístico', 'Escolha um: <b>Obra Prima</b>, um item amaldiçoado, a critério do mestre, e os itens que você estudou exigem 1 categoria a menos; ou <b>Analisar</b>, gaste 2 PE para examinar o lugar e reduzir em 6 a DT dos testes de investigação ali.', HAM],
    ['Político', ['diplomacia'], 'Diplomacia e Enganação ou Crime', 'Você sabe lidar com gente. Alguma dessas conversas levou a uma organização secreta. O resto é confidencial.', 'Todo Mundo Tem Seu Preço', 'Você recebe +5 em Diplomacia ou Enganação para chantagear, subornar, manipular, enganar ou convencer.', KZ],
    ['Professor', ['profissao'], 'Profissão e Ciências, Artes ou Atualidades', 'Uma visita de estudo mudou tudo. Pouco depois, você já conversava com uma organização secreta.', 'Preste Atenção na Aula', 'Ao ajudar alguém num teste, você soma +1d10 ao resultado. Numa cena de investigação, pode gastar 3 PE para reduzir a DT de todos em 1d6.', HAM],
    ['Instrutor da Ordem', ['diplomacia', 'ocultismo'], '', 'A Ordem confia a você o treino dos recrutas.', 'Inspirador', 'Gaste 3 PE para ensinar um agente a usar uma arma específica por 1d6 rodadas, sem a penalidade de não ser proficiente. Em combate, também pode gastar 2 PE para seus recrutas receberem +1d20 em testes de ataque e Vontade.', HAM],
    ['Veterinário', ['adestramento', 'medicina'], '', 'Um animal morreu na sua mesa e voltou como outra coisa.', 'Animalis', 'Você recebe +1d20 e +5 em Medicina com animais. Se o animal melhorar, você recupera 1d4+1 de Sanidade.', HAM + ' e Leozineo'],
    ['Tio(a) da Limpeza', ['profissao'], 'Profissão e Percepção ou Diplomacia', 'Você limpava cenas de crime. Numa delas, havia algo que não era deste mundo, e você limpou mesmo assim.', 'Levanta o Pezinho', 'Gaste 3 PE e teste Profissão para apagar, em 1d8 rodadas, todos os vestígios paranormais de um lugar.', HAM],
    ['Vidente', ['atualidades', 'ocultismo'], '', 'Suas previsões incomodam o Outro Lado, que usou a sua vidência para se manifestar.', 'Previsão', 'A critério do mestre, teste Vontade (DT dele) para prever um ataque ou ação de um NPC e recebe +2 na Defesa até o fim da cena. Falhando, sofre 1d6 de dano mental. Três falhas seguidas causam uma insanidade não letal aleatória.', KZ],
    ['Jornalista', ['atualidades', 'investigacao'], '', 'Sempre atrás da próxima notícia, você xeretou onde não devia.', 'Antenado', 'Teste Atualidades para ajudar em qualquer teste de Intelecto: +1 a cada 10 no resultado. Um 20 no dado dobra o bônus.', DICE],
    ['Ativista', ['diplomacia', 'vontade'], '', 'Você luta pela paz desde cedo. Quando descobriu o paranormal, não conseguiu ignorar.', 'Pacifista', 'As pessoas confiam em você: todo NPC começa uma categoria de atitude acima (amistoso, por padrão). Seu dano contra pessoas e animais é não letal, sem penalidade.', DICE],
  ].forEach(([nome, per, perTxt, desc, poder, pd, autor]) => {
    const nomes = perTxt || per.map(p => PERICIAS.find(x => x.id === p).nome).join(' e ');
    ORIGENS.push({ nome, fonte: COM1, desc: desc + por(autor), pericias: per, periciasTxt: perTxt, poder, poderDesc: pd });
    add('Origens', 'Origens', poder, `${pd} Origem: ${nome} (perícias: ${nomes}).`, autor);
  });

  // ---------- Trilhas ----------
  const NEX = ['NEX 10%', 'NEX 40%', 'NEX 65%', 'NEX 99%'];
  const trilha = (cl, nome, autor, intro, ps) => {
    nome += ' (Com.)';
    if (CLASSE_INFO[cl]) CLASSE_INFO[cl].trilhas[nome] = [intro, ps.map(p => p[0]), COM1];
    ps.forEach((p, i) => add(cl, nome, `${NEX[i]} - ${p[0]}`, p[1], autor));
  };
  const C = 'Combatente', E = 'Especialista', O = 'Ocultista';

  trilha(C, 'Adepto Marcial', 'MNerd2021', 'Um guerreiro ágil, que treinou para tirar o máximo de força e velocidade em combate.', [
    ['Mestre Marcial', 'Você recebe +1d20 em ataques com armas ágeis, em manobras com elas e em ataques desarmados.'],
    ['Meditação de Combate', 'Você recebe +5 na Defesa e em testes de resistência (não soma com proteção pesada). Uma vez por cena, com uma ação completa, pode se concentrar: até o fim da cena, sofre –2 na Defesa e em resistência, mas ganha 1d6+1 PE temporários (1d8+1 em NEX 65% e 1d10+1 em NEX 99%).'],
    ['Golpe Destruidor', 'Uma vez por uso de Ataque Especial, num ataque corpo a corpo, você pode trocar um dos bônus de +5 por margem de ameaça.'],
    ['Mestre das Artes Marciais', 'Com armas ágeis, você recebe +1 na margem de ameaça e causa +1 dado de dano.'],
  ]);
  trilha(C, 'Atirador', 'MNerd2021', 'Com armas de fogo, você treinou para ser o mais destrutivo possível. Atira primeiro e pergunta depois.', [
    ['Revidar Fogo', 'Quando um inimigo atacar um aliado, gaste sua reação e 2 PE para atacá-lo com uma arma de fogo, se ele estiver no alcance dela.'],
    ['Rajada Destruidora', 'Ao fazer uma rajada com arma automática, gaste 4 PE para anular a penalidade no ataque ou causar +1 dado de dano da arma (não os dois).'],
    ['Franco-Atirador', 'Seus ataques com armas de fogo recebem +2 na margem de ameaça.'],
    ['Chuva de Balas', 'Ao fazer uma rajada com arma automática, gaste uma ação completa e 5 PE para causar +3 dados de dano da arma. Depois, você não pode atacar com ela até o fim do seu próximo turno.'],
  ]);
  trilha(C, 'Pugilista', 'Inside-Tourist7204', 'Os outros confiam em lâminas; você confia nos próprios socos, e eles não ficam atrás.', [
    ['Mãos Pesadas', 'Desarmado, você causa 1d6 e soma sua Força ao dano. A soqueira passa a somar metade da sua Força nos testes de ataque, em vez do bônus normal.'],
    ['Golpes Consecutivos', 'Ao acertar um ataque desarmado, gaste 2 PE para dar outro. Se acertar, continue: 4 PE pelo terceiro, 6 PE pelo quarto e assim por diante, até seu limite de PE.'],
    ['Físico Sublime', 'Seus punhos contam como arma, com crítico 18/x2.'],
    ['Golpe Devastador', 'Uma vez por cena, ao acertar um ataque desarmado, gaste 10 PE para que ele seja um crítico garantido, com o dano total dobrado. Pode fazer parte dos Golpes Consecutivos.'],
  ]);
  trilha(C, 'Pugilista de Arte Marcial', ELVI, 'Você descobriu que seus punhos derrubam criaturas e usa isso para proteger quem não pode se defender. (No suplemento, também se chama Pugilista.)', [
    ['Porradeiro', 'Você recebe Artista Marcial. Se já tiver, o dano dele vira 1d8.'],
    ['Lutador Marcial', 'Ataques desarmados recebem +1 na margem de ameaça. Ao agredir, gaste 1 PE para fazer um segundo ataque desarmado.'],
    ['Persistência', 'Cada vez que errar um inimigo, você recebe +1d20 no próximo ataque (cumulativo). Se esse ataque for um crítico, ele recebe +1 no multiplicador e +2 dados de dano. Você também soma Vigor ao dano desarmado.'],
    ['Rei do Ringue', 'O bônus de Defesa que você recebe do Vigor é dobrado. Ao agredir desarmado, faz um ataque extra, num total de 2.'],
  ]);
  trilha(C, 'Lutador Desarmado', 'No_Bunch121', 'Rústico e durão, você fica na linha de frente e trata o próprio corpo como um templo.', [
    ['Briga', 'Desarmado, você causa 1d6, letal ou não, sem penalidade. O dano sobe para 1d8 em NEX 40%, 1d10 em 65% e 2d6 em 99%.'],
    ['Golpe Relâmpago', 'Uma vez por rodada, ao atacar desarmado, gaste 1 PE para fazer mais um ataque desarmado. Seus ataques desarmados também recebem +1 na margem de ameaça e no multiplicador de crítico.'],
    ['Durão', 'Você soma seu Vigor na Defesa e no dano desarmado.'],
    ['Campeão', 'Ao agredir desarmado, você faz dois ataques em vez de um, e pode usar Golpe Relâmpago para um terceiro.'],
  ]);
  trilha(C, 'Esgrimista', 'Calamidaddy', 'Você luta como quem pinta um quadro, com reputação e um florete. Pré-requisitos: ter um florete e a origem Artista. Ao escolher a trilha, você fica proficiente com floretes, e a categoria deles cai em 1.', [
    ['En Garde', 'Empunhando um florete, gaste 2 PE para receber uma ação de movimento ou fazer um ataque extra.'],
    ['Dança do Virtuoso', 'Você recebe +10 em Artes e +5 em Iniciativa. Uma vez por cena, gaste 5 PE para inspirar os aliados: +5 em testes de ataque e +2 na margem de ameaça corpo a corpo.'],
    ['Grande Desafio', 'Com 3 PE e uma ação padrão, ache quatro pontos vitais de um inimigo. Enquanto avança contra ele, você recebe +3m de deslocamento e +1 na margem de ameaça e no multiplicador. Cada ponto atingido causa +1 dado de dano; o último causa +3 dados e recupera 2d6 + Presença de Sanidade dos aliados em alcance curto que virem.'],
    ['Cálculos Agressivos', 'Ao fazer um crítico, você faz dois ataques extras com o florete. Acertando os dois, pode derrubar o alvo como ação livre. Se ele cair morrendo com o último ataque, seus aliados recebem uma ação de movimento a mais por 1d4 + sua Presença rodadas.'],
  ]);
  trilha(C, 'Lutador de Muay Thai', KZ, 'Punhos, cotovelos, joelhos e pés: seu corpo tem oito armas. Pré-requisito: treinado em Luta.', [
    ['Mãos de Ferro', 'Você recebe Artista Marcial. Se já tiver, o dano dele aumenta em 1d6.'],
    ['Clinche', 'Agarre um ser Médio pela nuca com as duas mãos: ele não consegue atacar. Enquanto o segura, você pode atacá-lo com os joelhos (desarmado), mas a DT para ele escapar cai em 5.'],
    ['Soco no Queixo', 'Ao fazer um crítico desarmado, gaste 2 PE para atordoar o inimigo por 1 rodada.'],
    ['Chute Alto', 'Ao fazer um crítico desarmado (19 ou mais) num inimigo machucado, gaste 5 PE para deixá-lo morrendo. A Fortitude dele contra a sua Luta evita.'],
  ]);
  trilha(C, 'Fuzileiro', 'Azeite', 'O serviço militar ensinou você a resolver as coisas do jeito mais barulhento.', [
    ['Punho Firme', 'Você pode usar Força no lugar de Agilidade para atirar com armas de fogo e não sofre penalidade por atirar corpo a corpo.'],
    ['Manuseio Destruidor', 'Você pode disparar uma arma de duas mãos com uma só, com –1d20 no ataque.'],
    ['Agressão Contínua', 'Enquanto estiver machucado, suas armas recebem +1 na margem de ameaça e no multiplicador de crítico.'],
    ['Adrenalina no Sangue', 'A primeira vez na cena em que ficar morrendo, sem ser por dano massivo, você recupera 1 PV. Depois disso, recebe +2d20 em ataques na mesma cena.'],
  ]);
  trilha(C, 'Combatente Paranormal', 'Lucas_Limao_170', 'Sem virar ocultista, você aprendeu a levar o Outro Lado para o seu estilo de luta. Pré-requisito: treinado em Ocultismo.', [
    ['Vínculo Paranormal', 'Você se liga à sua arma, e o dano dela sobe um passo (d4 → d6 → d8 → d10 → d12 → d12+2).'],
    ['Modificador Paranormal', 'A arma ligada recebe um modificador, ativado com 2 PE: <b>Cruel</b>, +1 dado de dano; <b>Certeira</b>, +5 no ataque; ou <b>Perigosa</b>, +2 na margem de ameaça.'],
    ['Afinidade Compartilhada', 'A arma causa +1d6 de dano do elemento da sua afinidade. Ela também recebe mais um modificador, ou o que já tem passa a durar a cena por +3 PE.'],
    ['Arma Paranormal', 'Os modificadores ficam sempre ativos, e a arma causa +2d6 do elemento e recebe o efeito dele. <b>Sangue:</b> você recupera 10 PV ao acertar. <b>Morte:</b> num crítico, o alvo perde 10% dos PV máximos (recuperáveis com tratamento fora do combate). <b>Conhecimento:</b> num crítico, o alvo fica atordoado por 1 turno e fatigado por 5. <b>Energia:</b> cada acerto seguido soma ou melhora 1 dado de Energia (1d4, 1d6… 1d12, 1d12+1d4…); errar zera.'],
  ]);

  trilha(E, 'Pirotécnico', 'pinguimbaraum', 'Seus explosivos são quase filhos: você monta, calcula e solta no mundo.', [
    ['Meus Bebês', 'Com um kit de tecnologia e componentes, você monta explosivos de categoria I que duram uma missão. Leva duas ações completas e exige um teste com DT 15 +5 por categoria (uma granada de fragmentação, por exemplo, é DT 20).'],
    ['Tudo Calculado', 'Você pode montar explosivos táticos, sacados como ação livre, aumentando a categoria. Com uma ação de movimento e 2 PE, some seu Intelecto à DT dos seus explosivos até o fim do seu próximo turno (acumula com Perito em Explosivos).'],
    ['Supernova', 'Se já arremessou um explosivo no turno, gaste 3 PE para lançar outro como ação livre. Se Tudo Calculado foi usado neste turno ou no anterior, quem se esquivou do primeiro ou foi atingido por ele não pode se esquivar deste.'],
    ['Atômica', 'O raio dos seus explosivos dobra, e todo o dano que eles causarem num alvo no mesmo turno conta como um ataque só.'],
  ]);
  trilha(E, 'Mestre em Explosivos', ELVI, 'Explodir coisas é a sua especialidade, principalmente criar o que explode. A trilha dá treinamento em Pontaria. Para acertar um alvo com a granada, teste Pontaria: 15 ou mais acerta; de 10 a 14 acerta o alvo e o que estiver perto, com metade do dano; menos que isso erra e pode explodir perto de você.', [
    ['Criatividade Explosiva', 'Você monta qualquer explosivo com um teste de Profissão (DT 15) e as peças necessárias.'],
    ['Cálculo Avançado', 'Gaste 2 PE para somar +5 à DT das suas granadas. As que você criou têm os efeitos dobrados, menos o dano.'],
    ['Granada Potente', 'O dano das granadas que você faz é dobrado (triplicado em NEX 99%).'],
    ['Explosivos do Outro Lado', 'Você cria granadas paranormais por 5 PE e 3 de Sanidade (1 espaço), com um efeito além do normal. <b>Sangue:</b> raízes prendem os alvos e causam 5d6 por rodada (Fortitude DT 35 solta). <b>Morte:</b> 10d8, e o alvo fica com metade do deslocamento e –10 na Defesa até o fim da cena. <b>Conhecimento:</b> 6d6, e os alvos ficam pasmos. <b>Energia</b>, role 1d3: 1, chamas azuis, 5d8 de fogo e em chamas; 2, elétrica, 4d12 de eletricidade e desprevenido; 3, sucção, fraco por 2d3+2 rodadas.'],
  ]);
  trilha(E, 'Examinador', ELVI, 'Você não é de briga, mas acha o que ninguém acha. A trilha dá treinamento em Investigação e Intelecto 3.', [
    ['Olhos de Águia', 'Gaste 2 PE por teste de investigação para reduzir a DT o bastante para passar.'],
    ['Brecha de Defesa', 'Com uma ação de movimento e 2 PE, mostre aos aliados o ponto fraco de uma criatura: a Defesa dela cai no valor do seu Intelecto (uma vez por alvo).'],
    ['Investigação Paranormal', 'Uma vez por missão, gaste 2 PE para procurar um item amaldiçoado, com +10 no teste. Se não houver um na missão, o mestre pode dar um item qualquer.'],
    ['Deus das Pistas', 'O Outro Lado sussurra dicas. A cada 3 PE, descubra um segredo de uma criatura com Enigma de Medo, até três.'],
  ]);
  trilha(E, 'Hacker', ELVI, 'Você invade qualquer sistema e liga tecnologia até ao que não tem nada de tecnológico. A trilha dá treinamento em Tecnologia e Intelecto 3, ou os benefícios da origem T.I.', [
    ['Habilidades de Programação', 'Gaste 2 PE (1 PE com a origem T.I.) para usar Tecnologia no lugar de qualquer perícia que não seja física.'],
    ['I.A. da Ordo', 'Gaste 1 PE para consultar o sistema da Ordem: +1d20 em Investigação e +5 num teste.'],
    ['Upgrades para Armas', 'Você recebe +1 em Intelecto, fica expert em Tecnologia e pode melhorar armas para sempre, uma vez cada. <b>Chamas:</b> +1d6 de fogo e em chamas. <b>Eletrocutar:</b> +1d6 de eletricidade e desprevenido até a próxima rodada. <b>Ameaça Aprimorada:</b> +1 na margem de ameaça. <b>Autodestruição:</b> a arma explode e causa 4d10+10 de fogo, ou 6d10+20 do elemento, se for amaldiçoada. (No suplemento, esta habilidade se chama Investigação Paranormal.)'],
    ['Torreta Avançada', 'Você construiu uma torreta portátil de 4 espaços: 8d12+24 de dano balístico por rodada, por 5 rodadas. Posicionar é uma ação de movimento e ligar, uma padrão. A munição dura uma cena, e recarregar custa 5 PE.'],
  ]);
  trilha(E, 'Mestre de Manobras', KAYO, 'Você treinou técnicas complexas para ajudar os aliados no meio da luta.', [
    ['Manobra Avançada', 'Você recebe +1d20 em manobras (+2d20 em NEX 40%, +3d20 em 65% e +4d20 em 99%).'],
    ['Manobra de Ataque', 'Ao fazer uma manobra, gaste 2 PE para atacar como ação livre, uma vez por turno (duas em NEX 65% e três em NEX 99%).'],
    ['Manobra Sublime', 'Faça uma manobra como ação de movimento por 2 PE, ou como ação livre por 5 PE.'],
    ['Manobra Perfeita', 'Ao fazer uma manobra, gaste 10 PE para receber +25 nela.'],
  ]);
  trilha(E, 'Arqueiro', KAYO, 'Caçador silencioso, você não deixa a presa escapar das suas flechas.', [
    ['Arquearia', 'Você fica proficiente com todas as armas de disparo e, com elas, causa +1 dado de dano e soma sua Presença ao dano.'],
    ['Sentido de Caça', 'Gaste 2 PE e teste Percepção (DT 20) para receber +5 num ataque ou no dano. Com +1 PE em NEX 65%, o bônus total é +10, que pode ser dividido entre os dois; com +2 PE em NEX 99%, é +15. Se precisar recarregar, isso vira ação livre.'],
    ['Disparo Rápido', 'Ao atirar com arma de disparo, gaste 2 PE para um segundo ataque e +3 PE para cada um depois dele.'],
    ['Caçador Letal', 'A margem de ameaça da sua arma aumenta até igualar sua Presença, e o multiplicador de crítico recebe +2.'],
  ]);
  trilha(E, 'Enxadrista', KZ, 'Anos de xadrez deixaram sua mente fria e perigosa, ainda mais quando você leva o jogo para a vida real. Pré-requisito: Int 3.', [
    ['Peão', 'Uma vez por cena, gaste 2 PE para receber uma ação de movimento.'],
    ['En Passant', 'Quando um aliado adjacente sofrer uma investida, gaste 2 PE para atacar o agressor (seu ataque contra os Reflexos dele). Se ele perder, a investida para.'],
    ['Roque', 'Uma vez por cena, estando atrás de um aliado, corra para a frente dele sem gastar ação nem PE. Usos a mais na cena custam 3 PE cada.'],
    ['Xeque', 'Gaste 8 PE para plantar a sensação de morte num inimigo em alcance curto. Ele fica pasmo enquanto você o olhar; se o olhar for desviado ou bloqueado, fica apavorado. Dura 3 turnos, uma vez por missão ou quando um aliado morrer.'],
  ]);
  trilha(E, 'Investigador', 'Azeite', 'Você tem faro para o que está fora do lugar, seja um resíduo estranho ou uma história mal contada.', [
    ['Descoberta Motivadora', 'Ao achar uma pista, você recebe 1 PE temporário (+1 em NEX 40%, 65% e 99%), que some ao entrar em combate.'],
    ['Análise Investigativa', 'Gaste 3 PE para usar Investigação no lugar de qualquer perícia para conseguir informações, de analisar um corpo a interrogar alguém.'],
    ['Identificar Ameaça', 'Com 4 PE e uma ação completa, ache a fraqueza de um inimigo. O próximo ataque contra ela sofre –5, mas ignora todas as resistências físicas. Contra ameaças do Outro Lado, você precisa ser treinado em Ocultismo.'],
    ['Investimento Calculado', 'Para cada pista encontrada, sua equipe pode carregar mais um item de categoria I.'],
  ]);
  trilha(E, 'Estrategista', 'Azeite', 'O melhor combate é o que não acontece. Para os outros, você tem um plano. Pré-requisito: treinado em Tática.', [
    ['Reconhecer Terreno', 'Com 2 PE e uma ação padrão, aponte as vantagens do lugar: todos os aliados recebem +2 na Defesa até o fim da cena.'],
    ['Formação Tática', 'Gaste 3 PE para organizar a equipe. <b>Contenção:</b> quem ataca à distância recebe +1d20 para cada aliado corpo a corpo. <b>Suporte:</b> os inimigos sofrem –3 nos ataques para cada aliado que os alveja à distância.'],
    ['Plano de Ataque', 'Antes do combate, gaste 2 PE: você e todos os aliados recebem uma ação padrão a mais na primeira rodada.'],
    ['Ataque Coordenado', 'Com 3 PE e uma ação de movimento, combine um ataque conjunto. Cada acerto no mesmo inimigo dá +2 (cumulativo) ao próximo atacante, até seu próximo turno. Mantenha por mais uma rodada como ação livre, por 6 PE, +3 a cada rodada adicional.'],
  ]);
  trilha(E, 'Estudioso do Paranormal', 'gui_calculadora', 'Você estudou o Outro Lado sem se envolver a ponto de virar ocultista, e quase nada abala você. Pré-requisito: treinado em Ocultismo.', [
    ['Estudos Ocultos', 'Gaste 1 PE para receber +1d20 em Ocultismo ao identificar um ritual, criatura ou item amaldiçoado. Em investigação, gaste 2 PE para trocar a perícia do teste por Ocultismo, a critério do mestre.'],
    ['Acostumado com o Outro Lado', 'Você recebe resistência a dano mental igual ao seu bônus em Ocultismo, sem contar utensílios e vestimentas. Contra presença perturbadora, gaste 2 PE para receber +1d20.'],
    ['Estudos Ocultos Avançados', 'Você também pode usar Estudos Ocultos para obter informações. Nos usos normais, gaste +2 PE para reduzir a DT no valor do seu Intelecto.'],
    ['Acalmar as Mentes', 'Com uma ação padrão, ou uma reação contra presença perturbadora, gaste 5 PE para dar sua resistência mental a um número de seres em alcance curto igual ao seu Intelecto, até o fim do seu próximo turno (como reação, vale só contra a presença). Enquanto durar, todos vocês recebem +1d20 em ataques e +1 dado de dano contra criaturas paranormais; esse dado não multiplica em críticos.'],
  ]);

  trilha(O, 'Invocador', ELVI, 'Para você, só o Outro Lado mata o Outro Lado. O problema é que ele não é amigo de ninguém.', [
    ['Bestiário Paranormal', 'Você aprende o ritual Invocação.'],
    ['Controle Paranormal', 'Uma vez por combate, gaste 5 PE e teste Ocultismo (DT 25) para obrigar uma criatura a fazer o que você quiser, menos se matar. Vontade anula.'],
    ['Familiar Paranormal', 'Uma criatura da sua afinidade, de até VD 10, segue você. Invocá-la em combate custa 1 PE, e ela se esconde no Outro Lado antes de morrer. Faz tarefas simples, mas nem sempre obedece. <b>Sangue:</b> passe em Intimidação contra ela. <b>Morte:</b> ela testa Vontade e, passando, não obedece. <b>Conhecimento:</b> passe em Ocultismo contra ela. <b>Energia:</b> o mestre rola 1d4; par, ela obedece.'],
    ['Medo (In)controlável', 'Você aprende Medo Controlador ou Medo Incontrolável.'],
  ]);
  trilha(O, 'Pugilista Paranormal', ELVI, 'Enquanto outros estudam em bibliotecas, você mistura rituais e socos.', [
    ['Soco Paranormal', 'Você pode usar rituais nos seus ataques desarmados, que passam a usar Presença com Luta.'],
    ['Ataque Brutal', 'Sua margem de crítico desarmada passa a depender da sua Presença, e o dano vira 2d6 + Presença.'],
    ['Exército de um Homem', 'Com um efeito de ritual ativo, seus ataques desarmados recebem +2 no multiplicador de crítico e o dano sobe um passo.'],
    ['Soco do Medo', 'Você aprende o ritual Soco do Medo.'],
  ]);
  trilha(O, 'Atirador Paranormal', ELVI, 'Você prefere apertar um gatilho, ainda mais quando a bala leva um ritual junto.', [
    ['Pentes Amaldiçoados', 'Você aprende Amaldiçoar Arma, soma Presença nos ataques com armas de fogo e pode usar Ocultismo no lugar de Pontaria ou Luta.'],
    ['Acerto Fatal', 'Com uma arma amaldiçoada, gaste 3 PE para receber +2 na margem de ameaça no próximo ataque.'],
    ['Mãos Ágeis', 'Uma vez por rodada, ao conjurar um ritual com execução padrão, gaste 3 PE para atacar com sua arma à distância como ação livre.'],
    ['Marca do Medo', 'Você aprende o ritual Marca do Medo.'],
  ]);
  trilha(O, 'Feiticeiro', KAYO, 'Uma ligação ancestral prende você ao Outro Lado. Você não a entende, mas ela sempre esteve ali. (O site não soma os PE desta trilha sozinho: ajuste na ficha.)', [
    ['Ligação Potencial', 'Você recebe 2 PE, +1 PE a cada 5% de NEX e +1 no limite de PE.'],
    ['Sacrificar por Potencial', 'Entregue um ritual ao Outro Lado e receba PE iguais a 5 vezes o círculo dele. Seu limite de PE aumenta em +2.'],
    ['Conexão com o Outro Lado', 'Ao conjurar, a DT do Custo do Paranormal cai no valor da sua Presença. Seu limite de PE aumenta em +3.'],
    ['Fonte de Medo', 'Você aprende o ritual Fonte de Medo. Seu limite de PE aumenta em +4.'],
  ]);

  // ---------- Poderes de classe ----------
  const MAH = 'Mahhiel', SKY = 'Sky against the machine';
  const pod = (cl, l) => l.forEach(([n, d, a]) => add(cl, 'Poderes de ' + cl, n, d, a));
  pod(C, [
    ['Firmeza Esplêndida', 'Você pode usar uma arma de uma mão na mão secundária como se fosse leve. Pré-requisito: Combater com Duas Armas.', 'obidaiki'],
    ['Ataque Volátil', 'Ao atacar com uma arma corpo a corpo nas duas mãos, gaste 2 PE para somar o dobro da sua Força ou Agilidade ao dano.', MAH],
    ['Balística Aprimorada', 'Para você, balas longas têm categoria 1 menor. Não acumula com outras reduções nem com itens recebidos de graça.', MAH],
    ['Bater e Reposicionar', 'Depois de uma investida, você pode continuar andando até o limite do seu deslocamento.', MAH],
    ['Contra-Ataque Certeiro', 'Ao contra-atacar, você soma o atributo à DT e pode somar Força ou Agilidade ao teste de ataque.', MAH],
    ['Golpe Destruidor', 'Ao usar Ataque Especial, você causa +1 dado de dano nesse ataque. Pré-requisito: NEX 60%.', MAH],
    ['Acostumado com o Paranormal', 'De tanto ver criaturas, você recebe resistência a dano mental igual ao seu bônus de Fortitude. Pré-requisito: treinado em Vontade.', 'gui_calculadora'],
    ['Tanque de Combate', 'Ao sofrer dano massivo, teste Fortitude (DT 25). Passando, você ignora o efeito massivo, mas ainda sofre o dano.', SKY],
    ['Sombra da Morte', 'Ao atacar furtivamente, você soma sua Furtividade ao dano.', SKY],
    ['Procurar e Destruir', 'Ao ver um inimigo com cobertura, você pode ir até ele e tentar destruir a proteção como ação livre.', SKY],
    ['Cai Dentro (Chamar na Chincha)', 'Provoque um inimigo: se ele falhar em Vontade (DT 20), só pode lutar contra você até o fim da cena.', SKY],
    ['Paranoide', 'Seu sexto sentido anula a condição desprevenido sempre que você for atacado.', SKY],
    ['Imperdoável', 'Contra um inimigo que atacou um aliado seu, você recebe +2 em ataque e dano.', SKY],
    ['Reposicionar', 'Com uma ação padrão, você se prepara e recebe +3 na Defesa contra o próximo ataque.', SKY],
    ['Bate-Bate', 'Seus ataques corpo a corpo somam o dobro da sua Força ao dano.', SKY],
    ['Tirando Fita', 'Suas reações não acabam: você pode tentar se esquivar de todos os ataques corpo a corpo.', SKY],
    ['Imparável', 'Mesmo morrendo, você continua lutando. Quem tentar salvar você sofre –5 em Medicina.', SKY],
  ]);
  pod(E, [
    ['Finta Aprimorada', 'Você pode fintar com uma ação de movimento e soma Intelecto ao teste de Enganação. Pré-requisito: veterano em Enganação e Luta.', MAH],
    ['Furtivo e Letal', 'Os d8 do Ataque Furtivo viram d10. Se preferir, você usa a habilidade sem gastar PE. Pré-requisito: Ataque Furtivo.', MAH],
    ['Fórmula Secreta', 'Ao envenenar alguém, você soma seu Intelecto ao dano.', MAH],
    ['Veneno Potente', 'A DT para resistir aos seus venenos aumenta em +2.', MAH],
    ['Evasão', 'Num teste de Reflexos para reduzir à metade o dano de uma explosão, você não sofre nada se passar e só metade se falhar. Não funciona imóvel, indefeso ou lento. Pré-requisitos: NEX 45% e Agi 3.', 'gui_calculadora'],
    ['Sensitivo (Especialista)', 'Você lê as emoções dos outros e recebe +5 em Intuição e Diplomacia, menos para tirar alguém de enlouquecendo.', SKY],
    ['Rota Certa', 'Ao achar uma pista, você pode pedir uma dica leve para decifrar um enigma, achar outra pista ou ver pegadas.', SKY],
    ['Detector', 'Quem tenta enganar você sofre –7 no teste.', SKY],
    ['Conector', 'Você recebe +5 em testes de Percepção ou Investigação num ambiente.', SKY],
    ['Grão-Especialista', 'Em todo teste, você soma ao resultado o valor do atributo usado.', SKY],
    ['Movimento Estratégico', 'Sua Defesa soma Intelecto no lugar de Agilidade.', SKY],
    ['Na Mira', 'Ao mirar, além do +1d20 normal, você recebe +5 no teste.', SKY],
    ['Bater e Reposicionar (Especialista)', 'Se usar esta habilidade antes de atacar, o inimigo não pode bloquear nem se esquivar, só contra-atacar.', SKY],
    ['Liderar', 'Uma vez por cena, lidere alguém: a pessoa faz mais um ataque, usando o seu Intelecto como atributo e a própria Luta ou Pontaria.', SKY],
    ['Analisar Ambiente', 'Com uma ação completa, estude o padrão de um inimigo e avise a equipe: todos recebem +5 no próximo ataque contra ele.', SKY],
  ]);
  pod(O, [
    ['Membrana Tangível', 'Você guarda um item de até 3 espaços dentro da Membrana. Retirá-lo gasta uma ação padrão, 1 PE e 1 de Sanidade.', ELVI],
    ['Leitura Paranormal', 'Ao encontrar o sigilo de um ritual, teste Ocultismo (DT do mestre) para saber o nome, o propósito e o elemento.', SKY],
    ['Calejado (Ocultista)', 'Rituais do elemento da sua afinidade usados contra você têm o efeito cortado pela metade (duração, dano e outros valores).', SKY],
    ['São', 'Você recebe resistência a dano mental igual à sua Presença.', SKY],
    ['Anormal', 'Uma vez por sessão, um ritual seu tem o efeito dobrado, inclusive o lado ruim (Cicatrização, por exemplo, envelhece o alvo o dobro).', SKY],
    ['Ritual em Potência', 'Uma vez por cena, some o triplo do seu Intelecto ao efeito de um ritual.', SKY],
    ['Marca do Sangue', 'Gaste 2 PV para puxar uma lâmina de osso do braço. Ela dura uma cena e causa 2d6 de dano de Sangue.', SKY],
    ['Concentração Brutal', 'Uma vez por cena, conjure 2 rituais diferentes de uma vez.', SKY],
    ['Sadismo Paranormal', 'Uma vez por cena, ao ficar machucado, você recupera 1d6 PE.', SKY],
  ]);

  // ---------- Poderes paranormais ----------
  [
    ['Energia', 'Eletricidade Estática', 'Ao sofrer um ataque corpo a corpo, use sua reação para eletrocutar o agressor: 2d8 de dano de Energia (Fortitude reduz à metade). Pré-requisito: Energia 1. Afinidade: o dano vira 3d8.', MUD],
    ['Energia', 'Energético', 'Você é imune à condição exausto, mas perde 1d8 de Sanidade cada vez que isso acontece. Pré-requisito: Energia 2. Afinidade: a perda cai para 1d6.', MUD],
    ['Energia', 'Ritmo de Combate', 'Uma vez por rodada, ao acertar um ataque corpo a corpo, você recebe +1 em ataques (cumulativo, até seu limite de PE). Errar, ou passar um turno sem atacar corpo a corpo, zera o bônus. Pré-requisito: Energia 2. Afinidade: a cada +5 acumulado, receba +2 na Defesa e +1 na margem de ameaça de uma arma.', 'argos'],
    ['Sangue', 'Visão da Dor', 'Sua pele sente as correntes de ar, e você se guia por elas. É imune a condições que afetam a visão. Pré-requisito: Sangue 2. Afinidade: +5 em Percepção.', MUD],
    ['Sangue', 'Dor Intensa', 'Enquanto estiver machucado, seus ataques corpo a corpo causam +2d8 de dano. Pré-requisito: Sangue 2. Afinidade: o dano extra vira 3d8.', MUD],
    ['Sangue', 'Presa Única', 'Cada ataque contra a mesma criatura na cena dá +1 de dano contra ela (cumulativo, até seu limite de PE). Atacar outra zera o bônus. Pré-requisito: Sangue 1. Afinidade: o bônus não tem limite, mas ainda zera.', 'argos'],
    ['Morte', 'Fim Evitável', 'Uma única vez, ao morrer, você pode voltar. Perde metade da Sanidade máxima e recebe resistência a Morte 10. Pré-requisito: Morte 3. Afinidade: a resistência vira 20.', MUD],
    ['Morte', 'Manancial', 'Num interlúdio, gaste uma ação para se concentrar numa espiral e recuperar o dobro de Sanidade. Se passar um dia sem fazer isso, todo dano mental que você sofrer é dobrado. Pré-requisito: Morte 1. Afinidade: você não precisa mais olhar para a espiral todo dia.', MUD],
    ['Morte', 'Absorver Potencial', 'Sempre que alguém errar um ataque contra você, você recebe 1 PE temporário até o fim da cena. Pré-requisito: Morte 1. Afinidade: são 2 PE por erro.', 'argos'],
    ['Morte', 'Rebobinar', 'Gaste 1 PE para marcar onde está. Depois, gaste 2 PE para voltar na hora, sofrendo 1d6 de dano mental por 9m de distância (até 9m, nada). Pré-requisito: Morte 2. Afinidade: o dano cai para 1d4 a cada 18m, e você pode marcar 2 lugares.', 'argos'],
    ['Conhecimento', 'Mente Fortalecida', 'Você recebe resistência a dano mental 10, mas perde 10 de Sanidade máxima. Pré-requisito: Conhecimento 2. Afinidade: a resistência vira 15.', MUD],
    ['Conhecimento', 'Transcrever Ritual', 'Ao conjurar um ritual de dano, gaste +3 PE para trocar o tipo do dano por outro elemento. Pré-requisito: Conhecimento 3. Afinidade: você também pode gastar 5 PE para dobrar os dados de dano do ritual.', 'argos'],
  ].forEach(([el, n, d, a]) => add('Poderes Paranormais', el, n, d, a));

  // ---------- Rituais ----------
  const FEL = 'Felicidade Pura', AZ = 'Azeite', VEN = 'Venonaite', DUG = 'Mug_dots', LA = 'Lucas Anjos';
  const R = (autor, nome, elemento, circulo, execucao, alcance, alvo, duracao, resistencia, desc, disc, verd, dano = '', els) =>
    RITUAIS.push(Object.assign({ fonte: COM1, nome, elemento, circulo, execucao, alcance, alvo, duracao, resistencia, desc: desc + por(autor),
      peDiscente: disc ? disc[0] : 0, discente: disc ? disc[1] : '', peVerdadeiro: verd ? verd[0] : 0, verdadeiro: verd ? verd[1] : '',
      dano, danoDiscente: (disc && disc[2]) || '', danoVerdadeiro: (verd && verd[2]) || '' }, els ? { elementos2: els } : {}));
  const S = 'Sangue', M = 'Morte', K = 'Conhecimento', G = 'Energia', X = 'Medo';

  R(VEN, 'Reconstrução', S, 1, 'Padrão', 'Toque', '1 ser', 'Instantânea', '', 'Você põe ossos no lugar e fecha feridas à força. O alvo recupera 3d8+3 PV, mas fica fraco por 1d3 cenas (Medicina DT 20 evita).',
    [2, 'A cura vira 5d8+5 e o alvo fica debilitado por 1d3 cenas (Medicina DT 25 evita). Requer 2º círculo.', '5d8+5'], [9, 'O alcance vira curto, afeta os seres que você escolher e cura 7d8+7, mas eles ficam inconscientes por 1d3 cenas (Medicina DT 30 evita). Requer 4º círculo e afinidade.', '7d8+7'], '3d8+3');
  R(LA, 'Paralisia de Sangue', S, 1, 'Padrão', 'Curto', '1 ou mais seres marcados', 'Instantânea', 'Fortitude reduz à metade', 'O corpo do alvo se volta contra ele: sofre 1d8 de dano de Sangue e fica lento até o fim do turno. Passar na resistência evita a condição.',
    [4, 'O dano vira 2d8 e a condição, imóvel.', '2d8'], [10, 'O dano vira 4d6. O alvo fica paralisado até o fim do turno, ou imóvel, se passar. Requer 3º círculo e afinidade.', '4d6'], '1d8');
  R(AZ, 'Chamado das Profundezas', S, 1, 'Padrão', 'Curto', '1 ser', 'Instantânea', 'Vontade anula', 'Um impulso horrível toma o alvo, que ataca o ser mais próximo como ação de movimento.', null, [7, 'O alvo não tem direito a resistência.']);
  R(AZ, 'Contorcer Veias', S, 2, 'Padrão', 'Toque', 'Seres marcados', 'Cena', 'Fortitude anula', 'Você desenha a segunda parte do símbolo no corpo de quantos alvos quiser. Ao ativar o ritual, os marcados que falharem ficam paralisados. (O suplemento não informa o alcance; Toque é a leitura usada aqui.)', null, [5, 'Os alvos precisam passar em dois testes de Fortitude. Requer 3º círculo.']);
  R(FEL, 'Dilacerar Carne', S, 2, 'Padrão', 'Toque', '1 motosserra', 'Cena', '', 'Você joga sua raiva na motosserra. Cada resultado 1 nos dados de dano dela, inclusive nos extras, causa +1d6 de dano de Sangue.',
    [4, 'A duração vira sustentada, e o bônus vale para resultados 1 e 2. Requer 3º círculo.'], [7, 'A duração vira instantânea, e o bônus vale para 1, 2 e 3. Requer 4º círculo e afinidade.'], '1d6');
  R(FEL, 'Flanco Sanguinário', S, 2, 'Padrão', 'Toque', '1 ser', 'Instantânea', 'Fortitude parcial', 'Você surge atrás do alvo e golpeia: 3d8+2 de dano de Sangue, e ele fica sangrando. Passar evita a condição.',
    [3, 'O dano vira 4d10+4. Se o alvo falhar, o sangramento por rodada é dobrado. Requer 3º círculo.', '4d10+4'], [7, 'Como discente, mas o dano vira 5d12+8 e você faz também um ataque com sua arma, sem bônus de dano nem crítico. Requer 3º círculo e afinidade.', '5d12+8'], '3d8+2');
  R(AZ, 'Consumir a Agonia', S, 2, 'Padrão', 'Pessoal', 'Você', '1 rodada', '', 'Veias envolvem você. Todo o dano que sofrer até o seu próximo turno é somado ao seu próximo ataque como dano de Sangue.',
    [5, 'A execução vira reação.'], [7, 'Como discente. Ao sofrer o ataque, teste Fortitude contra a Vontade do atacante: passando, não sofre dano; falhando, sofre metade. Nos dois casos, o dano total vai para o seu próximo ataque. Requer 4º círculo e afinidade.']);
  R(AZ, 'Dilacerar', S, 2, 'Padrão', 'Toque', '1 arma de corte ou perfuração', 'Cena', '', 'O fio da arma fica cruel: ela causa +1 dado de dano (não multiplica em críticos) e, na rodada seguinte, a ferida se abre e causa o mesmo dano de novo, como Sangue.',
    [3, 'O bônus vira +2 dados. Requer 3º círculo.'], [6, 'A duração vira sustentada. O sangramento dura a cena e acumula; Fortitude evita o sangramento de cada ataque. Requer 3º círculo e afinidade.']);
  R(AZ, 'Físico Reprimido', S, 1, 'Padrão', 'Curto', '1 ser', 'Cena', 'Fortitude parcial', 'Músculos e articulações viram amarras. O alvo subtrai 2d4 dos testes de Agilidade, Força ou Vigor, à sua escolha. Passar em Fortitude evita o efeito na rodada; passar duas vezes seguidas o encerra.',
    [5, 'A penalidade vira 2d6. Requer 4º círculo.'], [7, 'A penalidade de 2d6 vale para os três atributos. Requer 4º círculo e afinidade.']);
  R(AZ, 'Rasgar Orelhas', S, 2, 'Padrão', 'Curto', '1 ser', 'Instantânea', 'Vontade evita a condição', 'Um som altíssimo nasce dentro das orelhas do alvo: 2d10+2 de dano de Sangue, e ele fica confuso.',
    [3, 'Afeta até 5 seres. Requer 3º círculo.'], [7, 'Afeta até 10 seres. Requer 3º círculo e afinidade.'], '2d10+2');

  R(AZ, 'Putrefação', M, 1, 'Padrão', 'Toque', '1 ser', 'Sustentada', 'Fortitude parcial', 'O corpo do alvo apodrece aos poucos: 1d10 de dano de Morte por rodada, ou 1d6 se passar.',
    [4, 'O dano vira 2d8, ou 1d12 se passar. Requer 2º círculo.', '2d8'], [9, 'O dano vira 3d12, ou 2d10 se passar. Requer 3º círculo.', '3d12'], '1d10');
  R(AZ, 'Amarras do Fim', M, 2, 'Padrão', 'Curto', '1 criatura com corpo', 'Cena', 'Vontade evita a condição', 'O alvo envelhece por um tempo e fica ofuscado e fraco. Se passar, fica imune a esta versão do ritual até o fim da cena. (O suplemento também traz uma versão com desvantagens de idade, que é uma regra própria dele.)',
    [3, 'O alvo fica debilitado, ofuscado e surdo; se passar, só fraco. Requer 3º círculo.'], [7, 'O alvo fica alquebrado, exausto, ofuscado e surdo; se passar, debilitado e fatigado. Requer 4º círculo e afinidade.']);
  R(AZ, 'Desalentar Momento', M, 2, 'Padrão', 'Toque', '1 ser', 'Cena', 'Vontade evita a condição', 'A espiral prende o alvo no tempo: ele fica imóvel no próximo turno.',
    [4, 'O alvo perde a próxima rodada; se passar, fica só lento. Requer 3º círculo.'], [9, 'O alvo perde 1d3 rodadas. Se passar, perde 1 e fica imune ao ritual até o fim da cena. Requer 4º círculo e afinidade.']);
  R(DUG, 'Convocar a Morte', M, 3, 'Completa', 'Pessoal', 'Pessoa morta', 'Permanente', '', 'De dentro de você sai uma Marionete com a aparência de um morto que você conheceu. Controlada pelo mestre, ela é hostil a todos, menos a criaturas de Morte. Depois de conjurado, o ritual não pode ser dissipado.');

  R(VEN, 'Reescrever Ferimentos', K, 1, 'Padrão', 'Toque', '1 ser', 'Instantânea', '', 'Sigilos reescrevem a carne e fecham as feridas, mas devoram parte da mente: o alvo recupera 3d8+3 PV e sofre metade desse valor em dano mental.',
    [2, 'A cura vira 5d8+5. Requer 2º círculo.', '5d8+5'], [9, 'O alcance vira curto, afeta vários seres e cura 7d8+7. Requer 4º círculo e afinidade.', '7d8+7'], '3d8+3');
  R(FEL, 'Conhecer o Paranormal', K, 1, 'Completa', 'Médio', '1 ser', 'Instantânea', '', 'Sigilos surgem numa página do livro que você segura e começam a fazer sentido. Teste Ocultismo para identificar uma criatura, com a DT reduzida em 5. O componente é um livro com páginas em branco.',
    [2, 'Durante a cena, você recebe +1d6 em Vontade contra a criatura. Requer 2º círculo.'], [5, 'Como discente, mas a DT cai em 10, e falhar só deixa você sem informação. Requer afinidade.']);
  R(KAYO, 'Ataque Previsto', K, 1, 'Padrão', 'Curto', '1 ser', '1 ataque', '', 'O futuro sussurra. Teste Ocultismo com Presença como se fosse o ataque do alvo. Ele aceita esse resultado ou rola de novo, mas fica com o segundo.',
    [2, 'Vale para 2 ataques.'], [5, 'Vale para 3 ataques, que causam +1d8 de dano de Conhecimento. Requer 3º círculo e afinidade.', '1d8']);
  R('i_luh_stre', 'Paralisação Temporal', K, 1, 'Padrão', 'Médio', '1 ser', 'Sustentada', 'Vontade parcial', 'Você domina a mente do alvo, que se sente ameaçado pelas suas ordens, menos as suicidas. Falhando, ele fica pasmo e sofre 1d6 de dano mental; passando, fica pasmo por 1 rodada, sem dano. No fim de cada turno dele, um teste de Vontade (DT 15) encerra o efeito.',
    [2, 'Afeta 2 pessoas. Requer 2º círculo.'], [3, 'Como discente, mas o dano vira 2d6+3 e os alvos ficam pasmos por 2 rodadas. Requer 4º círculo e afinidade.', '2d6+3'], '1d6');
  R(DUG, 'Cartas do Destino', K, 1, 'Padrão', 'Médio', '1 pessoa', '1 rodada', 'Vontade parcial', 'Você atira o símbolo do ritual contra a mente do alvo: 2d6 de dano de Conhecimento, e ele fica pasmo por uma rodada. Passar reduz à metade e evita a condição.',
    [2, 'Dura a cena, e você sempre sabe a direção e o lugar do alvo.'], [3, 'O alcance vira longo e o dano, 4d6.', '4d6'], '2d6');
  R(AZ, 'Dissipar Espíritos', K, 1, 'Padrão', 'Médio', '1 ser', 'Instantânea', 'Vontade reduz à metade', 'Um ataque feito para seres de Energia: 2d6 de dano de Conhecimento, ou 2d10+2 contra eles.',
    [3, 'O dano vira 3d8+2, ou 3d12+4 contra seres de Energia. Requer 2º círculo.', '3d8+2'], [7, 'O dano vira 6d6+4, ou 6d10+8 contra seres de Energia. Requer 4º círculo.', '6d6+4'], '2d6');
  R(AZ, 'Poluição Mental', K, 1, 'Padrão', 'Curto', '1 ser', 'Instantânea', 'Vontade parcial', 'Pensamentos absurdos e violentos esmagam a mente do alvo: 3d6 de dano mental, ou 1d6 se passar.',
    [5, 'O dano vira 3d8 e o alvo fica apavorado; se passar, sofre 2d6 e evita a condição. Requer 2º círculo.', '3d8'], [7, 'A duração vira sustentada. A cada turno, o alvo sofre 2d6 de dano mental e fica esmorecido até o próximo; se passar, sofre 1d6 e evita a condição. Requer 3º círculo.', '2d6'], '3d6');
  R(DUG, 'Sigilos Protetores', K, 2, 'Padrão', 'Pessoal', 'Esfera com 9m de raio', 'Sustentada', '', 'Uma aura de sigilos dourados protege todos na área, menos você: resistência 5 a um tipo de dano escolhido na conjuração. Manter o ritual pode gastar uma ação padrão de concentração.',
    [5, 'A resistência vira 12 e o alcance, médio; concentrar gasta uma ação padrão. Requer 3º círculo.'], [9, 'Afeta até 5 seres em alcance longo, que sofrem metade do dano escolhido; concentrar gasta uma ação completa. Requer 4º círculo e afinidade.']);
  R(AZ, 'Reintegração Mental', K, 2, 'Padrão', 'Toque', '1 pessoa', 'Instantânea', '', 'Você devolve ao alvo 1d6+2 de Sanidade. Depois, role 1d4: ímpar, ele fica fascinado por um turno.',
    [3, 'A recuperação vira 2d8+1. Quem estiver enlouquecendo sai desse estado com 1 de Sanidade. Requer 3º círculo.', '2d8+1'], [9, 'A recuperação vira 3d10+6. O alvo testa Vontade: falhando, fica atordoado; passando, evita também o efeito do 1d4. Requer 4º círculo e afinidade.', '3d10+6'], '1d6+2');
  R(FEL, 'Apavorar', K, 3, 'Padrão', 'Cone de 6m', 'Seres na área', 'Sustentada', 'Vontade anula', 'Uma área de medo embaça a visão: quem falhar fica cego.',
    [4, 'Os afetados também ficam surdos.'], [9, 'A resistência vira Vontade parcial: quem passar ainda fica cego ou surdo, à sua escolha. Requer 4º círculo e afinidade.']);
  R(AZ, 'Reescrever Momentos', K, 3, 'Completa', 'Toque', '1 ser', 'Instantânea', '', 'O alvo volta a como estava antes do início do turno anterior dele: PV, PE, efeitos, habilidades gastas e até o lugar (ou o espaço livre mais próximo).',
    [4, 'Volta 2 turnos. Requer 4º círculo.'], [9, 'A duração vira sustentada. O estado do alvo fica guardado numa estatueta dourada: manter gasta uma ação padrão por turno e ativar é ação livre. Ativada, ele volta a como estava na conjuração. Se for interrompido, o alvo sofre 3d6+3 de Morte e 3d6+3 de Conhecimento. Requer 4º círculo e afinidade.', '3d6+3']);
  R(AZ, 'Enganação Corpórea', K, 4, 'Padrão', 'Toque', '1 ser', 'Instantânea', 'Vontade reduz à metade', 'Você mente para o corpo do alvo. Escolha:<br><b>Restaurar:</b> cura 4d12+10 PV e custa 5 de Sanidade; os PV somem antes do próximo descanso, sem levar o alvo a 0.<br><b>Afligir:</b> duas condições mentais ou de fadiga (só uma, se passar).<br><b>Aprimorar:</b> uma condição mental ou de fadiga, menos exausto e confuso, com o efeito invertido até o fim da cena.',
    [5, 'Também pode:<br><b>Estabilizar:</b> tira o alvo de morrendo.<br><b>Revigorar:</b> dá 5d6+5 PE temporários pela cena e custa 6 de Sanidade; os PE somem antes do descanso.', '5d6+5'], [9, 'Também pode:<br><b>Matar:</b> se falhar em Vontade, o alvo fica morrendo; se passar, asfixiado e fatigado por uma rodada.<br><b>Reanimar:</b> o alvo volta com 1 PV e perde 2d6+2 de Sanidade máxima para sempre.'], '4d12+10');
  R(KAYO, 'Profecia do Apocalipse', K, 4, 'Padrão', 'Longo', 'Todos que ouvirem', '3 rodadas', 'Vontade anula', 'Palavras impossíveis de traduzir. Todos que ouvirem, inclusive você, sofrem 8d10+5 de dano de Conhecimento por rodada e ficam pasmos por uma rodada.',
    [5, 'Dura 4 rodadas, causa 9d10+10 e não afeta você. Requer afinidade.', '9d10+10'], [10, 'Dura 6 rodadas, causa 10d10+20 e só afeta quem você escolher; passar reduz à metade. Requer afinidade.', '10d10+20'], '8d10+5');

  R('meg4mast3r', 'Recuperação Caótica', G, 1, 'Padrão', 'Toque', '1 aparelho eletrônico que emita luz', 'Instantânea', '', 'O aparelho solta feixes de luz que curam 2d6+2 PV de até 2 seres à sua escolha num raio de 3m dele.',
    [2, 'Afeta 3 seres e cura 3d6+3. Requer 2º círculo.', '3d6+3'], [9, 'Afeta 4 seres num raio de 5m e cura 4d6+4. Requer 3º círculo e afinidade.', '4d6+4'], '2d6+2');
  R(VEN, 'Cauterização', G, 1, 'Padrão', 'Toque', '1 ser', 'Instantânea', '', 'A Energia fecha as feridas do jeito dela: o alvo recupera 3d8+3 PV e sofre 1d8+1 de eletricidade, fogo, frio ou Energia, à escolha do mestre.',
    [2, 'A cura vira 5d8+5 e o dano, 2d8+2. Requer 2º círculo.', '5d8+5'], [9, 'O alcance vira curto, afeta vários seres, cura 7d8+7 e causa 3d8+3. Requer 4º círculo e afinidade.', '7d8+7'], '3d8+3');
  R(FEL, 'Capa Plasmática', G, 1, 'Padrão', 'Toque', '1 ser', 'Sustentada', 'Fortitude parcial', 'Uma aura de plasma cobre o alvo. Inimigos corpo a corpo com ele sofrem 1d6 de dano de fogo, ou metade se passarem.',
    [4, 'O dano vira 2d6+6. Requer 2º círculo.', '2d6+6'], [7, 'O alcance do dano vira curto, contra os alvos que você escolher: 4d6+6, e eles ficam em chamas. Requer 3º círculo e afinidade.', '4d6+6'], '1d6');
  R(FEL, 'Celeridade', G, 1, 'Padrão', 'Pessoal', 'Você', 'Cena', '', 'Você fica mais rápido do que deveria: +3m de deslocamento.',
    [4, 'O bônus vira +6m. Requer 2º círculo.'], [9, 'O bônus vira +9m, e você recebe uma ação de movimento a mais. Requer 4º círculo.']);
  R('xande.meumarido', 'Paralisação Energética', G, 1, 'Livre', '6m de raio', '1 ser', '1d4 rodadas', 'Fortitude reduz', 'Você puxa a carga dos eletrônicos ao redor e a lança num alvo, que fica coberto por uma aura colorida e paralisado por 1d4 rodadas. Se passar, fica pasmo por uma rodada a menos. Só uma vez por cena.',
    [1, 'A paralisia dura 1d6 rodadas.'], [5, 'A paralisia dura 1d6+3 rodadas e causa 2d6 de dano de Energia; se passar, metade do dano e 1d6+1 rodadas. Requer 3º círculo.', '2d6']);
  R(FEL, 'Esvoejar', G, 2, 'Padrão', 'Pessoal', 'Você', 'Sustentada', '', 'Asas de energia pura: você recebe voo 6m e ignora terreno difícil.',
    [3, 'O voo vira 9m, e uma vez por turno você pode gastar 2 PE para atirar penas num alvo em alcance médio: 3d6+6 de dano de Energia. Requer 3º círculo.', '3d6+6'], [9, 'O voo vira 12m, e você não pode ser atingido por ataques corpo a corpo. Requer 4º círculo e afinidade.']);
  R(FEL, 'Energia Cinética', G, 2, 'Padrão', 'Toque', '1 ser', 'Sustentada', '', 'Andar acumula carga. O próximo ataque corpo a corpo do alvo causa +1d6 de dano de Energia para cada 3m percorridos naquele turno.',
    [3, 'O bônus vira 1d8 a cada 3m.', '1d8'], [9, 'O bônus vira 1d10 a cada 2m. Requer 4º círculo e afinidade.', '1d10'], '1d6');
  R(KAYO, 'Golpe Caótico', G, 2, 'Padrão', 'Pessoal', 'Você', '1 turno', '', 'O Caos escolhe por você. Role 1d4 para o seu próximo ataque: <b>1</b>, +2 na margem de ameaça; <b>2</b>, +1 no multiplicador de crítico; <b>3</b>, se acertar, faz um segundo ataque; <b>4</b>, +2d8+2 de dano de Energia.',
    [3, 'O efeito 1 vira +5, o 2 vira +2 e o 4 vira +4d8+4. Requer 2º círculo.', '4d8+4'], [7, 'Como discente, e você faz um ataque corpo a corpo ou à distância como parte da conjuração. Requer 3º círculo e afinidade.', '4d8+4'], '2d8+2');
  R('ruisua', 'Esforço Energético', G, 2, 'Padrão', 'Pessoal', 'Você', 'Instantânea', 'Fortitude parcial (DT 17)', 'Você recebe uma ação de movimento e +1d12 de dano de Energia em ataques desarmados, que deixam o alvo surpreendido na próxima rodada. Passar reduz à metade e evita a condição.',
    [4, 'A duração vira sustentada e o dano, 4d12+2. Requer 3º círculo.', '4d12+2'], [8, 'Dura a cena, causa 8d12+4 e não permite resistência. Requer 4º círculo e afinidade.', '8d12+4'], '1d12');
  R(AZ, 'Bênção Maldita', G, 2, 'Padrão', 'Pessoal', 'Você', '1 dia', '', 'Você vê o resultado antes de agir. Role 3d4 e guarde a ordem: par é sucesso garantido no próximo teste, ímpar é falha. Não funciona em perícias que exigem treinamento que você não tem.',
    [3, 'São 5 dados, e você escolhe a ordem, mas precisa usar todos. Requer 3º círculo.'], [7, 'Você passa automaticamente nos próximos 4 testes. Requer 3º círculo e afinidade.']);
  R(ELVI, 'Explosão', G, 2, 'Padrão', 'Toque', '1 ser', 'Instantânea', 'Fortitude parcial', 'Um líquido inflamável surge nas suas mãos e explode: 4d8 de dano de impacto, metade se passar.',
    [4, 'O alcance vira curto, numa área de 9m, com 6d8 de dano (Reflexos reduz à metade). Requer 3º círculo.', '6d8'], [8, 'O alcance vira médio, numa área de 12m. Você canaliza por 2 rodadas sem agir e cria 3 explosões de 8d8 de dano de Energia cada (Reflexos reduz cada uma à metade). Requer 4º círculo e afinidade.', '8d8'], '4d8');
  R(FEL, 'Bola de Fogo', G, 3, 'Padrão', '6m de raio', 'Seres na área', 'Instantânea', 'Reflexos (DT 17) reduz à metade', 'Uma bola de fogo cai onde você quiser: 8d8+5 de dano de fogo, e quem falhar fica em chamas.',
    [4, 'O dano vira 8d10+10.', '8d10+10'], [10, 'O dano vira 10d12+15, e todos ficam em chamas, mesmo passando. Requer 4º círculo.', '10d12+15'], '8d8+5');
  R(AZ, 'Caos Pulsante', G, 3, 'Padrão', 'Toque', '1 ser', 'Cena', 'Vontade anula', 'O corpo do alvo vira algo indeciso. Role 1d6 cinco vezes: são os novos valores de AGI, INT, VIG, PRE e FOR, nessa ordem. Pode ser usado de novo em quem já foi afetado; quem passar fica imune até o fim da cena.', null, [5, 'Cada atributo passa a ser 2d4–1. Requer afinidade.']);
  R(AZ, 'Fenda Caótica', G, 4, '2 turnos', 'Adjacente', '1 fenda', 'Cena', '', 'Uma fenda leva você e quem entrar a um lugar em até 1.000 km. Durante a conjuração, você sofre –10 na Defesa e, se for atingido, testa Vontade contra o ataque para não perder a concentração. No fim, faça um teste: DT 5 para a região onde mora, 15 para lugares que visita sempre, 30 para onde já esteve uma vez e 35 para o que só conhece por fotos. Falhando, ela abre a 1d10 x 1.000 km dali; por mais de 5, o ritual falha e você fica atordoado por 1d4 rodadas. Fechar é ação livre.', null, [6, 'Alcança qualquer lugar do planeta. Requer afinidade.']);

  R(ELVI, 'Invocação', X, 1, 'Padrão', 'Curto', 'Círculo com 1m de raio', '1 turno', '', 'Desenhe o símbolo com uma ação de movimento e use uma padrão para trazer uma criatura de VD 10. Ela age conforme o elemento dela e nunca obedece sem outro ritual.',
    [2, 'Invoca uma criatura de até VD 50. Requer 2º círculo.'], [13, 'Invoca uma criatura de qualquer VD. Requer 4º círculo.']);
  R(LA, 'Pavor Anormal', X, 1, 'Completa', 'Longo', '1 ser', 'Instantânea', 'Vontade anula', 'Uma aura desprezível cobre o alvo. Até o fim da cena, ele fica cego e sofre +1d8 de dano do elemento quando for alvo de rituais. Se passar, fica imune até o fim da cena.',
    [4, 'O alvo também fica abalado, e o dano extra vira +2d8.', '2d8'], [7, 'O alvo fica apavorado se falhar ou abalado se passar, e o dano extra vira +4d8 (passar reduz à metade).', '4d8'], '1d8');
  R(ELVI, 'Apavorar (Medo)', X, 1, 'Padrão', 'Curto', '1 ser', 'Sustentada', 'Vontade anula', 'De dentro de um círculo com o símbolo do ritual, você encara um ser, que fica apavorado. Se você sair do círculo, o ritual acaba. Efeito de medo. (O suplemento não define a execução; Padrão é a sugestão.)',
    [3, 'O alcance vira médio e afeta dois seres.'], [5, 'A duração vira permanente. O alvo fica apavorado e desprevenido se falhar, ou vulnerável se passar.']);
  R(ELVI, 'Medo Controlador', X, 4, 'Padrão', 'Curto', 'Círculo com 1m de raio', 'Cena', '', 'Você controla o alvo por completo e pode mandar que ele faça qualquer coisa.');
  R(ELVI, 'Medo Incontrolável', X, 4, 'Padrão', 'Curto', 'Círculo com 1m de raio', 'Cena', '', 'Uma criatura vem direto do Outro Lado como uma névoa densa. Ela tem VD 380, não pode ser controlada, é imune a tudo que é mundano e só morre com rituais. Some depois de 2d3 rodadas.');
  R(ELVI, 'Soco do Medo', X, 4, 'Ação agredir', 'Pessoal', 'Suas mãos', 'Cena', '', 'Seus punhos são tomados pelo Medo: todo o dano que você causar é de Medo, e os críticos causam o dano máximo.');
  R(ELVI, 'Marca do Medo', X, 4, 'Padrão', 'Toque', '1 arma de fogo ou à distância', 'Cena', '', 'A arma passa a causar dano de Medo e recebe +3 na margem de ameaça e +2 no crítico. (O suplemento fala em margem duas vezes; combine com o mestre se o +2 é no multiplicador.)');
  R(KAYO, 'Fonte de Medo', X, 4, 'Padrão', 'Longo', '1 ser', 'Cena', 'Vontade evita', 'Uma névoa cerca o alvo, que fica apavorado, paralisado, debilitado, vulnerável e cego. No início de cada turno, ele testa Vontade (DT 20): falhando, sofre 2d10 de dano mental e você recebe o dobro disso em PE temporários; passando, sofre metade e não sofre as condições.', null, null, '2d10');
  R('Calamidaddy e Hollow', 'Oneiros', X, 4, 'Padrão', 'Curto', '1 pessoa', 'Cena', 'Fortitude anula', 'Você sopra uma areia dourada. O alvo cai num sono profundo até o fim da cena: não acorda e não morre por nada. Se passar, fica exausto.',
    [3, 'A areia também causa 6d6 de dano mental, mesmo em quem resistir.', '6d6'], [5, 'O dano da areia vira 10d4 mental.', '10d4']);
  R(AZ, 'Sentindo o Medo', X, 4, 'Padrão', 'Curto', '1 ser', 'Cena', 'Vontade parcial', 'O alvo sente o medo de verdade e fica fascinado, apavorado e desprevenido. Se passar, fica vulnerável e confuso.',
    [3, 'O alvo precisa passar em dois testes de Vontade seguidos.'], [8, 'Se falhar, o alvo também fica morrendo. A cada turno, testa Vontade para sair do efeito; sem ser estabilizado, ou depois de três falhas, ele morre.']);

  R('Lucas_Limao_170', 'Aprimorar Maldição', 'Varia', 2, 'Padrão', 'Toque', '1 ser', 'Cena', 'Fortitude parcial', 'Ao aprender, escolha Sangue, Morte, Conhecimento ou Energia: o ritual passa a ser desse elemento. O alvo marcado sofre +2 de dano dele. A cada 30 de dano desse elemento causado por armas amaldiçoadas, o dano elemental do turno é dobrado e ele fica atordoado por 1 turno; se passar (DT 5 x Presença do conjurador + Ocultismo), fica só desprevenido.',
    [3, 'O dano extra vira +5. Requer 3º círculo.'], [5, 'Como discente, e o alvo sofre uma condição. <b>Sangue:</b> +5 de dano por ataque. <b>Morte:</b> –1d12 PV máximos por 2 turnos. <b>Conhecimento:</b> –5 de resistência mental por 2 turnos. <b>Energia:</b> –1d20 em testes de atributo por 2 turnos. Requer 4º círculo e afinidade.'], '', [S, M, K, G]);

  // ---------- Itens ----------
  const arma = o => ARMAS.push(Object.assign({ tipoItem: 'arma', fonte: COM1, municao: '', alcance: '' }, o, { desc: o.desc + por(o.autor) }));
  arma({ nome: 'Lâminas Gêmeas', autor: 'obidaiki', proficiencia: 'Armas Táticas', tipo: 'Corpo a Corpo', empunhadura: 'Duas Mãos', dano: '1d10', critico: 20, mult: 3, tipoDano: 'Corte', categoria: 'II', espacos: 3, desc: 'Duas lâminas ligadas por uma corrente, que contam como uma arma só mas dão dois golpes, um com cada. Contra um inimigo a 1,5m, você pode usar a ação padrão para segurar uma delas, lançar a outra e puxá-la de volta. Exige Combater com Duas Armas e Firmeza Esplêndida.' });
  arma({ nome: 'Kusarigama', autor: 'obidaiki', proficiencia: 'Armas Táticas', tipo: 'Corpo a Corpo', empunhadura: 'Duas Mãos', dano: '1d6/1d8', critico: 19, mult: 3, tipoDano: 'Corte ou impacto', categoria: 'I', espacos: 1, desc: 'Arma ágil, com uma foice numa ponta e uma bola de espinhos na outra. A foice causa 1d6 de corte; a bola, 1d8 de impacto, e um 20 no dado atordoa o alvo por 1 rodada. A corrente dá +5 para desarmar. Exige Agilidade 3.' });
  arma({ nome: 'Adaga', autor: MAH, proficiencia: 'Armas Simples', tipo: 'Corpo a Corpo', empunhadura: 'Leve', dano: '1d6', critico: 19, mult: 3, tipoDano: 'Corte', categoria: 'I', espacos: 1, desc: 'Lâmina leve de aço ou ferro, quase sempre com dois gumes.' });
  arma({ nome: 'Agulhas Envenenadas', autor: MAH, proficiencia: 'Armas Simples', tipo: 'Arremesso', empunhadura: 'Leve', dano: '1d12', critico: 20, mult: 2, tipoDano: 'Perfuração', alcance: 'Curto', categoria: 'I', espacos: 1, desc: 'Agulhas banhadas num veneno feito por você ou pela Ordem. Duram 2 cenas. O alvo que falhar em Fortitude (DT do seu teste de Ciências) fica envenenado por 1d4 rodadas e sofre 1d6 no início de cada turno.' });
  arma({ nome: 'Estilingue Improvisado', autor: 'ErickLazuli', proficiencia: 'Armas Simples', tipo: 'Arma de Disparo', empunhadura: 'Duas Mãos', dano: '1d4', critico: 19, mult: 2, tipoDano: 'Impacto', alcance: 'Curto', categoria: '0', espacos: 1, desc: 'Uma forquilha de madeira com elástico, dessas de rua. Qualquer pessoa consegue usar, com qualquer projétil.' });
  arma({ nome: 'Estilingue de Caça', autor: 'ErickLazuli', proficiencia: 'Armas Simples', tipo: 'Arma de Disparo', empunhadura: 'Duas Mãos', dano: '1d6', critico: 19, mult: 2, tipoDano: 'Impacto', alcance: 'Médio', categoria: '0', espacos: 1, desc: 'Feito para caça, com partes de ferro. Aceita qualquer projétil redondo.' });
  arma({ nome: 'Estilingue de Combate', autor: 'ErickLazuli', proficiencia: 'Armas Táticas', tipo: 'Arma de Disparo', empunhadura: 'Duas Mãos', dano: '1d10', critico: 19, mult: 2, tipoDano: 'Impacto', alcance: 'Médio', categoria: 'I', espacos: 1, municao: 'Munição de Estilingue', desc: 'Todo de metal, com elástico reforçado: acerta com a força de uma bala. Só aceita munição de estilingue.' });
  MUNICOES.push({ tipoItem: 'municao', fonte: COM1, nome: 'Munição de Estilingue', categoria: '0', espacos: 1, qtd: 30, desc: 'Bolsa com dezenas de esferas de ferro. Dura uma missão. (O suplemento não dá um número; 30 é só para a contagem do site.)' + por('ErickLazuli') });
  [
    ['Escudo Tático', 'I', 2, 0, 'Preso ao braço, é leve e deixa você bloquear ataques à distância.'],
    ['Escudo Pesado', 'II', 5, 0, 'Do tamanho de uma pessoa, usado com uma mão. Conta como proteção pesada para proficiência. Dá cobertura parcial a você e a quem estiver atrás; com uma ação padrão, fincado no chão, dá cobertura total.'],
  ].forEach(p => PROTECOES.push({ tipoItem: 'protecao', fonte: COM1, nome: p[0], categoria: p[1], espacos: p[2], defesa: p[3], desc: p[4] + por(MAH) }));

  const ROM = ['0', 'I', 'II', 'III', 'IV'];
  const FACA = ' O conjunto dura 2 cenas.';
  [
    ['Máscara do Produtor', G, 3, 1, 'A máscara de um dos produtos dos jogos do Anfitrião. Dá resistência a Energia 5, +10 em Percepção e uma percepção que dispensa os olhos: você não sofre ataques furtivos enquanto a usa.', ELVI],
    ['Anel de Carne', S, 3, 0, 'O dano das suas armas corpo a corpo sobe um passo, e elas recebem +3 na margem de ameaça.', ELVI],
    ['Capa do Culto do Novo Amanhecer', S, 2, 1, 'Capa de chuva amarela coberta de sangue. Dá resistência a Sangue 2 e a corte e perfuração 5, além de +2 e +1d20 em Ocultismo. Se você perder mais da metade da Sanidade máxima numa cena usando a capa, sofre os efeitos de Ódio Incontrolável.', ELVI],
    ['Indústria Gladius', G, 4, 1, 'Uma katana que solta chamas azuis fora da bainha: 1d12 de corte mais 4d6 de Energia, crítico 20/x3, e o alvo fica em chamas. O custo de maldição aumenta em 1. <b>Eu Sou Deus:</b> com ela na mão, você não falha em testes de Vontade. <b>Ataque Rápido:</b> uma vez por rodada, gaste 2 PE para atacar de novo. Também dá +5 em Reflexos e +1 em Agilidade.', ELVI],
    ['Facas Caóticas', G, 2, 1, 'Facas de arremesso que só acertam o impossível: 1d6 de dano de Energia. Você acerta quando o resultado for <b>menor</b> que a Defesa e erra quando passar dela. A cada 5 pontos abaixo, causam +1d6.' + FACA, ELVI],
    ['Facas Temporais', M, 2, 1, 'Facas de arremesso que apressam o fim: 1d6 de corte mais 2d6 de Morte. <b>Definhar:</b> cada faca que acerta causa +1 de dano de Morte por rodada no alvo até o fim do combate (cumulativo). A cada 3 acertos, o dano base aumenta em +2.' + FACA, ELVI],
    ['Facas do Conhecimento', K, 2, 1, 'Facas de arremesso que pedem só um cálculo: 2d6 + Intelecto de dano de Conhecimento. Você usa Intelecto com Pontaria, e a margem de ameaça aumenta conforme seu Intelecto.' + FACA, ELVI],
    ['Facas Vingativas', S, 2, 1, 'Facas de arremesso cheias de veias: 1d6 de corte mais 2d6+3 de Sangue. <b>Vingadora:</b> some ao dano metade do último dano que você sofreu.' + FACA, ELVI],
    ['Ereshkigal', K, 4, 1, 'Um par de lâminas com escritas sumérias e correntes que se prendem aos braços. Cada uma é tática, ágil e de uma mão, com +5 no ataque, alcance curto, 1d12 de corte mais 2d4 de Conhecimento e crítico 17/x3. Ao acertar, gaste 2 PE para um efeito (+3 PE por efeito a mais; –1 PE com o par e Combater com Duas Armas):<br><b>Puxar:</b> traz um ser Médio até 1,5m, vulnerável por uma rodada.<br><b>Arremessar:</b> joga um ser Médio em alcance curto e o deixa caído.<br><b>Sadismo:</b> o alvo recupera 2d6 PV e fica esmorecido, à sua escolha; até o fim do seu próximo turno, as lâminas causam 2d12 mais 3d4, com crítico 17/x4.<br><b>Angustiar:</b> mais um ataque no turno.<br><b>Aniquilar:</b> você pode usar o Ataque Furtivo do Infiltrador.', 'Calamidaddy e Hollow'],
    ['Manto da Penumbra', K, 3, 1, 'Manto rasgado, com sigilos que parecem se soltar dele. Com uma ação completa, faça uma investida em forma de sombra: até o seu próximo turno, nada toca você, e rituais de Conhecimento têm a DT reduzida em 5 contra você. No fim, teste Vontade (DT 15) para não ficar fraco por uma rodada.', 'nico.'],
  ].forEach(a => AMALDICOADOS.push({ tipoItem: 'amaldicoado', fonte: COM1, nome: a[0], elemento: a[1], categoria: ROM[a[2]], espacos: a[3], desc: a[4] + por(a[5]) }));
  const tat = { proficiencia: 'Armas Táticas', municao: '' }, faca = { proficiencia: 'Armas Simples', tipo: 'Arremesso', empunhadura: 'Leve', critico: 20, mult: 2, alcance: 'Curto', municao: '' };
  Object.assign(ARMAS_AMALDICOADAS, {
    'Indústria Gladius': Object.assign({}, tat, { tipo: 'Corpo a Corpo', empunhadura: 'Duas Mãos', dano: '1d12', critico: 20, mult: 3, tipoDano: 'Corte', alcance: '', extras: [{ dano: '4d6', tipo: G }] }),
    'Ereshkigal': Object.assign({}, tat, { tipo: 'Corpo a Corpo', empunhadura: 'Uma Mão', dano: '1d12', critico: 17, mult: 3, tipoDano: 'Corte', alcance: 'Curto', atkBonus: 5, extras: [{ dano: '2d4', tipo: K }] }),
    'Facas Caóticas': Object.assign({}, faca, { dano: '1d6', tipoDano: G }),
    'Facas Temporais': Object.assign({}, faca, { dano: '1d6', tipoDano: 'Corte', extras: [{ dano: '2d6', tipo: M }] }),
    'Facas do Conhecimento': Object.assign({}, faca, { dano: '2d6', tipoDano: K, attrDanoItem: 'int' }),
    'Facas Vingativas': Object.assign({}, faca, { dano: '1d6', tipoDano: 'Corte', extras: [{ dano: '2d6+3', tipo: S }] }),
  });
  AMALDICOADOS.forEach(aplicarArmaAmaldicoada);
  MALDICOES.push({ fonte: COM1, nome: 'Caos (Comunidade)', elemento: G, alvoItem: 'arma', efeito: {},
    desc: 'Gaste 1 PE para ativar pela cena. A cada ataque com a arma, role 1d6 (vale por 1 rodada): 1, a bala ignora 10 de resistência balística; 2, +1 na margem de ameaça; 3, o dano vira Energia; 4, +5 no ataque; 5, +2d6 de fogo; 6, você recupera 1 de Sanidade, até 5 (depois disso, role de novo).' + ' Conteúdo da comunidade, por Felicidade Pura.' });
})();

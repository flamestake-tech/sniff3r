// ===== Arquivos Secretos 02 (Hexatombe, parte 1: os Mascarados) =====
// Conteúdo de jogo do pacote: poderes de classe, gerais, paranormais e de Intenção, rituais, itens amaldiçoados,
// recursos, a melhoria Acoplável e as criaturas. As fichas das pessoas ficaram de fora, a pedido
// (o pacote não traz origens nem trilhas). As regras do Hexatombe ficam em js/mecanicas.js.
// Textos escritos com palavras próprias; custos, dados, DTs, pré-requisitos e condições conforme o livro.
const AS2 = 'Arquivos Secretos 02';

window.LIVROS_EXTRA = window.LIVROS_EXTRA || [];
LIVROS_EXTRA.push({ nome: AS2, cls: 'fas2', img: 'img/livros/arquivos-secretos-02.jpg', nota: 'Arquivos Secretos 02 (Hexatombe): pacote de conteúdo oficial de Ordem Paranormal, descrito com palavras próprias.' });

(function () {
  const add = (grupo, sub, nome, desc) => HABILIDADES.push({ grupo, sub, nome, desc, fonte: AS2 });

  // ---------- Poderes de classe ----------
  [
    ['Golpes de Arena', 'Você aprendeu a brigar dentro das grades. Ao acertar um ataque corpo a corpo, você pode gastar 2 PE para fazer mais um ataque corpo a corpo ou uma manobra de combate contra o mesmo alvo. Pré-requisito: treinado em Luta.'],
    ['Marteladas', 'Seus socos parecem golpes de marreta. Com uma ação completa e 3 PE, você dá três ataques desarmados no mesmo alvo. Não compare com a Defesa: role os testes só para ver se algum foi crítico. Depois, some o dano dos três e cause tudo como uma única fonte (Fortitude DT For reduz à metade). Pré-requisitos: For 2, treinado em Luta e Artista Marcial.'],
    ['Predador Perfeito', 'O treino de caça deixou você assustadoramente rápido. Uma vez por rodada, você pode gastar 5 PE para fazer uma ação padrão adicional, desde que seja para causar dano (atacar, armar uma armadilha, conjurar um ritual de dano etc.). Pré-requisitos: veterano em Luta ou Pontaria, e em Sobrevivência.'],
  ].forEach(([n, d]) => add('Combatente', 'Poderes de Combatente', n, d));
  [
    ['Assassinato Furtivo', 'Você acerta os pontos vitais com ainda mais precisão. O dano da habilidade Ataque Furtivo aumenta em +1d6. Além disso, ao acertar um ataque furtivo, você pode gastar 2 PE para trocar os dados desse dano de d6 para d8. Pré-requisito: Ataque Furtivo.'],
    ['Especialista em Matar', 'Ferir é fácil; você sabe matar. Ao fazer um ataque, você pode gastar 2 PE para receber +4 no teste de ataque ou na rolagem de dano. Com mais NEX, pode gastar mais PE por mais bônus de +4, dividindo como quiser entre ataque e dano: NEX 25%, 3 PE para +8; NEX 55%, 4 PE para +12; NEX 85%, 5 PE para +16. Pré-requisitos: Agi 2 ou For 2, e treinado em Luta ou Pontaria.'],
  ].forEach(([n, d]) => add('Especialista', 'Poderes de Especialista', n, d));
  [
    ['Dominar Habilidade Ritualística', 'Nenhuma burocracia limita seus estudos. Ao pegar este poder, escolha e aprenda uma habilidade de qualquer trilha de Ocultista. Você precisa ter o NEX dela para usá-la (com NEX 65%, por exemplo, pode escolher Anular Ritual, OPRPG, p. 34), e habilidades que dependem de uma anterior continuam dependendo. Pode ser pego até três vezes. Pré-requisitos: Int 3, treinado em Ocultismo e capaz de conjurar rituais.'],
    ['Liturgia de Fortalecimento Ritualístico', 'Você conhece práticas demoradas que fortalecem rituais. Num interlúdio, gaste uma ação de interlúdio e 2 PE e escolha um ritual que conheça: a DT dele aumenta em +2 até o começo do próximo interlúdio. Pré-requisitos: Int 2 e Pre 2.'],
  ].forEach(([n, d]) => add('Ocultista', 'Poderes de Ocultista', n, d));

  // ---------- Poderes gerais ----------
  const SINTONIA = 'Pré-requisitos: Int 2 ou Pre 2, treinado em Ocultismo e capaz de conjurar rituais.';
  [
    ['Arte da Música Macabra', 'Sua música faz pedidos ao Outro Lado. Com uma ação padrão e 2 PE, escolha 1 ser em alcance curto que possa ouvir você e um efeito: o próximo dano que ele causar aumenta em +5; o próximo ataque dele recebe +2 na margem de ameaça; o próximo teste de ataque dele recebe +5; ou o próximo ataque ou habilidade dele ganha +9m de alcance.'],
    ['Corpo Fechado', 'Treinar bloqueios deu resultado: você pode fazer uma segunda reação especial de defesa na mesma rodada, desde que seja um bloqueio. Pré-requisito: Vig 2.'],
    ['Especialista em Correntes', 'Você sabe usar correntes para prender o que é importante. Com uma ação completa, prende um item com uma corrente ao seu corpo ou ao de um aliado ao alcance do toque. Ele não pode ser desarmado nem tirado enquanto a corrente não for quebrada. Você também recebe +2 em manobras feitas com correntes, chicotes e armas presas assim. É desconfortável: cada item preso além do primeiro dá –1 nas perícias afetadas por carga. Pré-requisito: Agi 2.'],
    ['Especialista em Correntes (puxar)', 'Você não deixa o inimigo fugir. Ao acertar um ataque com corrente, chicote, corda ou parecido, você pode gastar 2 PE para puxar o alvo para um espaço vazio adjacente a você. Se ele se afastar por vontade própria, sofre –1d20 em ataques contra outros alvos por 1 rodada. (No livro, este poder saiu com o mesmo nome do anterior.) Pré-requisitos: For 2 ou Agi 2, e treinado em Luta.'],
    ['Esquiva Tática', 'Treinar esquivas deu resultado: você pode fazer uma segunda reação especial de defesa na mesma rodada, desde que seja uma esquiva. Pré-requisito: Agi 2.'],
    ['Estágio Terminal', 'Sentir a morte perto acelera seu coração. Uma vez por rodada, enquanto estiver machucado, você pode gastar 2 PE para fazer uma ação de movimento extra. Pré-requisito: Agi 2.'],
    ['Kian Vai Nos Salvar', 'Você acredita em Kian com todas as forças. A critério do mestre, quando enfrentar um desafio (ameaça, perigo, enigma etc.) movido por essa fé, você passa a poder conjurar um único ritual de Conhecimento de até 3º círculo como se o conhecesse, sem contar no limite de rituais. O ritual escolhido vale até o fim da cena, e não dá para ter dois na mesma cena. Pré-requisitos: Pre 2 e capaz de conjurar rituais.'],
    ['Movimentação Tática', 'Você se move em combate por instinto. Ao se deslocar em direção a uma cobertura ou a um inimigo, você pode gastar 1 PE para percorrer o dobro do deslocamento. Pré-requisitos: For 2, treinado em Atletismo e Tática.'],
    ['Palpite Confiante', 'Às vezes você só sabe, sem saber como. Ao fazer um teste de perícia baseado em Intelecto ou Presença, você pode gastar 1 PE para somar seu Intelecto. Pré-requisito: Int 2.'],
    ['Prática com Materiais Ritualísticos', 'Você domina os materiais dos rituais. Numa conjuração complexa (SaH, p. 115), não sofre –1d20 ao usar materiais específicos de uma Entidade na 1ª etapa. Pré-requisitos: Int 2, treinado em Ocultismo e capaz de conjurar rituais.'],
    ['Revidar Violento', 'Treinar contra-ataques deu resultado: você pode fazer uma segunda reação especial de defesa na mesma rodada, desde que seja um contra-ataque. Pré-requisito: For 2 ou Agi 2.'],
    ['Sentido Tático', 'O treino militar mantém você sempre alerta. Você fica imune à condição desprevenido. Ao causar dano num alvo, pode gastar 2 PE para que ele falhe automaticamente em Furtividade contra você por 1 rodada. Pré-requisitos: Pre 2, treinado em Percepção e Tática.'],
    ['Sintonização Mental com Arma', 'O Outro Lado liga você a uma arma. Num interlúdio, gaste uma ação de interlúdio e 3 PE para se sintonizar com uma arma que esteja empunhando. Até o começo do próximo interlúdio, ela usa um atributo à sua escolha nos testes de ataque e no dano, só na sua mão. ' + SINTONIA],
    ['Sintonização Mental com Proteção', 'O Outro Lado liga você a uma proteção. Num interlúdio, gaste uma ação de interlúdio e 3 PE para se sintonizar com uma proteção que esteja vestindo. Até o começo do próximo interlúdio, ela usa um atributo à sua escolha na Defesa, em vez de Agilidade, só enquanto você a vestir. ' + SINTONIA],
    ['Tratamento de Emergência', 'Você aprendeu aplicações arriscadas para manter os outros de pé. Com uma ação padrão e 2 PE, dá 2d10+10 PV temporários a um ser ao alcance do toque. Quando eles acabam, o ser fica fraco até o fim da cena. Cada alvo só pode receber uma vez por cena. Pré-requisitos: Int 2 e treinado em Medicina.'],
  ].forEach(([n, d]) => add('Poderes Gerais', 'Poderes Gerais', n, d));

  // ---------- Poderes paranormais ----------
  [
    ['Sangue', 'Engolir Sangue', 'O Sangue abriu em você um apetite macabro. Com uma ação completa, você consome uma porção de carne humana e recupera 2d8+2 PV, mas perde 1d4 de Sanidade. Cada porção ocupa 1 espaço. Afinidade: a cura muda para 4d8+4 PV.'],
    ['Sangue', 'Predador de Sangue', 'O prazer da caçada corre nas suas veias. Com uma ação padrão e 3 PE, você memoriza o odor de uma vítima e recebe +1d20 em testes para rastreá-la, percebê-la e atacá-la. É preciso uma fonte do cheiro, como um pedaço de roupa. Só dá para memorizar uma vítima por vez, e dura até você escolher outra. Afinidade: você memoriza até três vítimas ao mesmo tempo.'],
    ['Energia', 'Pressão Atmosférica', 'A Energia passa pelos seus punhos. Ao acertar um ataque corpo a corpo num alvo agarrado, você pode gastar 3 PE para causar +1d10 de dano de Energia e deixá-lo atordoado por 1 rodada (Fortitude DT For evita a condição, só uma vez por cena em cada ser). Afinidade: o alvo também fica caído e sangrando, e o teste não evita essas duas condições.'],
    ['Conhecimento', 'Zona dos Sussurros', 'Você amaldiçoa um lugar para que o Conhecimento engane quem está nele. Com uma ação completa e 3 PE, marca uma área do tamanho de um cômodo pequeno (áreas maiores pedem mais usos, a critério do mestre). Nela, recebe +5 em testes de ataque e não sofre penalidade em Furtividade por atacar ou chamar atenção. Você mantém até três áreas; criar a quarta apaga uma das anteriores. Afinidade: ao causar dano num alvo desprevenido ou flanqueado, corpo a corpo ou em alcance curto, você pode rolar de novo os dados de dano que deram 1 ou 2 e ficar com os melhores.'],
    ['Morte', 'Disparo da Morte', 'A Morte faz o tempo desacelerar no instante do tiro. Antes de um ataque com arma de fogo ou de disparo, você pode gastar 3 PE para receber +2 na margem de ameaça. Afinidade: o ataque ignora cobertura e 10 pontos de resistência a dano do alvo.'],
  ].forEach(([el, n, d]) => add('Poderes Paranormais', el, n, d));

  add('Poderes Paranormais', 'Intenção', 'Sobre os poderes de Intenção', 'Intenção é o elemento ligado à Coroa de Espinhos, um dos Sinos de Tenebris, que une Sangue e Conhecimento. Para ter um poder de Intenção é preciso ter tido contato com a Coroa. Cada um depende de um gatilho: enquanto ele não acontece, o poder não funciona, e depois de usá-lo é preciso cumprir o gatilho outra vez, a menos que o poder diga outra coisa. Os poderes do livro também servem de inspiração para criar outros.');
  [
    ['Desejo Diabólico', 'Gatilho: obedecer a Ele. Efeito: ao fazer um teste, em vez de rolar, você pode gastar uma reação para que ele seja um sucesso automático, como se tivesse tirado 20 natural. Só uma vez por cena, e na mesma cena em que obedeceu a uma vontade d\'Ele.'],
    ['Filho da Dor', 'Gatilho: ser ferido três vezes, cada uma causando pelo menos 5 pontos de dano. Efeito: com uma reação, você recebe resistência a dano 25, mas perde 5 PV no início de cada turno seu enquanto ela durar. Outra reação encerra o efeito.'],
    ['Novo Caminho', 'Gatilho: testemunhar a morte de uma pessoa. Efeito: com uma ação padrão, você absorve as intenções de uma pessoa morta em alcance curto e recupera PV de um ser em alcance curto iguais à metade dos PV máximos do cadáver.'],
    ['O Sabor do Silêncio', 'Gatilho: gastar uma ação padrão para provar o sangue de um ser adjacente que esteja machucado. Efeito: até o fim da cena, seus ataques causam +1d8 de dano e recebem +2 na margem de ameaça. Num acerto crítico, você corta a boca do alvo, que por 1d4 rodadas não consegue se comunicar nem usar poderes ou rituais.'],
    ['Sede de Vingança', 'Gatilho: ouvir o grito de morte de alguém que você tentou proteger. Em regras, um aliado precisa estar morrendo, e você precisa ouvi-lo ou vê-lo. Efeito: como reação, você ataca quem o deixou assim. Também vale para atacar, antes de ficar inconsciente, o inimigo que deixou você morrendo.'],
  ].forEach(([n, d]) => add('Poderes Paranormais', 'Intenção', n, d));

  // ---------- Rituais ----------
  const rit = o => RITUAIS.push(Object.assign({ fonte: AS2, circulo: 2, execucao: 'Padrão', dano: '', peDiscente: 3, peVerdadeiro: 7 }, o));
  rit({ nome: 'Mapa Sanguíneo', elemento: 'Sangue', alcance: 'Toque', alvo: '1 superfície', duracao: 'Cena', resistencia: 'Vontade evita',
    desc: 'Você toca uma superfície e gotas de sangue formam nela um mapa que mostra, em tempo real, onde estão todos os seres num raio de 1 km. Cada ser pode testar a resistência para não aparecer.',
    discente: 'O mapa também mostra a saúde de quem falhar no teste, conforme os PV: ileso (100%), ferido (99% a 51%), machucado (50% a 1%) ou morrendo (0% ou com a condição).' });
  rit({ nome: 'Capturar Momento', elemento: 'Morte', alcance: 'Médio', alvo: 'Esfera com 18m de raio', duracao: 'Permanente até ser dissipado', resistencia: '', danoDiscente: '4d8', danoVerdadeiro: '8d8',
    desc: 'Você marca um local com um símbolo de Morte invisível, que capta imagens e sons ao redor dele. Com uma ação padrão, você vê e ouve qualquer coisa que o símbolo captar, mesmo de longe. Dá para ter até três símbolos; criar o quarto apaga um dos anteriores. <i>(No livro, o texto deste ritual saiu trocado pelo do Mapa Sanguíneo; o efeito aqui segue a versão que aparece na ficha do Labirinto.)</i>',
    discente: 'Você também pode gastar uma ação padrão para explodir o símbolo em energia entrópica: 4d8 pontos de dano de Morte em todos os seres que ele estiver captando (Fortitude reduz à metade).',
    verdadeiro: 'Como discente, mas o dano muda para 8d8. Requer 3º círculo.' });
  rit({ nome: 'Labirinto Mental', elemento: 'Conhecimento', alcance: 'Médio', alvo: '1 pessoa', duracao: '1d4 rodadas', resistencia: 'Vontade evita',
    desc: 'Você prende a mente de uma pessoa num labirinto. Enquanto o ritual durar, ela é obrigada a gastar suas ações para andar numa direção aleatória. No início de cada turno, pode repetir o teste; se passar, se liberta.',
    discente: 'O alcance muda para longo.',
    verdadeiro: 'O alcance muda para longo e a duração para cena; o alvo ainda pode tentar se libertar no início de cada turno. Requer 3º círculo.' });
  rit({ nome: 'Rajada Caótica', elemento: 'Energia', alcance: 'Médio', alvo: '1 ser', duracao: 'Instantânea', resistencia: 'Reflexos reduz à metade', dano: '8d6', danoDiscente: '8d8', danoVerdadeiro: '8d10',
    desc: 'Você junta a estática caótica da Energia e a dispara num raio que causa 8d6 pontos de dano de Energia.',
    discente: 'O dano muda para 8d8.',
    verdadeiro: 'Você canaliza relâmpagos: o raio causa 8d10 pontos de dano de Energia e, nos seus próximos turnos, até o fim da cena, você pode gastar uma ação padrão para disparar outro igual. Requer 3º círculo.' });

  // ---------- Itens amaldiçoados ----------
  [
    ['Machado do Mutilador', 'Sangue', 'IV', 1, 'Machado de cabo de madeira e lâmina vermelha que já fez muitas vítimas e quer mais. Arma tática, corpo a corpo e de uma mão: 1d8 de corte mais 1d8 de Sangue (também multiplicado no crítico), crítico 20/x3. Ao atingir uma vítima, você pode gastar 1 PE para deixá-la sangrando. Acumula: ela perde 1d6 PV para cada sangramento.'],
    ['Elmo do Colosso', 'Energia', 'III', 2, 'Vestimenta. Elmo de escafandro carregado de pressão eletrostática. Dá resistência a dano 5. Junto do resto do escafandro, conta como traje de mergulho (SaH, p. 44).'],
    ['Manoplas do Colosso', 'Energia', 'IV', 2, 'Um par de manoplas de metal carregadas de Energia. Cada uma é uma arma tática, corpo a corpo e de uma mão, mas só funcionam em par: 1d6 de impacto mais 1d10 de Energia, crítico 20/x2. Valem para elas todas as regras e efeitos de ataque desarmado, menos os que aumentam o dado de dano, como Artista Marcial.'],
    ['Punhal X', 'Conhecimento', 'IV', 1, 'Uma faca grande de cabo sombrio e guarda dourada. Arma simples, corpo a corpo, de uma mão e ágil; pode ser arremessada em alcance curto. Causa 1d4 de perfuração mais 1d6 de Conhecimento, crítico 19/x2. Ao atacar, você pode gastar 2 PE para deixar o alvo desprevenido contra o ataque; se acertar, ele fica cego por 1 rodada (só uma vez por cena em cada alvo).'],
    ['Sniper Fantasma', 'Morte', 'IV', 2, 'Um fuzil de precisão sombrio, enrolado em bandagens. Arma de fogo tática, de duas mãos e alcance longo: 2d10 balístico mais 2d4 de Morte, crítico 19/x3. Se você for veterano em Pontaria e mirar com ela (OPRPG, p. 87), recebe +5 na margem de ameaça. Quem chega a 0 PV por dano desta arma morre se começar 2 turnos morrendo, em vez de 3.'],
    ['A Antena', 'Varia', 'IV', 2, 'Uma antena parabólica na ponta de um bastão de ferro, que transmite um medo primitivo. Arma simples, corpo a corpo e de duas mãos, que conta como improvisada (–1d20 nos ataques): 1d6 de impacto, crítico 20/x2. O poder dela aparece com um conjurador: a DT dos seus rituais aumenta em +3, e você pode conjurar um ritual dentro dela. Ele não acontece na hora; fica guardado, e uma ação padrão o liberta, sem gastar PE nem a ação de conjuração. Só cabe um ritual por vez. O livro não diz o elemento dela.'],
    ['Faca Predadora', 'Sangue', 'IV', 1, 'Uma faca de cabo escuro com ondas na lâmina. Arma simples, corpo a corpo, de uma mão e ágil; pode ser arremessada em alcance curto. Causa 1d4 de perfuração mais 2d10 de Sangue, crítico 19/x3. Ao atacar, você pode gastar 2 PE: se acertar, recupera 2d10 PV, e o que passar do seu máximo vira PV temporário.'],
  ].forEach(a => AMALDICOADOS.push({ tipoItem: 'amaldicoado', fonte: AS2, nome: a[0], elemento: a[1], categoria: a[2], espacos: a[3], desc: a[4] }));
  if (typeof ARMAS_AMALDICOADAS !== 'undefined') {
    const w = (proficiencia, tipo, empunhadura, dano, critico, mult, tipoDano, alcance, extra, municao = '') => ({ proficiencia, tipo, empunhadura, dano, critico, mult, tipoDano, alcance, municao, extras: extra ? [extra] : [] });
    const S = 'Armas Simples', T = 'Armas Táticas', CC = 'Corpo a Corpo';
    Object.assign(ARMAS_AMALDICOADAS, {
      'Machado do Mutilador': w(T, CC, 'Uma Mão', '1d8', 20, 3, 'Corte', '', { dano: '1d8', tipo: 'Sangue', mult: true }),
      'Manoplas do Colosso': w(T, CC, 'Uma Mão', '1d6', 20, 2, 'Impacto', '', { dano: '1d10', tipo: 'Energia' }),
      'Punhal X': w(S, CC, 'Uma Mão', '1d4', 19, 2, 'Perfuração', 'Curto (arremesso)', { dano: '1d6', tipo: 'Conhecimento' }),
      'Sniper Fantasma': w(T, 'Arma de Fogo', 'Duas Mãos', '2d10', 19, 3, 'Balístico', 'Longo', { dano: '2d4', tipo: 'Morte' }, 'Balas Longas'),
      'A Antena': w(S, CC, 'Duas Mãos', '1d6', 20, 2, 'Impacto', '', null),
      'Faca Predadora': w(S, CC, 'Uma Mão', '1d4', 19, 3, 'Perfuração', 'Curto (arremesso)', { dano: '2d10', tipo: 'Sangue' }),
    });
    AMALDICOADOS.forEach(aplicarArmaAmaldicoada);
  }

  // ---------- Itens gerais e recursos ----------
  [
    ['Catalisador Sofisticado e Horrorizado', 'III', 1, 'Item paranormal. Um catalisador ritualístico (SaH, p. 44) tão tocado pelo Outro Lado que funciona vestido, como uma joia, sem precisar ser empunhado, e não é consumido. Uma vez por cena, você recebe 3d6. Ao conjurar um ritual, pode gastar 1d6 como ação livre (só um por ritual) para aumentar em +1d6 o dano, a recuperação de PV ou a DT dele. Os dados que sobrarem se perdem no fim da cena.'],
    ['Bandagem', 'I', 0.5, 'Tecido para estancar sangramentos. Com uma ação padrão, gaste o item para curar 2d4+2 PV e tirar a condição sangrando de você ou de um ser adjacente.'],
    ['Bússola', 'I', 1, 'Utensílio. +2 em Sobrevivência para se guiar e não se perder.'],
    ['Caixa de Ferramentas', 'I', 2, 'Utensílio. Ferramentas mecânicas variadas: +2 em Profissão, quando fizer sentido que elas ajudem.'],
    ['Dose de Álcool', 'I', 0.5, 'Antisséptico. Com uma ação padrão, gaste o item para receber +2 em testes contra infecções e doenças de contato. Usado junto com uma bandagem, a cura dela sobe para 2d8+2 PV. Pega fogo fácil, mas não chega a explodir.'],
    ['Incenso', 'I', 0.5, 'Com uma ação de interlúdio, queime o incenso: todos os personagens na mesma cena de interlúdio recuperam 1d4 PE. Só vale uma vez por dia para cada um.'],
    ['Kit de Escalada', 'I', 2, 'Utensílio. Corda, capacete, mosquetões e o resto do equipamento: +2 em Atletismo para escalar.'],
    ['Pedra de Amolar', 'I', 0.5, 'Com uma ação de interlúdio, afie uma arma corpo a corpo de corte ou perfuração. Na primeira cena em que for usada depois disso, ela causa +1d4 de dano do mesmo tipo.'],
    ['Água (Hexatombe)', '0', 1, 'Recurso do Hexatombe. Cada participante precisa consumir 1 unidade até o fim do dia; senão, fica com –10 PV máximos no dia seguinte. Para recuperá-los, consome 1 unidade extra no fim desse dia.'],
    ['Comida (Hexatombe)', '0', 1, 'Recurso do Hexatombe. Funciona como a água, mas a falta reduz em 10 os PE máximos.'],
    ['Sucata (Hexatombe)', '0', 1, 'Recurso do Hexatombe. Madeira, metal, pregos, motores, baterias e o que mais servir para construir melhorias na base.'],
  ].forEach(g => GERAIS.push({ tipoItem: 'geral', fonte: AS2, nome: g[0], categoria: g[1], espacos: g[2], desc: g[3] }));

  // Acoplável: melhoria para uma arma corpo a corpo (a ficha guarda a arma já unida)
  const ACOP = 'Só armas corpo a corpo de uma mão. Duas armas que, com uma ação de movimento, se juntam numa de duas mãos. Unida, ela conta como arma tática, ocupa o dobro do espaço, causa +1 dado de dano do mesmo tipo e pode ser usada com Combater com Duas Armas para ataques adicionais, como se fosse uma de uma mão e uma leve. ';
  MODIFICACOES.push(
    { fonte: AS2, nome: 'Acoplável (margem)', alvos: ['cc'], alvo: 'Corpo a corpo', desc: ACOP + 'Esta versão também aumenta a margem de ameaça em +1.', efeito: { dado: 1, crit: 1 } },
    { fonte: AS2, nome: 'Acoplável (multiplicador)', alvos: ['cc'], alvo: 'Corpo a corpo', desc: ACOP + 'Esta versão também aumenta o multiplicador de crítico em +1.', efeito: { dado: 1, mult: 1 } },
  );

  // ---------- Ameaças ----------
  const at = (tipo, nome, ataque, teste, dano, desc = '', critico = '') => ({ tipo, nome, ataque, teste, dano, critico, desc });
  const hab = (tipo, nome, desc, dano = '') => ({ tipo, nome, ataque: '', teste: '', dano, critico: '', desc });
  const A = o => AMEACAS_BASE.push(Object.assign(novaAmeaca(), { base: true, fonte: AS2, elemento: 'Sangue' }, o));
  const DONADA = n => ({ nome: 'E do Nada', desc: `O voo rasante d${n} pega qualquer um de surpresa. Na primeira rodada de combate, todos que agirem depois dela na iniciativa ficam desprevenidos contra ela.` });
  const PENAS = (dt, perde) => `Abre as asas, solta um grito e dispara as penas como lâminas em todos os seres num raio de 9m (Reflexos DT ${dt} evita). Cada atingido rola 1d6. 1-2, pena vermelha, que corta como navalha: ${perde}fica sangrando. 3-4, pena azul, que atrofia os músculos: ${perde}fica lento até recuperar qualquer quantidade de PV. 5-6, pena amarela, venenosa: ${perde}fica fraco até o fim da cena ou até um efeito que remova veneno.`;
  const CAMUF = pen => ({ nome: 'Camuflagem Perversa', desc: `O corpo dele engana quem tenta entendê-lo: olhos falsos, crânios em lugares impossíveis, patas invertidas. Está sempre com camuflagem leve. Uma vez por cena, ao sofrer um acerto crítico, pode tratá-lo como um ataque comum. Testes para percebê-lo ou seguir seus rastros sofrem ${pen}.` });

  A({ id: 'as2-arara-vermelha', imagem: 'img/ameacas/arara-vermelha.webp', nome: 'Arara-Vermelha', elemento: 'Realidade', tipo: 'Animal', tamanho: 'Pequeno', vd: 10,
    percepcao: '2d20+5', iniciativa: '2d20+5', defesa: 12, fortitude: '1d20', reflexos: '2d20+5', vontade: '2d20', pv: 8,
    deslocamento: '3m / 2q · Voo 9m / 6q', attrs: { agi: 2, for: 1, int: 0, pre: 2, vig: 1 },
    habilidades: [DONADA('a arara-vermelha')],
    acoes: [at('Padrão', 'Bicada', 'Corpo a corpo', '2d20+5', '1d6+2', 'Dano de perfuração.'), at('Padrão', 'Arranhão', 'Corpo a corpo x2', '2d20+5', '1d4+2', 'Dano de corte.')],
    desc: 'Uma ave grande de plumagem vermelha, com asas que passam do amarelo ao azul-escuro. O bico é forte e curvo, claro em cima e preto embaixo. Vive na região onde o Hexatombe acontece.' });

  A({ id: 'as2-arara-devorada', imagem: 'img/ameacas/arara-devorada.webp', nome: 'Arara-Devorada', vd: 80,
    presenca: 'DT 20 · 3d8 mental · NEX 40% é imune', presencaDano: '3d8',
    percepcao: '2d20+5', iniciativa: '3d20+10', defesa: 21, fortitude: '2d20+5', reflexos: '3d20+10', vontade: '2d20', pv: 120,
    resistencias: 'Balístico, impacto e perfuração 5 · Sangue 10', vulnerabilidades: 'Morte', deslocamento: '9m / 6q · Voo 12m / 8q', attrs: { agi: 3, for: 2, int: 0, pre: 2, vig: 2 },
    habilidades: [DONADA('a arara-devorada')],
    acoes: [
      at('Padrão', 'Bicada', 'Corpo a corpo', '3d20+5', '1d8+5+1d8', 'Dano 1d8+5 de perfuração mais 1d8 de Sangue.'),
      at('Padrão', 'Garras', 'Corpo a corpo x2', '3d20+5', '1d6+5', 'Dano de corte.'),
      at('Livre', 'Agarrão', '', '3d20+7', '', 'Ao acertar um ataque com as garras, pode agarrar a vítima com os braços extras.'),
      hab('Completa', 'Penas Afiadas', PENAS(20, '')),
    ],
    desc: 'Uma arara tomada pelo Sangue durante o Hexatombe. Ficou maior, com garras saindo das asas, presas no bico e ossos rasgando a pele como estacas. Uma das aves mais bonitas do Brasil virou uma atrocidade.' });

  A({ id: 'as2-arara-infernal', imagem: 'img/ameacas/arara-infernal.webp', nome: 'Arara-Infernal', tamanho: 'Grande', vd: 120,
    presenca: 'DT 23 · 4d6 mental · NEX 50% é imune', presencaDano: '4d6',
    percepcao: '2d20+5', iniciativa: '4d20+10', defesa: 26, fortitude: '3d20+10', reflexos: '4d20+10', vontade: '2d20+5', pv: 220,
    resistencias: 'Balístico, impacto e perfuração 10 · Sangue 20', vulnerabilidades: 'Morte', deslocamento: '12m / 8q · Voo 15m / 10q', attrs: { agi: 4, for: 2, int: 0, pre: 2, vig: 3 },
    habilidades: [DONADA('a arara-infernal')],
    acoes: [
      at('Padrão', 'Bicada', 'Corpo a corpo', '4d20+10', '1d10+10+1d10', 'Dano 1d10+10 de perfuração mais 1d10 de Sangue.'),
      at('Padrão', 'Garras', 'Corpo a corpo x4', '4d20+10', '1d8+10', 'Dano de corte.'),
      at('Livre', 'Agarrão', '', '4d20+12', '', 'Ao acertar um ataque com as garras, pode agarrar a vítima com os braços extras.'),
      hab('Movimento', 'Mastigar', 'Mastiga um ser agarrado com a bocarra da barriga: 6d10 pontos de dano de Sangue (Fortitude DT 23 reduz à metade). Quem ficar morrendo por isso é engolido por completo, e ela recupera 2d10 PV.', '6d10'),
      hab('Completa', 'Penas Afiadas', PENAS(23, 'perde 2d6 PV e '), '2d6'),
    ],
    desc: 'A forma final da arara corrompida, comum no último dia do Hexatombe. É enorme, tem braços extras cheios de garras e uma segunda boca, dentada, aberta na barriga.' });

  A({ id: 'as2-jaguatirica', imagem: 'img/ameacas/jaguatirica.webp', nome: 'Jaguatirica', elemento: 'Realidade', tipo: 'Animal', tamanho: 'Pequeno', vd: 10,
    percepcao: '1d20+5', iniciativa: '2d20+5', defesa: 13, fortitude: '1d20', reflexos: '2d20+5', vontade: '1d20', pv: 16,
    deslocamento: '12m / 8q', attrs: { agi: 2, for: 1, int: 0, pre: 1, vig: 1 },
    acoes: [
      at('Padrão', 'Mordida', 'Corpo a corpo', '2d20+5', '1d6+2', 'Dano de corte.'), at('Padrão', 'Arranhar', 'Corpo a corpo x2', '2d20+5', '1d4+2', 'Dano de corte.'),
      hab('Movimento', 'Pulo do Gato', 'Salta em direção a um alvo em alcance curto. Se atacar com mordida ou arranhar no mesmo turno, causa +1d4 de dano. Contra um alvo desprevenido, pode ser usada como ação livre, uma vez por rodada.', '1d4'),
    ],
    desc: 'Um felino pequeno e elegante, mais comprido que um gato doméstico, de pelo claro cheio de manchas escuras e olhos grandes cor de âmbar.' });

  A({ id: 'as2-felino-devorado', imagem: 'img/ameacas/felino-devorado.webp', nome: 'Felino-Devorado', vd: 80,
    presenca: 'DT 20 · 3d8 mental · NEX 40% é imune', presencaDano: '3d8',
    percepcao: '2d20+10', iniciativa: '3d20+10', defesa: 23, fortitude: '2d20+5', reflexos: '3d20+10', vontade: '2d20', pv: 140,
    resistencias: 'Balístico, impacto e perfuração 5 · Sangue 10', vulnerabilidades: 'Morte', deslocamento: '12m / 8q', attrs: { agi: 3, for: 2, int: 0, pre: 2, vig: 2 },
    habilidades: [CAMUF('–1d20')],
    acoes: [
      at('Padrão', 'Mordidas', 'Corpo a corpo x2', '3d20+10', '1d8+5+1d8', 'Dano 1d8+5 de corte mais 1d8 de Sangue.'),
      at('Padrão', 'Garras', 'Corpo a corpo x2', '3d20+10', '1d6+5', 'Dano de corte.'),
      hab('Movimento', 'Pulo do Felino', 'Salta em direção a um alvo em alcance curto. Se atacar com mordidas ou garras no mesmo turno, causa +1d8 de dano. Contra um alvo desprevenido, pode ser usada como ação livre, uma vez por rodada.', '1d8'),
      hab('Padrão', 'Chicotada Perfurante', 'Perfura e puxa com a cauda um ser em alcance curto: 4d8 pontos de dano de Sangue, fica caído e é levado para um espaço vazio em alcance curto à escolha do felino (Reflexos DT 20 reduz à metade e evita o resto).', '4d8'),
    ],
    desc: 'O que era uma jaguatirica virou um monstro de Sangue: músculos inchados com veias pulsando à mostra, cauda comprida com um osso afiado na ponta e, no lugar do focinho, duas bocas cheias de ossos pontudos.' });

  A({ id: 'as2-felino-infernal', imagem: 'img/ameacas/felino-infernal.webp', nome: 'Felino-Infernal', tamanho: 'Grande', vd: 120,
    presenca: 'DT 23 · 4d6 mental · NEX 50% é imune', presencaDano: '4d6',
    percepcao: '2d20+10', iniciativa: '4d20+10', defesa: 28, fortitude: '3d20+10', reflexos: '4d20+10', vontade: '2d20+5', pv: 230,
    resistencias: 'Balístico, impacto e perfuração 10 · Sangue 20', vulnerabilidades: 'Morte', deslocamento: '12m / 8q', attrs: { agi: 4, for: 2, int: 0, pre: 2, vig: 3 },
    habilidades: [CAMUF('–2d20')],
    acoes: [
      at('Padrão', 'Mordidas', 'Corpo a corpo x2', '4d20+10', '2d8+5+2d8', 'Dano 2d8+5 de corte mais 2d8 de Sangue.'),
      at('Padrão', 'Garras', 'Corpo a corpo x2', '4d20+10', '2d6+5', 'Dano de corte.'),
      hab('Movimento', 'Pulo do Felino', 'Salta em direção a um alvo em alcance curto. Se atacar com mordidas ou garras no mesmo turno, causa +2d8 de dano. Contra um alvo desprevenido, pode ser usada como ação livre, uma vez por rodada.', '2d8'),
      hab('Padrão', 'Boca da Loucura', 'Tenta envolver a cabeça de um ser adjacente com a própria cabeça dentada. Quem falhar em Reflexos (DT 23) fica agarrado e sofre 4d6 pontos de dano de Sangue mais 4d6 mental, e de novo no início de cada turno do felino enquanto continuar preso. Para se soltar, gasta uma ação e passa em Acrobacia, Atletismo ou Luta (DT 23). Enquanto agarra alguém assim, o felino não pode usar as mordidas.', '4d6+4d6'),
      hab('Padrão', 'Chicotada Perfurante', 'Perfura e puxa com a cauda um ser em alcance curto: 6d8 pontos de dano de Sangue, fica caído e sangrando e é levado para um espaço vazio em alcance curto à escolha do felino (Reflexos DT 23 reduz à metade e evita o resto).', '6d8'),
    ],
    desc: 'A forma mais assustadora do felino corrompido. Ficou ainda maior e mais forte, com a cauda mais longa, e as duas bocas se abrem como uma flor diabólica de ossos pontudos.' });
})();

// ===== Arquivos Secretos 01 (Agatha e os Transtornados) =====
// Conteúdo de jogo do pacote: origens, poderes de ocultista, trilha Maledictólogo, poderes gerais,
// poderes paranormais de Sangue, rituais, itens e o anulado.
// Textos escritos com palavras próprias; custos, dados, DTs, pré-requisitos e condições conforme o livro.
const AS = 'Arquivos Secretos 01';

// Livros extras que aparecem no seletor de livros (catálogos, origens e ameaças)
window.LIVROS_EXTRA = window.LIVROS_EXTRA || [];
LIVROS_EXTRA.push({ nome: AS, cls: 'fas', img: 'img/livros/arquivos-secretos.jpg', nota: 'Arquivos Secretos 01 (Agatha e os Transtornados): pacote de conteúdo oficial de Ordem Paranormal, descrito com palavras próprias.' });

(function () {
  const add = (grupo, sub, nome, desc) => HABILIDADES.push({ grupo, sub, nome, desc, fonte: AS });

  // ---------- Origens ----------
  [
    ['Ferido por Ritual', AS,
      'Sua vida era comum até o dia em que você sofreu os efeitos de um ritual — de Sangue, Morte, Conhecimento ou Energia, à sua escolha. Desde então, o Outro Lado entortou sua existência mundana, e nada voltou a ser como antes.',
      ['ocultismo'], 'Ocultismo e mais uma perícia definida pelo elemento do ritual: Fortitude (Sangue), Vontade (Morte ou Conhecimento) ou Reflexos (Energia)', 'Mácula Ritualística',
      'A entidade deixou em você a marca de um ritual de 1º círculo do elemento escolhido, à sua escolha: você aprende a conjurá-lo, e ele não conta no seu limite de rituais conhecidos. Uma vez por cena, pode conjurá-lo sem gastar PE (efeitos adicionais, como as formas discente e verdadeira, ainda custam PE normalmente). Em troca, você sofre –1d20 em testes de resistência contra efeitos desse elemento, como rituais e poderes paranormais.'],
    ['Transtornado Arrependido', AS,
      'Você já andou com os Transtornados. Talvez tenha sido um seguidor cego, atraído pela promessa de transcender através da carne e da dor; talvez soubesse desde o começo como o culto era visceral e tenha mergulhado no delírio mesmo assim. De algum jeito, o ciclo se rompeu e você saiu — mas o eco dos rituais continua aí, e o Sangue ainda sussurra na sua carne.',
      ['luta', 'ocultismo'], '', 'Sofrimento de Sangue',
      'Eles podem tentar… mas já não dói. Você recebe resistência a dano mental 2, que aumenta em +1 para cada dois rituais de Sangue ou poderes paranormais de Sangue que você tiver. Em compensação, a lembrança de tudo o que viveu traz pesadelos horríveis que não deixam você descansar em paz: sua condição de descanso é sempre uma categoria pior (luxuosa vira confortável, confortável vira normal e normal vira precária).'],
  ].forEach(o => {
    ORIGENS.push({ nome: o[0], fonte: o[1], desc: o[2], pericias: o[3], periciasTxt: o[4], poder: o[5], poderDesc: o[6] });
    add('Origens', 'Origens', o[5], `(${o[0]}) ${o[6]}`);
  });

  // ---------- Poderes de Ocultista ----------
  [
    ['Acostumado à Maldição de <Elemento>', 'Escolha um elemento (menos Medo). Como você já lida ritualisticamente com essa entidade, quando falha num teste ligado ao preço da maldição de itens amaldiçoados desse elemento (OPRPG, p. 145), não perde pontos de Sanidade. Os outros efeitos negativos do item continuam valendo normalmente. Pré-requisitos: Int 2, conjurar ritual de 2º círculo do elemento escolhido.'],
    ['Reter Ritual de Combate', 'Quando um ritual seu com duração retida está afetando negativamente um alvo, você pode usar uma reação para mudar a duração dele para cena no momento em que o alvo sai da sua linha de efeito. Além disso, quando sofre uma condição que faria você deixar de reter rituais, pode gastar uma reação e 1 PE por ritual para mudar a duração deles para cena e não perder os efeitos. Pré-requisitos: Int 2, conjurar ritual de 1º círculo. Só pode ser escolhido se a mesa usar a regra opcional Reter Ritual (Arquivos Secretos, p. 58).'],
    ['Ritual Intenso', 'Você soma sua Presença nas rolagens de dano e de cura dos seus rituais. Pré-requisito: Pre 2.'],
    ['Saúde Sobrenatural', 'Uma vez por cena, com uma ação de movimento e 3 PE, você recebe pontos de vida temporários iguais à sua Presença × 10 (com Pre 3, por exemplo, são 30 PV temporários). Eles somem no fim da cena e não se acumulam com eles mesmos. Pré-requisitos: Int 2, Pre 2, conjurar ritual de 1º círculo.'],
  ].forEach(([n, d]) => add('Ocultista', 'Poderes de Ocultista', n, d));

  // ---------- Trilha de Ocultista: Maledictólogo ----------
  const TRILHA = 'Maledictólogo (AS)';
  const maled = [
    ['Identificação Macabra', 'Com o tempo, entender o paranormal vira rotina. Quando faz um teste para identificar item amaldiçoado ou identificar ritual, você pode gastar 1 PE para receber +1d10 no teste. Além disso, ao identificar um item amaldiçoado como ação completa, sofre só –1d20.'],
    ['Compreensão de Maldições', 'Com uma ação de interlúdio e 3 PE, você faz leituras e rituais de identificação num item amaldiçoado e então testa Ocultismo (DT 10 +5 por categoria do item). Se falhar, perde 2d4+2 de Sanidade e não pode tentar de novo com aquele item. Se passar e o item contiver um ritual, você perde 1d4+1 de Sanidade, aprende o ritual (ele não conta no seu limite de rituais) e o item é consumido. Se passar e o item não contiver um ritual, perde 1d4+1 de Sanidade e pode transferir as maldições dele para outro item ou para um símbolo marcado no seu corpo ou no de um aliado adjacente, como uma tatuagem; o item original é consumido. Quem tem a tatuagem aproveita as maldições como se estivesse usando o item, mas uma pessoa não pode ter mais de uma tatuagem desse tipo. Você pode destruir um símbolo desses no seu corpo com uma ação de interlúdio.'],
    ['Reproduzir Maldição', 'Sua vontade de usar o Outro Lado contra ele mesmo é maior do que o medo de enlouquecer. Com uma ação de interlúdio e 3 PE, você memoriza a maldição de um item com o qual já lidou (um item que estudou, usou ou do qual foi alvo). Depois, pode gastar uma ação de interlúdio e 3 PE para aplicá-la a um novo item, testando Ocultismo (DT 10 +5 por categoria do item). Se falhar, perde 2d8+2 de Sanidade. Se passar, perde 1d8+1 de Sanidade e o item recebe a maldição memorizada até o fim da missão. Maldições aumentam a categoria do item, e nenhum item pode passar da categoria IV.'],
    ['Maldição Suprema', 'A loucura não impede você de fazer o impensável. Ao usar Reproduzir Maldição, considere o item três categorias abaixo da real. Um item de categoria IV, por exemplo, conta como categoria I, e você pode aplicar maldições até ele voltar à categoria IV.'],
  ];
  if (typeof CLASSE_INFO !== 'undefined' && CLASSE_INFO.Ocultista) CLASSE_INFO.Ocultista.trilhas[TRILHA] = [
    'Para o maledictólogo, maldição não é só perigo: é objeto de estudo. Ele aprende a identificar, desmontar e reaproveitar as maldições dos itens do Outro Lado — mesmo que cada descoberta custe um pedaço da própria sanidade.',
    maled.map(p => p[0])];
  ['NEX 10%', 'NEX 40%', 'NEX 65%', 'NEX 99%'].forEach((nx, i) => add('Ocultista', TRILHA, `${nx} - ${maled[i][0]}`, maled[i][1]));

  // ---------- Poderes gerais ----------
  [
    ['Cicatrizes Expostas', 'Você carrega cicatrizes graves, físicas ou psicológicas, que despertam sua ira quando ficam à mostra. Com uma ação de movimento, você expõe sua cicatriz: até o fim da cena, sempre que causar dano, causa +1d8 pontos de dano do mesmo tipo, mas sofre –1d20 em testes de Vontade e em testes que exigem calma, como ficar furtivo ou traduzir um idioma. Se outro ser expuser sua cicatriz, mesmo contra a sua vontade, os mesmos efeitos se aplicam. Pré-requisito: ter cicatrizes.'],
    ['Curiosidade Oculta', 'Seu gosto pelo bizarro abriu sua mente. Você se torna treinado em Ocultismo (se já for, recebe +2 nessa perícia). Além disso, ao fazer um teste de Vontade, pode gastar 2 PE para usar Ocultismo no lugar. Pré-requisito: Int 2.'],
    ['Especialista Esotérico', 'Pouca gente entende os catalisadores ritualísticos como você. Ao conjurar um ritual, você pode combinar os efeitos de até três catalisadores ritualísticos diferentes ao mesmo tempo. Pré-requisitos: Int 3, conjurar ritual de 2º círculo, Domínio Esotérico (SaH, p. 26).'],
    ['<Habilidade> Aprimorada', 'Escolha uma habilidade ou um ritual que tenha DT: a DT para resistir a ela aumenta em +2. Você pode escolher este poder outras vezes para habilidades e rituais diferentes, e até duas vezes para a mesma habilidade ou ritual (nesse caso, o aumento total é +5).'],
    ['Instintos Urbanos', 'Você não confia na "sociedade civilizada" e está pronto para sobreviver na selva de concreto. Você se torna treinado em Crime (se já for, recebe +2 nessa perícia). Além disso, ao entrar num ambiente fechado, pode testar Crime (DT 20) para achar as melhores saídas. Se passar, identifica uma rota de fuga: se decidir escapar do lugar, recebe uma ação de movimento extra no primeiro turno da fuga e +2 na Defesa até sair. Se o lugar não tiver rotas de fuga identificáveis, recebe +2 na Defesa enquanto estiver nele. Pré-requisito: Agi 2.'],
  ].forEach(([n, d]) => add('Poderes Gerais', 'Poderes Gerais', n, d));

  // ---------- Poderes paranormais de Sangue ----------
  [
    ['Ferro Maculado', 'Acostumado a usar munição especial contra ameaças, você estreita sua relação com armas de disparo conforme o Sangue o corrompe. Ao atacar com uma arma de disparo, você pode gastar 2 PV para amaldiçoar a munição que vai disparar: até o fim do turno, ela conta como amaldiçoada e causa +1d6 pontos de dano de Sangue, que é multiplicado em caso de acerto crítico. Afinidade: o dano extra muda para +1d8 de Sangue.'],
    ['Placas Sanguinolentas', 'Você usa parte do Sangue de um ritual para criar placas rubras que o protegem. Quando conjura um ritual de Sangue, recebe um bônus na Defesa igual ao círculo do ritual até o início do seu próximo turno (+3 na Defesa com um ritual de 3º círculo, por exemplo). Pré-requisito: conjurar ritual de Sangue. Afinidade: o bônus passa a ser o círculo do ritual +2 (+3 com um ritual de 1º círculo, +4 com um de 2º e assim por diante).'],
    ['Sangue Corrosivo', 'A maldade do Sangue ferve nas suas veias como um ácido saído do inferno. Com uma ação de movimento e 1 PE, seu sangue vira uma substância corrosiva até o fim da cena: sempre que você sofre dano causado por um ser adjacente, ele sofre 1d10 pontos de dano de Sangue. Afinidade: o dano muda para 2d10 de Sangue.'],
    ['Sangue Prazeroso', 'Sua ligação com o Sangue faz você aguentar a dor só para senti-la por mais tempo. Enquanto estiver machucado, você recebe resistência a dano 5. Pré-requisito: Sangue 1. Afinidade: enquanto estiver machucado, também recebe +20 PV temporários, mas só uma vez por cena.'],
  ].forEach(([n, d]) => add('Poderes Paranormais', 'Sangue', n, d));

  // ---------- Rituais ----------
  const rit = o => RITUAIS.push(Object.assign({ fonte: AS, resistencia: '', discente: '', verdadeiro: '', peDiscente: 0, peVerdadeiro: 0, dano: '' }, o));
  rit({
    nome: 'Passagem de Conhecimento', elemento: 'Sangue', elementos2: ['Conhecimento'], circulo: 2,
    execucao: 'Completa', alcance: 'Toque', alvo: '1 pessoa', duracao: 'Cena', resistencia: 'Vontade evita',
    desc: '<p>Você transfere sua consciência para o corpo do alvo. Ritual de dois elementos (Sangue e Conhecimento): para aprender, você precisa cumprir os pré-requisitos com as duas entidades e ter afinidade com pelo menos uma delas. Ao conjurar, escolha um modo:</p>'
      + '<p><b>Habitar o corpo.</b> Se o alvo falhar na resistência, você passa a controlar o corpo dele, e o seu cai inconsciente. Você continua usando sua ficha, mas troca seus atributos físicos (Força, Agilidade e Vigor) pelos do alvo e, a critério do mestre, pode usar outras características inatas daquele corpo. No início de cada turno do alvo, ele repete o teste de resistência para tentar retomar o controle — e o mestre pode permitir mais de uma tentativa por rodada, conforme a história e a relação do alvo com você. Se ele passar, você volta para o seu corpo, que desperta na hora. Se o corpo do alvo morrer com você dentro, você morre junto; se o seu corpo morrer, você fica preso para sempre no corpo do alvo e, se ele recuperar o controle, você morre.</p>'
      + '<p><b>Troca completa.</b> Se o alvo falhar na resistência, as consciências trocam de lugar: você controla o corpo dele e ele, o seu. Cada um continua usando a própria ficha, mas troca seus atributos físicos (Força, Agilidade e Vigor) pelos do outro e, a critério do mestre, pode usar outras características inatas do outro corpo. Nesse modo o alvo não pode tentar se libertar de novo: o único jeito de recuperar o corpo é o fim da duração ou conjurar este ritual contra quem o tomou. Se um dos corpos morrer, quem está nele também morre, e é impossível voltar para um corpo morto.</p>',
    peDiscente: 3, discente: 'O alcance muda para curto e a duração para 1 dia. No modo habitar, o alvo só pode tentar retomar o controle uma vez por dia ou uma vez por cena (o que for maior), em vez de uma vez por rodada.',
    peVerdadeiro: 7, verdadeiro: 'O alcance muda para médio e a duração para permanente. No modo habitar, o alvo só pode tentar retomar o controle uma vez por ano, em vez de uma vez por rodada. Requer 4º círculo e afinidade.',
  });
  rit({
    nome: 'Passagem de Conhecimento Expandido', elemento: 'Sangue', elementos2: ['Conhecimento'], circulo: 4,
    execucao: '1 dia', alcance: 'Curto', alvo: 'Até 10 pessoas', duracao: 'Permanente',
    desc: '<p>Criado por Agatha Volkomenn, é a versão avançada de Passagem de Conhecimento, capaz de afetar várias pessoas de uma vez. Só pode ser aprendido por quem já consegue conjurar Passagem de Conhecimento.</p>'
      + '<p>Afeta de duas a dez pessoas, sempre em número par, separadas em dois grupos — um deles é o grupo principal. Cada alvo do grupo principal se sente afundando num oceano infinito e, levado pelo fluxo do Outro Lado, precisa escolher um alvo do outro grupo. Essa escolha nunca é simples, planejada ou aleatória: as consciências navegam pelas próprias intenções até chegar ao corpo certo (veja os passos abaixo). Quando a escolha é feita, as consciências trocam de corpo. Diferente da versão normal, os personagens assumem os atributos e as habilidades do corpo novo.</p>'
      + '<p>Como parte da conjuração, os corpos de um dos grupos podem ficar presos em caixões, num estado transitório, enquanto os do outro grupo ficam livres no mundo. Os caixões não podem ser abertos antes de 1d6+1 dias, e só por quem participou do ritual. Se um caixão for aberto enquanto o corpo estiver nesse estado transitório, o corpo se transforma num <b>anulado</b>.</p>'
      + '<p>O cérebro humano não aguenta a transferência completa e bloqueia as memórias da consciência original, que voltam aos poucos. Além disso, quando o personagem fica emocionalmente instável, pode perder o controle para as intenções do corpo invadido: sempre que ficar enlouquecendo, insano ou perturbado, role 1d4; com resultado 1, ele perde o controle para essas intenções por 1d4 rodadas.</p>'
      + '<p>A única forma de voltar ao corpo original é refazer este ritual presencialmente. Se a consciência morrer no corpo trocado, ela está morta para sempre, exatamente como se estivesse no próprio corpo.</p>'
      + '<p><b>Os passos da Passagem.</b> (1) O mestre cria os personagens cujos corpos serão invadidos e anota em segredo de 5 a 10 palavras-chave para cada um. (2) Os jogadores conhecem todos esses personagens e cada um escolhe, em segredo, para qual vai transferir a consciência. (3) Todos revelam a escolha ao mesmo tempo. (4) Se mais de um jogador escolher o mesmo personagem, eles se revezam dizendo uma palavra que acham ligada a ele; quem acertar uma palavra-chave primeiro estabelece a conexão, e os outros escolhem outros corpos.</p>',
  });

  // ---------- Itens paranormais ----------
  [
    ['Agrupador Ritualístico', 'II', 1, 'Um objeto pequeno — no máximo do tamanho de uma faca — de aparência variada. Com uma ação padrão, você prende nele um componente ou um catalisador ritualístico, até quatro ao todo. Enquanto você empunha o agrupador, todos os componentes e catalisadores presos nele também contam como empunhados. É o jeito que ocultistas usam para segurar vários componentes e catalisadores com uma mão só.'],
    ['Amuleto Sinalizador de <Elemento>', 'II', 1, 'Um amuleto preso a um cordão ou corrente. Ao adquiri-lo, escolha um elemento (menos Medo). Vestido, ele dá um sinal discreto quando uma criatura desse elemento entra em alcance longo, mesmo com paredes ou outros objetos no caminho: pinga gotas vermelhas (Sangue), solta um fio de fumaça como um incenso (Morte), emite uma luz dourada (Conhecimento) ou muda de cor bruscamente (Energia).'],
    ['Rubra', 'II', 1, 'Droga paranormal com aparência de pó viscoso, vermelho-amarronzado. Com uma ação de movimento, você esfrega uma dose numa ferida aberta (precisa ter sofrido pelo menos 1 ponto de dano): a droga é absorvida e você recebe +5 em testes baseados em Força, Agilidade e Vigor e 10 PV temporários. No fim da cena os bônus acabam e, a menos que consuma outra dose, você perde 1d3 pontos de atributos físicos (role 1d6 para cada ponto: 1-2 Força, 3-4 Agilidade, 5-6 Vigor), que voltam depois de dormir numa cena de interlúdio. Sempre que usar a droga, faça um teste de Vontade (DT 15, +2 para cada uso além do primeiro). Se falhar, fica insano por 1d3 rodadas, tentando atacar os seres mais próximos, sejam quem forem (ou gastando suas ações para chegar até eles). Se falhar por 10 ou mais, a droga destrói sua mente: o personagem passa a atacar como um animal qualquer pessoa por perto, sem esperança de voltar ao que era, e, num lugar onde a Membrana esteja fragilizada, pode até se tornar uma criatura do Outro Lado.'],
  ].forEach(g => GERAIS.push({ tipoItem: 'geral', fonte: AS, nome: g[0], categoria: g[1], espacos: g[2], desc: g[3] }));

  // ---------- Itens amaldiçoados (Sangue) ----------
  [
    ['Arpão do Pescador', 'Sangue', 'III', 1, 'Um arpão de pesca rústico, sujo com o sangue de um pacto com o Diabo. Arma simples corpo a corpo e de uma mão, que também pode ser arremessada em alcance curto. Causa 1d8 pontos de dano de perfuração mais 1d12 de dano de Sangue, com crítico 20/x3. Se você acertar um ataque de arremesso com ele, o alvo fica lento até tirar o arpão do corpo, o que exige uma ação padrão e passar num teste de Atletismo (DT For).'],
    ['Combustível de Sangue', 'Sangue', 'III', 1, 'Um tanque de combustível inflamável misturado com Sangue. Fabricá-lo é um trabalho grotesco, mas o resultado é uma ferramenta poderosa contra criaturas de Conhecimento. Você pode usá-lo como munição de lança-chamas ou para encher galões: todo o dano do lança-chamas ou do galão (SaH, p. 41) vira dano de Sangue, e todos os dados de dano sobem uma categoria (d6 vira d8, por exemplo).'],
    ['Marreta Transtornada', 'Sangue', 'IV', 2, 'Uma marreta banhada em fluidos humanos e enrolada em espinhos, amaldiçoada seis vezes, com seis sacrifícios humanos, ao longo de seis rituais de Sangue — adorada, admirada e alimentada como um bebê do inferno. Arma tática corpo a corpo e de duas mãos. Causa 2d10 pontos de dano de impacto mais 2d12 de dano de Sangue, com crítico 20/x4, mas sempre que você a empunha ou ataca com ela, perde 1d6 PV. Num acerto crítico, o alvo faz um teste de Fortitude (DT For): se falhar, um osso da parte atingida se quebra e ele fica fraco até receber cuidados prolongados numa cena de interlúdio. Se ficar fraco de novo por causa desta arma, em vez disso fica debilitado.'],
  ].forEach(a => AMALDICOADOS.push({ tipoItem: 'amaldicoado', fonte: AS, nome: a[0], elemento: a[1], categoria: a[2], espacos: a[3], desc: a[4] }));
  if (typeof ARMAS_AMALDICOADAS !== 'undefined') {
    Object.assign(ARMAS_AMALDICOADAS, {
      'Arpão do Pescador': { proficiencia: 'Armas Simples', tipo: 'Corpo a Corpo', empunhadura: 'Uma Mão', dano: '1d8', critico: 20, mult: 3, tipoDano: 'Perfuração', alcance: 'Curto (arremesso)', extras: [{ dano: '1d12', tipo: 'Sangue', mult: true }] },
      'Marreta Transtornada': { proficiencia: 'Armas Táticas', tipo: 'Corpo a Corpo', empunhadura: 'Duas Mãos', dano: '2d10', critico: 20, mult: 4, tipoDano: 'Impacto', alcance: '', extras: [{ dano: '2d12', tipo: 'Sangue', mult: true }] },
    });
    AMALDICOADOS.forEach(aplicarArmaAmaldicoada);
  }

  // ---------- Criatura: Anulado ----------
  const at = (tipo, nome, ataque, teste, dano, desc = '', critico = '') => ({ tipo, nome, ataque, teste, dano, critico, desc });
  const hab = (tipo, nome, desc) => ({ tipo, nome, ataque: '', teste: '', dano: '', critico: '', desc });
  AMEACAS_BASE.push(Object.assign(novaAmeaca(), {
    id: 'as-anulado', base: true, fonte: AS, imagem: 'img/ameacas/anulado.webp',
    nome: 'Anulado', elemento: 'Sangue', elementos2: ['Conhecimento'], duploElemento: true, tipo: 'Criatura', tamanho: 'Médio', vd: 100,
    presenca: 'DT 20 · 4d6 mental · NEX 45% é imune', presencaDano: '4d6',
    sentidos: 'Visão no escuro', percepcao: '1d20+10', iniciativa: '2d20+10',
    defesa: 25, fortitude: '3d20+10', reflexos: '2d20+5', vontade: '1d20+10', pv: 190,
    resistencias: 'Balístico, impacto e perfuração 5 · Conhecimento e Sangue 10', vulnerabilidades: 'Morte',
    attrs: { agi: 2, for: 3, int: 1, pre: 1, vig: 3 }, deslocamento: '9m / 6q',
    habilidades: [
      { nome: 'Corpo Oscilante', desc: 'Na primeira vez que um ser olha diretamente para o anulado, sofre 2d6 pontos de dano mental. Em termos de regras, qualquer personagem que faça uma ação tendo o anulado como alvo olhou diretamente para ele. Quem descrever que está agindo contra o anulado sem olhar para ele não sofre esse dano, mas sofre –1d20 nos testes.' },
      { nome: 'Golpes Anulados', desc: 'O anulado pode distribuir seus ataques entre até três alvos diferentes.' },
      { nome: 'Quero o Seu Corpo', desc: 'Se um ser atacar o anulado e errar, faz um teste de Reflexos (DT 25); se falhar, fica agarrado por ele. Se o anulado começar o turno agarrando um ser, passa a sugar os órgãos dele para completar o próprio corpo malformado: o ser sofre 4d10 pontos de dano de Sangue e o anulado recupera PV igual à metade do dano causado.' },
    ],
    acoes: [
      at('Padrão', 'Braços Grotescos', 'Corpo a corpo x2', '3d20+15', '1d8+10', 'Dano de impacto.'),
      at('Padrão', 'Mordida Asquerosa', 'Corpo a corpo', '3d20+15', '1d10+10', 'Dano de Sangue.'),
      Object.assign(hab('Livre', 'Quero o Seu Corpo — sugar órgãos', 'No início do turno, contra um ser que esteja agarrando. Dano de Sangue; o anulado recupera metade em PV.'), { dano: '4d10' }),
    ],
    desc: 'Quando a Passagem de Conhecimento deixa um corpo abandonado por tempo demais, o Outro Lado pode transformá-lo num anulado: a encarnação física do fracasso e da incompletude, uma criatura de Sangue que personifica o horror de um ser que nunca chegou a existir por inteiro. É um amontoado errante de carne, órgãos e memórias, sem vida, consciência ou alma — um "quase ser" sempre em formação e em agonia. Tem forma humanoide, retorcida e visceral, com uma textura gosmenta que parece brigar com a gravidade para manter alguma forma reconhecível. O pescoço comprido, que parece quebrado, deixa a cabeça pendurada sobre o torso, e os braços desproporcionalmente longos terminam em garras afiadas. Raios vermelhos percorrem o corpo instável — lapsos de existência que mostram a Membrana falhando em ancorá-lo na realidade. Age por instinto e com uma ferocidade desesperada, tentando absorver tecidos, ossos e órgãos das vítimas para preencher as lacunas da própria natureza incompleta.',
  }));
})();

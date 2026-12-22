// ===== Arquivos Secretos 06 (as Indústrias Panacea) =====
// Conteúdo de jogo do pacote: origens, poderes de classe, poderes gerais, poderes paranormais, ritual,
// itens, modificações e maldições para medicamentos, venenos, criaturas e o pessoal da Panacea (Realidade).
// As doenças e a regra opcional Evolução Modular ficam na página Mecânicas (js/mecanicas.js).
// Textos escritos com palavras próprias; custos, dados, DTs, pré-requisitos e condições conforme o livro.
const AS6 = 'Arquivos Secretos 06';

window.LIVROS_EXTRA = window.LIVROS_EXTRA || [];
LIVROS_EXTRA.push({ nome: AS6, cls: 'fas6', img: 'img/livros/arquivos-secretos-06.jpg', nota: 'Arquivos Secretos 06 (as Indústrias Panacea): pacote de conteúdo oficial de Ordem Paranormal, descrito com palavras próprias.' });

(function () {
  const add = (grupo, sub, nome, desc) => HABILIDADES.push({ grupo, sub, nome, desc, fonte: AS6 });

  // ---------- Origens ----------
  [
    ['Cobaia Sobrevivente', AS6,
      'Ainda criança, você caiu nas mãos das Indústrias Panacea (ou de alguma organização parecida) e passou anos sendo testado. Conseguiu aguentar os experimentos com poucas marcas na mente e no corpo, escapou e agora vive para poupar outras pessoas do mesmo destino.',
      ['fortitude', 'vontade'], '', 'Forças para Enfrentar',
      'Conte ao mestre qual foi a parte mais traumática dos seus anos como cobaia. Quando uma cena tiver algo ligado a esse trauma, a critério do mestre, você fica abalado. Sempre que isso acontecer, você pode gastar 2 PE para ficar imune a efeitos de medo até o fim da cena, o que também cancela o abalado causado por esta habilidade.'],
    ['Cientista Ex-Panacea', AS6,
      'Você dedicou anos à Panacea sem imaginar o que ela fazia de verdade: capturar criaturas paranormais, estudá-las e jogá-las umas contra as outras. Ao descobrir que também havia gente servindo de cobaia, largou as pesquisas e passou para o outro lado.',
      ['atualidades', 'ciencias'], '', 'Existe uma Explicação',
      'Para você, o paranormal é mais um assunto a ser medido, calculado e testado. Ao fazer um teste de Ocultismo, você pode gastar 2 PE para usar Ciências no lugar.'],
    ['Segurança Ex-Panacea', AS6,
      'Você achava que protegia uma empresa de saúde. Quando entendeu que guardava a porta de cientistas que faziam experimentos paranormais com pessoas, quase perdeu a cabeça — e saiu decidido a acabar com a Panacea.',
      ['luta', 'pontaria'], '', 'Técnicas de Contenção',
      'Você sabe segurar quem dá trabalho. Ao fazer uma manobra de combate, você pode gastar 2 PE para receber +5 no teste.'],
  ].forEach(o => {
    ORIGENS.push({ nome: o[0], fonte: o[1], desc: o[2], pericias: o[3], periciasTxt: o[4], poder: o[5], poderDesc: o[6] });
    add('Origens', 'Origens', o[5], `(${o[0]}) ${o[6]}`);
  });

  // ---------- Poderes de classe ----------
  [
    ['Análise Combativa', 'Sua experiência em combate ajuda a ler o que outros fizeram. Quando um teste de perícia envolver investigar uma ação violenta, você pode gastar 2 PE para usar Luta ou Pontaria (o mestre decide qual cabe) no lugar da perícia pedida. Só vale com a perícia em que você é treinado: sem Pontaria, nada de analisar ferimento de bala. Exemplos: reconhecer uma criatura pelas marcas de ataque na parede, reconstruir uma luta pelos rastros ou descobrir a arma de um assassinato. Pré-requisito: treinado em Luta ou Pontaria.'],
    ['Especialista em Proteção Leve', 'Você tira o máximo de uma proteção leve. Enquanto estiver usando uma, recebe +2 na Defesa e em Reflexos.'],
  ].forEach(([n, d]) => add('Combatente', 'Poderes de Combatente', n, d));
  [
    ['Médico da Salvação', 'Salvar vidas é a sua especialidade. Os dados da habilidade Paramédico (trilha Médico de Campo) passam de d10 para d12. Além disso, uma vez por rodada, você pode gastar 3 PE para usar Paramédico como ação de movimento em vez de ação padrão. Pré-requisito: Paramédico.'],
    ['Resgatar da Morte', 'Ninguém morre no seu turno. Ao fazer um teste de primeiros socorros (OPRPG, p. 46), você pode gastar 2 PE para passar automaticamente. Só funciona uma vez por cena em cada ser. Pré-requisitos: Paramédico, Equipe de Trauma e Resgate.'],
    ['Veterano da Equipe de Trauma', 'Você está entre os melhores socorristas que existem. Ao usar a habilidade Equipe de Trauma (trilha Médico de Campo), você remove até três condições negativas (menos morrendo), em vez de uma só. Pré-requisitos: Paramédico e Equipe de Trauma.'],
    ['Doutor em Emergências', 'Seu socorro rende mais. Qualquer cicatrizante ou medicamento aplicado por você que recupere PV ou dê PV temporários ganha +1d8 no efeito (um cicatrizante passa a curar 3d8+2 PV; um anti-inflamatório, a dar 2d8+2 PV temporários). Além disso, você recebe +5 em testes de Medicina para tratamento (OPRPG, p. 46) e, se passar, o paciente recebe +10 no próximo teste de Fortitude contra a doença ou o veneno, em vez de +5. Pré-requisito: Especialista em Emergências (SaH, p. 33).'],
    ['Farmacêutico de Campo', 'Você fabrica seus próprios remédios. Numa cena de interlúdio, escolha um cicatrizante (OPRPG, p. 65) ou medicamento (SaH, p. 43) e gaste uma ação de interlúdio, um uso de um kit de medicina e 2 PE, mais 2 PE por categoria do item: você cria esse item. Depois de 3 usos nesta habilidade, o kit de medicina é consumido. Pré-requisitos: treinado em Medicina e em Profissão (químico ou similar).'],
  ].forEach(([n, d]) => add('Especialista', 'Poderes de Especialista', n, d));
  [
    ['Dominador de Elemento', 'A entidade com que você tem mais conexão esmaga o elemento que ela oprime. Escolha um elemento. Ao conjurar um ritual que cause dano e seja do elemento oprimido pelo escolhido, você pode trocar o tipo de dano pelo do elemento escolhido. Exemplo: tendo escolhido Conhecimento, um ritual de Energia como Eletrocussão pode causar dano de Conhecimento. Pré-requisitos: Especialista em Elemento no elemento escolhido e NEX 30%.'],
    ['Grão-Mestre em Elemento', 'Seus rituais carregam um efeito a mais. Escolha um elemento. Ao conjurar um ritual dele, você pode gastar 1 PE para causar o efeito correspondente. <b>Sangue:</b> um aliado recebe +2d4 de dano extra de Sangue nas rolagens de dano; um inimigo fica debilitado por 1 rodada. <b>Morte:</b> um aliado recebe 2d8+2 PV temporários; um inimigo fica lento por 1 rodada. <b>Conhecimento:</b> um aliado recebe +2 em testes de perícia; um inimigo fica esmorecido por 1 rodada. <b>Energia:</b> um aliado recebe +6m em todos os deslocamentos; um inimigo fica desprevenido por 1 rodada. O efeito atinge só 1 alvo do ritual e dura até o fim da cena (menos onde diz outra coisa), mesmo que o ritual afete vários alvos ou tenha outra duração. As condições causadas assim ignoram imunidades. Pré-requisitos: Mestre em Elemento no elemento escolhido e NEX 60%.'],
  ].forEach(([n, d]) => add('Ocultista', 'Poderes de Ocultista', n, d));

  // ---------- Poderes gerais ----------
  [
    ['Adaptação Climática', 'Você treinou o corpo contra hipotermia e hipertermia. Recebe +2 em Fortitude e não sofre dano por clima muito quente, muito frio, calor extremo ou frio extremo. Pré-requisito: Vig 2.'],
    ['Especialista em Armas Improvisadas', 'Na sua mão, qualquer coisa vira arma. Você não sofre penalidade nos ataques com armas improvisadas e causa +1 dado de dano do mesmo tipo com elas (uma cadeira de 1d6 de impacto passa a causar 2d6, por exemplo). Pré-requisitos: For 2 ou Agi 2, e treinado em Luta.'],
    ['Muito Sorrateiro', 'Você quase não existe quando quer passar despercebido. Quando uma cena de furtividade começa, role 1d4 e subtraia o resultado da sua visibilidade inicial (começando em 0 e rolando 2, você fica com –2). Além disso, recebe +3 em Furtividade. Pré-requisito: Sorrateiro (SaH, p. 36).'],
  ].forEach(([n, d]) => add('Poderes Gerais', 'Poderes Gerais', n, d));

  // ---------- Poderes paranormais ----------
  [
    ['Morte', 'Escudo Espiral Temporal', 'Sua ligação com a Morte envelhece aquilo que tenta ferir você. Uma vez por rodada, com uma reação e 2 PE, você afeta uma arma ou munição que vai causar dano em você. Se for munição, você recebe RD 20 contra o dano e o projétil vira cinzas. Se for uma arma corpo a corpo, você recebe RD 10 e a arma envelhece: sofre –1d20 nos testes de ataque e, se envelhecer de novo, fica quebrada. Essa RD não vale contra dano de Energia. Pré-requisito: Morte 1. Afinidade: você pode usar o poder mais de uma vez por rodada.'],
    ['Morte', 'Grilhões de Lodo', 'Correntes e vinhas de Lodo brotam do chão ao seu comando. Gastando 2 PE, você cria uma área de grilhões com 9m de raio a partir de você, que dura até o fim da cena. Todos os seres na área, menos você e criaturas de Morte, sofrem 3d6 pontos de dano de Morte e ficam lentos (Fortitude, com DT do seu atributo mais alto, reduz o dano à metade e evita a condição por 1 rodada). Afinidade: o dano vira 6d6 e a condição vira enredado.'],
    ['Energia', 'Salto de Dados', 'Você faz um "backup" de si mesmo na Realidade. Gastando 2 PE, marca um símbolo no próprio corpo, que dura 1 dia ou até ser consumido. A qualquer momento, com uma reação e 3 PE, você consome a marca e volta exatamente ao estado físico e mental de quando a fez: PV, PE, condições, efeitos e todos os números da ficha. O preço é esquecer tudo o que viveu desde então; além da interpretação, você fica frustrado até o fim da cena. Pré-requisito: Energia 2. Afinidade: o símbolo passa a durar 1 ano ou até ser consumido.'],
  ].forEach(([el, n, d]) => add('Poderes Paranormais', el, n, d));

  // ---------- Ritual ----------
  RITUAIS.push({
    fonte: AS6, nome: 'Hesitação Forçada', elemento: 'Sangue', elementos2: ['Conhecimento'], circulo: 1,
    execucao: 'Padrão', alcance: 'Curto', alvo: '1 pessoa', duracao: 'Sustentada', resistencia: 'Vontade parcial', dano: '',
    desc: 'Você planta na mente da pessoa pedaços de dúvidas e inseguranças que já estavam lá, e o Sangue as aumenta até que toda decisão pareça errada. Enquanto o ritual durar, o alvo faz um teste de Vontade no início de cada turno dele. Se falhar, precisa rolar de novo o maior dado de qualquer teste que fizer até o fim desse turno. O ritual acaba se ele passar no teste de resistência duas vezes seguidas.',
    peDiscente: 2, discente: 'O alvo muda para 1 ser. Além do efeito normal, quem não resistir também não consegue fazer ações hostis contra você. Criaturas não têm inseguranças para despertar: nelas, o Conhecimento reescreve os movimentos, com o mesmo resultado. Requer 2º círculo.',
    peVerdadeiro: 5, verdadeiro: 'A resistência muda para Vontade anula e o efeito se inverte: em vez de dúvidas, o ritual infla as certezas do alvo até ele se achar capaz de superar tudo e proteger todos. Enquanto durar, ele rola de novo o menor dado de qualquer teste e fica com o novo resultado. Em troca, sempre que um aliado adjacente a ele sofrer um ataque, ele é obrigado a gastar uma reação para se jogar na frente e virar o novo alvo. Um alvo involuntário pode tentar resistir com Vontade no início de cada turno. Requer 3º círculo e afinidade.',
  });

  // ---------- Itens ----------
  ARMAS.push({ tipoItem: 'arma', fonte: AS6, nome: 'Lança-nitrogênio', proficiencia: 'Armas Pesadas', tipo: 'Arma de Fogo', empunhadura: 'Duas Mãos', dano: '6d6', critico: 20, mult: 2, tipoDano: 'Frio', alcance: 'Curto', categoria: 'III', espacos: 2, municao: 'Combustível',
    desc: 'Criação das Indústrias Panacea que esguicha nitrogênio líquido e congela o que estiver na frente, numa linha de 1,5m de largura até o alcance curto (não vai além). Faça um único teste de ataque e compare com a Defesa de todos na linha. Quem é atingido sofre o dano e fica enredado pelo gelo até gastar uma ação padrão para quebrá-lo com as mãos (Fortitude DT Agi muda para lento). Usa combustível como munição (OPRPG, p. 59), como o lança-chamas, só que o tanque leva nitrogênio em vez de líquido inflamável.' });
  GERAIS.push(
    { tipoItem: 'geral', fonte: AS6, medicamento: true, nome: 'Aplicador de Adrenalina', categoria: 'I', espacos: 1, desc: 'Medicamento. Uma caneta com uma dose alta de epinefrina. Com uma ação padrão, gaste o item para aplicar em você ou num ser adjacente: 2d8+2 PV temporários, +3m de deslocamento e +2 em testes baseados em Força, Agilidade e Vigor até o fim da cena. Quando o efeito passa, vem o rebote: o ser fica fatigado por uma cena.' },
    { tipoItem: 'geral', fonte: AS6, nome: 'Modificações para Medicamentos', categoria: '+I', espacos: 0, desc: 'Cada modificação aumenta a categoria do medicamento em I; iguais não se acumulam. Valem também para o cicatrizante e similares. Para aplicar, edite o medicamento no inventário e use Melhorias. <b>Emulsificante Químico:</b> o medicamento ganha um segundo efeito, ativado junto com o principal. Escolha o efeito de outro medicamento de categoria igual ou menor (menos itens amaldiçoados), diferente do principal. <b>Potencializador Químico:</b> escolha uma melhora: bônus em testes sobem +5; PV temporários sobem +2d8; PV recuperados sobem +2d8; ou um medicamento limitado a uma vez por cena passa a funcionar duas.' },
    { tipoItem: 'geral', fonte: AS6, nome: 'Maldições para Medicamentos', categoria: '+II', espacos: 0, desc: 'Maldições de Morte para medicamentos, cicatrizante e similares, com a regra padrão de maldições (OPRPG, p. 144): a primeira aumenta a categoria em II e as seguintes em I. Para aplicar, edite o medicamento no inventário e use Melhorias. <b>Aceleração Espiral:</b> além do efeito normal, você pode gastar 3 PE para fazer uma única ação padrão adicional, que não serve para conjurar rituais; vale até usá-la ou até o fim da cena. Ao usar o item, teste Fortitude (DT 20): se falhar, um órgão envelhece demais e você perde 2d8 PV. <b>Esforço Espiral:</b> além do efeito normal, você recupera 1d8+1 PE. Ao usar o item, teste Fortitude (DT 20): se falhar, envelhece 1 ano e fica frustrado até o fim da cena.' },
  );
  AMALDICOADOS.push({ tipoItem: 'amaldicoado', fonte: AS6, nome: 'Anel Invertido', elemento: 'Morte', categoria: 'II', espacos: 0.5,
    desc: 'Um anel sinistro que parece querer grudar no dedo e fortalecer quem o usa — só para assistir ao sofrimento por mais tempo. Enquanto o estiver usando, ao sofrer dano causado por um nidere, você pode gastar uma reação e 2 PE para receber RD 4d10 contra esse dano.' });

  // Melhorias que aparecem ao editar um medicamento
  [
    ['Emulsificante Químico', 'O medicamento ganha um segundo efeito, ativado junto com o principal. Ao aplicar, escolha o efeito de outro medicamento de categoria igual ou menor (menos itens amaldiçoados), diferente do efeito principal.'],
    ['Potencializador Químico', 'Escolha uma melhora: os bônus em testes do medicamento sobem +5; os PV temporários sobem +2d8; os PV recuperados sobem +2d8; ou, se ele só funciona uma vez por cena, passa a funcionar duas.'],
  ].forEach(m => MODIFICACOES.push({ fonte: AS6, nome: m[0], alvos: ['med'], alvo: 'Medicamento', desc: m[1], efeito: {} }));
  [
    ['Aceleração Espiral', 'Além do efeito normal do medicamento, você pode gastar 3 PE para fazer uma única ação padrão adicional (não serve para conjurar rituais), até usá-la ou até o fim da cena. Ao usar o item, teste Fortitude (DT 20): se falhar, um dos seus órgãos envelhece demais e você perde 2d8 PV.'],
    ['Esforço Espiral', 'Além do efeito normal do medicamento, você recupera 1d8+1 PE. Ao usar o item, teste Fortitude (DT 20): se falhar, envelhece 1 ano e fica frustrado até o fim da cena.'],
  ].forEach(m => MALDICOES.push({ fonte: AS6, nome: m[0], elemento: 'Morte', alvoItem: 'medicamento', desc: m[1], efeito: {} }));

  // ---------- Venenos ----------
  [
    ['Batracotoxina', 'Contato', 'Toxina que trava abertos os canais de sódio das células nervosas: os músculos param rápido, depois a respiração e o coração.', 'a vítima fica exausta, paralisada e asfixiada', 'fica só exausta'],
    ['Cianeto de Potássio', 'Ingestão', 'Um sal sem cor, em cristais, extremamente tóxico. Impede as células de respirar e sufoca a vítima por dentro.', 'a vítima fica inconsciente e asfixiada', 'fica só asfixiada'],
    ['Gás Neurotóxico', 'Inalação', 'Composto criado para embaralhar os sinais elétricos entre o cérebro e os nervos.', 'a vítima fica paralisada', 'fica imóvel'],
    ['Ricina', 'Inalação', 'Uma das toxinas vegetais mais fortes que existem. As células deixam de produzir proteínas vitais e os órgãos falham um a um.', 'a vítima perde 4d6 PV por rodada até ser curada do veneno', 'perde 2d6 PV por 1d4+1 rodadas'],
    ['Toxina Cardiotóxica', 'Ferimento', 'Um coquetel de proteínas que rompe as células. Causa uma das piores dores conhecidas e pode matar em instantes.', 'a vítima fica com 0 PV e morrendo', 'perde metade dos PV'],
  ].forEach(v => VENENOS.push({ tipoItem: 'veneno', fonte: AS6, nome: v[0], categoria: '0', espacos: 0, tipoVeneno: v[1], dtVeneno: 25,
    desc: `${v[2]}<br><b>Falhou em Fortitude (DT 25):</b> ${v[3]}.<br><b>Passou:</b> ${v[4]}.` }));

  // ---------- Ameaças ----------
  const at = (tipo, nome, ataque, teste, dano, desc = '', critico = '') => ({ tipo, nome, ataque, teste, dano, critico, desc });
  const hab = (tipo, nome, desc, dano = '') => ({ tipo, nome, ataque: '', teste: '', dano, critico: '', desc });
  const A = o => AMEACAS_BASE.push(Object.assign(novaAmeaca(), { base: true, fonte: AS6, deslocamento: '9m / 6q' }, o));
  const VIRUS = 'A doença está descrita na ficha do Infecticídio, no livro Ordem Paranormal.';

  A({ id: 'as6-hikikomori', imagem: 'img/ameacas/hikikomori.webp', nome: 'Hikikomori', elemento: 'Energia', vd: 20,
    presenca: 'DT 14 · 2d6 mental · NEX 25% é imune', presencaDano: '2d6',
    percepcao: '1d20', iniciativa: '2d20+5', defesa: 16, fortitude: '1d20', reflexos: '2d20+5', vontade: '1d20', pv: 35,
    resistencias: 'Energia 5', vulnerabilidades: 'Conhecimento', attrs: { agi: 2, for: 1, int: 1, pre: 1, vig: 1 },
    habilidades: [{ nome: 'Casulo Voltaico', desc: 'Enquanto não estiver machucado (17 PV ou menos), suga a energia dos eletrônicos presos ao corpo e tem cura acelerada 5. Além disso, sempre que é alvo de um ataque corpo a corpo, solta uma onda elétrica que causa 2d4 pontos de dano de Energia no atacante. Machucado, perde esta habilidade.' }],
    acoes: [
      at('Padrão', 'Disparo Infectado', 'Distância · curto', '2d20+5', '2d12', 'Dano de eletricidade.'),
      at('Padrão', 'Esbarrão Infectado', 'Corpo a corpo', '2d20+5', '2d12', 'Dano de eletricidade.'),
      hab('Livre', 'Infecção', 'Quem sofre dano do disparo ou do esbarrão é infectado pelo vírus do infecticídio (Fortitude DT 14 evita). Quem passa fica imune à doença até o fim da cena. ' + VIRUS),
      hab('Livre', 'Ricochete', 'Ao acertar um esbarrão, pode fazer uma ação de movimento para se deslocar.'),
    ],
    desc: 'O nome vem do termo japonês para quem se isola do mundo por vontade própria. Nasce quando o vírus do infecticídio encontra uma pessoa solitária, que convive mais com telas e conversas virtuais do que com gente de verdade. O corpo se dobra para dentro, escondido atrás de periféricos e enrolado em fios, como se construísse um casulo de tecnologia. Vive só, mas é extremamente agressivo.' });

  A({ id: 'as6-marca-passo', imagem: 'img/ameacas/marca-passo.webp', nome: 'Marca-Passo', elemento: 'Energia', vd: 80,
    presenca: 'DT 20 · 3d8 mental · NEX 40% é imune', presencaDano: '3d8',
    percepcao: '2d20', iniciativa: '3d20+10', defesa: 23, fortitude: '2d20+5', reflexos: '3d20+10', vontade: '2d20', pv: 140,
    resistencias: 'Balístico, corte e perfuração 10 · Energia 20', vulnerabilidades: 'Conhecimento', attrs: { agi: 3, for: 3, int: 1, pre: 2, vig: 2 },
    habilidades: [{ nome: 'Trilha Digital', desc: 'Capta vibrações elétricas e de Energia em alcance extremo. Quem carrega algum aparelho eletrônico (celular, lanterna, relógio digital, escuta etc.) ou item amaldiçoado de Energia é percebido automaticamente, não consegue pegar a criatura desprevenida e fica vulnerável contra ela até se livrar de todos esses objetos.' }],
    acoes: [
      at('Padrão', 'Golpe Infectado', 'Corpo a corpo x2', '3d20+10', '2d12+5', 'Dano de impacto.'),
      hab('Reação', 'Frenesi Eletrônico', 'Quando um ser em alcance curto usa um poder ou ritual de Energia, um equipamento eletrônico ou um item amaldiçoado de Energia, o marca-passo entra em surto e dispara até ficar adjacente a ele. No fim do movimento, uma explosão causa 4d6+5 pontos de dano de Energia em todos os seres num raio de 6m (Reflexos DT 20 reduz à metade).', '4d6+5'),
      hab('Livre', 'Infecção de Equipamento', 'Quem sofre dano do golpe rola 1d100. Com 51 ou mais, um equipamento que está carregando vira um item amaldiçoado de Energia (o mestre escolhe o item e a maldição). Com 50 ou menos, um equipamento escolhido pelo mestre é infectado pelo vírus do infecticídio, e quem tocá-lo pode se contaminar (Fortitude DT 20 evita). Quem passa fica imune à doença até o fim da cena. ' + VIRUS),
    ],
    desc: 'Surge quando o vírus do infecticídio atinge uma ou mais pessoas que já tinham tecnologia dentro do corpo: chips, placas de metal, marca-passos ou qualquer outro tipo de biohacking. O vírus deforma os implantes e os empurra para fora, rasgando a carne e deixando tudo exposto.' });

  A({ id: 'as6-estimulo', imagem: 'img/ameacas/estimulo.webp', nome: 'Estímulo', elemento: 'Energia', vd: 320, tamanho: 'Grande',
    presenca: 'DT 8d10 · 9d6 mental · NEX 95% é imune', presencaDano: '9d6',
    percepcao: '5d20+20', iniciativa: '5d20+20', defesa: 50, fortitude: '4d20+15', reflexos: '5d20+25', vontade: '5d20+20', pv: 800,
    imunidades: 'Dano (exceto Conhecimento) e todas as condições', vulnerabilidades: 'Conhecimento', deslocamento: '12m / 8q', attrs: { agi: 5, for: 0, int: 5, pre: 5, vig: 4 },
    habilidades: [{ nome: 'Cogito Ergo Sum', desc: 'Quem falha no teste contra a presença perturbadora do Estímulo é infectado automaticamente pelo vírus do infecticídio. Quem toca nele também. ' + VIRUS }],
    acoes: [
      hab('Movimento', 'Sequestrar Sinal', 'Teletransporta-se para qualquer espaço em alcance médio que fique adjacente a um aparelho eletrônico.'),
      hab('Padrão', 'Glitch', 'Some e reaparece, distorcendo a percepção de todos os seres num raio de 9m, que precisam testar de novo contra a presença perturbadora.', '9d6'),
      hab('Padrão', 'Rodar Simulação', 'Distorce a natureza física de um ser em alcance curto até o fim da cena: o maior e o menor atributo dele trocam de lugar (Vontade DT 8d10 evita). A troca só afeta testes.'),
      hab('Completa', 'Imergir', 'Aprofunda a infecção de um ser em alcance curto que já esteja com o infecticídio: a doença avança 1 estágio e ele sofre 10d12 pontos de dano de Energia (Fortitude DT 8d10 reduz à metade e evita o avanço). Se morrer infectado, a vítima vira o começo de uma horda de infecticídio.', '10d12'),
      hab('Completa', 'Sequestro de Atenção', 'Projeta no próprio corpo uma imagem hipnotizante para todos os infectados num raio de 30m. Quem falhar em Vontade (DT 35) gasta todas as ações do próximo turno para ir até a criatura e tocá-la.'),
    ],
    desc: 'O vírus do infecticídio em forma de espectro, depois de ganhar consciência própria fora de um hospedeiro. Viaja e se divide por sinais digitais e analógicos — bluetooth, wifi, rádio, televisão — e, se ninguém o contiver, cobre distâncias enormes num instante. Parece um poliedro instável, com pontas que mudam sem parar e nunca acertam o encaixe para fechar uma esfera perfeita.' });

  A({ id: 'as6-ssabaka', imagem: 'img/ameacas/experimento-ssabaka.webp', nome: 'Experimento Ssabáka', elemento: 'Morte', elementos2: ['Sangue'], duploElemento: true, vd: 180,
    presenca: 'DT 28 · 6d6 mental · NEX 60% é imune', presencaDano: '6d6',
    percepcao: '2d20+10', iniciativa: '3d20+15', defesa: 36, fortitude: '4d20+15', reflexos: '3d20+15', vontade: '2d20+10', pv: 360,
    resistencias: 'Balístico, impacto e perfuração 10 · Sangue 20', vulnerabilidades: 'Energia', deslocamento: '12m / 8q', attrs: { agi: 3, for: 3, int: 0, pre: 2, vig: 4 },
    habilidades: [{ nome: 'Fugitivo do Tempo', desc: 'É imune a qualquer efeito negativo ligado ao tempo, natural ou paranormal, como envelhecimento por idade ou pelos rituais Decadência e Paradoxo.' }],
    acoes: [
      at('Padrão', 'Mordida', 'Corpo a corpo', '3d20+20', '4d12+20', 'Dano de perfuração.'),
      at('Padrão', 'Garras', 'Corpo a corpo x2', '3d20+20', '4d12+10', 'Dano de corte.'),
      hab('Livre', 'Mastigar', 'Ao acertar a mordida num alvo Grande ou menor, pode cravar os dentes para agarrá-lo (teste 3d20+20). O alvo fica agarrado e é carregado junto no turno da criatura até se soltar. Só cabe um personagem por vez, e ele é solto se a criatura fizer outra mordida.'),
      hab('Movimento', 'Sofrimento Duradouro', 'Derrama uma quantidade grotesca de Lodo de Morte num alvo agarrado, que apodrece e cicatriza os ferimentos ao mesmo tempo. O alvo recupera 3d8+3 PV atuais, mas perde 1d8+1 PV máximos permanentemente.', '1d8+1'),
      hab('Completa', 'Giro de Cauda', 'Gira a cauda contra todos os seres adjacentes: 4d10+10 pontos de dano de impacto e ficam caídos (Reflexos DT 28 reduz à metade e evita a condição).', '4d10+10'),
    ],
    desc: 'Quase nada se sabe sobre este experimento russo, feito com ossadas amaldiçoadas achadas na Sibéria Ocidental. A Ordo Realitas só ouviu falar dele quando uma compra suspeita passou o projeto para as Indústrias Panacea. Os registros que restam descrevem um predador grotesco e cruel, sem pele, de membros tortos, ossos para fora, uma cabeça enorme cheia de dentes e força sobrenatural.' });

  // ---------- Pessoal da Panacea (Realidade) ----------
  const P = o => A(Object.assign({ elemento: 'Realidade', tipo: 'Pessoa' }, o));

  P({ id: 'as6-cientista', imagem: 'img/ameacas/cientista-panacea.webp', nome: 'Cientista da Panacea', vd: 40,
    percepcao: '1d20+5', iniciativa: '2d20+5', defesa: 16, fortitude: '1d20+5', reflexos: '2d20+5', vontade: '1d20+5', pv: 20,
    resistencias: 'Químico e perfuração 10', attrs: { agi: 2, for: 1, int: 4, pre: 1, vig: 1 },
    periciasL: [['Ciências', '4d20+10'], ['Investigação', '4d20+5'], ['Medicina', '4d20+5'], ['Sobrevivência', '4d20+5'], ['Tecnologia', '4d20+5']],
    habilidades: [
      { nome: 'Seringas com Venenos', desc: 'Escolha um veneno do livro básico (OPRPG, p. 293) ou do Arquivos Secretos 06 (aba Venenos dos itens). Ao acertar o ataque Injetar, o cientista envenena o alvo com ele.' },
      { nome: 'Submissão', desc: 'Com um manda-chuva da Panacea no mesmo ambiente, recebe +5 em testes. O efeito acaba se o manda-chuva sair de cena.' },
      { nome: 'Traje de Proteção', desc: 'Usa um traje hazmat de alta qualidade, resistente a perfurações: +10 em testes de resistência contra efeitos ambientais e infecções, e resistência a dano químico e perfuração 10.' },
    ],
    acoes: [
      at('Padrão', 'Pancada', 'Corpo a corpo', '1d20+5', '1d4+5', 'Dano de impacto.'),
      at('Padrão', 'Injetar', 'Corpo a corpo', '1d20+5', '', 'Se acertar, aplica o veneno escolhido em Seringas com Venenos.'),
    ],
    desc: 'Alguém de talento raro e inteligência fora do comum, corrompido por anos de experimentos sem nenhuma ética.' });

  P({ id: 'as6-manda-chuva', imagem: 'img/ameacas/manda-chuva-panacea.webp', nome: 'Manda-Chuva da Panacea', vd: 120,
    percepcao: '3d20+10', iniciativa: '2d20', defesa: 23, fortitude: '2d20+5', reflexos: '2d20', vontade: '3d20+10', pv: 120,
    attrs: { agi: 2, for: 1, int: 3, pre: 3, vig: 3 },
    periciasL: [['Atualidades', '3d20+5'], ['Diplomacia', '3d20+10'], ['Enganação', '3d20+10'], ['Intimidação', '3d20+10'], ['Intuição', '3d20+10'], ['Ocultismo', '3d20+5']],
    habilidades: [
      { nome: 'Negociador', desc: 'Sabe lidar com pessoas, desejos e ambições. Em testes de perícia baseados em Presença, pode rolar de novo e ficar com o melhor resultado.' },
      { nome: 'Objeto de Pesquisa', desc: 'Guarda consigo um item amaldiçoado escolhido pelo mestre, e sabe usá-lo.' },
    ],
    acoes: [
      at('Padrão', 'Pancada', 'Corpo a corpo', '1d20+10', '1d6+5', 'Dano de impacto.'),
      at('Padrão', 'Pistola', 'Distância · curto x2', '2d20+10', '2d12+10', 'Dano balístico.', '18'),
      hab('Reação', 'Sou Mais Importante', 'Uma vez por rodada, quando é alvo de um efeito negativo e tem um subalterno em alcance médio na cena, dá um jeito de passar o efeito para ele: se joga atrás do funcionário, manda que o proteja ou algo do tipo.'),
      hab('Padrão', 'Chamar Reforços', 'Uma vez por cena, chama 1d4+1 seguranças da Panacea que estejam por perto. Eles passam a agir logo depois do manda-chuva na iniciativa.', '1d4+1'),
    ],
    desc: 'Executivo ou gerente leal às Indústrias Panacea, que não pensa duas vezes antes de sacrificar qualquer subordinado pela empresa.' });

  P({ id: 'as6-seguranca', imagem: 'img/ameacas/seguranca-panacea.webp', nome: 'Segurança da Panacea', vd: 48,
    percepcao: '2d20', iniciativa: '3d20+10', defesa: 21, fortitude: '2d20+5', reflexos: '3d20+5', vontade: '2d20+5', pv: 80,
    resistencias: 'Dano 5', attrs: { agi: 3, for: 3, int: 1, pre: 2, vig: 2 },
    periciasL: [['Atletismo', '3d20+10'], ['Intimidação', '2d20+5']],
    habilidades: [
      { nome: 'Bem Pago', desc: 'Com um manda-chuva da Panacea no mesmo ambiente, recebe +5 em testes. O efeito acaba se o manda-chuva sair de cena.' },
      { nome: 'Munição Não Letal', desc: 'Carrega munição letal e não letal. Sem ordem de atirar para matar, usa sempre a não letal (balas de borracha ou dardos tranquilizantes).' },
      { nome: 'Ossos do Ofício', desc: 'Já viu coisa estranha antes: +5 em testes de resistência contra efeitos paranormais (rituais, poderes paranormais e afins).' },
      { nome: 'Traje de Campo', desc: 'Roupa feita para encarar o paranormal: RD 5 e máscara de gás, que dá +10 em testes de Fortitude contra efeitos que dependam de respiração.' },
    ],
    acoes: [
      at('Padrão', 'Pancada', 'Corpo a corpo x2', '3d20+10', '2d6+10', 'Dano de impacto.'),
      at('Padrão', 'Pistola', 'Distância · curto x2', '3d20+10', '1d12+10', 'Dano balístico.', '18'),
      at('Padrão', 'Submetralhadora', 'Distância · curto x2', '3d20+10', '3d6+10', 'Dano balístico.', '19/x3'),
      at('Padrão', 'Rajadas', 'Distância · curto x2', '2d20+10', '4d6+10', 'Dois ataques com a submetralhadora, cada um com –1d20 no teste e +1 dado de dano (já incluídos aqui).', '19/x3'),
      at('Livre', 'Agarrar', '', '3d20+10', '', 'Ao acertar uma pancada, pode tentar agarrar o alvo.'),
      at('Movimento', 'Derrubar', '', '3d20+10', '', 'Tenta derrubar um alvo que esteja agarrando. Conseguindo ou não, continua agarrando.'),
      at('Movimento', 'Imobilizar', '', '3d20+10', '', 'Tenta imobilizar um alvo agarrado e caído. Conseguindo ou não, continua agarrando. O alvo imobilizado fica paralisado até ser solto; enquanto isso, o segurança fica indefeso, mas pode soltá-lo como reação para sair dessa condição.'),
      hab('Padrão', 'Atordoamento', 'Uma vez por cena, joga uma flashbang em alcance curto. Seres num raio de 6m ficam atordoados por 1 rodada (Fortitude DT 20 reduz para ofuscado e surdo por 1 rodada).'),
      hab('Padrão', 'Fragmentação', 'Uma vez por cena, joga uma granada de fragmentação em alcance curto. Seres num raio de 6m sofrem 8d6 pontos de dano de perfuração (Reflexos DT 20 reduz à metade).', '8d6'),
      hab('Padrão', 'Gás Lacrimogêneo', 'Uma vez por cena, joga uma granada de gás em alcance curto. Seres num raio de 6m sofrem 4d6 pontos de dano químico e ficam enjoados e asfixiados. Depois de sair da área, continuam asfixiados por 1d4 rodadas e enjoados até o fim da cena (Fortitude DT 20 reduz o dano à metade e evita enjoado).', '4d6'),
      hab('Padrão', 'Incendiária', 'Uma vez por cena, joga uma granada incendiária em alcance curto. Seres num raio de 6m sofrem 6d6 pontos de dano de fogo e ficam em chamas (Reflexos DT 20 reduz à metade e evita a condição).', '6d6'),
    ],
    desc: 'Paramilitar muito bem pago, chamado para usar a força contra criaturas que fogem da contenção e contra visitas que ninguém convidou.' });
})();

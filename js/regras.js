// ===== Regras de Ordem Paranormal RPG usadas pela ficha =====
// Textos de poderes e descrições são resumos próprios; complete com o livro se quiser o texto integral.

const ATRIBUTOS = [
  { id: 'agi', sigla: 'AGI', nome: 'Agilidade' },
  { id: 'for', sigla: 'FOR', nome: 'Força' },
  { id: 'int', sigla: 'INT', nome: 'Intelecto' },
  { id: 'pre', sigla: 'PRE', nome: 'Presença' },
  { id: 'vig', sigla: 'VIG', nome: 'Vigor' },
];

// carga: penalidade de carga (+) | treinada: somente treinada (*)
const PERICIAS = [
  ['acrobacia', 'Acrobacia', 'agi', 1, 0], ['adestramento', 'Adestramento', 'pre', 0, 1],
  ['artes', 'Artes', 'pre', 0, 1], ['atletismo', 'Atletismo', 'for', 0, 0],
  ['atualidades', 'Atualidades', 'int', 0, 0], ['ciencias', 'Ciências', 'int', 0, 1],
  ['crime', 'Crime', 'agi', 1, 1], ['diplomacia', 'Diplomacia', 'pre', 0, 0],
  ['enganacao', 'Enganação', 'pre', 0, 0], ['fortitude', 'Fortitude', 'vig', 0, 0],
  ['furtividade', 'Furtividade', 'agi', 1, 0], ['iniciativa', 'Iniciativa', 'agi', 0, 0],
  ['intimidacao', 'Intimidação', 'pre', 0, 0], ['intuicao', 'Intuição', 'pre', 0, 0],
  ['investigacao', 'Investigação', 'int', 0, 0], ['luta', 'Luta', 'for', 0, 0],
  ['medicina', 'Medicina', 'int', 0, 0], ['ocultismo', 'Ocultismo', 'int', 0, 1],
  ['percepcao', 'Percepção', 'pre', 0, 0], ['pilotagem', 'Pilotagem', 'agi', 0, 1],
  ['pontaria', 'Pontaria', 'agi', 0, 0], ['profissao', 'Profissão', 'int', 0, 1],
  ['reflexos', 'Reflexos', 'agi', 0, 0], ['religiao', 'Religião', 'pre', 0, 1],
  ['sobrevivencia', 'Sobrevivência', 'int', 0, 0], ['tatica', 'Tática', 'int', 0, 1],
  ['tecnologia', 'Tecnologia', 'int', 0, 1], ['vontade', 'Vontade', 'pre', 0, 0],
].map(([id, nome, attr, carga, treinada]) => ({ id, nome, attr, carga: !!carga, treinada: !!treinada }));

const CLASSES = {
  Combatente: {
    pv: [20, 4], pe: [2, 2], san: [12, 3],
    pericias: [], prof: 'Armas simples, armas táticas e proteções leves',
    habilidades: [['NEX 05%', 'Ataque Especial', 'Ao fazer um ataque, você pode gastar 2 PE para ganhar +5 no teste de ataque ou na rolagem de dano. Conforme o NEX sobe, pode gastar +1 PE para cada +5 adicional (NEX 25%: 3 PE, +10; 55%: 4 PE, +15; 85%: 5 PE, +20), distribuindo cada +5 entre ataque e dano como quiser — em NEX 55%, por exemplo, 4 PE dão +5 no ataque e +10 no dano.']],
    texto: ['Treinado para lutar com todo tipo de arma, o combatente encara o Outro Lado de frente. Prefere abordagens diretas e costuma resolver o problema antes de fazer perguntas.', 'Mercenários, soldados, policiais, lutadores e caçadores se encaixam aqui. Combatentes conhecem técnicas especiais que os tornam peças centrais em qualquer missão de extermínio.', 'Além do próprio corpo, o combatente sabe liderar aliados no calor da batalha e cuidar do seu equipamento, sempre pronto para segurar a linha de frente.', 'PV: 20 + VIG (+4 + VIG por NEX). PE: 2 + PRE (+2 + PRE por NEX). Sanidade: 12 (+3 por NEX).', 'Perícias: Luta ou Pontaria, Fortitude ou Reflexos, mais 1 + INT à escolha.'],
    trilhas: ['Aniquilador', 'Comandante de Campo', 'Guerreiro', 'Operações Especiais', 'Tropa de Choque'],
  },
  Especialista: {
    pv: [16, 3], pe: [3, 3], san: [16, 4],
    pericias: [], prof: 'Armas simples e proteções leves',
    habilidades: [
      ['NEX 05%', 'Eclético', 'Ao fazer um teste de uma perícia, você pode gastar 2 PE para receber os benefícios de ser treinado nela.'],
      ['NEX 05%', 'Perito', 'Escolha duas perícias em que você é treinado (exceto Luta e Pontaria). Ao testar uma delas, pode gastar 2 PE para somar +1d6 ao resultado. Conforme o NEX sobe, pode gastar +1 PE para aumentar o dado: 3 PE por +1d8 (NEX 25%), 4 PE por +1d10 (NEX 55%) e 5 PE por +1d12 (NEX 85%).'],
    ],
    texto: ['O especialista confia mais na esperteza do que na força bruta. Usa conhecimento técnico, raciocínio rápido ou lábia para resolver mistérios e enfrentar o paranormal.', 'Cientistas, inventores, pesquisadores, hackers e técnicos de todo tipo são especialistas. Alguns preferem engenharia social e se tornam espiões; outros estudam combate como uma técnica a dominar.', 'O que une todos os especialistas é a capacidade de aprender e improvisar.', 'PV: 16 + VIG (+3 + VIG por NEX). PE: 3 + PRE (+3 + PRE por NEX). Sanidade: 16 (+4 por NEX).', 'Perícias: 7 + INT à escolha.'],
    trilhas: ['Atirador de Elite', 'Infiltrador', 'Médico de Campo', 'Negociador', 'Técnico'],
  },
  Ocultista: {
    pv: [12, 2], pe: [4, 4], san: [20, 5],
    pericias: ['ocultismo', 'vontade'], prof: 'Armas simples',
    habilidades: [['NEX 05%', 'Escolhido pelo Outro Lado', 'Marcado por uma experiência paranormal, você pode lançar rituais de 1º círculo; de 2º em NEX 25%, de 3º em NEX 55% e de 4º em NEX 85%. Começa com três rituais de 1º círculo e, a cada aumento de NEX, aprende um ritual de qualquer círculo que já possa lançar (esses não contam no limite de rituais conhecidos).']],
    texto: ['O Outro Lado é misterioso, perigoso e, de certa forma, fascinante. O ocultista estuda as entidades e os elementos para usar o próprio paranormal contra ele.', 'Ocultistas não são malignos por natureza: para a Ordem, o paranormal é uma força que pode servir a muitos propósitos, dependendo de quem a usa.', 'PV: 12 + VIG (+2 + VIG por NEX). PE: 4 + PRE (+4 + PRE por NEX). Sanidade: 20 (+5 por NEX).', 'Perícias: Ocultismo e Vontade, mais 3 + INT à escolha.'],
    trilhas: ['Conduíte', 'Flagelador', 'Graduado', 'Intuitivo', 'Lâmina Paranormal'],
  },
  Mundano: {
    pv: [8, 0], pe: [1, 0], san: [8, 0], pd: [4, 2], fixo: true, pericias: [], prof: 'Armas simples', texto: [], trilhas: [],
    habilidades: [['Nível 0', 'Empenho', 'Você pode não ter treinamento especial, mas compensa com dedicação e esforço. Quando fizer um teste de perícia, pode gastar 1 PE para receber +2 nesse teste.']],
  },
  Sobrevivente: {
    pv: [8, 2], pe: [2, 1], san: [8, 2], pd: [4, 2], fixo: true, pericias: [], prof: 'Armas simples', texto: [], trilhas: ['Durão', 'Esperto', 'Esotérico'],
    habilidades: [['Estágio 1', 'Empenho', 'Você pode não ter treinamento especial, mas compensa com dedicação e esforço. Quando fizer um teste de perícia, pode gastar 1 PE para receber +2 nesse teste.']],
  },
};

// ORIGENS fica em origens.js

const PATENTES = [
  { nome: 'Recruta', pp: 0, limite: [2, 0, 0, 0], credito: 'Baixo' },
  { nome: 'Operador', pp: 20, limite: [3, 1, 0, 0], credito: 'Médio' },
  { nome: 'Agente especial', pp: 50, limite: [3, 2, 1, 0], credito: 'Médio' },
  { nome: 'Oficial de operações', pp: 100, limite: [3, 3, 2, 1], credito: 'Alto' },
  { nome: 'Agente de elite', pp: 200, limite: [3, 3, 3, 2], credito: 'Ilimitado' },
];

const NEX_VALORES = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 99];
const ELEMENTOS = ['Conhecimento', 'Energia', 'Morte', 'Sangue', 'Medo'];
const ELEM_COR = { Conhecimento: '#e09a00', Energia: '#9b30ff', Morte: '#555', Sangue: '#b3161f', Medo: '#e8e8f0', Realidade: '#2fb8c9', Varia: '#777' };

function nexPasso(nex) { const n = Number(nex) || 0; return n >= 99 ? 20 : Math.max(1, Math.floor(n / 5)); }
function peTurno(nex) { return nexPasso(nex); }

// Calcula PV, PE e SAN máximos pela classe, NEX e atributos
// PD (Jogando sem Sanidade, Sobrevivendo ao Horror): iniciais + PRE, e a cada passo (+PRE nas classes de agente)
const PD_CLASSE = { Combatente: [6, 3], Especialista: [8, 4], Ocultista: [10, 5] };
// passo: 1 em NEX 5% (ou nível 1 / estágio 1), 2 em NEX 10% etc.
function passoDoAgente(a) {
  const cl = (a.config && a.config.classeCalc) || a.classeBase;
  if (cl === 'Sobrevivente') return Math.max(1, Number(a.estagio) || 1);
  if (cl === 'Mundano') return 1;
  if (a.config && a.config.sahNivel) return Math.max(1, Math.min(20, Number(a.nivel) || 1));
  return nexPasso(a.nex);
}
// Poderes e origens que somam PV / PE / SAN por NEX (o bônus acompanha o NEX)
// Agente com as 3 bolinhas de morrendo marcadas (vida zerada): fica em preto e branco em todo lugar
function agenteMorto(a) { return !!(a && a.pv && a.pv.a <= 0 && Array.isArray(a.morte) && a.morte.length >= 3 && a.morte.every(Boolean)); }

function bonusMaximos(a, passo) {
  const b = { pv: 0, pe: 0, san: 0, peTurno: 0, fontes: [] };
  if (!a) return b;
  const p = Math.max(0, passo || 0);
  const nomes = (a.habilidades || []).map(h => normal(h.nome || ''));
  const tem = t => nomes.some(n => n.includes(t));
  const orig = normal(a.origem || '');
  const soma = (k, v, nome) => { if (v) { b[k] += v; b.fontes.push(nome); } };
  if (tem('sangue de ferro')) soma('pv', 2 * p, 'Sangue de Ferro');
  if (tem('potencial aprimorado')) soma('pe', p, 'Potencial Aprimorado');
  // Vitalidade Sofrida (Arquivos Secretos 03): PV 24 + 6 por nível e Sanidade 11 + 2 por nível, no lugar de 20 + 4 e 12 + 3
  if (tem('vitalidade sofrida') && p) { soma('pv', 2 * p + 2, 'Vitalidade Sofrida'); b.san -= p; }
  if (tem('casca grossa')) soma('pv', p, 'Casca Grossa');
  if (tem('vitalidade reforcada')) soma('pv', p, 'Vitalidade Reforçada');
  if (tem('calejado') || orig.includes('desgarrado')) soma('pv', p, 'Calejado');
  if (tem('cicatrizes psicologicas') || orig.includes('vitima')) soma('san', p, 'Cicatrizes Psicológicas');
  // Treinado pela Hell Hunters (Arquivos Secretos 09): por 10% de NEX, mais o bônus inicial
  const dez = Math.floor((Number(a.nex) || 0) / 10);
  if (tem('resistencia do treinamento (pv)') || orig.includes('hell hunters (luta')) soma('pv', 2 + dez, 'Resistência do Treinamento');
  if (tem('resistencia do treinamento (pe)') || orig.includes('hell hunters (pontaria')) soma('pe', 1 + dez, 'Resistência do Treinamento');
  if (tem('dedicacao') || orig.includes('universitario')) {
    const nex = Number(a.nex) || 0; let impar = 0; for (let n = 15; n <= nex; n += 10) impar++;
    soma('pe', 1 + impar, 'Dedicação'); b.peTurno += 1;
  }
  return b;
}

function calcMaximos(classe, nex, attrs, passo) {
  const c = CLASSES[classe] || CLASSES.Mundano;
  const k = (passo || nexPasso(nex)) - 1, vig = +attrs.vig || 0, pre = +attrs.pre || 0;
  const pd = c.pd || PD_CLASSE[classe] || [4, 2];
  return {
    pv: c.pv[0] + vig + k * (c.pv[1] + (c.fixo ? 0 : vig)),
    pe: c.pe[0] + pre + k * (c.pe[1] + (c.fixo ? 0 : pre)),
    san: c.san[0] + k * c.san[1],
    det: pd[0] + pre + k * (pd[1] + (c.fixo ? 0 : pre)),
  };
}

// ===== Conteúdo dos cards de classe (etapa Classe da criação) =====
const TABELA_PADRAO = (c5, c25, c55, c85, extra40, extra75, poder) => [
  ['5%', c5], ['10%', 'Habilidade de trilha'], ['15%', poder], ['20%', 'Aumento de atributo'], ['25%', c25], ['30%', poder], ['35%', 'Grau de treinamento'],
  ['40%', (extra40 ? extra40 + ', h' : 'H') + 'abilidade de trilha'], ['45%', poder], ['50%', 'Aumento de atributo, versatilidade'], ['55%', c55], ['60%', poder],
  ['65%', 'Habilidade de trilha'], ['70%', 'Grau de treinamento'], ['75%', extra75 ? extra75 + ', ' + poder.toLowerCase() : poder], ['80%', 'Aumento de atributo'],
  ['85%', c85], ['90%', poder], ['95%', 'Aumento de atributo'], ['99%', 'Habilidade de trilha']];
const HAB_TRILHA_TXT = c => `Em NEX 10% você escolhe uma das trilhas de ${c} e recebe o primeiro poder dela. Você recebe um novo poder da trilha em NEX 40%, 65% e 99%.`;
const HAB_PODER_TXT = c => `Em NEX 15% você recebe um poder de ${c} à sua escolha, e outro em NEX 30% e a cada 15 pontos de NEX seguintes, como indicado na tabela.`;

const CLASSE_INFO = {
  Combatente: {
    curta: 'Treinado para lutar com todo tipo de arma, o combatente encara o perigo de frente e prefere resolver as coisas do jeito mais direto possível.',
    desc: ['Do mercenário que domina armas de fogo ao esgrimista de lâminas, os combatentes reúnem técnicas que os tornam peças centrais em qualquer missão de extermínio.', 'Além do próprio corpo, o combatente sabe conduzir os aliados no meio da luta e manter o equipamento em ordem, sempre pronto para segurar a linha de frente.'],
    famosos: 'Senhor Veríssimo, Joui Jouki, Gal, Antônio “Balu” Pontevedra, Tristan Monteiro e Ryder Staten.',
    pv: ['20+VIGOR', '4 PV (+Vig)'], pe: ['2+PRESENÇA', '2 PE (+Pre)'], san: ['12', '3 SAN'],
    pericias: 'Luta ou Pontaria (uma das duas) e Fortitude ou Reflexos (uma das duas), mais uma quantidade de perícias à sua escolha igual a 1 + Intelecto.',
    prof: 'Armas simples, táticas e proteções leves.',
    tabela: TABELA_PADRAO('Ataque especial (2 PE, +5)', 'Ataque especial (3 PE, +10)', 'Ataque especial (4 PE, +15)', 'Ataque especial (5 PE, +20)', '', '', 'Poder de combatente'),
    trilhas: {
      'Aniquilador': ['Especialista em abater alvos com rapidez; sua arma favorita recebe o mesmo cuidado que seus companheiros de equipe.', ['A Favorita', 'Técnica Secreta', 'Técnica Sublime', 'Máquina de Matar']],
      'Comandante de Campo': ['Treinado para coordenar a equipe em combate, tomando decisões rápidas e tirando o melhor de cada aliado.', ['Inspirar Confiança', 'Estrategista', 'Brecha na Guarda', 'Oficial Comandante']],
      'Guerreiro': ['Transformou o próprio corpo numa arma; seus golpes corpo a corpo batem tão forte quanto uma bala.', ['Técnica Letal', 'Revidar', 'Força Opressora', 'Potência Máxima']],
      'Operações Especiais': ['Age de forma calculada, antecipando o inimigo e se posicionando sempre no melhor lugar do campo de batalha.', ['Iniciativa Aprimorada', 'Ataque Extra', 'Surto de Adrenalina', 'Sempre Alerta']],
      'Tropa de Choque': ['Duro na queda: aguenta traumas físicos que derrubariam qualquer um e se coloca entre os aliados e o perigo.', ['Casca Grossa', 'Cai Dentro', 'Duro de Matar', 'Inquebrável']],
    },
  },
  Especialista: {
    curta: 'Confia mais na esperteza do que na força bruta: usa conhecimento técnico, raciocínio rápido ou lábia para desvendar mistérios e enfrentar o paranormal.',
    desc: ['Cientistas, inventores, pesquisadores, hackers e técnicos de todo tipo são especialistas. Alguns se dedicam à engenharia social e viram infiltradores; outros estudam combate como uma técnica, unindo conhecimento e habilidade.', 'O que une todos eles é a capacidade de aprender e improvisar, tirando o grupo das enrascadas mais variadas.'],
    famosos: 'Aaron, Arthur Cervero, Rubens Naluti, Elizabeth Webber, Samuel Norte, Chizue Akechi.',
    pv: ['16+VIGOR', '3 PV (+Vig)'], pe: ['3+PRESENÇA', '3 PE (+Pre)'], san: ['16', '4 SAN'],
    pericias: 'Uma quantidade de perícias à sua escolha igual a 7 + Intelecto.',
    prof: 'Armas simples e proteções leves.',
    tabela: TABELA_PADRAO('Eclético, perito (2 PE, +1d6)', 'Perito (3 PE, +1d8)', 'Perito (4 PE, +1d10)', 'Perito (5 PE, +1d12)', 'Engenhosidade (veterano)', 'Engenhosidade (expert)', 'Poder de especialista'),
    trilhas: {
      'Atirador de Elite': ['Neutraliza ameaças à distância e trata a arma como um instrumento de precisão.', ['Mira de Elite', 'Disparo Letal', 'Disparo Impactante', 'Atirar para Matar']],
      'Infiltrador': ['Perito em invadir lugares e derrubar alvos desprevenidos sem chamar atenção.', ['Ataque Furtivo', 'Gatuno', 'Assassinar', 'Sombra Fugaz']],
      'Médico de Campo': ['Faz primeiros socorros no meio do caos. Especial: exige treino em Medicina, e as habilidades precisam de um kit de medicina.', ['Paramédico', 'Equipe de Trauma', 'Resgate', 'Reanimação']],
      'Negociador': ['Diplomata habilidoso que convence, engana ou intimida para tirar o grupo de apuros.', ['Eloquência', 'Discurso Motivador', 'Eu Conheço um Cara', 'Truque de Mestre']],
      'Técnico': ['Cuida do equipamento do time, improvisa ferramentas e sabota os itens do inimigo.', ['Inventário Otimizado', 'Remendão', 'Improvisar', 'Preparado para Tudo']],
    },
  },
  Ocultista: {
    curta: 'Estuda o Outro Lado para dominar seus mistérios e usá-los contra ele mesmo. Além de conhecer o oculto, tem talento para se conectar com os elementos paranormais.',
    desc: ['Ocultistas não são malignos por natureza: para a Ordem, o paranormal é uma força que pode servir a muitos propósitos, dependendo da intenção de quem a usa.', 'Eles aplicam seu conhecimento e seus rituais para investigar e combater o paranormal, principalmente quando munição comum não resolve.'],
    famosos: 'Agatha Volkomenn, Dante, Arnaldo Fritz, Marc Menet, Kian.',
    pv: ['12+VIGOR', '2 PV (+Vig)'], pe: ['4+PRESENÇA', '4 PE (+Pre)'], san: ['20', '5 SAN'],
    pericias: 'Ocultismo e Vontade, mais uma quantidade de perícias à sua escolha igual a 3 + Intelecto.',
    prof: 'Armas simples.',
    tabela: TABELA_PADRAO('Escolhido pelo Outro Lado (1º círculo)', 'Escolhido pelo Outro Lado (2º círculo)', 'Escolhido pelo Outro Lado (3º círculo)', 'Escolhido pelo Outro Lado (4º círculo)', '', '', 'Poder de ocultista'),
    trilhas: {
      'Conduíte': ['Domina a conjuração e amplia o alcance e a velocidade dos rituais, chegando a interferir nos rituais de outros.', ['Ampliar Ritual', 'Acelerar Ritual', 'Anular Ritual', 'Canalizar o Medo']],
      'Flagelador': ['Transforma a dor — a própria e, depois, a dos inimigos — em combustível para os rituais.', ['Poder do Flagelo', 'Abraçar a Dor', 'Absorver Agonia', 'Medo Tangível']],
      'Graduado': ['Conjurador versátil que conhece mais rituais que os outros e os torna mais difíceis de resistir.', ['Saber Ampliado', 'Grimório Ritualístico', 'Rituais Eficientes', 'Conhecendo o Medo']],
      'Intuitivo': ['Preparou a mente para resistir ao Outro Lado e expandir os limites das próprias capacidades paranormais.', ['Mente Sã', 'Presença Poderosa', 'Inabalável', 'Presença do Medo']],
      'Lâmina Paranormal': ['Usa o paranormal como arma, misturando conjuração e combate — corpo a corpo ou à distância.', ['Lâmina Maldita', 'Gladiador Paranormal', 'Conjuração Marcial', 'Lâmina do Medo']],
    },
  },
};

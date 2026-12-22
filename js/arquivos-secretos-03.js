// ===== Arquivos Secretos 03 (Hexatombe, parte 2: Psikolera, Couraças e Pássaros) =====
// Conteúdo de jogo do pacote, já com as correções da versão 1.1: poderes de classe, gerais, paranormais e de Sacrifício,
// a trilha Performático (geral), armas, itens e a armadura dos Couraças. As fichas das pessoas e as pessoas como aliadas
// ficaram de fora, a pedido (o pacote não traz origens, rituais nem criaturas).
// As regras (paixão, veículos, animais, criação de ameaças, Hexatombe) ficam em js/mecanicas.js.
// Textos escritos com palavras próprias; custos, dados, DTs, pré-requisitos e condições conforme o livro.
const AS3 = 'Arquivos Secretos 03';

window.LIVROS_EXTRA = window.LIVROS_EXTRA || [];
LIVROS_EXTRA.push({ nome: AS3, cls: 'fas3', img: 'img/livros/arquivos-secretos-03.jpg', nota: 'Arquivos Secretos 03 (Hexatombe, parte 2): pacote de conteúdo oficial de Ordem Paranormal, descrito com palavras próprias.' });

(function () {
  const add = (grupo, sub, nome, desc) => HABILIDADES.push({ grupo, sub, nome, desc, fonte: AS3 });

  // ---------- Poderes de classe ----------
  [
    ['Guardião da Tropa', 'Você protege todo mundo e se sente bem com isso. Quando um aliado adjacente for o único alvo de um ataque ou habilidade, você pode gastar uma reação e 2 PE para sofrer no lugar dele. Se o ataque não vencer sua Defesa, ou se a habilidade não afetar você por completo (ao passar no teste de resistência, por exemplo), você recupera 1 de Sanidade. Pode ser pego de novo para aumentar o alcance de adjacente para curto. Pré-requisitos: Ataque Especial e Casca Grossa.'],
    ['Vitalidade Sofrida', 'Apanhar deixou você mais resistente, mas levou parte da sua sanidade. Seus PV iniciais mudam para 24 + Vigor e os PV por nível para 6 (+Vig); sua Sanidade inicial muda para 11 e a Sanidade por nível para 2. Vale para os níveis que você já tem e para os próximos. O site já ajusta os máximos sozinho. Pré-requisito: Ataque Especial.'],
  ].forEach(([n, d]) => add('Combatente', 'Poderes de Combatente', n, d));
  [
    ['Flagelo Bem Aproveitado', 'Você não desperdiça uma gota. A taxa da habilidade Poder do Flagelo muda para 1 PV por PE pago. Pré-requisitos: Escolhido pelo Outro Lado e Recuperação Flagelante.'],
    ['Recuperação Flagelante', 'Quanto mais você se recupera, mais pode sofrer. Uma vez entre um interlúdio e outro, você pode recuperar os PV gastos com Poder do Flagelo por outros meios além do descanso. Pode ser pego de novo para ganhar mais um uso, até 3 entre interlúdios. Pré-requisitos: Escolhido pelo Outro Lado e Poder do Flagelo.'],
  ].forEach(([n, d]) => add('Ocultista', 'Poderes de Ocultista', n, d));

  // ---------- Poderes gerais ----------
  [
    ['Ambidestria', 'Empunhando duas armas, sendo pelo menos uma leve, você pode fazer dois ataques ao agredir, um com cada, mas sofre –1d20 em todos os ataques até o seu próximo turno. Se já tiver Combater com Duas Armas, em vez disso não sofre a penalidade dele e pode empunhar duas armas de uma mão. Pré-requisitos: For 2 ou Agi 2, e treinado em Luta.'],
    ['Entrada Triunfal', 'Você sabe chegar chegando. Uma vez por sessão, ao entrar num ambiente, anuncie sua chegada em voz alta para todos ouvirem e receba +2d20 no primeiro teste que fizer ali, menos em Furtividade. Se preferir, passe o bônus, como reação, para o primeiro teste de um aliado em alcance longo no mesmo ambiente. Pré-requisito: Pre 2.'],
    ['Papinho Sedutor', 'Você tem lábia. Ao fazer um teste baseado em Presença para seduzir alguém, você pode gastar 1 PE para receber +5. Se passar, o alvo fica apaixonado por você (condição em Mecânicas → Regras Opcionais). Enquanto isso durar, ele pode virar um problema, a critério do mestre: ficar obcecado, aparecer nas piores horas etc. Pré-requisito: Pre 2.'],
  ].forEach(([n, d]) => add('Poderes Gerais', 'Poderes Gerais', n, d));

  // ---------- Poderes paranormais ----------
  add('Poderes Paranormais', 'Conhecimento', 'Conhecimento de Direção Precognitiva', 'Um sexto sentido aponta para onde você precisa ir, mesmo sem saber onde fica. Você recebe +5 em Percepção ou Sobrevivência para se localizar ou se orientar até um lugar, mesmo que nunca o tenha visto. Afinidade: o bônus muda para +10.');
  add('Poderes Paranormais', 'Energia', 'Instrumento Elétrico de Combate', 'Você transforma um instrumento musical numa versão elétrica de batalha. Antes da próxima missão ou no próximo interlúdio, o que vier primeiro, escolha um instrumento que saiba tocar e esteja com você: ele vira para sempre uma arma amaldiçoada de Energia, que só você sabe usar. Ela ataca 1 alvo em alcance curto com ondas sonoras, usa Artes no teste de ataque e soma Presença ao dano: 2d8 de Energia, crítico 20/x2, duas mãos, categoria II, 2 espaços (está pronta nos Itens Amaldiçoados deste livro). Se quebrar, você pode usar o poder em outro instrumento; se você morrer, ela quebra. Para efeitos que melhoram armas, Luta ou Pontaria, combine com o mestre o que funciona. Afinidade: você atinge todos os alvos que quiser em alcance curto.');

  // Poderes de Sacrifício: cada sacrifício do Hexatombe recebe o do seu estigma
  add('Poderes Paranormais', 'Sacrifício', 'Sobre os poderes de Sacrifício', 'Quem vira um sacrifício do Hexatombe recebe o poder ligado ao seu estigma. Para ser digno disso, a pessoa precisa ter carregado o Trono (ter sido portadora do Diabo) em algum momento da vida. Querer ou não participar não faz diferença: na hora certa, o ritual a puxa e a coloca numa equipe.');
  [
    ['Arrogância Diabólica', 'Com uma ação padrão e 3 PE, você convence uma pessoa em alcance médio de que ela pode tudo. Ela testa Vontade (DT Pre –5). Falhando, faz algo extremamente imprudente no próximo turno, como atacar alguém bem mais forte, só para provar que consegue. Passando, ainda fica insegura e sofre 2d6 de dano mental que não pode ser evitado, reduzido nem resistido. Pré-requisito: ser o sacrifício do Orgulho.'],
    ['Causar Culpa', 'Com uma ação padrão e 3 PE, você desperta uma culpa terrível numa pessoa em alcance curto até o fim da cena (Vontade DT Pre +5 evita). Falhando, ela revive as piores coisas que já fez e fica indefesa. Pode repetir o teste no início de cada turno para se libertar. Pré-requisito: ser o sacrifício da Culpa.'],
    ['Despertar Obsessão', 'Com uma ação padrão e 3 PE, você encara uma pessoa em alcance curto, que escolhe como reagir. Se desviar o olhar, fica desprevenida contra os seus ataques e os dos seus aliados por 1 rodada. Se encarar de volta, testa Vontade (DT Pre +5). Passando, nada acontece. Falhando, por 1 rodada gasta todas as ações para se aproximar e adorar você; se não quiser, faz um ataque contra si mesma, e o efeito termina. Pré-requisito: ser o sacrifício da Obsessão.'],
    ['Estimular Hedonismo', 'Com uma ação padrão e 3 PE, você toma uma pessoa em alcance curto por uma onda de prazer (Vontade DT Pre +5 evita). Falhando, os alertas do corpo, como dor e reflexo de perigo, só transmitem euforia: por 1 rodada, ela fica indefesa e só faz ações que tragam prazer fácil e imediato, a critério do mestre. Pré-requisito: ser o sacrifício do Prazer.'],
    ['Fruto da Ambição', 'Escolha um poder ou ritual que você conheça. Além do efeito normal, usá-lo ativa a sua forma suprema, com as regras das máscaras (Mecânicas → Regras Opcionais), como se estivesse vestindo a sua. Se já tiver uma máscara, em vez disso você recebe um ritual de Sangue de 4º círculo à sua escolha, que pode conjurar gastando PE normalmente. Pré-requisito: ser o sacrifício do Desejo.'],
    ['Ódio Suprimido', 'Com uma ação completa e 3 PE, você explode de raiva para cima de quem estiver perto. Todos em alcance curto testam Fortitude e Reflexos (DT Pre +5). Quem falhar em Fortitude apanha: fica caído e sofre seu dano corpo a corpo. Quem falhar em Reflexos é atingido por algo que você atirou e sofre seu dano à distância (é preciso ter uma arma à distância na mão ou, pelo menos, pedras: 1d4 de impacto). Depois, você desaba chorando e fica exausto até o fim da cena. Pré-requisito: ser o sacrifício do Rancor.'],
  ].forEach(([n, d]) => add('Poderes Paranormais', 'Sacrifício', n, d));

  // ---------- Trilha geral: Performático (as três classes podem escolher) ----------
  const PERF = [
    ['Ensaio', 'A prática leva à perfeição. Você ganha uma nova ação de interlúdio, ensaiar combate: até o começo do próximo interlúdio, seus ataques recebem +1 na margem de ameaça. O bônus sobe para +2 em NEX 40%, +3 em NEX 65% e +4 em NEX 99%. Só dá para ensaiar uma vez por cena. Outros personagens podem gastar uma ação de interlúdio para ensaiar com você e receber o mesmo bônus pela mesma duração.'],
    ['Frase de Efeito', 'Você tem uma frase perfeita para os grandes momentos. Quando você ou um aliado em alcance curto fizer um acerto crítico, você pode gastar 2 PE para soltar a frase e aumentar o multiplicador do ataque: +2 se ele for menor que a sua Presença, ou +1 se for igual ou maior.'],
    ['Mosh Pit', 'Quanto mais pesada a música, mais violento o clima. Quando você flanqueia um alvo, você e todos os aliados que também o flanqueiam ou estão adjacentes a ele causam +1d6 de dano contra ele para cada um que o cerca, até +5d6. Exemplo: você e um aliado flanqueando, com mais dois aliados adjacentes, dão +4d6 para todos.'],
    ['Ritmo Contagiante', 'Sua equipe já sabe a coreografia de cor. No início de uma cena de combate, você e todos os aliados em alcance médio recebem +5 na Defesa até o fim do combate. Cada acerto crítico seu aumenta esse bônus em +1, até +10.'],
  ];
  ['Combatente', 'Especialista', 'Ocultista'].forEach(cl => {
    const nome = cl + ' Performático (AS)';
    if (typeof CLASSE_INFO !== 'undefined' && CLASSE_INFO[cl]) CLASSE_INFO[cl].trilhas[nome] = [
      'Você gosta de glamour, ritmo e de lutar em sintonia com a sua trupe. Para você, um combate é um espetáculo violento e coletivo, que merece plateia. Esta é uma trilha geral: qualquer uma das três classes pode escolhê-la, e só o nome muda.', PERF.map(p => p[0])];
    ['NEX 10%', 'NEX 40%', 'NEX 65%', 'NEX 99%'].forEach((nx, i) => add(cl, nome, `${nx} - ${PERF[i][0]}`, PERF[i][1]));
  });

  // ---------- Itens ----------
  ARMAS.push({ tipoItem: 'arma', fonte: AS3, nome: 'Garra do Harpia', proficiencia: 'Armas Táticas', tipo: 'Corpo a Corpo', empunhadura: 'Duas Mãos', dano: '2d8', critico: 19, mult: 2, tipoDano: 'Corte', alcance: 'Curto', categoria: 'II', espacos: 2, municao: '',
    desc: 'Um rastelo transformado em arma, enfeitado com penas escuras e penduricalhos. Arma ágil; pode ser arremessada em alcance curto. Ao causar dano, você pode gastar 2 PE para tentar agarrar o alvo como ação livre, sem precisar soltar a arma. Pode ser usada com Combater com Duas Armas (e poderes parecidos) para ataques adicionais, como se fosse uma arma de uma mão e uma leve. Item único: só um agente pode tê-lo.' });
  PROTECOES.push({ tipoItem: 'protecao', fonte: AS3, nome: 'Armadura dos Couraças', elemento: 'Sangue', defesa: 10, categoria: 'III', espacos: 0,
    desc: 'Também chamada de Armadura de Guevara. Tem partes vivas, que abrem e fecham como o usuário quer, e conta como proteção pesada amaldiçoada de Sangue.<br><b>Defesa:</b> +10, mais +1 por semana de uso, até +20 (aumente no Editar).<br><b>Uso:</b> ela se move sozinha, então não pesa, não dá penalidades, não atrapalha conjurações e dispensa proficiência.<br><b>Você recebe:</b> resistência a balístico, impacto e perfuração 5 e a Sangue 10, mas fica vulnerável a Morte.<br><b>Ao tocar:</b> Vontade (role 6d6 para a DT). Falhando, a pessoa é forçada a vesti-la.<br><b>Vestida:</b> Fortitude (DT 6d6). Falhando, o Sangue pode controlar a pessoa quando quiser; passando, ela fica imune a isso.<br><b>Tirar</b> é quase impossível; um dos jeitos é sofrer dano de Morte até 0 PV e ser arrancado de dentro. Todos esses testes se repetem a cada semana ou no começo de uma missão, o que vier primeiro.' });
  [
    ['Bloody Mary Batizada', 'II', 1, 'Uma versão especial da bebida. Ao beber, você se livra de uma condição mental ou de medo, mas sofre 2d4 de dano mental.'],
    ['Paçoca', '0', 0.5, 'O doce de amendoim das festas juninas. Conta como um prato rápido (OPRPG, p. 93). Em ocasiões especiais, a critério do mestre, uma vez por dia, quem comer recupera 1d8+1 PV, PE e Sanidade.'],
    ['Crânio Dominador', 'III', 1, 'Item paranormal. O crânio de alguém que viveu submisso, ainda preso às correntes. Empunhando-o, gaste uma ação padrão e 2 PE para que correntes envolvam até dois alvos em alcance curto, que ficam paralisados (Reflexos DT Pre evita). Só se soltam quebrando a corrente (Defesa 10, RD 10, 20 PV). Depois, o crânio fica 24 horas sem funcionar, e as correntes somem quando ele volta.'],
    ['Gaiola do Corvo', 'III', 2, 'Item paranormal. Gaiola de ossos com uma nuvem de cinzas inquieta dentro. Empunhando-a, gaste uma ação padrão para colocá-la no chão e abrir: o solo num raio de 18m vira Lodo e terreno difícil. No começo de cada rodada, quem estiver no Lodo sofre 3d10 de dano de Morte (Fortitude DT Vig reduz à metade). Quem ficar morrendo ali vira cinzas e é levado para dentro da gaiola para sempre; aí ela se fecha e o efeito acaba. Também dá para fechá-la com uma ação padrão.'],
  ].forEach(g => GERAIS.push({ tipoItem: 'geral', fonte: AS3, nome: g[0], categoria: g[1], espacos: g[2], desc: g[3] }));

  const DUPLA = ' Com as duas armas nas mãos, uma ação padrão faz dois ataques, um com cada. Quando um aliado em alcance curto for alvo de um ataque, você pode gastar 2 PE, como reação, para virar o alvo; se o atacante estiver corpo a corpo, pode gastar mais 2 PE para atacá-lo com a maça. Com Combater com Duas Armas ou Ambidestria, esses custos caem para 1 PE.';
  [
    ['Camiseta Psikolera', 'Sangue', 'II', 1, 'Vestimenta. Uma camiseta de banda manchada de sangue de vários mosh pits. Enquanto você estiver machucado, todas as suas rolagens de dano causam +2d8 de Sangue.'],
    ['Dupla Obsessiva: Maça', 'Sangue', 'III', 2, 'Metade de uma dupla de armas enferrujadas que não vivem longe uma da outra. Arma tática, corpo a corpo e de uma mão: 2d4 de perfuração mais 1d6 de Sangue (também multiplicado no crítico), crítico 20/x3. A categoria e os espaços desta entrada já valem pela dupla: adicione também o Florete.' + DUPLA],
    ['Dupla Obsessiva: Florete', 'Sangue', '0', 0, 'A outra metade da dupla. Arma tática, ágil, corpo a corpo e de uma mão: 1d6 de perfuração mais 2d4 de Sangue (também multiplicado no crítico), crítico 18/x2. É um item só com a Maça (categoria III, 2 espaços), por isso aqui aparece como 0.' + DUPLA],
    ['Instrumento Elétrico de Combate', 'Energia', 'II', 2, 'O instrumento criado pelo poder paranormal de mesmo nome; troque o nome pelo do seu (guitarra, violino, teclado etc.). Arma tática de duas mãos que só o dono sabe usar. Ataca 1 alvo em alcance curto com ondas sonoras: teste de Artes, 2d8 de Energia + Presença, crítico 20/x2. Com afinidade, atinge todos os alvos que quiser em alcance curto.'],
  ].forEach(a => AMALDICOADOS.push({ tipoItem: 'amaldicoado', fonte: AS3, nome: a[0], elemento: a[1], categoria: a[2], espacos: a[3], desc: a[4] }));
  if (typeof ARMAS_AMALDICOADAS !== 'undefined') {
    const cc = { proficiencia: 'Armas Táticas', tipo: 'Corpo a Corpo', empunhadura: 'Uma Mão', tipoDano: 'Perfuração', alcance: '' };
    Object.assign(ARMAS_AMALDICOADAS, {
      'Dupla Obsessiva: Maça': Object.assign({}, cc, { dano: '2d4', critico: 20, mult: 3, extras: [{ dano: '1d6', tipo: 'Sangue', mult: true }] }),
      'Dupla Obsessiva: Florete': Object.assign({}, cc, { dano: '1d6', critico: 18, mult: 2, extras: [{ dano: '2d4', tipo: 'Sangue', mult: true }] }),
      'Instrumento Elétrico de Combate': { proficiencia: 'Armas Táticas', tipo: 'Arma de Disparo', empunhadura: 'Duas Mãos', dano: '2d8', critico: 20, mult: 2, tipoDano: 'Energia', alcance: 'Curto', municao: '', periciaAtk: 'artes', attrDanoItem: 'pre' },
    });
    AMALDICOADOS.forEach(aplicarArmaAmaldicoada);
  }
})();

// ===== Habilidades, poderes de classe, trilhas e poderes paranormais =====
// Texto reescrito com palavras próprias a partir do livro de regras; toda a mecânica está preservada.
// +1d20 / -1d20 = um dado a mais / a menos no teste.
const HABILIDADES = [];
(function () {
  const add = (grupo, sub, nome, desc) => HABILIDADES.push({ grupo, sub, nome, desc });
  const comuns = {
    'Transcender': 'Você escolhe um poder paranormal e passa a tê-lo, mas, neste aumento de NEX, não ganha Sanidade. Pode ser escolhido várias vezes.',
    'Treinamento em Perícia': 'Escolha duas perícias e torne-se treinado nelas. A partir de NEX 35%, pode escolher perícias em que já é treinado para virar veterano; a partir de NEX 70%, perícias em que já é veterano para virar expert. Pode ser escolhido várias vezes.',
  };
  const artista = 'Seus ataques desarmados passam a causar 1d6 pontos de dano, podem causar dano letal e contam como armas ágeis. O dano sobe para 1d8 em NEX 35% e para 1d10 em NEX 70%.';

  // ---------- Poderes de Combatente ----------
  [['Armamento Pesado', 'Você ganha proficiência com armas pesadas. Pré-requisito: For 2.'],
   ['Artista Marcial', artista],
   ['Ataque de Oportunidade', 'Quando um ser sai por vontade própria de um espaço adjacente ao seu, você pode gastar uma reação e 1 PE para fazer um ataque corpo a corpo contra ele.'],
   ['Combater com Duas Armas', 'Empunhando duas armas, sendo ao menos uma leve, ao usar a ação agredir você pode atacar uma vez com cada arma. Em troca, sofre –1d20 em todos os testes de ataque até o seu próximo turno. Pré-requisitos: Agi 3, treinado em Luta ou Pontaria.'],
   ['Combate Defensivo', 'Ao usar a ação agredir, você pode lutar na defensiva: até o seu próximo turno, sofre –1d20 em todos os testes de ataque, mas ganha +5 na Defesa. Pré-requisito: Int 2.'],
   ['Golpe Demolidor', 'Ao usar a manobra quebrar ou atacar um objeto, você pode gastar 1 PE para causar dois dados extras de dano, do mesmo tipo dos dados da sua arma. Pré-requisitos: For 2, treinado em Luta.'],
   ['Golpe Pesado', 'Enquanto você empunha uma arma corpo a corpo, o dano dela ganha mais um dado do mesmo tipo.'],
   ['Incansável', 'Uma vez por cena, você pode gastar 2 PE para fazer uma ação de investigação a mais, mas o teste dela precisa usar Força ou Agilidade como atributo-base.'],
   ['Presteza Atlética', 'Ao fazer um teste para facilitar a investigação, você pode gastar 1 PE para trocar o atributo-base da perícia por Força ou Agilidade. Se passar, o próximo aliado que aproveitar seu bônus também ganha +1d20 no teste.'],
   ['Proteção Pesada', 'Você ganha proficiência com proteções pesadas. Pré-requisito: NEX 30%.'],
   ['Reflexos Defensivos', 'Você ganha +2 na Defesa e nos testes de resistência. Pré-requisito: Agi 2.'],
   ['Saque Rápido', 'Sacar ou guardar itens vira uma ação livre para você (em vez de ação de movimento). Se o grupo usar a regra opcional de contagem de munição, uma vez por rodada você também pode recarregar uma arma de disparo como ação livre. Pré-requisito: treinado em Iniciativa.'],
   ['Segurar o Gatilho', 'Sempre que acertar um ataque com arma de fogo, você pode atacar de novo o mesmo alvo com a mesma arma, pagando 2 PE para cada ataque já feito no turno: o primeiro ataque extra custa 2 PE; se acertar, o segundo custa mais 4 PE, e assim por diante, até errar ou chegar ao seu limite de PE por rodada. Pré-requisito: NEX 60%.'],
   ['Sentido Tático', 'Gastando uma ação de movimento e 2 PE para analisar o ambiente, você soma seu Intelecto na Defesa e nos testes de resistência até o fim da cena. Pré-requisitos: Int 2, treinado em Percepção e Tática.'],
   ['Tanque de Guerra', 'Usando uma proteção pesada, a Defesa e a resistência a dano que ela dá aumentam em +2. Pré-requisito: Proteção Pesada.'],
   ['Tiro Certeiro', 'Usando uma arma de disparo, você soma sua Agilidade nas rolagens de dano e ignora a penalidade por atirar em alvos envolvidos em corpo a corpo, mesmo sem usar a ação mirar. Pré-requisito: treinado em Pontaria.'],
   ['Tiro de Cobertura', 'Gaste uma ação padrão e 1 PE para disparar uma arma de fogo na direção de um ser dentro do alcance dela e obrigá-lo a se abrigar. Faça Pontaria contra a Vontade do alvo; se vencer, até o início do seu próximo turno ele não pode sair do lugar e sofre –5 em testes de ataque. Se o alvo estiver num lugar muito perigoso (uma casa em chamas, um barco afundando), o mestre pode dar +5 no teste de Vontade dele. É um efeito de medo.'],
   ['Transcender', comuns.Transcender], ['Treinamento em Perícia', comuns['Treinamento em Perícia']],
  ].forEach(([n, d]) => add('Combatente', 'Poderes de Combatente', n, d));

  // ---------- Poderes de Especialista ----------
  [['Artista Marcial', artista],
   ['Balística Avançada', 'Você ganha proficiência com armas táticas de fogo e +2 nas rolagens de dano com armas de fogo.'],
   ['Conhecimento Aplicado', 'Num teste de perícia (exceto Luta e Pontaria), você pode gastar 2 PE para usar Intelecto como atributo-base. Pré-requisito: Int 2.'],
   ['Engenhosidade', 'Habilidade de classe. Em NEX 40%, ao usar Eclético, você pode gastar +2 PE para ter os benefícios de ser veterano na perícia. Em NEX 75%, pode gastar +4 PE para ter os benefícios de ser expert.'],
   ['Hacker', 'Você ganha +5 em Tecnologia para invadir sistemas, e hackear qualquer sistema passa a levar só uma ação completa. Pré-requisito: treinado em Tecnologia.'],
   ['Mãos Rápidas', 'Ao fazer um teste de Crime, você pode pagar 1 PE para fazê-lo como ação livre. Pré-requisitos: Agi 3, treinado em Crime.'],
   ['Mochila de Utilidades', 'Escolha um item (que não seja arma): ele conta como uma categoria abaixo e ocupa 1 espaço a menos.'],
   ['Movimento Tático', 'Gastando 1 PE, você ignora até o fim do turno a penalidade de deslocamento por terreno difícil e por escalar. Pré-requisito: treinado em Atletismo.'],
   ['Na Trilha Certa', 'Sempre que passar num teste para procurar pistas, você pode gastar 1 PE para ganhar +1d20 no próximo teste. Custos e bônus se acumulam: se passar de novo, pode pagar 2 PE para ter +2d20 no seguinte, e assim por diante.'],
   ['Nerd', 'Uma vez por cena, gaste 2 PE e faça um teste de Atualidades (DT 20). Se passar, você lembra de uma informação útil para a cena — numa investigação, uma dica para uma pista; num combate, uma fraqueza do inimigo, etc. A origem pode ser qualquer coisa, de um livro antigo a um episódio da sua série favorita.'],
   ['Ninja Urbano', 'Você ganha proficiência com armas táticas corpo a corpo e de disparo (não as de fogo) e +2 nas rolagens de dano com armas corpo a corpo e de disparo.'],
   ['Pensamento Ágil', 'Uma vez por rodada, numa cena de investigação, você pode gastar 2 PE para fazer uma ação de procurar pistas a mais.'],
   ['Perito em Explosivos', 'Você soma seu Intelecto à DT para resistir aos seus explosivos e pode deixar de fora da explosão um número de alvos igual ao seu Intelecto.'],
   ['Primeira Impressão', 'Você ganha +2d20 no primeiro teste de Diplomacia, Enganação, Intimidação ou Intuição que fizer em cada cena.'],
   ['Transcender', comuns.Transcender], ['Treinamento em Perícia', comuns['Treinamento em Perícia']],
  ].forEach(([n, d]) => add('Especialista', 'Poderes de Especialista', n, d));

  // ---------- Poderes de Ocultista ----------
  [['Camuflar Ocultismo', 'Com uma ação livre, você torna invisíveis para os outros (mas não para você) símbolos e sigilos desenhados ou gravados em objetos ou na sua pele. Além disso, ao lançar um ritual, pode gastar +2 PE para conjurá-lo sem componentes e sem gestos — só com concentração, o que permite conjurar até com as mãos presas. Os outros só percebem que você conjurou se passarem num teste de Ocultismo (DT 25).'],
   ['Criar Selo', 'Você sabe fabricar selos paranormais dos rituais que conhece. Cada selo custa uma ação de interlúdio e PE iguais ao custo de conjurar o ritual. O máximo de selos que você pode ter ao mesmo tempo é igual à sua Presença.'],
   ['Envolto em Mistério', 'Seu jeito sinistro permite manipular e assustar gente ignorante ou supersticiosa (o mestre decide quem se encaixa e o que é possível). Como regra geral, você ganha +5 em Enganação e Intimidação contra pessoas não treinadas em Ocultismo.'],
   ['Especialista em Elemento', 'Escolha um elemento. A DT para resistir aos seus rituais desse elemento aumenta em +2.'],
   ['Ferramentas Paranormais', 'A categoria de um item paranormal à sua escolha diminui em I, e você ativa itens paranormais sem pagar o custo em PE deles.'],
   ['Fluxo de Poder', 'Você pode manter dois efeitos sustentados de rituais ao mesmo tempo usando uma única ação livre, pagando o custo de cada um separadamente. Pré-requisito: NEX 60%.'],
   ['Guiado pelo Paranormal', 'Uma vez por cena, você pode gastar 2 PE para fazer uma ação de investigação a mais.'],
   ['Identificação Paranormal', 'Você ganha +10 em testes de Ocultismo para identificar criaturas, objetos ou rituais.'],
   ['Improvisar Componentes', 'Uma vez por cena, gaste uma ação completa e faça Investigação (DT 15). Se passar, você encontra objetos que servem como componentes ritualísticos de um elemento à sua escolha. O mestre decide se a cena permite usar este poder.'],
   ['Intuição Paranormal', 'Sempre que usar a ação facilitar investigação, você soma seu Intelecto ou sua Presença (à sua escolha) ao teste.'],
   ['Mestre em Elemento', 'Escolha um elemento. Lançar rituais desse elemento custa –1 PE. Pré-requisitos: Especialista em Elemento no mesmo elemento, NEX 45%.'],
   ['Ritual Potente', 'Você soma seu Intelecto nas rolagens de dano e nos efeitos de cura dos seus rituais. Pré-requisito: Int 2.'],
   ['Ritual Predileto', 'Escolha um ritual que você conhece: ele custa –1 PE. A redução se acumula com outras fontes.'],
   ['Tatuagem Ritualística', 'Símbolos marcados na sua pele reduzem em –1 PE o custo dos rituais de alcance pessoal que têm você como alvo.'],
   ['Transcender', comuns.Transcender], ['Treinamento em Perícia', comuns['Treinamento em Perícia']],
  ].forEach(([n, d]) => add('Ocultista', 'Poderes de Ocultista', n, d));

  // ---------- Trilhas ----------
  const TR = {
    Combatente: {
      'Aniquilador': [
        ['A Favorita', 'Escolha uma arma (por exemplo, katana ou fuzil de assalto) para ser sua favorita. A categoria dela é reduzida em I.'],
        ['Técnica Secreta', 'A categoria da arma favorita passa a ser reduzida em II. Ao atacar com ela, você pode gastar 2 PE para aplicar um dos efeitos abaixo como parte do ataque, e +2 PE para cada efeito adicional. Amplo: o ataque atinge também um alvo extra dentro do alcance e adjacente ao original (o mesmo teste de ataque vale para os dois). Destruidor: o multiplicador de crítico da arma aumenta em +1.'],
        ['Técnica Sublime', 'Novos efeitos para a Técnica Secreta. Letal: a margem de ameaça aumenta em +2; escolhendo este efeito duas vezes, o aumento é de +5. Perfurante: ignora até 5 pontos de resistência a dano de qualquer tipo do alvo.'],
        ['Máquina de Matar', 'A categoria da arma favorita passa a ser reduzida em III, ela ganha +2 na margem de ameaça e seu dano ganha mais um dado do mesmo tipo.']],
      'Comandante de Campo': [
        ['Inspirar Confiança', 'Com uma reação e 2 PE, você faz um aliado em alcance curto rolar de novo um teste que acabou de fazer.'],
        ['Estrategista', 'Gaste uma ação padrão e 1 PE por aliado em alcance curto que quiser orientar (no máximo um número de aliados igual ao seu Intelecto). No próximo turno deles, cada um ganha uma ação de movimento extra.'],
        ['Brecha na Guarda', 'Uma vez por rodada, quando um aliado causa dano a um inimigo que esteja no seu alcance curto, você pode gastar uma reação e 2 PE para que você ou outro aliado em alcance curto faça um ataque extra contra esse inimigo. Além disso, Inspirar Confiança e Estrategista passam a ter alcance médio.'],
        ['Oficial Comandante', 'Com uma ação padrão e 5 PE, cada aliado que você consiga ver em alcance médio ganha uma ação padrão extra no próximo turno dele.']],
      'Guerreiro': [
        ['Técnica Letal', 'Todos os seus ataques corpo a corpo ganham +2 na margem de ameaça.'],
        ['Revidar', 'Sempre que bloquear um ataque, você pode gastar uma reação e 2 PE para fazer um ataque corpo a corpo contra quem o atacou.'],
        ['Força Opressora', 'Ao acertar um ataque corpo a corpo, você pode gastar 1 PE para fazer, como ação livre, a manobra derrubar ou empurrar contra o alvo. Empurrando, você ganha +5 no teste para cada 10 pontos de dano que causou. Derrubando e vencendo o teste oposto, pode gastar mais 1 PE para fazer um ataque extra contra o alvo caído.'],
        ['Potência Máxima', 'Ao usar o Ataque Especial com armas corpo a corpo, todos os bônus numéricos dobram. Exemplo: pagando 5 PE por +5 no ataque e +15 no dano, você recebe +10 no ataque e +30 no dano.']],
      'Operações Especiais': [
        ['Iniciativa Aprimorada', 'Você ganha +5 em Iniciativa e uma ação de movimento extra na primeira rodada.'],
        ['Ataque Extra', 'Uma vez por rodada, ao fazer um ataque, você pode gastar 2 PE para fazer mais um ataque.'],
        ['Surto de Adrenalina', 'Uma vez por rodada, você pode gastar 5 PE para fazer uma ação padrão ou de movimento extra.'],
        ['Sempre Alerta', 'No início de cada cena de combate, você ganha uma ação padrão extra.']],
      'Tropa de Choque': [
        ['Casca Grossa', 'Você ganha +1 PV para cada 5% de NEX e, ao bloquear, soma seu Vigor à resistência a dano que o bloqueio dá.'],
        ['Cai Dentro', 'Sempre que um oponente em alcance curto atacar um aliado seu, você pode gastar uma reação e 1 PE para obrigá-lo a fazer Vontade (DT Vig). Se falhar, ele precisa atacar você no lugar do aliado. Só funciona se você puder mesmo ser atacado e estiver no alcance do ataque (adjacente a quem ataca corpo a corpo, ou dentro do alcance de uma arma à distância). Quem passar no teste fica imune ao seu Cai Dentro até o fim da cena.'],
        ['Duro de Matar', 'Ao sofrer dano não paranormal, você pode gastar uma reação e 2 PE para reduzi-lo à metade. A partir de NEX 85%, também funciona contra dano paranormal.'],
        ['Inquebrável', 'Enquanto estiver machucado, você ganha +5 na Defesa e resistência a dano 5. Enquanto estiver morrendo, ao contrário do normal, você não fica indefeso e continua podendo agir (as regras de morte seguem valendo).']],
    },
    Especialista: {
      'Atirador de Elite': [
        ['Mira de Elite', 'Você ganha proficiência com armas de fogo que usam balas longas e soma seu Intelecto nas rolagens de dano com essas armas.'],
        ['Disparo Letal', 'Ao usar a ação mirar, você pode gastar 1 PE para aumentar em +2 a margem de ameaça do próximo ataque que fizer até o fim do seu próximo turno.'],
        ['Disparo Impactante', 'Ao atacar com arma de fogo, você pode gastar 2 PE para, em vez de causar dano, fazer uma manobra: derrubar, desarmar, empurrar ou quebrar.'],
        ['Atirar para Matar', 'Seus acertos críticos com armas de fogo causam dano máximo, sem rolar os dados.']],
      'Infiltrador': [
        ['Ataque Furtivo', 'Uma vez por rodada, ao acertar um alvo desprevenido com um ataque corpo a corpo ou em alcance curto, ou um alvo que você esteja flanqueando, você pode gastar 1 PE para causar +1d6 de dano do mesmo tipo da arma. O bônus vira +2d6 em NEX 40%, +3d6 em NEX 65% e +4d6 em NEX 99%.'],
        ['Gatuno', 'Você ganha +5 em Atletismo e Crime e pode se mover com seu deslocamento normal enquanto se esconde, sem penalidade (veja Furtividade).'],
        ['Assassinar', 'Gaste uma ação de movimento e 3 PE para estudar um alvo em alcance curto. Até o fim do seu próximo turno, o primeiro Ataque Furtivo que causar dano a ele tem os dados extras dobrados; e, se ele sofrer dano desse ataque, fica inconsciente ou morrendo, à sua escolha (Fortitude DT Agi evita).'],
        ['Sombra Fugaz', 'Ao fazer um teste de Furtividade logo depois de atacar ou de outra ação chamativa, você pode gastar 3 PE para não sofrer a penalidade de –3d20.']],
      'Médico de Campo': [
        ['Paramédico', 'Com uma ação padrão e 2 PE, você cura 2d10 PV de si mesmo ou de um aliado adjacente. Em NEX 40%, 65% e 99%, pode curar +1d10 a mais em cada um, pagando +1 PE por dado extra. (A trilha exige treino em Medicina, e as habilidades precisam de um kit de medicina.)'],
        ['Equipe de Trauma', 'Com uma ação padrão e 2 PE, você remove uma condição negativa (exceto morrendo) de um aliado adjacente.'],
        ['Resgate', 'Uma vez por rodada, se estiver em alcance curto de um aliado machucado ou morrendo, você pode chegar até ele com uma ação livre (desde que alcance com seu deslocamento normal). Sempre que curar PV ou remover condições de um aliado, você e ele ganham +5 na Defesa até o início do seu próximo turno. E, para você, carregar um personagem ocupa metade dos espaços.'],
        ['Reanimação', 'Uma vez por cena, com uma ação completa e 10 PE, você traz de volta à vida um personagem que morreu nesta mesma cena (exceto por dano massivo).']],
      'Negociador': [
        ['Eloquência', 'Gaste uma ação completa e 1 PE por alvo em alcance curto e faça Diplomacia, Enganação ou Intimidação contra a Vontade deles. Quem perder fica fascinado enquanto você se concentrar (uma ação padrão por rodada). Alvos hostis ou em combate ganham +5 no teste e podem testar de novo a cada rodada em que você se concentra. Quem passar fica imune por um dia.'],
        ['Discurso Motivador', 'Com uma ação padrão e 4 PE, você e todos os aliados em alcance curto ganham +1d20 em testes de perícia até o fim da cena. A partir de NEX 65%, pode gastar 8 PE para dar +2d20.'],
        ['Eu Conheço um Cara', 'Uma vez por missão, você aciona seus contatos para pedir um favor — trocar o equipamento de todo o grupo (como uma segunda preparação de missão), conseguir um lugar para descansar, ser resgatado de uma cena… O mestre decide quando pode usar e quais favores são possíveis.'],
        ['Truque de Mestre', 'Gastando 5 PE, você imita o efeito de qualquer habilidade que tenha visto um aliado usar na cena. Você ignora os pré-requisitos, mas paga todos os custos (ações, PE, materiais), e a habilidade usa os seus números de jogo.']],
      'Técnico': [
        ['Inventário Otimizado', 'Você soma Intelecto à Força para calcular sua capacidade de carga. Exemplo: com For 1 e Int 3, seu inventário tem 20 espaços.'],
        ['Remendão', 'Com uma ação completa e 1 PE, você tira a condição quebrado de um equipamento adjacente até o fim da cena. Além disso, todo equipamento geral conta como uma categoria abaixo para você.'],
        ['Improvisar', 'Escolha um equipamento geral e gaste uma ação completa e 2 PE, mais 2 PE por categoria dele, para montar uma versão funcional com o que há ao redor. Ele segue as regras normais de espaço e categoria e fica inútil no fim da cena.'],
        ['Preparado para Tudo', 'Sempre que precisar de um item qualquer (exceto armas), gaste uma ação de movimento e 3 PE por categoria do item para "lembrar" que ele estava no fundo da mochila. Encontrado, ele segue as regras normais de inventário.']],
    },
    Ocultista: {
      'Conduíte': [
        ['Ampliar Ritual', 'Ao lançar um ritual, você pode gastar +2 PE para aumentar o alcance em um passo (curto → médio → longo → extremo) ou dobrar a área de efeito.'],
        ['Acelerar Ritual', 'Uma vez por rodada, você pode pagar +4 PE no custo de um ritual para conjurá-lo como ação livre.'],
        ['Anular Ritual', 'Quando for alvo de um ritual, você pode gastar PE iguais ao custo pago pelo conjurador e fazer um teste oposto de Ocultismo contra ele. Se vencer, o ritual é anulado e todos os efeitos são cancelados.'],
        ['Canalizar o Medo', 'Você aprende o ritual Canalizar o Medo.']],
      'Flagelador': [
        ['Poder do Flagelo', 'Ao conjurar um ritual, você pode pagar o custo em PE com seus próprios PV, na proporção de 2 PV por PE. PV gastos assim só voltam com descanso.'],
        ['Abraçar a Dor', 'Ao sofrer dano não paranormal, você pode gastar uma reação e 2 PE para reduzi-lo à metade.'],
        ['Absorver Agonia', 'Sempre que reduz um ou mais inimigos a 0 PV com um ritual, você ganha PE temporários iguais ao círculo do ritual (ex.: 2 PE com um ritual de 2º círculo).'],
        ['Medo Tangível', 'Você aprende o ritual Medo Tangível.']],
      'Graduado': [
        ['Saber Ampliado', 'Você aprende um ritual de 1º círculo e, sempre que ganha acesso a um novo círculo, aprende um ritual extra desse círculo. Esses rituais não contam no seu limite.'],
        ['Grimório Ritualístico', 'Você cria um grimório que guarda rituais que sua mente não comporta: aprende rituais de 1º ou 2º círculo em número igual ao seu Intelecto e, a cada novo círculo acessado, pode anotar mais um ritual dele. Eles não contam no limite de rituais conhecidos. Para conjurar um deles, você precisa empunhar o grimório e gastar uma ação completa folheando-o. O grimório ocupa 1 espaço; se perdê-lo, refaz com duas ações de interlúdio.'],
        ['Rituais Eficientes', 'A DT para resistir a todos os seus rituais aumenta em +5.'],
        ['Conhecendo o Medo', 'Você aprende o ritual Conhecendo o Medo.']],
      'Intuitivo': [
        ['Mente Sã', 'Você ganha resistência paranormal +5 (+5 em testes de resistência contra efeitos paranormais).'],
        ['Presença Poderosa', 'Você soma sua Presença ao seu limite de PE por turno, mas apenas para conjurar rituais (não conta para a DT).'],
        ['Inabalável', 'Você ganha resistência a dano mental e paranormal 10. Além disso, quando um efeito paranormal permite um teste de Vontade para reduzir o dano à metade, passar no teste anula todo o dano.'],
        ['Presença do Medo', 'Você aprende o ritual Presença do Medo.']],
      'Lâmina Paranormal': [
        ['Lâmina Maldita', 'Você aprende o ritual Amaldiçoar Arma; se já o conhece, pode pagar +1 PE ao lançá-lo para que a execução vire ação de movimento. Ao conjurá-lo, você pode usar Ocultismo no lugar de Luta ou Pontaria nos testes de ataque com a arma amaldiçoada.'],
        ['Gladiador Paranormal', 'Sempre que acerta um ataque corpo a corpo em um inimigo, você ganha 2 PE temporários, até um máximo por cena igual ao seu limite de PE. Eles somem no fim da cena.'],
        ['Conjuração Marcial', 'Uma vez por rodada, ao lançar um ritual de execução padrão, você pode gastar 2 PE para fazer um ataque corpo a corpo como ação livre.'],
        ['Lâmina do Medo', 'Você aprende o ritual Lâmina do Medo.']],
    },
  };
  const NX = ['NEX 10%', 'NEX 40%', 'NEX 65%', 'NEX 99%'];
  Object.entries(TR).forEach(([cl, tr]) => Object.entries(tr).forEach(([t, ps]) => ps.forEach(([n, d], i) => add(cl, t, `${NX[i]} - ${n}`, d))));

  // ---------- Origens ----------
  ORIGENS.forEach(o => add('Origens', 'Origens', o.poder, `(${o.nome}) ${o.poderDesc}`));

  // ---------- Poderes paranormais ----------
  const PP = [
    ['Geral', 'Aprender Ritual', 'Você aprende um ritual de 1º círculo à sua escolha e pode trocar um ritual que já conhece por outro. A partir de NEX 45%, o ritual aprendido pode ser de até 2º círculo; a partir de NEX 75%, de até 3º. Pode ser escolhido quantas vezes quiser, respeitando o limite de rituais conhecidos. Conta como poder do elemento do ritual escolhido.'],
    ['Geral', 'Resistir a Elemento', 'Escolha Conhecimento, Energia, Morte ou Sangue: você ganha resistência 10 contra esse elemento. Conta como poder do elemento escolhido. Afinidade: a resistência sobe para 20.'],
    ['Conhecimento', 'Expansão de Conhecimento', 'Você aprende um poder de classe de outra classe (cumprindo os pré-requisitos dele). Pré-requisito: Conhecimento 1. Afinidade: aprende um segundo poder de outra classe.'],
    ['Conhecimento', 'Percepção Paranormal', 'Em cenas de investigação, ao procurar pistas, você pode rolar de novo um dado que tenha tirado menos de 10, e fica com o novo resultado mesmo que seja pior. Afinidade: pode rolar de novo até dois dados abaixo de 10.'],
    ['Conhecimento', 'Precognição', 'Você ganha +2 na Defesa e nos testes de resistência. Pré-requisito: Conhecimento 1. Afinidade: você fica imune à condição desprevenido.'],
    ['Conhecimento', 'Sensitivo', 'Você sente emoções e intenções dos outros e ganha +5 em Diplomacia, Intimidação e Intuição. Afinidade: em testes opostos com essas perícias, o oponente sofre –1d20.'],
    ['Conhecimento', 'Visão do Oculto', 'Você ganha +5 em Percepção e enxerga no escuro. Afinidade: você ignora camuflagem.'],
    ['Energia', 'Afortunado', 'Uma vez por rolagem, você pode rolar de novo um resultado 1 em qualquer dado que não seja d20. Afinidade: além disso, uma vez por teste, pode rolar de novo um 1 no d20.'],
    ['Energia', 'Campo Protetor', 'Ao usar a ação esquiva, você pode gastar 1 PE para ganhar +5 na Defesa. Pré-requisito: Energia 1. Afinidade: também ganha +5 em Reflexos e, até o início do seu próximo turno, passar num teste de Reflexos que reduziria o dano à metade anula todo o dano.'],
    ['Energia', 'Causalidade Fortuita', 'Em cenas de investigação, a DT para procurar pistas cai –5 para você até encontrar uma pista. Afinidade: a redução de –5 vale sempre.'],
    ['Energia', 'Golpe de Sorte', 'Seus ataques ganham +1 na margem de ameaça. Pré-requisito: Energia 1. Afinidade: seus ataques ganham +1 no multiplicador de crítico.'],
    ['Energia', 'Manipular Entropia', 'Quando outro ser em alcance curto faz um teste de perícia, você pode gastar 2 PE para obrigá-lo a rolar de novo um dos dados. Pré-requisito: Energia 1. Afinidade: ele rola de novo todos os dados que você escolher.'],
    ['Morte', 'Encarar a Morte', 'Em cenas de ação, seu limite de gasto de PE aumenta em +1 (sem afetar a DT dos seus efeitos). Afinidade: o aumento é de +2 (total +3).'],
    ['Morte', 'Escapar da Morte', 'Uma vez por cena, quando um dano o deixaria com 0 PV, você fica com 1 PV. Não funciona contra dano massivo. Pré-requisito: Morte 1. Afinidade: você evita todo o dano; contra dano massivo, fica com 1 PV.'],
    ['Morte', 'Potencial Aprimorado', 'Você ganha +1 PE por NEX (5%), e o bônus acompanha seus aumentos de NEX — escolhido em NEX 30%, dá 6 PE; ao chegar a 35%, +1, e assim por diante. Afinidade: passa a ser +2 PE por NEX.'],
    ['Morte', 'Potencial Reaproveitado', 'Uma vez por rodada, ao passar num teste de resistência, você ganha 2 PE temporários, cumulativos, que somem no fim da cena. Afinidade: ganha 3 PE em vez de 2.'],
    ['Morte', 'Surto Temporal', 'Uma vez por cena, no seu turno, você pode gastar 3 PE para fazer uma ação padrão extra. Pré-requisito: Morte 2. Afinidade: pode usar uma vez por turno, em vez de uma vez por cena.'],
    ['Sangue', 'Anatomia Insana', 'Você tem 50% de chance (resultado par em 1d4) de ignorar o dano extra de um acerto crítico ou de um ataque furtivo. Pré-requisito: Sangue 2. Afinidade: você fica imune aos efeitos de críticos e ataques furtivos.'],
    ['Sangue', 'Arma de Sangue', 'Com uma ação de movimento e 2 PE, você faz brotar garras, chifres ou uma lâmina de sangue cristalizado do antebraço: uma arma simples, corpo a corpo e leve, que não precisa ser empunhada e causa 1d6 de dano de Sangue. Uma vez por turno, ao usar a ação agredir, pode gastar 1 PE para atacar com ela uma vez a mais. Ela dura até o fim da cena e então vira uma poça de sangue coagulado. Afinidade: a arma vira parte permanente de você e causa 1d10 de dano de Sangue.'],
    ['Sangue', 'Sangue de Ferro', 'Você ganha +2 PV por NEX (5%), e o bônus acompanha seus aumentos de NEX — escolhido em NEX 50%, dá 20 PV; em 55%, +2, e assim por diante. Afinidade: você ganha +5 em Fortitude e fica imune a venenos e doenças.'],
    ['Sangue', 'Sangue Fervente', 'Enquanto estiver machucado, você ganha +1 em Agilidade ou Força, à sua escolha (escolha a cada vez que o efeito ativar). Pré-requisito: Sangue 2. Afinidade: o bônus sobe para +2.'],
    ['Sangue', 'Sangue Vivo', 'Na primeira vez que ficar machucado numa cena, você ganha cura acelerada 2. Ela nunca o cura acima da metade dos PV máximos (você continua machucado) e acaba no fim da cena ou se você deixar de estar machucado. Pré-requisito: Sangue 1. Afinidade: a cura acelerada sobe para 5.'],
  ];
  PP.forEach(([el, n, d]) => add('Poderes Paranormais', el, n, d));
})();

// Habilidades fixas de classe (aparecem no card de classe da criação)
const HABS_CLASSE_EXTRA = {
  'Aumento de Atributo': 'Em NEX 20%, 50%, 80% e 95%, aumente um atributo à sua escolha em +1. Nenhum atributo pode passar de 5 desta forma.',
  'Versatilidade': c => `Em NEX 50%, escolha entre receber um poder de ${c} ou o primeiro poder de uma trilha de ${c} diferente da sua.`,
  'Grau de Treinamento': n => `Em NEX 35% e de novo em NEX 70%, escolha ${n} perícias treinadas: o grau de treinamento delas sobe um passo (de treinado para veterano, ou de veterano para expert).`,
};
const AFINIDADE_TXT = 'Ao chegar a NEX 50%, você se conecta a um elemento (Conhecimento, Energia, Morte ou Sangue). Na primeira vez que transcender depois disso, ganha afinidade com ele: deixa de precisar de componentes ritualísticos para rituais desse elemento e pode aprender rituais que exigem afinidade; ganha +2d20 em testes contra efeitos do seu elemento, mas sofre –2d20 contra efeitos do elemento que se opõe ao seu; e pode escolher de novo poderes paranormais do seu elemento para receber o benefício de Afinidade.';

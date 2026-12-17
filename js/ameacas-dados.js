// ===== Fichas das ameaças (livro de regras) =====
// Estatísticas conforme o livro; descrições reescritas com palavras próprias.
// Testes como "3d20+10" significam: role 3d20, fique com o maior e some 10.
const AMEACAS_BASE = [];
(function () {
  const OP = 'Ordem Paranormal';
  const A = o => AMEACAS_BASE.push(Object.assign(novaAmeaca(), {
    tipo: 'Criatura', fonte: OP, sentidos: 'Percepção às cegas', vulnerabilidades: 'Morte', base: true,
  }, o, { imagem: (typeof IMG_AMEACA !== 'undefined' && IMG_AMEACA[o.img]) || '' }));
  const at = (tipo, nome, ataque, teste, dano, desc = '', critico = '') => ({ tipo, nome, ataque, teste, dano, critico, desc });
  const hab = (tipo, nome, desc) => ({ tipo, nome, ataque: '', teste: '', dano: '', critico: '', desc });

  // ---------------- SANGUE ----------------
  A({ id: 'base-diabo', img: 'o-diabo', nome: 'O Diabo', elemento: 'Sangue', elementos2: ['Conhecimento'], vd: 400, tamanho: 'Médio',
    presenca: 'DT 45 · 10d8 mental', presencaDano: '10d8',
    percepcao: '6d20+25', iniciativa: '6d20+35', defesa: 66, fortitude: '6d20+35', reflexos: '6d20+35', vontade: '6d20+35',
    pv: 1666, resistencias: 'Balístico, impacto e perfuração 20', imunidades: 'Atordoado, condições de paralisia, dano, dano e efeitos de Sangue',
    attrs: { agi: 6, for: 6, int: 6, pre: 6, vig: 6 }, deslocamento: '18m / 12q',
    habilidades: [
      { nome: 'Ardiloso', desc: 'O Diabo adora fazer pactos e às vezes aparece para pessoas comuns. Ele pode escolher não ativar sua Presença Perturbadora ao encontrar alguém.' },
      { nome: 'Decepar Máscara', desc: 'A intensidade dos sentimentos do Diabo é a única coisa capaz de quebrar a calmaria do Equilíbrio e resolver o Enigma de Medo da Máscara do Desespero.' },
      { nome: 'Potência de Sangue', desc: 'O Diabo recupera 50 PV no início de cada um dos seus turnos. Além disso, seus testes de perícias baseadas em Força, Vigor ou Presença têm bônus de +35, e os baseados nos outros atributos, +25.' },
    ],
    acoes: [
      at('Padrão', 'Arma Sangrenta', 'Corpo a corpo x2', '6d20+45', '2d10+50', 'Dano de Sangue.', 'x3'),
      at('Padrão', 'Chifre do Diabo', 'Corpo a corpo', '6d20+45', '2d8+50', 'Dano de Sangue.', 'x3'),
      at('Padrão', 'Arma Sangrenta (à distância)', 'Distância x2 · médio', '6d20+45', '2d10+50', 'Dano de Sangue.', 'x3'),
      Object.assign(hab('Livre', 'Explodir em Sangue', 'O Diabo controla o sangue de qualquer ser em quem tocar. Se causar dano a um personagem com a arma sangrenta, ou tocar diretamente numa ferida dele, causa mais 10d6 de dano de Sangue. Pode usar duas vezes por turno.'), { dano: '10d6' }),
      Object.assign(hab('Livre', 'Sangrar', 'Ao acertar com o chifre, o Diabo pode soltá-lo e deixá-lo cravado no personagem, que fica vulnerável a Sangue até tirá-lo. Tirar exige uma ação padrão e causa 8d8 de dano de Sangue. O chifre cresce de volta no começo do turno do Diabo.'), { dano: '8d8' }),
      hab('Movimento', 'Transportar pelo Sangue', 'O Diabo viaja pelo sangue, inclusive pelo que sai de um personagem. Com uma ação de movimento, vai para qualquer espaço com muito sangue exposto ou adjacente a um personagem machucado ou morrendo.'),
      hab('Padrão', 'Senhor do Sangue', 'Uma vez por cena, invoca e controla criaturas de Sangue cujo VD somado seja até 400. Elas surgem em alcance médio e agem a partir da próxima rodada, no turno do Diabo, como ele quiser.'),
      Object.assign(hab('Padrão', 'Pacto', 'O Diabo oferece um pacto de Sangue. Se o alvo aceitar, o Diabo cumpre o prometido — normalmente ao pé da letra e de forma distorcida. Em troca, o alvo sofre 10d6 de dano mental e, se enlouquecer por isso, vira um servo obcecado pelo Diabo pelo resto da vida.'), { dano: '10d6' }),
      hab('Completa', 'Desejos de Sangue', 'Todos os personagens em alcance médio entram numa fúria de Sangue e atacam outro personagem em alcance curto escolhido pelo Diabo (Vontade DT 45 evita). Quem é afetado precisa usar a ação de maior potencial de dano, mas não pode conjurar rituais. Quem passa na Vontade fica imune até o fim da cena.'),
    ],
    enigma: 'Ninguém sabe como derrotar o Diabo. Registros antigos falam de símbolos sagrados que afastariam a Besta, mas nada parece funcionar de verdade. Sabe-se que a Morte é a entidade que oprime o Sangue — talvez a resposta esteja no Lodo, numa manifestação de Morte tão forte quanto ele. Quando o enigma é resolvido, o Diabo perde a imunidade a dano e seus testes de resistência caem para +25.',
    desc: 'Príncipe do Ódio, Imperador das Aberrações, Portador do Trono, o Sangue Encarnado: o Diabo é uma das manifestações mais marcantes do Outro Lado. Nunca foi derrotado, controlado nem aprisionado, e pode invocar e comandar qualquer criatura irracional de Sangue. A figura de pele vermelha, chifres, sorriso rasgado e olhar macabro aparece em incontáveis culturas. Ele não age com sutileza: aparece em pessoa sempre que algo desperta seu interesse. Se alimenta de sentimentos extremos e descontrolados, e quase sempre há um Pacto na origem dos casos ligados a ele — feito por arrogância, ódio, paixão ou, principalmente, desespero. Quem busca sua simpatia vive em agonia sem fim; quem o toma como inimigo sofre coisa pior que a morte. A regra é uma só: você não deve se envolver com o Diabo.' });

  A({ id: 'base-aberracao', img: 'aberracao-de-carne', nome: 'Aberração de Carne', elemento: 'Sangue', vd: 40, tamanho: 'Grande',
    presenca: 'DT 15 · 3d6 mental · NEX 30%+ é imune', presencaDano: '3d6',
    percepcao: '1d20+5', iniciativa: '1d20', defesa: 19, fortitude: '3d20+10', reflexos: '1d20', vontade: '1d20',
    pv: 70, resistencias: 'Balístico, impacto e perfuração 5, Sangue 10',
    attrs: { agi: 1, for: 3, int: 0, pre: 1, vig: 3 }, deslocamento: '9m / 6q',
    acoes: [
      at('Padrão', 'Pancada', 'Corpo a corpo x2', '3d20+10', '2d6+6', 'Dano de impacto.'),
      hab('Reação', 'Agarrão', 'Se acertar uma pancada, a aberração pode tentar agarrar o alvo (teste 3d20+12). Ela consegue segurar até dois personagens ao mesmo tempo.'),
      Object.assign(hab('Movimento', 'Abocanhar', 'Leva até dois personagens agarrados para dentro da boca central, onde continuam agarrados. Ao ser abocanhado, e no início de cada turno da aberração em que continuar ali, o personagem sofre 3d6 de dano de perfuração (Fortitude DT 15 reduz à metade). Qualquer personagem adjacente pode gastar uma ação padrão e testar Atletismo (DT 20) para puxar alguém de dentro da boca.'), { dano: '3d6' }),
    ],
    desc: 'Começou como um experimento fracassado para unir dois corpos em um só. As duas cobaias ficaram conscientes durante todo o processo, e a dor insuportável virou uma fúria alimentada pelo Sangue. O resultado é um corpo inchado e deformado, de pele toda vermelha e olhos comidos, com quatro pernas e quatro braços que agarram tudo ao redor, e uma boca circular cheia de dentes no ponto onde os estômagos foram costurados. Chega a 2,20 m de altura e é pesadíssima — dificilmente alguém agarrado e abocanhado sai inteiro para contar a história.' });

  A({ id: 'base-aniquilacao', img: 'aniquilacao', nome: 'Aniquilação', elemento: 'Sangue', vd: 380, tamanho: 'Colossal',
    presenca: 'DT 45 · 9d8 mental', presencaDano: '9d8',
    percepcao: '4d20+20', iniciativa: '4d20+20', defesa: 58, fortitude: '5d20+30', reflexos: '4d20+25', vontade: '4d20+20',
    pv: 1200, resistencias: 'Dano 50',
    attrs: { agi: 4, for: 5, int: 3, pre: 4, vig: 5 }, periciasL: [['Atletismo', '5d20+20']], deslocamento: '15m / 10q',
    acoes: [
      at('Padrão', 'Garras', 'Corpo a corpo x2', '5d20+40', '4d10+30', 'Dano de Sangue. Pode ser usado junto com os tentáculos espinhentos na mesma ação.'),
      at('Padrão', 'Tentáculos Espinhentos', 'Corpo a corpo x2', '5d20+40', '2d12+30', 'Dano de Sangue.'),
      at('Padrão', 'Disparo de Espinhos', 'Distância x3 · médio', '4d20+40', '2d10+20', 'Dano de Sangue.'),
      hab('Reação', 'Agarrão', 'Se acertar com os tentáculos espinhentos, pode tentar agarrar o alvo (teste 5d20+50). Segura até quatro personagens ao mesmo tempo.'),
      hab('Reação', 'Instinto Aniquilador', 'Sempre que um personagem em alcance curto se move mais de 3 m, a Aniquilação faz um ataque de tentáculos espinhentos contra ele.'),
      Object.assign(hab('Livre', 'Apertar e Destruir', 'No início do seu turno, aperta todos os personagens agarrados pelos tentáculos, causando 40 de dano de Sangue.'), { dano: '40' }),
      Object.assign(hab('Movimento', 'Bater as Asas', 'As asas fazem um som ensurdecedor. Cada personagem em alcance longo sofre 8d6 de dano mental, é empurrado 6 m para longe e fica atordoado por 1 rodada (Fortitude DT 40 reduz o dano à metade e evita os efeitos).'), { dano: '8d6' }),
      hab('Movimento', 'Estrangulamento Final', 'Desloca-se 15 m enquanto os incontáveis braços agarram e estrangulam quem estiver no caminho. Cada personagem que ficar adjacente durante esse movimento fica agarrado e asfixiado (Reflexos DT 30 evita). Para escapar, é preciso uma ação padrão e passar em Reflexos (DT 30).'),
      Object.assign(hab('Completa', 'Tempestade de Espinhos', 'Lança todos os espinhos de uma vez: todos em alcance médio sofrem 20d6+20 de dano de Sangue (Reflexos DT 40 reduz à metade). Só uma vez por cena, e depois disso perde o disparo de espinhos até o fim da cena.'), { dano: '20d6+20' }),
    ],
    enigma: 'O Enigma de Medo da Aniquilação é desconhecido. Quando for resolvido, ela perde a resistência a dano e a Tempestade de Espinhos.',
    desc: 'A maior criatura já registrada na história da Realidade, conhecida apenas por relatos de civilizações distantes — um apocalipse paranormal chamado de Besta do Apocalipse, Dragão do Inferno ou simplesmente Aniquilação. Tem mais de dez metros de altura; dos braços enormes brotam braços menores, e destes, outros ainda, todos tentando agarrar o que passa perto. Espinhos longos cobrem o corpo, principalmente os tentáculos entrelaçados embaixo, e no centro há uma bocarra com dentes do tamanho de pessoas. As asas não erguem o corpo colossal, mas o barulho delas é ouvido a quilômetros, anunciando sua chegada. Ninguém sabe que ritual a invoca, e não há registro de alguém que a tenha matado — lendas dizem que ela só está dormindo em algum lugar, esperando para despertar.' });

  A({ id: 'base-carente', img: 'carente', nome: 'Carente', elemento: 'Sangue', elementos2: ['Morte'], vd: 300, tamanho: 'Grande',
    presenca: 'DT 35 · 7d8 mental · NEX 90%+ é imune', presencaDano: '7d8',
    percepcao: '3d20+10', iniciativa: '4d20+15', defesa: 40, fortitude: '4d20+25', reflexos: '4d20+25', vontade: '3d20+15',
    pv: 700, resistencias: 'Balístico, impacto, perfuração e Sangue 20',
    attrs: { agi: 4, for: 4, int: 2, pre: 3, vig: 4 }, periciasL: [['Atletismo', '4d20+20'], ['Enganação', '3d20+15']], deslocamento: '12m / 8q',
    habilidades: [
      { nome: 'Carência', desc: 'Qualquer ser que já tenha gerado outro ser recebe +1d20 nos ataques contra o carente — mas o carente também recebe +1d20 nos ataques contra esse ser.' },
      { nome: 'Regeneração de Sangue', desc: 'O carente tem Cura Acelerada 20. Se ficar inconsciente ou sofrer dano de Energia, a regeneração para até o fim da cena.' },
    ],
    acoes: [
      at('Padrão', 'Garras de Sangue', 'Corpo a corpo x2', '4d20+35', '2d8+20', 'Dano de Sangue. Na ação agredir, o carente usa garras, ferrão e tentáculo.'),
      at('Padrão', 'Ferrão de Sangue', 'Corpo a corpo', '4d20+35', '2d12+20', 'Dano de Sangue.'),
      at('Padrão', 'Tentáculo', 'Corpo a corpo', '4d20+35', '2d8+20', 'Dano de Sangue.'),
      hab('Movimento', 'Forma Infantil', 'O carente se contorce de volta para o corpinho da criança para passar por espaços pequenos, encolhendo e crescendo quando quiser. Nessa forma, não consegue abrir a primeira porta para entrar num lugar; depois que alguém abre essa porta e ele sai da forma infantil, a restrição deixa de valer.'),
      hab('Reação', 'Rasteira de Tentáculo', 'Uma vez por rodada, quando fica adjacente a dois ou mais seres, faz um ataque de tentáculo contra um deles. Se acertar, a vítima cai e é empurrada 6 m para longe.'),
      hab('Livre', 'Sugada Mortal', 'O ferrão suga fluidos e apodrece órgãos: quem é atingido pelo ferrão de sangue fica debilitado e enjoado até o fim da cena (Fortitude DT 35 evita).'),
      hab('Movimento', 'Você É Minha Mamãe?', 'Com a parte que imita uma criança, abraça um ser adjacente, que fica paralisado até ser solto (Reflexos DT 25 evita). Pode manter o abraço indefinidamente, mas é forçado a soltar se sofrer dano de Energia.'),
    ],
    desc: 'A criatura mais famosa do escritor de terror Daniel Hartmann: uma história que ficou tão popular no mundo todo que virou manifestação paranormal. O carente nasceu da inveja de um ser que nunca foi amado, e por isso devora os órgãos de pessoas que já foram mães, tentando consumir o amor que nunca recebeu. Como não consegue abrir portas sozinho, ele se disfarça de criança — rosto vazio cheio de cortes, coluna torta, camiseta azul com estampa infantil — e bate nas portas chamando pela mãe com uma voz doce. Quem abre comete um erro terrível: do rosto da criança rasteja algo enorme, com mais de três metros, pele gosmenta, garras curvas e um grande ferrão saindo de um rosto demoníaco, como um inseto monstruoso. O corpo da criança fica pendurado no alto como isca, preso a um tentáculo com garras. Se você ouvir uma criança batendo à porta chamando pela mãe, não abra: depois que o carente entra num lugar pela primeira vez, nada mais o impede de devorar aquilo de que carece.' });

  A({ id: 'base-dama', img: 'dama-de-sangue', nome: 'Dama de Sangue', elemento: 'Sangue', elementos2: ['Morte'], vd: 60, tamanho: 'Enorme',
    presenca: 'DT 20 · 3d6 mental · NEX 35%+ é imune', presencaDano: '3d6',
    percepcao: '2d20+10', iniciativa: '2d20', defesa: 20, fortitude: '2d20+10', reflexos: '2d20+5', vontade: '2d20',
    pv: 105, resistencias: 'Balístico, impacto e perfuração 10, Sangue 20',
    attrs: { agi: 2, for: 3, int: 1, pre: 2, vig: 2 }, deslocamento: '12m / 8q',
    habilidades: [
      { nome: 'Consumir', desc: 'Quando é invocada, a dama não tem as habilidades das flores. Cada corpo que consome lhe dá uma delas, na ordem da ficha (primeiro Arremessar, depois Chuva de Ácido e assim por diante). Para consumir, precisa estar adjacente ao cadáver e gastar uma ação padrão. No começo do turno, enquanto não tiver consumido sete corpos, ela usa suas ações para ir até um corpo e consumi-lo; depois dos sete, age normalmente.' },
    ],
    acoes: [
      at('Padrão', 'Tentáculo', 'Corpo a corpo x2', '3d20+10', '2d6+5', 'Dano de impacto.'),
      Object.assign(hab('Movimento', 'Arremessar (Flor Rosa)', 'Ergue um personagem em alcance curto e o arremessa num ponto também em alcance curto: 2d6 de dano de impacto e caído (Reflexos DT 15 evita tudo). Fraqueza: a flor rosa murcha em contato com fertilizante — a dama perde a habilidade e sofre –1d20 em Luta.'), { dano: '2d6' }),
      Object.assign(hab('Movimento', 'Chuva de Ácido (Flor Vermelha)', 'Espirra um ácido que derrete carne e corrói metal: todos em alcance curto sofrem 4d4 de dano químico (Fortitude DT 15 reduz à metade). Fraqueza: murcha em contato com agrotóxico — a dama perde a habilidade e suas resistências caem 5.'), { dano: '4d4' }),
      Object.assign(hab('Movimento', 'Espinhos (Flor Amarela)', 'Dispara espinhos em até três alvos em alcance médio: 2d8 de perfuração em cada (Reflexos DT 15 reduz à metade). Fraqueza: murcha se a dama sofrer 10 de dano de fogo de um único efeito — ela perde a habilidade e sofre –1d20 em Reflexos.'), { dano: '2d8' }),
      hab('Movimento', 'Grito Devastador (Flor Roxa)', 'Um grito agudo que confunde a mente: todos em alcance curto ficam confusos (Vontade DT 15 evita); quem falhar pode repetir o teste no fim do próprio turno. Fraqueza: murcha em contato com o bulbo de bravo purpulis, uma planta roxa que nasce em algumas pedras — a dama perde a habilidade e sofre –1d20 em Vontade.'),
      hab('Padrão', 'Miasma Fétido (Flor Azul)', 'Solta um miasma que contamina o ar: todos em alcance curto ficam enjoados por 1d4+1 rodadas (Fortitude DT 15 reduz para 1 rodada). Fraqueza: murcha se a dama sofrer dano de eletricidade ou Energia — ela perde a habilidade e o deslocamento cai 6 m.'),
      hab('Padrão', 'Prisão de Tentáculos (Flor Verde)', 'Os tentáculos entram no chão e prendem um personagem em alcance curto, que fica agarrado até os tentáculos serem destruídos (são acertados automaticamente e têm 20 PV). Fraqueza: murcha se for molhada com água corrente — a dama perde a habilidade e a Defesa cai 5.'),
      Object.assign(hab('Movimento', 'Visão Macabra (Flor Laranja)', 'O movimento hipnótico da flor provoca delírios macabros: todos em alcance médio sofrem 1d6 de dano mental (Vontade DT 15 reduz à metade). Fraqueza: murcha se a dama sofrer 10 de dano de corte de um único efeito — ela perde a habilidade e os PV totais caem 20.'), { dano: '1d6' }),
    ],
    enigma: 'A dama de Sangue é invocada por um ritual que sacrifica sete pessoas para fazer desabrochar sete flores. Cada flor tem uma fraqueza própria, descrita nas suas habilidades: descobrir e explorar essas fraquezas é a chave para enfrentá-la.',
    desc: 'Nasce de um corpo humano partido ao meio, com órgãos misturados a plantas que formam sete tentáculos com flores e espinhos e um tentáculo central maior, com uma grande flor cheia de dentes. É de Sangue, mas com traços de Morte e Medo, criada pelo culto a uma entidade antiga às vezes confundida com um anjo. Surge de uma pessoa que teve sementes de orquídea de Sangue alojadas na coluna e foi sacrificada num ritual de Sangue: as sementes brotam depressa e consomem a carne até formar a criatura. Está ligada ao mito do Serafim Escarlate, que leva primeiro as almas dos mais jovens e segue o número sete por onde passa, e se misturou ao culto de uma "Dama das Flores", entidade capaz de fazer orquídeas florescerem.' });

  A({ id: 'base-enpap', img: 'enpap-x', nome: 'Enpap-X', elemento: 'Sangue', elementos2: ['Conhecimento'], vd: 180, tamanho: 'Grande',
    presenca: 'DT 25 · 6d6 mental · NEX 60%+ é imune', presencaDano: '6d6',
    percepcao: '2d20+10', iniciativa: '2d20+10', defesa: 36, fortitude: '3d20+15', reflexos: '2d20+15', vontade: '2d20+10',
    pv: 360, resistencias: 'Balístico, impacto e perfuração 10, Sangue 20',
    attrs: { agi: 2, for: 4, int: 1, pre: 2, vig: 3 }, deslocamento: '12m / 8q',
    habilidades: [
      { nome: 'Transformação', desc: 'O enpap-X começa o combate como um existido comum (use a ficha do existido). Quando chega a 0 PV, em vez de morrer, se transforma: passa a usar esta ficha (inclusive ativando a Presença Perturbadora) e recupera todos os PV, ficando com 360.' },
    ],
    acoes: [
      at('Padrão', 'Socão', 'Corpo a corpo x4', '4d20+20', '2d10+10', 'Dano de impacto.'),
      at('Padrão', 'Correntes', 'Distância x3 · curto', '2d20+15', '2d8+10', 'Dano de impacto.'),
      Object.assign(hab('Livre', 'Acorrentar', 'Se acertar as correntes num personagem Médio ou menor, pode tentar agarrá-lo à distância (teste 2d20+17). No começo do turno do enpap-X, cada personagem preso assim é estrangulado e sofre 4d6 de dano de impacto. Segura até dois ao mesmo tempo.'), { dano: '4d6' }),
      hab('Reação', 'Forma Desencadeada', 'Ao fazer um acerto crítico com socão ou corrente, pode derrubar o alvo ou empurrá-lo 3 m para trás.'),
      hab('Reação', 'Crescer', 'O Sangue descontrolado o deixa mais forte a cada golpe. Cada socão que acerta dá +1d6 cumulativo nas próximas rolagens de dano até o fim do turno: acertou o primeiro, o segundo tem +1d6; acertou o segundo, o terceiro tem +2d6; acertou o terceiro, o quarto tem +3d6.'),
      Object.assign(hab('Movimento', 'Marcas do Terror', 'As marcas no corpo brilham em dourado, revelando as atrocidades gravadas na pele. Todos em alcance curto sofrem 4d6 de dano mental (Vontade DT 25 reduz à metade); quem passar fica imune até o fim da cena.'), { dano: '4d6' }),
    ],
    desc: 'Vem de uma lenda perdida da antiga Suméria: um prisioneiro de guerra obrigado a gravar na própria pele os feitos horríveis do seu soberano. Um enpap-X pode surgir quando alguém vive preso, torturado e acorrentado, exposto a brutalidades e ao paranormal, sem nunca ter a libertação da morte. O ódio, a dor e a angústia transformam a mente numa tormenta enlouquecida, e as marcas no corpo enchem esse vazio com uma única palavra lembrada pelo Conhecimento do Outro Lado: enpap-X. No começo age de forma controlada, acorrentado por quem o possui; mas, solto das correntes e ferido, cresce até virar uma monstruosidade de quatro braços que só quer vingança contra quem estiver na frente — o preço de uma eternidade de sofrimento.' });

  A({ id: 'base-kerberos', img: 'kerberos', nome: 'Kerberos', elemento: 'Sangue', vd: 340, tamanho: 'Enorme',
    presenca: 'DT 35 · 10d6 mental · NEX 99%+ é imune', presencaDano: '10d6',
    percepcao: '3d20+20', iniciativa: '4d20+15', defesa: 46, fortitude: '5d20+25', reflexos: '4d20+20', vontade: '3d20+15',
    pv: 1150, resistencias: 'Balístico, impacto, perfuração e Sangue 20',
    attrs: { agi: 4, for: 5, int: 0, pre: 3, vig: 5 }, periciasL: [['Atletismo', '5d20+25']], deslocamento: '18m / 12q',
    habilidades: [
      { nome: 'Ataque Flexível', desc: 'Movido por sede de sangue, o kerberos faz até quatro ataques por rodada, misturando corpo a corpo e à distância, mas nunca repete o mesmo ataque mais de três vezes na mesma rodada.' },
    ],
    acoes: [
      at('Padrão', 'Mordida', 'Corpo a corpo', '5d20+40', '4d12+30', 'Dano de Sangue.'),
      at('Padrão', 'Disparo de Espinhos', 'Distância · médio', '4d20+35', '4d8+20', 'Dano de Sangue.'),
      hab('Livre', 'Devorar', 'Uma vez por cena, quando a mordida leva um personagem a 0 PV, o kerberos pode devorá-lo: a vítima morre na hora e ele recupera PV iguais à metade dos PV totais dela. A vítima pode testar Fortitude (DT 40) para evitar.'),
      Object.assign(at('Completa', 'Derrubar e Devorar', 'Manobra derrubar até 3 m', '5d20+45', '4d12+40', 'Usa a manobra derrubar contra um personagem a até 3 m. Se vencer, faz três mordidas contra ele, com o dano aumentado para 4d12+40.'), {}),
    ],
    desc: 'O cão de três cabeças, o demônio do poço, o guardião do portão do inferno. Pouquíssimos relatam ter visto um na Realidade: uma besta com mais de três metros de altura e sete de comprimento, seis patas enormes, cauda, espinhos e veias saltadas na pele vermelha e gosmenta, e três cabeças enormes, cada uma com uma boca diferente e asquerosa. Um kerberos só se manifesta num "Inferno" — uma área dominada pelo Sangue, com a Membrana devastada por brutalidades impensáveis — e, como na lenda grega, guarda uma entrada importante, normalmente a origem da distorção da região. Enfrentá-lo de frente é quase suicídio, mas ele não pensa nem planeja: só protege o seu ponto.' });

  A({ id: 'base-minotauro', img: 'minotauro', nome: 'Minotauro', elemento: 'Sangue', vd: 280, tamanho: 'Grande',
    presenca: 'DT 35 · 8d6 mental · NEX 80%+ é imune', presencaDano: '8d6',
    percepcao: '3d20+20', iniciativa: '4d20+15', defesa: 44, fortitude: '5d20+20', reflexos: '4d20+15', vontade: '3d20+10',
    pv: 750, resistencias: 'Balístico, impacto, perfuração e Sangue 20',
    attrs: { agi: 4, for: 5, int: 1, pre: 3, vig: 5 }, periciasL: [['Atletismo', '5d20+20']], deslocamento: '12m / 8q',
    acoes: [
      at('Padrão', 'Chifres', 'Corpo a corpo', '5d20+30', '6d12+20', 'Dano de perfuração.'),
      at('Padrão', 'Machado', 'Corpo a corpo x2', '5d20+32', '4d12+20', 'Dano de corte.'),
      Object.assign(hab('Livre', 'Cravar Chifres', 'Se fizer uma investida com os chifres e acertar, crava os chifres no alvo, que fica agarrado. Enquanto segura alguém assim, não pode atacar com os chifres, mas no fim de cada turno da vítima ainda presa ela sofre 4d12+20 de dano de Sangue.'), { dano: '4d12+20' }),
    ],
    desc: 'Um animal enorme, furioso e bípede, com mais de três metros, com metade do corpo tomada por pústulas nojentas de Sangue e veias pulsando. Vem das lendas gregas do monstro que vive em labirintos. No braço esquerdo, um machado gigante de lâmina dupla está fundido aos ossos e à carne, capaz de destruir os materiais mais resistentes. Faz investidas brutais quase impossíveis de conter, tentando empalar as vítimas nos chifres, e usa o instinto para andar pelo seu labirinto caçando gente para despedaçar e devorar aos poucos. Foi uma das primeiras criaturas que se sabe terem sido mantidas em cativeiro para estudo por investigadores do paranormal, há milênios — e até hoje ninguém entende por que alguém manteria uma besta assim viva.' });

  A({ id: 'base-mulher-afogada', img: 'mulher-afogada', nome: 'Mulher Afogada', elemento: 'Sangue', elementos2: ['Energia'], vd: 140, tamanho: 'Grande',
    presenca: 'DT 25 · 4d8 mental · NEX 50%+ é imune', presencaDano: '4d8',
    percepcao: '2d20+5', iniciativa: '4d20+10', defesa: 28, fortitude: '3d20+10', reflexos: '4d20+10', vontade: '2d20+5',
    pv: 240, resistencias: 'Balístico, Energia, impacto e perfuração 10, Sangue 20',
    attrs: { agi: 4, for: 3, int: 2, pre: 2, vig: 3 }, deslocamento: '9m / 6q (forma líquida 36m / 24q)',
    habilidades: [
      { nome: 'Forma de Sangue', desc: 'Normalmente ela está em forma de líquido de Sangue. Assim, tem resistência a balístico, corte, impacto, perfuração e Sangue 20, deslocamento 36 m, passa por canos, frestas e buracos como qualquer líquido e pode usar Afogar em Sangue, Arrancar Sangue e Invadir Órgãos. Perde esta habilidade quando é forçada à forma física (depois que o Enigma de Medo é desvendado).' },
    ],
    acoes: [
      at('Padrão', 'Mordida', 'Corpo a corpo', '3d20+15', '4d8+8', 'Dano de perfuração.'),
      at('Padrão', 'Garras', 'Corpo a corpo x2', '3d20+15', '4d6+6', 'Dano de corte.'),
      at('Padrão', 'Jato de Sangue', 'Distância · curto', '4d20+10', '4d8+8', 'Dano de Sangue.'),
      hab('Movimento', 'Sugar Sangue', 'Devora o corpo de um personagem adjacente que morreu nesta cena e recupera 40 PV.'),
      hab('Padrão', 'Afogar em Sangue (forma de Sangue)', 'Invade o nariz e a boca de um personagem em alcance curto e o afoga em sangue: ele fica asfixiado. No início de cada turno dele, pode testar Fortitude (DT 24); se passar, encerra a condição e expulsa a mulher afogada, em forma líquida, para um espaço adjacente.'),
      Object.assign(hab('Reação', 'Arrancar Sangue (forma de Sangue)', 'Sempre que é arrancada de um corpo que está afogando, leva junto parte do sangue da vítima: 6d6 de dano de Sangue e a vítima fica fraca.'), { dano: '6d6' }),
      Object.assign(hab('Movimento', 'Invadir Órgãos (forma de Sangue)', 'Invade órgãos vitais de um personagem que está afogando: 6d6 de dano de Sangue e ele fica enjoado.'), { dano: '6d6' }),
    ],
    enigma: 'Onde a mulher afogada assombra, toda fonte de água vira armadilha: torneiras, canos, privadas, chuveiros — tudo ligado ao encanamento é um possível ponto de aparição. Se alguém se aproxima de um deles, ela pode surgir em forma de líquido de Sangue, agarrar a pessoa e arrastá-la para os canos, onde a devora aos poucos. Enfrentá-la diretamente não adianta: ela foge pelo encanamento e se recupera. O único jeito de derrotá-la é bloquear todas as saídas de água, fechar o registro do local e então abrir todas as torneiras, forçando-a a se manifestar em forma física e sem ter para onde fugir quando estiver perto de ser derrotada.',
    desc: 'Uma lenda urbana que os pais contavam para as crianças não desperdiçarem água ("se deixar a torneira aberta, a mulher afogada desperta") e que ganhou proporções terríveis depois que um escritor famoso a transformou num conto de terror. Sua invocação está sempre ligada a mulheres que morreram afogadas de forma brutal e trágica, por acidente ou não. Ela se move como sangue líquido pelos encanamentos de casas assombradas, e dá para notá-la pela água avermelhada que sai das torneiras. Também ataca em surtos de sangue, puxando a vítima para dentro dos canos, afogando-a e devorando-a lentamente. Por ser uma criatura de Medo, é preciso investigar sua origem e fazer um ritual de abrir várias torneiras ao mesmo tempo para invocá-la por completo em forma física.' });

  A({ id: 'base-tita', img: 'tita-de-sangue', nome: 'Titã de Sangue', elemento: 'Sangue', vd: 220, tamanho: 'Enorme',
    presenca: 'DT 30 · 7d6 mental · NEX 70%+ é imune', presencaDano: '7d6',
    percepcao: '1d20+15', iniciativa: '2d20+10', defesa: 35, fortitude: '4d20+15', reflexos: '2d20+10', vontade: '1d20+10',
    pv: 550, resistencias: 'Balístico, impacto, perfuração e Sangue 20',
    attrs: { agi: 2, for: 5, int: 1, pre: 1, vig: 4 }, deslocamento: '12m / 8q',
    habilidades: [
      { nome: 'Sede de Sangue', desc: 'Os ataques do titã causam +4d6 de dano de Sangue em personagens machucados ou sangrando.' },
    ],
    acoes: [
      at('Padrão', 'Mordida', 'Corpo a corpo', '5d20+25', '4d12+10', 'Dano de perfuração.'),
      at('Padrão', 'Garras', 'Corpo a corpo x2', '5d20+25', '4d8+10', 'Dano de corte.'),
      Object.assign(hab('Livre', 'Estraçalhar', 'Se acertar a mordida, estraçalha o alvo: mais 4d12+10 de dano de perfuração e ele fica sangrando até o fim da cena (Reflexos DT 30 reduz o dano à metade e evita a condição).'), { dano: '4d12+10' }),
    ],
    desc: 'A maior versão já vista de um zumbi de Sangue: uma criatura com mais de quatro metros, uma massa de carne e sangue endurecida e musculosa, cheia de veias saltadas, com uma boca enorme de quatro quelíceras gigantes capazes de desfigurar para sempre quem sobreviver a um ataque. Só aparece em lugares com a Membrana enfraquecida onde houve massacres e carnificinas terríveis. Pode nascer de vários corpos aglomerados num só, ou de uma pessoa com exposição paranormal altíssima devorada pelo Sangue.' });

  A({ id: 'base-zumbi-sangue', img: 'zumbi-de-sangue', nome: 'Zumbi de Sangue', elemento: 'Sangue', vd: 20, tamanho: 'Médio',
    presenca: 'DT 15 · 2d6 mental · NEX 25%+ é imune', presencaDano: '2d6',
    percepcao: '1d20+10', iniciativa: '2d20+5', defesa: 17, fortitude: '2d20+5', reflexos: '2d20+5', vontade: '1d20+5',
    pv: 45, resistencias: 'Balístico, impacto e perfuração 5, Sangue 10',
    attrs: { agi: 2, for: 2, int: 0, pre: 1, vig: 2 }, deslocamento: '9m / 6q',
    acoes: [at('Padrão', 'Garras', 'Corpo a corpo x2', '2d20+5', '1d6+5', 'Dano de corte.')],
    desc: 'Quando cadáveres de mortes muito brutais ou dolorosas são abandonados num lugar, viram passagem para o Sangue devorá-los e tomar conta do corpo. A pele vira uma gosma vermelha, os ossos se desfazem em pura carne, os olhos são destruídos, os dentes crescem pontudos e as unhas viram garras enormes. O tempo de transformação varia com o corpo e o ambiente; dá para encontrar um cadáver no meio do processo, o que rende um zumbi mais fraco. São cegos e sentem as presenças pelo movimento do ar: a pele exposta é tão sensível que até a brisa mais leve dói e revela onde estão os alvos. Agem como feras descontroladas, sem raciocínio ou estratégia, movidos só por um frenesi obsessivo de devorar carne.' });

  A({ id: 'base-zumbi-bestial', img: 'zumbi-de-sangue-bestial', nome: 'Zumbi de Sangue Bestial', elemento: 'Sangue', vd: 100, tamanho: 'Grande',
    presenca: 'DT 20 · 4d6 mental · NEX 45%+ é imune', presencaDano: '4d6',
    percepcao: '2d20+10', iniciativa: '2d20+15', defesa: 23, fortitude: '3d20+10', reflexos: '2d20+5', vontade: '2d20+5',
    pv: 200, resistencias: 'Balístico, impacto e perfuração 5, Sangue 10',
    attrs: { agi: 2, for: 3, int: 0, pre: 2, vig: 3 }, periciasL: [['Furtividade', '2d20+13']], deslocamento: '12m / 8q',
    habilidades: [
      { nome: 'Furtivo e Letal', desc: 'Contra um personagem desprevenido, recebe +1d20 nos testes de ataque e, se acertar, cada ataque causa dois dados de dano extras do mesmo tipo.' },
      { nome: 'Instinto Predatório', desc: 'Não sofre penalidade em Furtividade por se mover no deslocamento normal.' },
    ],
    acoes: [
      at('Padrão', 'Mordida de Sangue', 'Corpo a corpo', '3d20+15', '2d10+5', 'Dano de perfuração.'),
      at('Padrão', 'Garras de Sangue', 'Corpo a corpo x2', '3d20+15', '2d6+5', 'Dano de corte.'),
    ],
    desc: 'Uma versão maior, mais forte e mais brutal do zumbi de Sangue. Costuma surgir de um cadáver torturado que sentiu dores indescritíveis antes de morrer, ou do corpo de alguém com exposição paranormal alta devorado por completo pelo Sangue. É pesado — chega ao triplo da massa do corpo original —, anda em quatro patas como um animal, e o crânio se parte ao meio a partir do topo, virando uma bocarra capaz de arrancar uma cabeça humana numa mordida. Diferente do zumbi comum, age com estratégia de predador: se esconde e espera para pegar as vítimas desprevenidas.' });

  // ---------------- CONHECIMENTO ----------------
  const C = { vulnerabilidades: 'Sangue' };
  A(Object.assign({}, C, { id: 'base-mascara', img: 'mascara-do-desespero', nome: 'Máscara do Desespero', elemento: 'Conhecimento', vd: 400, tipo: 'Relíquia', tamanho: 'Minúsculo',
    presenca: 'DT 45 · 10d8 mental', presencaDano: '10d8',
    percepcao: '6d20+35', iniciativa: '4d20+25', defesa: 55, fortitude: '5d20+35', reflexos: '4d20+25', vontade: '6d20+35',
    pv: 1200, imunidades: 'Condições, dano',
    attrs: { agi: 4, for: 4, int: 6, pre: 6, vig: 5 }, periciasL: [['Ciências', '6d20+35'], ['Ocultismo', '6d20+35'], ['Religião', '6d20+35']], deslocamento: 'Voo 12m / 8q',
    habilidades: [
      { nome: 'Destronar o Anfitrião', desc: 'A Máscara do Desespero é a única capaz de resolver o Enigma de Medo do Anfitrião.' },
      { nome: 'Potência do Conhecimento', desc: 'Nos testes de perícias baseadas em Intelecto, Presença e Vigor, a Máscara tem +35; nos baseados nos outros atributos, +25.' },
    ],
    acoes: [
      hab('Livre', 'Conjuração Verdadeira', 'Uma vez por turno, conjura qualquer ritual de Conhecimento, de qualquer círculo, com execução de até uma ação completa e custo de até 20 PE. A DT para resistir é 45.'),
      hab('Movimento', 'Onipresença', 'Vai para qualquer lugar da Realidade onde haja sombra ou escuridão, não importa a distância. Além disso, sabe tudo o que está acontecendo na Realidade ao mesmo tempo: ninguém consegue se esconder dela, e ela não precisa ver nem ouvir para usar suas habilidades.'),
      Object.assign(hab('Padrão', 'Reescrever Realidade', 'Reescreve a Realidade em alcance médio. Contra objetos, muda a composição, a posição e o estado da matéria de algo de até 1 tonelada (quem estiver vestindo ou empunhando o objeto pode testar Reflexos DT 45 para evitar). Contra seres, causa 10d6 de dano de Conhecimento, 10d6 de dano mental e uma condição qualquer (menos morrendo e enlouquecendo) em um ser (Vontade DT 45 reduz cada dano à metade e evita a condição).'), { dano: '10d6' }),
    ],
    enigma: 'A Máscara é indestrutível, e quem a usa também. Há registros de duas formas de enfrentá-la: abalar diretamente o Equilíbrio, quebrando as regras da Realidade através do Medo de um jeito inexplicável, ou destruir a razão dela com a brutalidade de quem porta a Relíquia de Sangue — o Diabo. Resolvido o enigma, ela perde a imunidade a dano e a Onipresença.',
    desc: 'O paranormal também pode se prender a objetos e lugares, mas a Máscara do Desespero não é só um objeto. Conhecida como a Relíquia do Conhecimento, é uma das manifestações mais antigas da Realidade — há quem acredite que existe desde antes da civilização humana. É uma máscara indestrutível com toda a verdade do Outro Lado: um rosto desesperado que guarda os segredos incompreensíveis, as memórias de tudo o que já existiu, todas as respostas. Quem a veste sabe tudo — e saber tudo é perder tudo: a mente do portador é soterrada e o ego, inexistido. O que resta se chama Magistrada, a executora das regras e arauta das promessas, com um único objetivo: proteger o equilíbrio da Realidade, seja lá o que isso signifique. Ela pode alterar memórias, eventos e a própria realidade. Sua presença distorce sombras, e muitos relatam ter sido levados a uma "dimensão das Sombras". O nome não vem do desespero que ela causa nos outros, mas do que espera quem decidir usá-la pelo resto da existência.' }));

  A(Object.assign({}, C, { id: 'base-anjo', img: 'anjo', nome: 'Anjo', elemento: 'Conhecimento', vd: 380, tamanho: 'Enorme',
    presenca: 'DT 40 · 10d6 mental', presencaDano: '10d6',
    percepcao: '5d20+25', iniciativa: '4d20+25', defesa: 57, fortitude: '5d20+25', reflexos: '4d20+25', vontade: '5d20+30',
    pv: 1111, imunidades: 'Condições de paralisia, dano e efeitos de Conhecimento', resistencias: 'Dano 50',
    attrs: { agi: 4, for: 5, int: 5, pre: 5, vig: 5 }, deslocamento: 'Voo 24m / 16q',
    habilidades: [
      { nome: 'Julgamento', desc: 'O anjo é o Conhecimento em forma física, uma criatura que julga o saber. Sempre que um ser sofre dano de Conhecimento das asas ou dos olhares do anjo, também sofre dano mental igual à metade desse dano (depois das resistências). Quem chega a Sanidade 0 assim tem a mente colapsada pelo julgamento: é inexistido e morre na hora.' },
    ],
    acoes: [
      at('Padrão', 'Asas do Conhecimento', 'Corpo a corpo x2', '5d20+40', '4d10+40', 'Dano de Conhecimento.'),
      at('Padrão', 'Olhares do Saber', 'Distância x2 · longo', '4d20+40', '6d8+20', 'Dano de Conhecimento.'),
      hab('Livre', 'Faixas Detentoras', 'Se acertar as asas num ser Médio ou menor, pode tentar agarrá-lo com as faixas que prendem as asas (teste 5d20+45). O ser agarrado também fica fascinado. Segura um ser por vez e continua podendo usar as asas.'),
      Object.assign(hab('Padrão', 'Chamas Reveladoras', 'Um círculo de chamas douradas se espalha até alcance médio: todos na área sofrem 10d8 de dano de Conhecimento (Vontade DT 43 reduz à metade). Quem sofre dano ganha uma auréola sobre a cabeça e, até o fim da cena, o anjo sabe exatamente onde está cada um com auréola, ignorando furtividade, invisibilidade e ilusões.'), { dano: '10d8' }),
      Object.assign(hab('Completa', 'Raio Dourado', 'Uma vez por cena, dispara um raio dourado do olho central: todos numa linha de 3 m em alcance longo sofrem 15d8+50 de dano de Conhecimento (Reflexos DT 43 reduz à metade).'), { dano: '15d8+50' }),
    ],
    enigma: 'Seres de puro Conhecimento, os anjos seguem um alinhamento de Justiça Perfeita — e podem ser enganados por ele. Um anjo que julgue errado pode cair e ficar ao alcance dos mortais. Resolvido o enigma, ele perde a resistência a dano, o voo e o Julgamento.',
    desc: 'Poucas experiências paranormais registradas pela humanidade têm o peso da visita de um anjo: uma manifestação que surge numa transcendência espontânea, descrita por ocultistas de épocas, lugares e culturas completamente diferentes. Todos falam de um momento inesquecível, indescritível, revelador e aterrorizante. Só de ser observado, o anjo pode desmontar a sanidade de alguém, derretendo seus olhos, que escorrem como lágrimas douradas. Escritos enigmáticos o chamam de "o rosto da verdade impossível" ou "uma resposta indesejada" — como se fosse o próprio Conhecimento do Outro Lado em forma de criatura. Poderia ser só uma projeção de mentes enlouquecidas, mas há grupos inteiros que descrevem o mesmo encontro. Não há registro de um anjo desde o século XIII; o que se sabe é que todos que encontraram um foram tocados por algo maligno e profundo, e nunca mais foram os mesmos.' }));

  A(Object.assign({}, C, { id: 'base-bicho-papao', img: 'bicho-papao', nome: 'Bicho-Papão', elemento: 'Conhecimento', vd: 300, tamanho: 'Grande',
    presenca: 'DT 35 · 7d8 mental · NEX 90%+ é imune', presencaDano: '7d8',
    percepcao: '5d20+20', iniciativa: '5d20+20', defesa: 41, fortitude: '4d20+15', reflexos: '5d20+25', vontade: '5d20+20',
    pv: 750, resistencias: 'Balístico, corte, impacto e Conhecimento 20',
    attrs: { agi: 5, for: 4, int: 3, pre: 5, vig: 4 }, periciasL: [['Atletismo', '4d20+15'], ['Furtividade', '5d20+18']], deslocamento: '15m / 10q',
    habilidades: [
      { nome: 'Tamanho Adaptável', desc: 'Consegue se esconder em lugares menores que ele, encolhendo de forma paranormal para qualquer categoria de tamanho menor. Além disso, seu deslocamento não diminui por andar furtivamente ou escalar.' },
      { nome: 'Tormento Infantil', desc: 'Fica desprevenido enquanto ouve uma cantiga de ninar ou outra música infantil. E, se ouvir uma criança chorando, usa todas as ações para encontrar e silenciar a fonte do choro.' },
      { nome: 'Destruir Mente', desc: 'Devora a mente assustada das vítimas: cada acerto das garras atormentadoras num alvo perturbado causa também 1d8 de dano mental.' },
    ],
    acoes: [
      at('Padrão', 'Garras Atormentadoras', 'Corpo a corpo x3', '5d20+35', '4d10+10', 'Dano de Conhecimento.'),
      Object.assign(hab('Movimento', 'Atormentar', 'Manda sussurros e perturbações para um ser em alcance curto: 3d8 de dano mental (Vontade DT 30 reduz à metade). Se estiver escondido do alvo, o dano aumenta em +3d8.'), { dano: '3d8' }),
      Object.assign(hab('Completa', 'Saltar e Assustar', 'Escondido de um ser em alcance curto, sai do esconderijo e se aproxima dele enquanto o corpo cresce e se retorce numa forma apavorante: o ser sofre 10d8 de dano mental (Vontade DT 35 reduz à metade).'), { dano: '10d8' }),
    ],
    desc: 'Nasceu da história que os pais contam para os filhos obedecerem: o medo de tantas crianças virou uma aberração poderosíssima que espreita nos telhados de casas com crianças pequenas. É uma figura encapuzada e alongada, como uma centopeia de braços e pernas humanos, que rasteja por telhados e entra por dutos, chaminés e janelas esquecidas abertas, se escondendo em qualquer canto, mesmo em espaços menores que ela. É inteligente: fala com as vítimas durante o sono, com sussurros e cantigas macabras, plantando medos, paranoias e alucinações que crescem dia após dia. Certas cantigas a distraem, e o choro de uma criança a enfurece — dá para enganá-la ou atraí-la com esses sons. Quando a sanidade da vítima já está em pedaços, o bicho-papão se revela da forma mais apavorante possível antes de devorá-la — afinal, quem tem mais medo é mais gostoso. Você nunca sabe o que está debaixo da cama.' }));

  A(Object.assign({}, C, { id: 'base-espreitador', img: 'espreitador', nome: 'Espreitador', elemento: 'Conhecimento', vd: 220, tamanho: 'Médio',
    presenca: 'DT 30 · 7d6 mental · NEX 70%+ é imune', presencaDano: '7d6',
    percepcao: '3d20+15', iniciativa: '4d20+15', defesa: 34, fortitude: '2d20+10', reflexos: '4d20+15', vontade: '3d20+15',
    pv: 500, imunidades: 'Dano',
    attrs: { agi: 4, for: 2, int: 3, pre: 3, vig: 2 }, periciasL: [['Furtividade', '4d20+20']], deslocamento: '12m / 8q',
    acoes: [
      at('Padrão', 'Pancada', 'Corpo a corpo x2', '2d20+10', '1d6+2', 'Dano de impacto.'),
      hab('Movimento', 'Correr pelas Frestas', 'Teleporta-se para qualquer espaço em alcance longo, desde que haja uma pequena fresta no caminho (um espaço Pequeno ou menor totalmente cercado por outro objeto ou superfície, como a fresta de uma porta entreaberta ou um buraquinho na parede).'),
      Object.assign(hab('Completa', 'Espreitar', 'Uma vez por cena, adjacente a um ser que esteja dormindo, causa 10d6 de dano mental nele (Vontade DT 30 reduz à metade). Se a vítima ficar enlouquecendo por isso, o espreitador pode criar uma cópia observada dela.'), { dano: '10d6' }),
      hab('Padrão', 'Cópia Observada', 'Cria uma cópia de um ser que deixou enlouquecendo com Espreitar. A cópia usa a ficha do ser, mas causa dano de Conhecimento no lugar do dano normal, não conjura rituais nem usa habilidades paranormais e dura até o fim da cena.'),
    ],
    enigma: 'Para derrotá-lo, quem está sendo espreitado precisa atraí-lo para fora do esconderijo fingindo dormir no escuro. Exatamente às 2h11, se achar que o ambiente é seguro, o espreitador sai para observar a vítima de perto. Nesse momento, a porta do esconderijo de onde ele saiu precisa ser fechada antes que ele volte, deixando-o encurralado: ou ele luta com os agentes, ou tenta fugir por outra fresta. Encurralado, perde a imunidade a dano.',
    desc: 'Uma forma cinza, curvada e asquerosa, de pele rugosa e flácida. A cabeça tem dezenas de olhos de tamanhos e formatos impossíveis, todos com pupilas amarelas que se multiplicam enquanto ele observa. Treme o tempo todo, como se estivesse com frio, ansioso ou com medo. Dos olhos escorre uma enxurrada de lágrimas que formam poças no chão, e dentro da boca cheia de dentes longos e tortos um grande olho amarelo se mexe sem parar, tentando ver tudo ao mesmo tempo. Há mais olhos nos ombros e joelhos, e os dedos longuíssimos tremem e se esfregam como numa crise de pânico; da garganta sai um som engasgado, abafado pelo olho. Quando se manifesta, escolhe um alvo para assombrar e persegue todos que se envolvem com essa pessoa ou objeto, devorando a sanidade da vítima ao roubar suas noites de sono. Quem é observado sofre de insônia grave e vê olhos amarelos espiando pelas frestas, com saliva que parece lágrima pingando no chão. "Você verificou se fechou a porta?"' }));

  A(Object.assign({}, C, { id: 'base-estrangeiro', img: 'estrangeiro', nome: 'Estrangeiro', elemento: 'Conhecimento', elementos2: ['Energia'], vd: 340, tamanho: 'Grande',
    presenca: 'DT 40 · 10d6 mental · NEX 99%+ é imune', presencaDano: '10d6',
    percepcao: '5d20+25', iniciativa: '3d20+20', defesa: 50, fortitude: '3d20+15', reflexos: '3d20+20', vontade: '5d20+25',
    pv: 750, imunidades: 'Dano',
    attrs: { agi: 3, for: 5, int: 5, pre: 5, vig: 3 }, periciasL: [['Ciências', '5d20+20'], ['Ocultismo', '5d20+20'], ['Furtividade', '3d20+20']], deslocamento: 'Voo 15m / 10q',
    acoes: [
      at('Padrão', 'Toque Sutil', 'Corpo a corpo x3', '5d20+35', '4d8+10', 'Dano de Conhecimento.'),
      at('Padrão', 'Rajada Psíquica', 'Distância x2 · extremo', '5d20+35', '4d10+20', 'Dano de Conhecimento.'),
      hab('Livre', 'Comandar', 'Comanda mentalmente seres de mente inferior. Sempre que causa dano com a rajada psíquica, o alvo faz Vontade (DT 35); se falhar, cumpre no próximo turno uma ordem do Estrangeiro, dada como parte desta ação: Atacar (ataca um aliado com a arma que está segurando, sem gastar PE), Render-se (cai no chão e joga as armas numa direção aleatória em alcance curto) ou Fugir (se afasta do Estrangeiro do jeito mais eficiente). Seres com Intelecto 5 ou mais são imunes.'),
      hab('Livre', 'Apagar Memória', 'Quem enlouquece pelos ataques e efeitos do Estrangeiro tem um destino diferente: ou ele passa a controlar totalmente as ações do personagem, ou apaga a memória da vítima e devolve 1d4 de Sanidade, fazendo-a duvidar que ele exista e que o encontro aconteceu.'),
      Object.assign(hab('Livre', 'Oblívio', 'Quem sofre dano do toque sutil esquece por um momento que o Estrangeiro existe (Vontade DT 30 evita): passa a considerá-lo invisível e esquece qualquer interação com ele. No fim de cada turno, repete o teste; se passar, volta a percebê-lo e encerra o efeito, mas sofre 6d6 de dano mental. Quem está incubando uma larva não pode repetir o teste.'), { dano: '6d6' }),
      hab('Completa', 'Incubar', 'Toca um ser adjacente que esteja alheio à sua presença (sob Oblívio) e coloca uma larva dentro dele. Enquanto incuba a larva, o Estrangeiro tem acesso total à mente do hospedeiro, lendo pensamentos e memórias mesmo à distância. A larva consome a Sanidade: 1d6 de dano mental no início de cada cena. Quando a Sanidade chega a 0, um novo Estrangeiro sai da cabeça da vítima, que morre na hora.'),
    ],
    enigma: 'As intenções do Estrangeiro são complexas e precisam ser decifradas. Só investigando os sinais que ele deixa e aprendendo sua linguagem e suas mensagens enigmáticas dá para tentar se comunicar com ele e entender como usar suas tecnologias paranormais para derrotá-lo. Com as intenções decifradas, ele perde a imunidade a dano (mas continua imune a dano de Conhecimento) e não pode mais usar Incubar.',
    desc: 'Mensagens misteriosas em horários específicos, sinais incompreensíveis captados por receptores, fenômenos bizarros em lugares isolados sem vítimas aparentes: o que acontece quando uma entidade decide se comunicar ativamente com a Realidade? Com a expansão das tecnologias de comunicação, sinais estranhos começaram a chegar dos pontos mais distantes do universo, e governos montaram equipes para falar com alienígenas — mas a resposta que veio do Outro Lado não era a esperada. O Estrangeiro é muito inteligente, de motivações complexas, parece ter uma linguagem própria e consegue aprender outras. Quem relata um encontro fala de abdução, sempre no mesmo horário da madrugada: uma forma bizarra observando pela janela, mesmo em andares altos, e um som específico e assustador. Aparelhos digitais reagem a ele, com sigilos surgindo e mudando nas telas como mensagens. Depois disso, os relatos deixam de fazer sentido: todos voltam à vida normal, mas com um desconforto que não sabem explicar — como se algo estivesse faltando, ou melhor, crescendo. Ele parece estar em vários lugares ao mesmo tempo e age como se viesse de uma civilização superior e hierarquizada. Seria só o medo de alienígenas capazes de nos destruir, ou existem segredos da Realidade que ainda não entendemos?' }));

  A(Object.assign({}, C, { id: 'base-existido', img: 'existido', nome: 'Existido', elemento: 'Conhecimento', vd: 20, tamanho: 'Médio',
    presenca: 'DT 14 · 1d6 mental · NEX 25%+ é imune', presencaDano: '1d6',
    percepcao: '2d20+5', iniciativa: '1d20+5', defesa: 13, fortitude: '2d20', reflexos: '1d20', vontade: '2d20+10',
    pv: 36, resistencias: 'Balístico, corte e impacto 5, Conhecimento 10',
    attrs: { agi: 1, for: 1, int: 4, pre: 2, vig: 2 }, periciasL: [['Ciências', '4d20+10'], ['Ocultismo', '4d20+10']], deslocamento: '9m / 6q',
    acoes: [
      at('Padrão', 'Pancada', 'Corpo a corpo', '1d20+5', '1d4+1', 'Dano de impacto.'),
      Object.assign(hab('Livre', 'Brilho Enlouquecedor', 'Uma vez por rodada, faz as marcas douradas brilharem: todos em alcance médio que conseguem vê-lo sofrem 1d6 de dano mental (Vontade DT 14 reduz à metade).'), { dano: '1d6' }),
      hab('Movimento', 'Fortalecimento Paranormal', 'Até o fim da cena, recebe +1d20 em todos os testes de Agilidade, Força e Vigor, e as pancadas causam +2d4 de dano de Conhecimento. Só pode usar se já tiver causado dano mental em alguém com o Brilho Enlouquecedor nesta cena.'),
    ],
    desc: 'No submundo ocultista há um ditado repetido em todas as línguas, lugares e épocas: "Saber tudo é perder tudo." O existido já foi humano; hoje é uma casca que tenta desesperadamente continuar existindo e faz o que for preciso para ser observado por alguém consciente. É alguém que foi longe demais, atravessou a barreira do Conhecimento e entendeu o Outro Lado por completo — lembrou da verdade impossível e não consegue esquecê-la. Só lhe resta repetir o próprio nome, tentando ser reconhecido. O corpo é coberto de textos com frases que, ao longo da história, deram origem ao Medo; quando se sente ameaçado, essas palavras tatuadas brilham em dourado e ele se defende com violência de quem tenta destruir a casca que um dia representou a mentira da sua existência.' }));

  A(Object.assign({}, C, { id: 'base-lembrado', img: 'lembrado', nome: 'Lembrado', elemento: 'Conhecimento', vd: 100, tamanho: 'Médio',
    presenca: 'DT 20 · 4d6 mental · NEX 45%+ é imune', presencaDano: '4d6',
    percepcao: '2d20+10', iniciativa: '2d20+10', defesa: 22, fortitude: '2d20+5', reflexos: '2d20', vontade: '2d20+10',
    pv: 180, resistencias: 'Balístico, corte e impacto 10, Conhecimento 20',
    attrs: { agi: 2, for: 2, int: 4, pre: 2, vig: 2 }, periciasL: [['Ciências', '4d20+10'], ['Ocultismo', '4d20+10']], deslocamento: '9m / 6q',
    habilidades: [{ nome: 'Aura Manifestada', desc: 'Uma aura dourada de rostos flutuantes cerca o lembrado e grita com quem se aproxima: personagens em alcance curto sofrem –2d20 em todos os testes.' }],
    acoes: [
      at('Padrão', 'Pancada', 'Corpo a corpo x2', '2d20+5', '2d4+7', 'Dano de impacto.'),
      Object.assign(hab('Padrão', 'Expandir Aura', 'Expande a aura: seres em alcance curto sofrem 6d6 de dano mental (Vontade DT 20 reduz à metade).'), { dano: '6d6' }),
    ],
    desc: 'Quem convive com muita exposição paranormal acaba criando uma espécie de resistência psicológica aos traumas do Conhecimento — uma barreira capaz de aguentar as lembranças mais enlouquecedoras. Mas, quando essa barreira se rompe e o Conhecimento consome a pessoa por completo, segredos proibidos invadem a mente como uma enxurrada e ela se desintegra. É o mesmo processo que cria um existido, só que amplificado por toda essa resistência acumulada, e o resultado é uma manifestação ainda mais intensa: o lembrado. Amaldiçoado pelo desespero e indiferente à própria existência, ele só quer virar uma história memorável. Gritando o nome que recebeu do Outro Lado, é capaz das maiores atrocidades só para nunca ser esquecido.' }));

  A(Object.assign({}, C, { id: 'base-ocioso', img: 'ocioso', nome: 'Ocioso', elemento: 'Conhecimento', vd: 260, tamanho: 'Grande',
    presenca: 'DT 35 · 8d6 mental · NEX 80%+ é imune', presencaDano: '8d6',
    percepcao: '5d20+15', iniciativa: '1d20', defesa: 37, fortitude: '3d20+15', reflexos: '1d20', vontade: '5d20+20',
    pv: 390, resistencias: 'Balístico, corte, impacto e Conhecimento 20',
    attrs: { agi: 1, for: 5, int: 1, pre: 5, vig: 3 }, deslocamento: 'Voo 0m / 0q',
    habilidades: [{ nome: 'Sempre Presente', desc: 'No começo de cada cena, escolhe como alvo um personagem que consiga ver. Só o alvo enxerga o ocioso; para todos os outros, ele é invisível.' }],
    acoes: [
      at('Reação', 'Retaliação', 'Teleporte + corpo a corpo', '5d20+30', '4d10+20', 'Toda vez que é atacado ou alvo de uma habilidade, teleporta-se para perto de quem o atacou e faz um ataque corpo a corpo contra ele (dano de impacto não letal).'),
      hab('Livre', 'Permanecer Próximo', 'Uma vez por rodada, teleporta-se para qualquer ponto dentro do campo de visão do alvo.'),
      Object.assign(hab('Completa', 'Aterrorizar', 'Ele fica lá. Parado. O corpo distorcido e o olhar profundo parecem entrar na alma do alvo, que sofre 4d10+10 de dano mental se estiver adjacente.'), { dano: '4d10+10' }),
    ],
    desc: '"Ele nunca se move, mas está sempre lá." O ocioso aterroriza e desestabiliza as vítimas aos poucos, observando-as passivamente em todo lugar. Diferente da maioria das criaturas de Conhecimento, não parece ter vontade própria nem agir sozinho. Quem é perseguido por ele diz que ele só observa, parado, em todos os lugares e a todo momento, enquanto ninguém mais o vê, como uma alucinação constante. As vítimas ficam claustrofóbicas e passam a viver só em lugares abertos, porque entrar num elevador ou num armário significaria ter o ocioso ali dentro, olhando de perto, muito perto. Ele parece ilusão, mas é real e perigoso — só para quem consegue vê-lo. Há quem tenha arrancado ou costurado os próprios olhos, já que ele parece deixar de existir quando o alvo fecha os olhos. O ocioso não ataca por conta própria, mas reage a qualquer agressão, normalmente incapacitando a vítima sem matá-la. Por isso, muitas são encontradas mortas sozinhas em casa, com pernas ou coluna quebradas e mensagens desesperadas por perto, escritas enquanto morriam de fome e sede, observadas por ele até o fim.' }));

  A(Object.assign({}, C, { id: 'base-parasita', img: 'parasita-de-culpa', nome: 'Parasita de Culpa', elemento: 'Conhecimento', elementos2: ['Sangue', 'Morte'], vd: 60, tamanho: 'Médio', vulnerabilidades: '',
    presenca: 'DT 20 · 2d6 mental · NEX 35%+ é imune', presencaDano: '2d6',
    percepcao: '4d20', iniciativa: '2d20', defesa: 15, fortitude: '1d20+10', reflexos: '2d20+10', vontade: '4d20+10',
    pv: 90, imunidades: 'Dano (exceto o causado pelo hospedeiro)',
    attrs: { agi: 2, for: 0, int: 4, pre: 4, vig: 1 }, periciasL: [['Furtividade', '2d20+15']], deslocamento: '6m / 4q',
    habilidades: [{ nome: 'Devorar Culpa', desc: 'Se alimenta da culpa e dos traumas de um hospedeiro. Quando se fixa num ser dormindo, sua influência se espalha: todos os seres dormindo em alcance médio ficam presos num sonho compartilhado (veja o Enigma de Medo) até o parasita ser derrotado ou o hospedeiro morrer ou enlouquecer.' }],
    acoes: [
      at('Padrão', 'Pancada', 'Corpo a corpo', '1d20', '1d4', 'Dano de impacto.'),
      hab('Completa', 'Fixar', 'Aproxima-se de um personagem dormindo. Ele faz um teste de Percepção (com –2d20, por estar dormindo) contra a Furtividade do parasita (2d20+15). Se vencer, acorda antes e a criatura foge; se perder, vira hospedeiro do parasita.'),
      Object.assign(hab('Completa', 'Atormentar', 'Fixado num hospedeiro, atormenta a mente dele e de todos que mantém inconscientes: no início de cada cena do sonho, todos dentro do sonho sofrem 2d6 de dano mental (Vontade DT 20 reduz à metade).'), { dano: '2d6' }),
      hab('Completa', 'Cópias do Hospedeiro', 'Fixado num hospedeiro, cria uma cópia dele feita de Conhecimento: mesmas estatísticas do original, mas com 20 PV e todo dano de Conhecimento. Mantém até quatro cópias por vez. Uma cópia criada dentro do sonho usa a Presença do parasita no lugar dos atributos e causa dano mental no lugar do normal.'),
    ],
    enigma: 'Os personagens precisam perceber que estão num sonho compartilhado e descobrir qual deles é o hospedeiro. Depois, o hospedeiro tem que enfrentar e derrotar as manifestações dentro do sonho — sozinho. O sonho é uma sequência de cenas na mente dos personagens; tirando eles próprios, tudo ali é construído pelo Conhecimento. Lá dentro, os agentes agem normalmente conforme o tipo de cena simulada; o mestre decide como podem perceber que é um sonho e quais ameaças vão enfrentar.',
    desc: 'Uma criatura disforme que se alimenta da culpa que desperta nas vítimas com pesadelos e ilusões terríveis. Costuma usar alucinações baseadas em sentimentos mal resolvidos, distorcendo pessoas e acontecimentos do passado da vítima para criar uma situação desesperadora. Cada parasita tem suas próprias motivações e métodos, e cada um tem um jeito específico de ser derrotado — desvendar a ilusão e encarar a verdade, ou aceitar a culpa por completo —, mas todos querem a mesma coisa: pressionar psicologicamente pela culpa e se fortalecer com isso. Curiosamente, alguns se dissipam ou nem se importam em ser destruídos depois de se alimentar. Ninguém entende esse comportamento autodestrutivo, mas as sequelas raramente são superadas: mesmo sabendo que eram ilusões, as memórias continuam reais.' }));

  A(Object.assign({}, C, { id: 'base-rastejador', img: 'rastejador-sombrio', nome: 'Rastejador Sombrio', elemento: 'Conhecimento', elementos2: ['Sangue'], vd: 180, tamanho: 'Médio',
    presenca: 'DT 25 · 6d6 mental · NEX 60%+ é imune', presencaDano: '6d6',
    percepcao: '3d20+15', iniciativa: '4d20+15', defesa: 41, fortitude: '3d20+15', reflexos: '4d20+15', vontade: '3d20+10',
    pv: 330, resistencias: 'Balístico, corte e impacto 10, Conhecimento 20',
    attrs: { agi: 4, for: 3, int: 3, pre: 3, vig: 3 }, periciasL: [['Furtividade', '4d20+15'], ['Ocultismo', '3d20+15']], deslocamento: '12m / 8q',
    habilidades: [{ nome: 'Vulnerabilidade a Luz', desc: 'Exposto diretamente a uma luz forte que o ilumine por inteiro, sofre –10 na Defesa e perde Desespero, Rastejar e Tentáculos das Sombras.' }],
    acoes: [
      at('Padrão', 'Toque da Dor', 'Corpo a corpo x3', '4d20+20', '4d8+5', 'Dano de Conhecimento.'),
      hab('Livre', 'Desespero', 'O toque desperta dor e agonia: sempre que um ser sofre dano do toque da dor, sofre a mesma quantidade em dano mental (Vontade DT 25 reduz o dano mental à metade).'),
      hab('Livre', 'Rastejar', 'Usa as sombras para se aproximar. Até o início do próximo turno, se estiver com cobertura ou camuflagem, recebe +10 em Furtividade e não tem o deslocamento reduzido por se mover furtivamente.'),
      Object.assign(hab('Movimento', 'Tentáculos das Sombras', 'Crava as garras no chão e projeta as fibras do corpo pelas sombras até três seres em alcance médio, que ficam agarrados (Reflexos DT 28 evita). Com uma ação de movimento, pode arrastar até três vítimas presas assim para outros pontos em alcance médio. No seu turno, a vítima pode tentar se soltar normalmente; no fim de cada turno dela ainda presa, sofre 4d6 de dano mental.'), { dano: '4d6' }),
    ],
    desc: 'Já sentiu que alguém te seguia andando sozinho na rua ao entardecer, mas ao olhar em volta só havia o vento na calçada vazia? Talvez você não estivesse sozinho. O rastejador sombrio é uma entidade maligna que se aproxima devagar das vítimas, escondido em sombras distorcidas. É inteligente e sádico, sempre escolhendo causar o máximo de dor possível, física e psicológica. Os poucos sobreviventes contam ter visto, pelo canto do olho, uma figura humana nas sombras, de sobretudo e chapéu escondendo o rosto. Quando se revela, uma bocarra se abre no rosto acinzentado que usa para se camuflar, e de dentro da roupa saem tentáculos longos que se infiltram pelo chão e pelas paredes como se a própria escuridão andasse até as vítimas. Num lugar totalmente iluminado ele não consegue se esconder e, encurralado, age de forma muito mais irracional e animalesca.' }));

  A(Object.assign({}, C, { id: 'base-silhueta', img: 'silhueta', nome: 'Silhueta', elemento: 'Conhecimento', vd: 360, tamanho: 'Médio',
    presenca: 'DT 40 · 8d8 mental', presencaDano: '8d8',
    percepcao: '5d20+25', iniciativa: '4d20+20', defesa: 55, fortitude: '4d20+20', reflexos: '4d20+20', vontade: '5d20+25',
    pv: 500, imunidades: 'Condições de paralisia, efeitos e dano de Conhecimento, manobras de combate', resistencias: 'Dano 30',
    attrs: { agi: 4, for: 4, int: 5, pre: 5, vig: 4 }, deslocamento: '12m / 8q',
    habilidades: [
      { nome: 'Aura Tangível', desc: 'Qualquer ser ou item que toque a silhueta sofre 20d12 de dano de Conhecimento (Fortitude DT 42 reduz à metade) e, se chegar a 0 PV, é desintegrado na hora. Cada ser ou item só sofre esse dano uma vez por turno.' },
      { nome: 'Conhecimento Verdadeiro', desc: 'A silhueta alcançou o Outro Lado pelo Conhecimento e sabe tudo: testes de Intelecto e Presença com +25, e de Agilidade, Força e Vigor com +20.' },
    ],
    acoes: [
      hab('Livre', 'Reescrever a Realidade', 'Enquanto se desloca, reescreve a Realidade com seus sigilos: todos os objetos em alcance curto podem virar outros objetos de mesmo tamanho. Seres vivos e o que estiverem vestindo ou segurando não são afetados.'),
      Object.assign(hab('Padrão', 'Toque Devastador', 'Raramente é agressiva, mas quando precisa tirar algo do caminho simplesmente toca, causando o dano da aura tangível. Pode tocar até dois seres e/ou objetos com esta ação.'), { dano: '20d12' }),
    ],
    desc: 'A ausência consciente de si mesma. A silhueta é um acontecimento terrível e raríssimo: a manifestação de alguém que foi inexistido pelo Conhecimento, mas continua na Realidade pelo eco das próprias memórias. Olhar para ela incomoda a vista: é uma forma humana vazia, cercada de sigilos do Outro Lado que flutuam como se reescrevessem a Realidade a cada instante, reprogramando tudo em volta a cada movimento. É lenta, calma e vazia, e emite um som constante parecido com sinos distantes distorcidos por um eco sintético. Parece passiva, mas tudo o que a toca é inexistido pelo Conhecimento que vaza dela. Perceber esse vazio costuma deixar traumas psicológicos e existenciais — quem olha para o abismo do Conhecimento por tempo demais é observado de volta pelo Outro Lado.' }));

  A(Object.assign({}, C, { id: 'base-vulto', img: 'vulto', nome: 'Vulto', elemento: 'Conhecimento', vd: 40, tamanho: 'Médio',
    presenca: 'DT 15 · 3d6 mental · NEX 30%+ é imune', presencaDano: '3d6',
    percepcao: '2d20+5', iniciativa: '4d20+5', defesa: 19, fortitude: '1d20', reflexos: '4d20+5', vontade: '2d20+5',
    pv: 60, resistencias: 'Balístico, corte e perfuração 5, Conhecimento 10',
    attrs: { agi: 4, for: 2, int: 2, pre: 2, vig: 1 }, periciasL: [['Furtividade', '4d20+10']], deslocamento: '12m / 8q',
    habilidades: [{ nome: 'Aura Tangível', desc: 'O vulto procura gente assustada para se alimentar dos sustos: seus ataques contra pessoas sob qualquer condição de medo causam +2d6 de dano de Conhecimento.' }],
    acoes: [
      at('Padrão', 'Toque Macabro', 'Corpo a corpo x2', '4d20+10', '2d6', 'Dano de Conhecimento.'),
      hab('Completa', 'Plantar Paranoia', 'Sacode a Membrana e faz aparecer coisas que não estão lá: cada personagem em alcance médio fica abalado (Vontade DT 15 evita); quem já estiver abalado fica apavorado. Se o vulto estiver escondido, cada personagem sofre –1d20 nesse teste.'),
    ],
    desc: 'Em lugares com a Membrana danificada, às vezes é difícil separar o que é real da paranoia: sons que não existem, temperatura que muda sem motivo, vultos se mexendo — coisas comuns para quem entra na neblina causada por uma Membrana frágil. É dessa paranoia que nasce o vulto: uma criatura que nem estava ali, mas que o Outro Lado cria a partir da imaginação assustada de alguém e transforma numa casca física. Ele toma forma a partir do susto de uma possibilidade, como uma figura humana feita de névoa sólida — e causa estragos bem reais.' }));
  // ---------------- ENERGIA ----------------
  const E = { vulnerabilidades: 'Conhecimento', sentidos: 'Visão no escuro' };

  A(Object.assign({}, E, { id: 'base-anfitriao', img: 'anfitriao', nome: 'Anfitrião', elemento: 'Energia', elementos2: ['Conhecimento', 'Medo'], vd: 413, tamanho: 'Médio',
    presenca: 'DT 45 · 10d8 mental', presencaDano: '10d8',
    percepcao: '6d20+25', iniciativa: '7d20+35', defesa: 59, fortitude: '5d20+25', reflexos: '7d20+35', vontade: '6d20+25',
    pv: 1413, imunidades: 'Condições de paralisia, dano, dano e efeitos de Energia',
    attrs: { agi: 7, for: 5, int: 6, pre: 6, vig: 5 }, deslocamento: '12m / 8q',
    habilidades: [
      { nome: 'Transformar a Morte', desc: 'Só o caos sem lógica nenhuma do Anfitrião consegue bater de frente com o Deus da Morte, que está em todos os momentos do tempo ao mesmo tempo. Por isso ele é o único capaz de resolver o Enigma de Medo do Deus da Morte.' },
      { nome: 'Potência de Energia', desc: 'O Anfitrião é bom em tudo do jeito mais absurdo possível: em testes de perícias baseadas em Agilidade e Intelecto ele soma +35, e nas perícias dos outros atributos, +25.' },
      { nome: 'Ato 1', desc: 'O combate começa com o Anfitrião se dividindo em cinco "personagens" separados: Amphitruo, Aeneas, Liber, Silenus e Plautus. Cada faceta usa a mesma ficha do Anfitrião, mas tem só 250 PV e resistência a dano 20, e só pode usar as ações que trazem o próprio nome entre parênteses. Quando as cinco forem derrubadas, elas se juntam de novo e começa o Ato 2.' },
      { nome: 'Ato 2', desc: 'O Anfitrião volta a ser um só, com todos os seus PV cheios. Agora ele pode usar qualquer habilidade da ficha, inclusive as de todas as cinco facetas, e faz até 3 ações padrão por rodada, contanto que sejam ações diferentes. A partir daqui, a Trilha Sonora e a Roleta Maluca entram em jogo.' },
    ],
    acoes: [
      Object.assign(hab('Livre', 'Trilha Sonora (Ato 2)', 'Durante o Ato 2, a música de abertura do "programa" do Anfitrião toca por todo o lugar e não sai da cabeça de ninguém. No início de cada turno dele, todo ser em alcance longo sofre 2d10 de dano mental.'), { dano: '2d10' }),
      Object.assign(hab('Livre', 'Roleta Maluca (Ato 2)', 'No começo do turno do Anfitrião, ele "gira a roleta" para cada ser em alcance longo: role 1d6 para cada um. Se o mesmo resultado sair mais de uma vez para alguém, os efeitos se acumulam. 1: –5 na Defesa até o fim da cena. 2: o ser precisa gastar uma ação completa fazendo coisas sem sentido no seu turno; se não fizer, sofre 4d10 de dano mental no fim do turno. 3: sofre 4d20 de dano de Energia. 4: –1d20 em Pontaria até o fim da cena. 5: –1d20 em Luta até o fim da cena. 6: dá sorte, nada acontece.'), { dano: '1d6' }),
      Object.assign(hab('Padrão', 'Teatro (Amphitruo)', 'O Anfitrião joga na mente do alvo a imagem de um texto quase impossível de entender, e a vítima tem poucos segundos para decorar e recitar tudo sem errar uma palavra. Se não conseguir, sofre 10d6 de dano mental. Para evitar, o alvo passa em Artes (DT 35) — interpretando como se a vida dependesse disso — ou em Vontade (DT 45).'), { dano: '10d6' }),
      Object.assign(hab('Padrão', 'Queimar (Aeneas)', 'Solta um cone de chamas multicoloridas em alcance médio. Todos os seres dentro do cone sofrem 10d6+20 de dano de Energia (Reflexos DT 45 reduz à metade).'), { dano: '10d6+20' }),
      at('Padrão', 'Corte Caótico (Liber)', 'Corpo a corpo', '7d20+45', '3d12+20', 'Dano de Energia.'),
      hab('Livre', 'Romance Forçado (Liber)', 'Quando acerta alguém com o corte caótico, o Anfitrião pode apontar outro ser que ele consiga ver e transformar o golpe num drama de novela: os dois precisam decidir entre si quem vai levar o dano daquele ataque. A escolha tem que ser feita antes de rolar o dano.'),
      at('Padrão', 'Lança e Adaga (Plautus)', 'Corpo a corpo x2', '7d20+45', '2d12+20', 'Dano de Energia.'),
      Object.assign(hab('Livre', 'Eu Sou o Caos (Plautus)', 'Se acertar a lança e adaga em alguém que está desprevenido ou flanqueado, o golpe causa +4d12 de dano de Energia.'), { dano: '4d12' }),
      at('Padrão', 'Corte de Água (Silenus)', 'Corpo a corpo', '7d20+45', '5d12+20', 'Dano de Energia.'),
      hab('Livre', 'Afogamento (Silenus)', 'Quem sofre dano do corte de água começa a se afogar como se estivesse debaixo d\'água e fica asfixiado (Fortitude DT 35 evita). No fim de cada turno, a vítima pode repetir o teste de Fortitude; se passar, consegue respirar de novo e a condição acaba.'),
      hab('Movimento', 'Teletransporte', 'O Anfitrião some de onde está e reaparece em qualquer ponto em alcance médio, como um apresentador que surge do nada no palco.'),
    ],
    enigma: 'O Anfitrião é o caos e a irracionalidade em pessoa: tudo o que ele toca vira algo abstrato e sem sentido. A única forma de enfrentá-lo "de igual para igual" é estar sob a proteção absoluta do Equilíbrio — e quem governa as correntes da Realidade e pode oferecer isso é a Máscara do Desespero. Quando o Enigma de Medo é resolvido, o Anfitrião perde a imunidade a dano.',
    desc: 'O Anfitrião é a manifestação mais pura da Energia: o caos que não segue regra nenhuma, nem mesmo as suas. Ele se apresenta como o apresentador de um espetáculo doentio, um show em que as vítimas são os participantes e a plateia é o próprio Outro Lado. Ao redor do mundo existe uma seita, a Produção do Anfitrião, formada por grupos que nem se conhecem, mas que têm a mesma obsessão: montar jogos mortais, transmitidos pela deep web, tão absurdos e caóticos que um dia sejam dignos de atrair o Anfitrião como apresentador. Quando ele finalmente aparece, divide o "elenco" em cinco facetas, cada uma com seu papel na peça, antes de se revelar por inteiro no segundo ato — com trilha sonora, roleta e tudo o que um programa de auditório do inferno teria direito.' }));

  A(Object.assign({}, E, { id: 'base-sniff3r', img: 'sniff3r', nome: 'Sniff3r', elemento: 'Energia', vd: 80, tipo: 'Criatura', tamanho: 'Médio',
    presenca: 'DT 22 · 3d6 Sanidade · NEX 40%+ é imune', presencaDano: '3d6',
    percepcao: '1d20+10', reflexos: '1d20+12',
    periciasL: [['Furtividade', '1d20+12'], ['Tecnologia', '1d20+15']],
    defesa: 21, pv: 140, deslocamento: '9m / 3q · Escalar 9m',
    attrs: { agi: 3, for: 1, int: 4, pre: 3, vig: 2 },
    resistencias: 'Balístico, Corte e Impacto 5 · Energia 10',
    vulnerabilidades: 'Conhecimento (sofre dano dobrado)',
    sentidos: 'Visão no escuro',
    habilidades: [
      { nome: 'Forma Instável', desc: 'O Sniff3r não tem corpo fixo: é um emaranhado de faíscas, fibras e estática que mal se segura numa forma. Está sempre "piscando" entre o sólido e o digital.' },
      { nome: 'Fragmentos de Dado', desc: 'Cada Fragmento de Dado roubado (ver Extrair Dados) dá ao Sniff3r +2 na Defesa, até no máximo +6, e 1d6 extra no próximo ataque de Energia. Os fragmentos são senhas, lembranças recentes, a função de um item ou ritual, ou pistas da missão.' },
    ],
    acoes: [
      Object.assign(at('Padrão', 'Chicote de Fibra Ótica', 'Corpo a corpo', '1d20+12', '2d8+4', 'Dano de Energia. Se acertar, o alvo passa em Fortitude (DT 20) ou sofre 1 ponto de sobrecarga: fica com -1d20 em testes de Tecnologia ou Ocultismo até o fim do turno seguinte.'), { dano: '2d8+4' }),
      Object.assign(hab('Padrão', 'Extrair Dados (alcance curto)', 'O Sniff3r mira numa pessoa, dispositivo ou fonte de informação visível. O alvo faz um teste de Vontade (DT 22) — ou, se for um aparelho, um teste oposto de Tecnologia. Se falhar, o Sniff3r rouba 1 Fragmento de Dado (uma senha, uma lembrança recente, a função de um item/ritual ou uma pista da missão), e o alvo sofre 2d6 de dano mental e perde o acesso àquele dado ou memória até o fim da cena (ou até o Sniff3r ser destruído).'), { dano: '2d6' }),
      hab('Movimento', 'Salto de Rede (teletransporte)', 'O Sniff3r se desfaz em faíscas e reaparece saindo de qualquer aparelho eletrônico, tomada, monitor ou cabo em alcance médio (até 18m). Pode usar isso para fugir ou flanquear agentes.'),
      hab('Reação', 'Interferência Estática', 'Uma vez por rodada, quando um agente em alcance curto faz um teste de Tecnologia, Percepção ou tenta usar um dispositivo eletrônico, o Sniff3r força o jogador a rolar com -2d20 (estática na tela, áudio cortado ou um chiado ensurdecedor).'),
      Object.assign(hab('Livre', 'Sobrecarregar (ao chegar a 0 PV)', 'Quando é derrotado, o Sniff3r solta um pulso eletromagnético. Todos em alcance curto passam em Reflexos (DT 20) ou sofrem 3d6 de dano de Energia. Aparelhos eletrônicos não blindados por perto apagam por 1d4 rodadas, e os Fragmentos de Dado roubados caem no chão como arquivos corrompidos ou voltam como flashes na mente das vítimas.'), { dano: '3d6' }),
    ],
    desc: 'O Sniff3r, ou Desfragmentador, é uma criatura de Energia homebrew, criada pela desenvolvedora do site. Ele nasceu de um medo muito atual: o de ter os próprios dados expostos. Toda vez que alguém sente aquele frio na espinha ao pensar numa senha vazada, numa conversa privada lida por estranhos ou num rosto reconhecido sem permissão, um pouco dessa angústia escorre para o Outro Lado — e, somada, ganhou forma. Ele se manifesta como um vulto instável de metal escuro e fibra ótica, com uma "tela" no lugar do rosto onde pisca um quadrado de luz roxa, como um cursor faminto. O Sniff3r não quer matar: ele quer coletar. Invade memórias, arranca segredos e guarda cada fragmento como um troféu, ficando mais forte a cada dado roubado. Onde ele passa, telas chiam, aparelhos travam e as pessoas esquecem coisas que juravam lembrar.' }));

  A(Object.assign({}, E, { id: 'base-anarquico', img: 'anarquico', nome: 'Anárquico', elemento: 'Energia', vd: 20, tamanho: 'Médio',
    presenca: 'DT 14 · 2d6 mental · NEX 25%+ é imune', presencaDano: '2d6',
    percepcao: '-2d20', iniciativa: '3d20+5', defesa: 21, fortitude: '1d20', reflexos: '3d20+10', vontade: '-2d20',
    pv: 30, resistencias: 'Energia 5',
    attrs: { agi: 3, for: 2, int: 0, pre: 0, vig: 1 }, deslocamento: '9m / 6q',
    acoes: [
      Object.assign(hab('Livre', 'Comportamento Errático', 'O anárquico não decide o que faz — a Energia dentro dele decide. No começo de cada turno, role 1d6 para ver o que acontece. 1–2: ele pula no personagem mais próximo fazendo uma investida (ou um agredir comum, se já estiver colado nele); se não alcançar ninguém, só corre na direção do mais próximo. 3–4: dispara uma luz prismática de dentro do corpo contra um ser em alcance médio, que sofre 2d8 de dano de Energia e fica atordoado por uma rodada (Fortitude DT 14 reduz o dano à metade e evita o atordoamento). 5: explode em Energia; todo mundo em alcance curto sofre 2d6 de dano de Energia (Reflexos DT 14 reduz à metade), e quem estiver colado nele sofre +1d6. 6: tem um ataque de risada e faz um agredir no personagem mais próximo; até o fim do próximo turno ele fica desprevenido, mas os ataques dele ficam tão imprevisíveis que ninguém consegue se esquivar. Se o resultado for impossível de cumprir, ele fica parado se contorcendo, mas ganha resistência a dano 5 até o início do próximo turno.'), { dano: '1d6' }),
      Object.assign(hab('Livre', 'Luz Prismática (1d6: 3–4)', 'Resultado 3 ou 4 do Comportamento Errático: um ser em alcance médio sofre 2d8 de dano de Energia e fica atordoado por uma rodada (Fortitude DT 14 reduz o dano à metade e evita a condição).'), { dano: '2d8' }),
      Object.assign(hab('Livre', 'Explosão de Energia (1d6: 5)', 'Resultado 5 do Comportamento Errático: cada ser em alcance curto sofre 2d6 de dano de Energia (Reflexos DT 14 reduz à metade). Quem estiver adjacente ao anárquico sofre +1d6.'), { dano: '2d6' }),
      at('Padrão', 'Pancada Errática', 'Corpo a corpo', '2d20+5', '2d12', 'Dano de impacto.'),
    ],
    desc: 'Quando alguém morre de um jeito absurdamente azarado, num lugar onde a Membrana já está danificada, a Energia pode tomar o corpo para si: todo o oxigênio e todo o líquido do cadáver são trocados pela surrealidade da entidade. A pele fica meio transparente, deixando ver veias e órgãos coloridos e brilhantes por dentro. Os olhos se arregalam e soltam uma luz de plasma que muda de cor o tempo todo, a boca se rasga num sorriso forçado e a saliva vira algo ácido e luminoso, como se o corpo estivesse vazando Energia. Anárquicos são rápidos e imprevisíveis, se mexem aos trancos e por isso são muito difíceis de acertar. O corpo inteiro treme enquanto eles gritam e grunhem com uma voz distorcida, como se alguém tivesse passado um filtro sintético por cima do som.' }));

  A(Object.assign({}, E, { id: 'base-anarquico-descontrolado', img: 'anarquico-descontrolado', nome: 'Anárquico Descontrolado', elemento: 'Energia', vd: 120, tamanho: 'Médio',
    presenca: 'DT 21 · 4d6 mental · NEX 50%+ é imune', presencaDano: '4d6',
    percepcao: '2d20+5', iniciativa: '4d20+10', defesa: 28, fortitude: '3d20+10', reflexos: '4d20+10', vontade: '2d20+5',
    pv: 120, resistencias: 'Balístico, corte e perfuração 10, Energia 20',
    attrs: { agi: 4, for: 3, int: 2, pre: 2, vig: 3 }, deslocamento: '12m / 8q',
    acoes: [
      at('Padrão', 'Pancada Energética', 'Corpo a corpo x2', '4d20+15', '4d12', 'Dano de impacto.'),
      Object.assign(hab('Livre', 'Aceleração', 'Quem sofre dano da pancada energética fica "acelerado", carregado com a Energia da criatura. No próximo turno dessa pessoa, se ela fizer uma ação de movimento e uma ação padrão (ou uma ação completa), o corpo não aguenta o ritmo e ela sofre 4d12 de dano de Energia. Ou seja: quem foi atingido precisa escolher entre agir menos ou se machucar.'), { dano: '4d12' }),
      Object.assign(hab('Movimento', 'Autodestruição', 'Quando não sobra mais nenhum jeito de causar caos, o anárquico concentra toda a Energia no próprio corpo e explode. Todos os personagens em alcance curto sofrem 8d12 de dano de Energia (Reflexos DT 25 reduz à metade); quem estiver adjacente faz esse teste com –2d20. O anárquico descontrolado morre ao usar esta habilidade.'), { dano: '8d12' }),
    ],
    desc: 'É o que acontece quando o corpo que vira anárquico pertencia a alguém muito exposto ao paranormal: o desastre azarado que o matou multiplica as possibilidades e o resultado é algo ainda mais caótico e absurdo. O anárquico descontrolado tem uma forma translúcida completamente alucinada, hiperativa, com o corpo vibrando sem parar e flutuando em momentos de euforia. Encontros com ele já causaram muitas mortes, justamente porque ninguém consegue prever o que ele vai fazer — e, quando ele não encontra mais nenhuma forma de espalhar o caos, simplesmente estoura o próprio corpo numa explosão de Energia.' }));

  A(Object.assign({}, E, { id: 'base-anomalia', img: 'anomalia', nome: 'Anomalia', elemento: 'Energia', vd: 380, tamanho: 'Médio',
    presenca: 'DT 45 · 9d8 mental', presencaDano: '9d8',
    percepcao: '', iniciativa: '', defesa: '—', fortitude: '5d20+15', reflexos: '5d20+15', vontade: '5d20+15',
    pv: 1000, imunidades: 'Dano e todas as condições',
    attrs: { agi: '—', for: '—', int: 5, pre: 5, vig: '—' }, deslocamento: '0m / 0q',
    habilidades: [
      { nome: 'Imaterial', desc: 'O corpo físico da anomalia é insignificante e fica escondido atrás de uma imensidão de Energia paranormal. Ela é imune a dano e a todas as condições, não faz testes e não age como as outras criaturas: enfrentá-la é uma experiência surreal, difícil até de descrever. O único jeito de derrotá-la é resolver o seu Enigma de Medo.' },
      { nome: 'Existência Impossível', desc: 'A anomalia não anda de um lugar para outro. Ela só existe "dentro" de coisas que se abrem com uma porta — um elevador, um armário, um micro-ondas. Enquanto a porta estiver aberta, ela está manifestada e pode usar seus poderes. Depois que se manifesta, passa a perseguir quem a fez aparecer: toda vez que essas pessoas abrirem uma porta ou compartimento, ela pode surgir de novo, levando-as aos poucos à loucura.' },
    ],
    acoes: [
      Object.assign(hab('Livre', 'Romper Consciência', 'No início do turno da anomalia, ela sorteia um ser que esteja na sua linha de visão e tenta destruir a razão dele, reescrevendo suas ondas cerebrais. A vítima sofre 10d6 de dano mental (Vontade DT 41 reduz à metade). Se ficar insana por causa desse dano, é absorvida pela anomalia e desaparece.'), { dano: '10d6' }),
      Object.assign(hab('Livre', 'Manipular Ondas da Existência', 'No fim do turno, a anomalia mexe nas ondas eletromagnéticas que compõem a própria existência. Ela pode ligar, desligar ou controlar até seis aparelhos tecnológicos em alcance médio. Ou, se preferir, sobrecarregar esses aparelhos: cada um descarrega 2d12 de dano de Energia em todos os seres na área (Reflexos DT 30 reduz à metade). Some o dano de todos os aparelhos sobrecarregados.'), { dano: '2d12' }),
      hab('Completa', 'Manifestar o Impossível', 'A anomalia faz surgir uma ou mais criaturas de Energia cujo VD somado chegue a até 240. Elas aparecem em alcance curto dela e começam a agir na rodada seguinte, cada uma seguindo os próprios impulsos caóticos.'),
    ],
    enigma: 'A anomalia simplesmente não deveria existir: ela é o caos em estado puro colidindo com a Realidade, e não há lógica que a defina. A única forma de combatê-la é mergulhar nela e tentar entendê-la do Outro Lado. Quando o Enigma de Medo é resolvido, ela se transforma num ser ou objeto aleatório por 2d4 rodadas. Nesse tempo, perde a imunidade a dano e a condições e passa a usar a ficha desse ser ou objeto — menos os PV, que continuam sendo os dela.',
    desc: 'Existe uma lenda sobre uma dimensão alternativa que poderia ser acessada por puro acaso: uma chance minúscula, quase impossível, de que ao atravessar uma passagem qualquer você vá parar num lugar que não queria. Toda vez que a porta do elevador se abre, que você sai de casa ou que abre o micro-ondas, estaria jogando na loteria da probabilidade caótica — e, se o azar for grande demais, você foi escolhido pela anomalia. Só que a anomalia não é um lugar: é uma manifestação paranormal, um monstro cuja forma é tão caótica que a própria Realidade a esconde atrás da menor das possibilidades, para que a falta de lógica dela passe despercebida. Quem a viu não consegue descrevê-la; não existe testemunha sobrevivente, e os poucos que conseguiram registrar o momento só sabiam rir, enlouquecidos, enquanto a mente se desfazia em segundos. Não dá para saber se ela aparece e some depois de escolher uma vítima ou se está sempre por aí, esperando o impossível acontecer. Só uma coisa é certa: o medo de que, da próxima vez que você abrir aquela porta, ela escolha você.' }));

  A(Object.assign({}, E, { id: 'base-anomiatico', img: 'anomiatico', nome: 'Anomiático', elemento: 'Energia', vd: 240, tamanho: 'Médio',
    presenca: 'DT 30 · 6d8 mental · NEX 75%+ é imune', presencaDano: '6d8',
    percepcao: '4d20+10', iniciativa: '5d20+15', defesa: 41, fortitude: '3d20+10', reflexos: '5d20+20', vontade: '4d20+15',
    pv: 600, resistencias: 'Balístico, corte e perfuração 10, Energia 20',
    attrs: { agi: 5, for: 3, int: 1, pre: 4, vig: 3 }, deslocamento: '18m / 12q',
    acoes: [
      at('Padrão', 'Garra Desintegradora', 'Corpo a corpo x2', '5d20+30', '4d12+20', 'Dano de Energia.'),
      Object.assign(hab('Livre', 'Comportamento Errático', 'No começo do turno, o fluxo de Energia toma conta do anomiático e ele faz três coisas aleatórias: role 1d6 três vezes e execute os resultados na ordem em que saírem. 1–2: salta até 18m na direção do ser mais próximo e, se ficar adjacente, faz um agredir com as garras desintegradoras. 3: vira um facho de Energia e reaparece ao lado de um ser sorteado entre todos os que estão lutando contra ele. 4: uma parte do corpo explode (veja Explosão Parcial). 5: tem um ataque de risada; fica desprevenido até o início do próximo turno, mas enquanto isso os ataques dele ficam tão imprevisíveis que ninguém consegue se esquivar. 6: toca um ser adjacente e sobrecarrega o corpo dele (veja Sobrecarga). Se não conseguir cumprir algum resultado, ele perde só aquela ação, fica se contorcendo e ganha +10 em todas as resistências a dano até o próximo turno para cada ação perdida.'), { dano: '1d6' }),
      Object.assign(hab('Livre', 'Explosão Parcial (1d6: 4)', 'Uma parte do corpo do anomiático explode e o dano de Energia depende da distância: 8d12+20 em quem está adjacente, 6d12+20 em alcance curto e 4d12+20 em alcance médio. Quem está em alcance curto ou médio pode fazer Reflexos (DT 30) para reduzir à metade; os adjacentes não têm teste. O anomiático perde 50 PV cada vez que isso acontece.'), { dano: '8d12+20' }),
      Object.assign(hab('Livre', 'Sobrecarga (1d6: 6)', 'O anomiático toca um ser adjacente e faz uma quantidade absurda de Energia se acumular no corpo dele: o alvo sofre 10d12+20 de dano de Energia (Fortitude DT 30 reduz à metade).'), { dano: '10d12+20' }),
    ],
    desc: 'Nasce de um corpo humano completamente transformado pela Energia. Quando alguém com exposição paranormal altíssima deveria virar um anárquico, o caos se multiplica infinitamente dentro dele e destrói qualquer noção de regra, lei ou razão. O anomiático é um espectro da loucura, de comportamento totalmente insano. Os raros sobreviventes falam de um vulto de luz que se teleporta sem parar pelo ambiente, rindo descontrolado enquanto flutua e se desfaz por todos os lados. Ele se move rápido demais e ataca os inimigos ao acaso, como se quisesse corromper até a ideia de sobreviver. É uma manifestação rara, capaz de estragos incalculáveis, e montar uma estratégia contra ele provavelmente só vai gerar um desastre maior. Então lembre: se ouvir uma risada distorcida e desafinada correndo ao seu redor como um curto-circuito, prepare-se para o imprevisível.' }));

  A(Object.assign({}, E, { id: 'base-ciborgue', img: 'ciborgue', nome: 'Ciborgue', elemento: 'Energia', elementos2: ['Sangue'], vd: 80, tamanho: 'Grande',
    presenca: 'DT 15 · 2d6 mental · NEX 40%+ é imune', presencaDano: '2d6',
    percepcao: '2d20+5', iniciativa: '3d20', defesa: 25, fortitude: '3d20+10', reflexos: '3d20+5', vontade: '2d20',
    pv: 160, imunidades: 'Condições de paralisia', resistencias: 'Balístico, corte e perfuração 10, Energia 20',
    attrs: { agi: 3, for: 3, int: 2, pre: 2, vig: 3 }, deslocamento: '9m / 6q',
    habilidades: [
      { nome: 'Estado de Combate', desc: 'No começo de cada turno, o ciborgue escolhe um dos seus estados de combate que ainda estejam disponíveis, e é esse estado que define quais ações ele pode usar naquela rodada. Alpha: focado em atacar quem está perto (Braço Laminado). Beta: focado em perseguir e bater em quem está longe (Punho Energizado e Investida Energética). Gama: focado em ataques à distância (Canhão). Delta: tático e defensivo (Raio Energético, Criar Barreira, Reiniciar e Desorientar). Um estado deixa de estar disponível quando a fraqueza dele é resolvida (veja o Enigma de Medo).' },
      { nome: 'Regeneração Energética', desc: 'No começo de cada turno, o ciborgue recupera 20 PV. Depois que ele perde três ou mais estados de combate, essa regeneração para de funcionar.' },
    ],
    acoes: [
      at('Padrão', 'Braço Laminado (Alpha)', 'Corpo a corpo x2', '3d20+10', '1d12+10', 'Dano de corte.', '18'),
      at('Padrão', 'Punho Energizado (Beta)', 'Corpo a corpo', '3d20+10', '2d8+10', 'Dano de impacto.'),
      at('Completa', 'Investida Energética (Beta)', 'Corpo a corpo', '4d20+10', '4d8+10', 'O ciborgue avança até 24m (16q) e desfere um punho energizado com +1d20 no teste de ataque. Se acertar, causa +2d8 de dano (o total já está somado aqui) e derruba o alvo (Fortitude DT 20 evita a queda).'),
      at('Padrão', 'Canhão (Gama)', 'Distância · longo', '3d20+10', '4d12+5', 'Dano de Energia.'),
      at('Padrão', 'Raio Energético (Delta)', 'Distância · médio', '3d20+10', '1d12+5', 'Dano de Energia.'),
      hab('Movimento', 'Criar Barreira (Delta)', 'O ciborgue espalha as correntes de Energia ao redor e levanta uma barreira paranormal: +5 na Defesa até o início do próximo turno.'),
      hab('Movimento', 'Reiniciar (Delta)', 'Como um computador travado, o ciborgue se reinicia e encerra uma condição que esteja afetando ele.'),
      hab('Livre', 'Desorientar (Delta)', 'Quem sofre dano do raio energético fica alquebrado. Se já estava alquebrado, fica atordoado por uma rodada (Vontade DT 20 evita).'),
    ],
    enigma: 'A Energia "programa" o ciborgue para trocar de estado de combate o tempo todo, e cada estado tem uma fraqueza própria, definida quando a Entidade cria a criatura. Alguns exemplos: sofrer 15 pontos de dano de um tipo específico num único ataque, ou ser exposto a uma substância ou material específico. A fraqueza só pode ser explorada enquanto o ciborgue estiver no estado correspondente; quando isso acontece, ele nunca mais pode assumir aquele estado. Ao perder todos os quatro, ele desliga: a Defesa cai para 10 e o deslocamento para 0m.',
    desc: 'O avanço da tecnologia e a obsessão por melhorias cibernéticas podem dar nos resultados mais bizarros. O ciborgue começou como um cientista tão seduzido pelo poder das máquinas e tão obcecado por eficiência que amputou os próprios membros e os trocou por mecanismos movidos a Energia paranormal. A dor desse processo brutal acabou distorcendo-o até virar uma criatura descontrolada, um amontoado de peças mecânicas e partes orgânicas nojentas. Ele é brutal, mas as mutações robóticas parecem se transformar sozinhas, então a qualquer momento ele pode mudar de comportamento e de jeito de atacar. É extremamente perigoso e não deve ser enfrentado sem preparo ou sem estudar o corpo que deu origem à manifestação. A Energia que corre por ele torna até encostar nele um risco: o ciborgue solta pulsos elétricos fortes o bastante para apagar um adulto.' }));

  A(Object.assign({}, E, { id: 'base-infecticidio', img: 'infecticidio', nome: 'Infecticídio', elemento: 'Energia', elementos2: ['Sangue'], vd: 280, tamanho: 'Enorme',
    presenca: 'DT 35 · 8d6 mental · NEX 85%+ é imune', presencaDano: '8d6',
    percepcao: '1d20+10', iniciativa: '3d20+15', defesa: 25, fortitude: '5d20+20', reflexos: '3d20+15', vontade: '1d20+15',
    pv: 600, resistencias: 'Balístico, corte, perfuração e Energia 20',
    attrs: { agi: 3, for: 5, int: 1, pre: 1, vig: 5 }, deslocamento: '9m / 6q',
    habilidades: [
      { nome: 'Horda', desc: 'O infecticídio não é um ser só: é uma multidão de criaturas infectadas pelo mesmo vírus de Energia. Ataques e habilidades que afetam só um alvo causam apenas metade do dano nele, mas efeitos de área causam o dobro. Além disso, quando ele erra um ataque, ainda causa metade do dano — a não ser que o defensor tenha usado uma reação para se esquivar.' },
      { nome: 'Vírus do Infecticídio', desc: 'Doença transmitida por contato (Fortitude DT 30). O vírus é resistentíssimo e só pode ser combatido no frio extremo: os testes de Fortitude para se curar só contam se forem feitos num lugar com temperatura abaixo de 0 °C. Estágio I: os PV máximos do personagem caem 2d10. Estágio II: caem mais 2d10. Estágio III ou mais: caem mais 2d10 e o personagem passa a transmitir o vírus por contato. Se em qualquer estágio a doença reduzir os PV a 0, ele morre na hora.' },
    ],
    acoes: [
      at('Padrão', 'Pancadas Infectadas', 'Corpo a corpo x3', '5d20+30', '4d12+20', 'Dano de Energia.'),
      Object.assign(hab('Livre', 'Infecção', 'Quem sofre dano das pancadas é contaminado pelo vírus do infecticídio (Fortitude DT 30 evita). Quem passa no teste fica imune a essa doença até o fim da cena. A redução de PV máximos do vírus é de 2d10 por estágio.'), { dano: '2d10' }),
      Object.assign(hab('Reação', 'Consumação Insidiosa', 'Se o infecticídio reduzir alguém a 0 PV com as pancadas infectadas, a horda engole a vítima e ele recupera 50 PV.'), { dano: '' }),
      hab('Completa', 'Atropelar', 'A horda avança como uma avalanche, andando até o dobro do deslocamento e podendo passar pelo espaço de outros seres. Faz um ataque de pancada infectada contra cada ser em cujo espaço passar.'),
    ],
    desc: 'No meio científico, nunca se fechou o debate sobre um vírus ser ou não um ser vivo. Mas uma coisa é certa: as manifestações do Outro Lado podem assumir essa forma para invadir a Realidade. O infecticídio é uma doença paranormal que nasce como um vírus digital dentro de aparelhos eletrônicos e, a partir deles, infecta seres vivos, deformando seus corpos e juntando todos numa horda descontrolada com uma mente enlouquecida e compartilhada. Os sintomas aparecem depois de algumas horas: tremedeira nas mãos, pupilas mudando o tempo todo para tons esverdeados ou rosados, descontrole emocional e alucinações. No fim, a vítima é tomada por completo e vira mais uma na horda. Os corpos se deformam, os olhos ficam manchados de cores pulsantes e os dentes ficam pontudos e brilhantes. O contágio pode ser por sangue ou saliva, como uma doença comum, mas também por celulares e computadores, que infectam quem os usa. Só dá para exterminar o infecticídio eliminando todos os dominados e congelando os corpos, para que o vírus perca a capacidade de se espalhar.' }));

  A(Object.assign({}, E, { id: 'base-perturbado-energia', img: 'perturbado-de-energia', nome: 'Perturbado de Energia', elemento: 'Energia', vd: 40, tamanho: 'Médio',
    presenca: 'DT 15 · 2d8 mental · NEX 30%+ é imune', presencaDano: '2d8',
    percepcao: '-2d20', iniciativa: '4d20+10', defesa: 19, fortitude: '-2d20', reflexos: '4d20+10', vontade: '-2d20',
    pv: 60, resistencias: 'Balístico, corte e perfuração 5, Energia 10',
    attrs: { agi: 4, for: 1, int: 0, pre: 0, vig: 0 }, deslocamento: '9m / 6q',
    acoes: [
      at('Padrão', 'Toque Plasmático', 'Corpo a corpo x2', '4d20+10', '2d12', 'Dano de Energia.'),
      Object.assign(hab('Livre', 'Implantar Confusão', 'Uma vez por rodada, o perturbado tenta agarrar alguém que acabou de levar dano do toque plasmático (teste de agarrar 4d20+10). Se conseguir, começa a enfiar imagens na mente da vítima e a fazê-la reviver as próprias experiências traumáticas: ela sofre 2d8 de dano mental (Vontade DT 15 reduz à metade) e fica vulnerável a dano de Energia até o fim da cena.'), { dano: '2d8' }),
    ],
    desc: 'Quando uma alma enlouquece de forma brusca e violenta, a mente pode ser tão destroçada que a noção de Realidade some antes mesmo de ela perceber que já não está viva. O resultado é um perturbado de Energia: uma forma de plasma instável e desesperada, afundada em confusão, que não entende nem o que é. Ele se agarra a qualquer consciência por perto numa tentativa desesperada de dividir e aliviar o caos da própria cabeça, misturando a percepção das vítimas com a dele e fazendo-as reviver memórias traumáticas. Como é puro caos, não consegue agir com coerência e simplesmente ataca o que estiver mais perto, tudo para tentar achar, nem que seja por um segundo, uma faísca de sentido e ordem.' }));

  A(Object.assign({}, E, { id: 'base-sukkalgir', img: 'sukkalgir', nome: 'Sukkalgir', elemento: 'Energia', elementos2: ['Conhecimento'], vd: 160, tamanho: 'Médio',
    presenca: 'DT 25 · 4d8 mental · NEX 55%+ é imune', presencaDano: '4d8',
    percepcao: '3d20+10', iniciativa: '3d20+10', defesa: 34, fortitude: '2d20+5', reflexos: '3d20+10', vontade: '3d20+15',
    pv: 220, imunidades: 'Dano balístico, de corte e de perfuração', resistencias: 'Impacto e Energia 10',
    attrs: { agi: 3, for: 2, int: 3, pre: 3, vig: 2 }, deslocamento: 'Voo 18m / 12q',
    habilidades: [
      { nome: 'Espírito Plasmático', desc: 'A sukkalgir é parcialmente intangível: atravessa paredes e outros obstáculos sólidos como se não estivessem ali.' },
    ],
    acoes: [
      Object.assign(hab('Livre', 'Aura Desesperada', 'O grito constante da sukkalgir não dá trégua: qualquer ser que comece o turno em alcance curto dela sofre 2d12 de dano mental (Vontade DT 25 reduz à metade).'), { dano: '2d12' }),
      at('Padrão', 'Mordida do Outro Lado', 'Corpo a corpo x2', '3d20+15', '2d12', 'Dano mental.'),
      hab('Livre', 'Agarrão', 'Se acertar uma mordida num ser Médio ou menor, a sukkalgir pode tentar agarrá-lo (teste de agarrar 3d20+15).'),
      Object.assign(hab('Completa', 'Grito de Desespero', 'A sukkalgir solta um grito de pura agonia. Cada ser em alcance médio sofre 3d12 de dano mental (Vontade DT 20 reduz à metade). Quem estiver atrás de alguma cobertura ganha +5 nesse teste, porque o som chega abafado.'), { dano: '3d12' }),
    ],
    desc: 'Uma alma torturada pelo fogo. As sukkal surgiram na antiga Suméria, a partir de um processo enlouquecedor: textos eram marcados com brasa na pele das vítimas, registrando os feitos e massacres de quem as mantinha presas. Condenada a sofrer para sempre a agonia das chamas que tomaram seu corpo, a sukkalgir solta um grito constante e enlouquecedor, capaz de quebrar a mente até de quem já está acostumado com o Outro Lado. O corpo é feito de Energia e parece uma labareda de cores impossíveis, sempre flutuando acima do chão, com palavras e inscrições macabras correndo pela pele de forma caótica. No rosto, um sorriso desesperado enorme rasga uma boca grande demais, que nunca para de gritar o tormento de uma mente atormentada.' }));

  A(Object.assign({}, E, { id: 'base-telopsia', img: 'telopsia', nome: 'Telopsia', elemento: 'Energia', elementos2: ['Morte'], vd: 340, tamanho: 'Médio',
    presenca: 'DT 40 · 10d6 mental · NEX 99%+ é imune', presencaDano: '10d6',
    percepcao: '5d20+25', iniciativa: '4d20+20', defesa: 48, fortitude: '2d20+15', reflexos: '4d20+20', vontade: '5d20+25',
    pv: 560, imunidades: 'Condições de paralisia', resistencias: 'Balístico, corte, perfuração e Energia 20',
    attrs: { agi: 4, for: 2, int: 3, pre: 5, vig: 2 }, periciasL: [['Furtividade', '4d20+20']], deslocamento: '12m / 8q',
    acoes: [
      at('Padrão', 'Toque Desintegrador', 'Corpo a corpo x3', '4d20+35', '6d12+30', 'Dano de Energia.'),
      hab('Movimento', 'Viajar pela Tela', 'O telopsia se desmaterializa e reaparece saindo de outra tela ou visor em alcance longo — uma TV, um monitor, um celular. Logo depois, ainda pode andar 9m.'),
      Object.assign(hab('Padrão', 'Tela Zumbificadora', 'O telopsia transmite imagens enlouquecedoras na própria "tela". Todo mundo em alcance médio sofre 6d6 de dano mental e fica confuso até o fim da cena (Vontade DT 30 reduz o dano à metade e evita a condição). Quem já estava confuso e falha no teste também fica fascinado, sem conseguir tirar os olhos da tela.'), { dano: '6d6' }),
      Object.assign(hab('Completa', 'Prender na Tela', 'Com ondas de Energia, o telopsia desintegra um ser em alcance curto e o rematerializa preso dentro da própria tela (Fortitude DT 30 evita). Quem está preso fica paralisado e sofre 2d12 de dano mental no início de cada turno. Toda vez que o telopsia sofre 50 ou mais de dano num mesmo turno, o preso pode repetir o teste de Fortitude; se passar, escapa e se materializa num ponto à escolha dele, ao lado do telopsia.'), { dano: '2d12' }),
    ],
    enigma: 'A única forma teorizada de acabar com o telopsia é encontrar e destruir a fita amaldiçoada que o trouxe para a Realidade. Para isso é preciso investigar as vítimas até achá-la — um trabalho duro, já que ninguém consegue lembrar o que fez com a fita depois de assistir. Se a fita for destruída, os PV do telopsia caem para 0 e ele é destruído junto. Se não, mesmo derrotado em combate, é só questão de tempo até ele voltar.',
    desc: 'Você já deve ter ouvido a lenda do filme amaldiçoado: telopsia. Uma fita VHS com uma gravação misteriosa e terrível, e todo mundo que assistiu teve uma morte horrível pouco tempo depois. Os relatos de quem realmente teve a fita se misturam com um monte de histórias inventadas por quem quer atenção, mas os verdadeiros têm algo em comum: todos morreram em seguida. Ninguém consegue dizer nem quanto tempo dura o que está gravado, e qualquer tentativa de descrever faz a vítima entrar numa crise de histeria, repetindo sem parar a mesma frase sobre rebobinar. Não se sabe de onde a fita veio, mas ela sempre aparece junto da criatura que a acompanha: um homem bizarro de sobretudo preto, corpo esquelético e uma cabeça que é uma televisão antiga, transmitindo imagens perturbadoras na "tela". Mais cedo ou mais tarde, ele encontra cada pessoa que viu o filme — e aí é ele quem assiste, enquanto distorce e desintegra a vítima. Dela, sobra só uma mancha preta em forma de silhueta no lugar onde morreu.' }));

  A(Object.assign({}, E, { id: 'base-tempestuoso', img: 'tempestuoso', nome: 'Tempestuoso', elemento: 'Energia', vd: 360, tamanho: 'Médio',
    presenca: 'DT 40 · 8d8 mental', presencaDano: '8d8',
    percepcao: '5d20+20', iniciativa: '5d20+25', defesa: 56, fortitude: '4d20+20', reflexos: '5d20+30', vontade: '5d20+25',
    pv: 950, imunidades: 'Condições de paralisia', resistencias: 'Balístico, corte, perfuração e Energia 20',
    attrs: { agi: 5, for: 4, int: 2, pre: 5, vig: 4 }, deslocamento: '24m / 16q',
    habilidades: [
      { nome: 'Espectro Radioativo', desc: 'Em volta do tempestuoso existe um espectro de radiação que funciona como uma extensão do corpo dele. Por isso, todos os ataques e habilidades corpo a corpo dele alcançam qualquer alvo em alcance curto.' },
    ],
    acoes: [
      Object.assign(hab('Livre', 'Aura Radioativa', 'Qualquer ser que comece o turno em alcance curto do tempestuoso sofre 2d20+20 de dano de Energia (Fortitude DT 40 reduz à metade).'), { dano: '2d20+20' }),
      at('Padrão', 'Garras Radioativas', 'Corpo a corpo x2 · alcance curto', '5d20+40', '4d20+20', 'Dano de Energia. Mesmo sendo corpo a corpo, as garras atingem alvos em alcance curto por causa do Espectro Radioativo.'),
      Object.assign(hab('Livre', 'Raio de Energia Radioativa', 'Quando acerta as duas garras radioativas no mesmo ser, o tempestuoso faz um raio de radiação ricochetear desse ser para outro alvo em alcance médio, que sofre 4d20+20 de dano de Energia (Reflexos DT 40 reduz à metade).'), { dano: '4d20+20' }),
      Object.assign(hab('Completa', 'Expandir em Radiação', 'O tempestuoso junta energia radioativa ao redor do corpo e libera tudo numa explosão. Cada ser em alcance longo sofre 10d20+20 de dano de Energia (Reflexos DT 40 reduz à metade). O próprio tempestuoso perde 100 PV ao usar isso.'), { dano: '10d20+20' }),
    ],
    desc: 'Uma tempestade de caos. Essa criatura disforme se manifesta em turbilhões descontrolados, transformando e destruindo tudo o que toca. Parece uma nuvem de pura Energia, uma supernova implodindo dentro de uma forma humana em constante mudança, contida só por uma tecnologia bizarra e incompreensível presa a ela por vários cabos de metal. Testemunhas descrevem encontros com tempestuosos como um barulho ensurdecedor, parecido com raios caindo numa tempestade furiosa. Ele só nasce em lugares com a Membrana extremamente danificada e em condições muito específicas — como usinas radioativas abandonadas — e os efeitos continuam por muito tempo depois, como se ele soltasse uma radiação paranormal ainda mais perigosa que a nuclear. Encarar um tempestuoso exige um preparo enorme, equipamento de proteção pesado e, acima de tudo, muita sorte.' }));

  A(Object.assign({}, E, { id: 'base-viajante', img: 'viajante', nome: 'Viajante', elemento: 'Energia', elementos2: ['Conhecimento'], vd: 200, tamanho: 'Médio',
    presenca: 'DT 20 · 6d6 mental · NEX 60%+ é imune', presencaDano: '6d6',
    percepcao: '4d20+15', iniciativa: '4d20+15', defesa: 34, fortitude: '2d20+10', reflexos: '4d20+15', vontade: '4d20+15',
    pv: 360, resistencias: 'Balístico, corte e perfuração 10, Energia 20',
    attrs: { agi: 4, for: 2, int: 3, pre: 4, vig: 2 }, deslocamento: '9m / 6q · Escalada 9m / 6q',
    habilidades: [
      { nome: 'Invisibilidade Permanente', desc: 'O viajante é invisível o tempo todo. Ele tem camuflagem total, +15 em Furtividade, e quem não consegue vê-lo fica desprevenido contra os ataques dele.' },
    ],
    acoes: [
      at('Padrão', 'Pancada', 'Corpo a corpo x2', '4d20+15', '2d12+10', 'Dano de impacto. Para cada ser que o viajante deixou perturbado com Devorar Memória nesta cena, a pancada causa +1d12.'),
      hab('Livre', 'Agarrão', 'Se acertar uma pancada num ser Médio ou menor, o viajante pode tentar agarrá-lo (teste de agarrar 2d20+15).'),
      Object.assign(hab('Completa', 'Devorar Memória', 'O viajante entra na mente de alguém que esteja agarrando e começa a comer suas lembranças. A vítima sofre 4d12 de dano mental e esquece completamente uma pessoa da sua vida (Vontade DT 29 reduz o dano à metade e evita o esquecimento). Para cada ser que ficar perturbado por causa disso, as pancadas do viajante causam +1d12 de dano até o fim da cena.'), { dano: '4d12' }),
    ],
    enigma: 'O único jeito de enxergar o viajante é por meio de aparelhos que capturam imagem — câmeras, celulares. Se alguém conseguir fotografar a existência dele sem que ele esteja viajando através daquela foto, isso basta para distraí-lo por um instante e torná-lo visível por alguns segundos. Quando o Enigma de Medo é resolvido assim, ele perde a Invisibilidade Permanente até o início do próximo turno de quem tirou a foto.',
    desc: 'Cruel e maligno, o viajante das Polaroids distorce aos poucos as memórias do alvo, viajando de uma fotografia para outra e consumindo o rosto de todas as pessoas registradas nelas. Depois de causar trauma e desespero suficientes, ele se manifesta fisicamente e provoca uma amnésia temporária na presa, para deixá-la confusa e mais fácil de pegar. As fotos que antes mostravam só rostos vazios se distorcem em sorrisos macabros. O corpo é esbranquiçado, de membros compridos, com uma cabeça feita de incontáveis rostos horríveis misturados, cada um com uma expressão. Mas ele é invisível, e consegue andar por paredes e tetos. Mata e devora as vítimas rasgando o rosto delas pelos cantos da boca, num sorriso enorme e perturbador. Na verdade, a carne não o satisfaz: ele quer as memórias, e sempre tenta arrancar o cérebro para explorá-lo ou invadir a mente antes de matar. Se as fotos de pessoas que você já não reconhece começarem a sorrir de um jeito macabro para você, ele está chegando — e você precisa se esconder.' }));
  // ---------------- MORTE ----------------
  const M = { vulnerabilidades: 'Energia' };

  A(Object.assign({}, M, { id: 'base-deus-da-morte', img: 'o-deus-da-morte', nome: 'O Deus da Morte', elemento: 'Morte', elementos2: ['Conhecimento'], vd: 400, tipo: 'Relíquia', tamanho: 'Grande',
    presenca: 'DT 45 · 10d8 mental', presencaDano: '10d8',
    percepcao: '5d20+30', iniciativa: '6d20+30', defesa: 60, fortitude: '7d20+35', reflexos: '6d20+35', vontade: '5d20+35',
    pv: 2000, imunidades: 'Atordoado, condições de paralisia, dano e efeitos de Morte', resistencias: 'Corte, impacto e perfuração 20',
    attrs: { agi: 6, for: 6, int: 5, pre: 5, vig: 7 }, deslocamento: '15m / 10q',
    habilidades: [
      { nome: 'Ciclo Infinito', desc: 'Tudo termina, tudo retorna. O Deus da Morte recupera 50 PV no início de cada turno. Quando chega a 0 PV ou menos, vira uma poça de Lodo; no começo do turno seguinte, renasce no cadáver mais próximo do corpo original (ou no corpo de maior NEX ao alcance dele), com todos os PV de volta e livre de todas as condições. Se o Enigma de Medo for resolvido, ele perde a regeneração e a capacidade de renascer em outro corpo.' },
      { nome: 'Destruir o Diabo', desc: 'O Deus da Morte é a única coisa capaz de resolver o Enigma de Medo do Diabo — a Morte é a entidade que oprime o Sangue.' },
      { nome: 'Potência de Morte', desc: 'Nos testes de perícias baseadas em Força, Vigor ou Presença ele soma +35; nas perícias dos outros atributos, +25.' },
      { nome: 'Senhor do Tempo', desc: 'O Deus da Morte manipula o tempo como quer. No início de cada rodada, ele rola 1d20 e ganha um turno extra naquela contagem de iniciativa. Ou seja: além do turno normal, ele age de novo quando a iniciativa chegar ao número que saiu no dado.' },
    ],
    acoes: [
      Object.assign(hab('Livre', 'Senhor do Tempo — turno extra', 'Role no início de cada rodada: o resultado é a contagem de iniciativa em que o Deus da Morte ganha o turno adicional.'), { dano: '1d20' }),
      at('Padrão', 'Soco Espiral', 'Corpo a corpo x2', '6d20+45', '5d10+50', 'Dano de Morte.'),
      hab('Livre', 'Agarrão', 'Se acertar um soco espiral num ser Médio ou menor, pode tentar agarrá-lo (teste de agarrar 6d20+47).'),
      hab('Livre', 'Controlar Relógio Interno', 'No início de cada turno, o Deus da Morte "acelera" o próprio relógio e encerra até duas condições que estejam afetando ele.'),
      hab('Movimento', 'Controlar Mortos', 'Assume o controle de qualquer criatura de Morte em alcance longo e faz cada uma andar o seu deslocamento e fazer um ataque.'),
      Object.assign(hab('Movimento', 'Espiral Descendente', 'Acelera o tempo de alguém que esteja agarrando, mas faz a vítima sentir cada segundo passar, paralisada e sem poder agir. O ser envelhece 3d20 anos e sofre 1 ponto de dano mental para cada ano envelhecido.'), { dano: '3d20' }),
      Object.assign(hab('Padrão', 'Espiral Destrutiva', 'Cria uma espiral gigante de Morte com 12m de raio em qualquer ponto em alcance longo. Todos os personagens dentro dela sofrem 10d10+50 de dano de Morte (Fortitude DT 45 reduz à metade).'), { dano: '10d10+50' }),
    ],
    enigma: 'O Deus da Morte é a manifestação primordial da Morte na Realidade: o verdadeiro guardião da cronologia, capaz de manipular por completo a percepção do tempo. Seu poder é tão grande que só de ouvir o nome dele agentes experientes ficam em silêncio. Ninguém sabe como destruí-lo, mas todas as teorias apontam que a resposta está em outra entidade (o caos sem lógica do Anfitrião, de Energia, é o único capaz disso). Se o Enigma de Medo for resolvido, ele perde Ciclo Infinito e Senhor do Tempo.',
    desc: 'O Deus da Morte, também chamado de Parasita de Dimensões, é uma entidade suprema. Na forma original, ele aparece como algo disforme que infecta o ambiente inteiro e consome a entropia — a energia potencial e o tempo de tudo o que é vivo. E fica ainda mais perigoso quando parasita o cadáver de alguém extremamente exposto ao paranormal, que dedicou a vida à Morte: esse corpo vira o receptáculo de uma manifestação descomunal. O Lodo consome o cadáver por completo e o reforça com tendões pretos em espiral. Do rosto sobra só o crânio, com o Lodo entrando pelos orifícios como lágrimas pretas escorrendo dos olhos vazios. Ele é totalmente apático, como se soubesse que está na Realidade e nada ao redor fosse digno da sua atenção. Há teorias de que poderia arrasar civilizações inteiras se quisesse, mas nada parece interessá-lo além de consumir o tempo de vida das pessoas. É uma relíquia consciente e onipresente, que se torna imortal pulando de um receptáculo para outro num ciclo eterno de fim e renascimento. Ele não viaja pelo espaço, e sim pelo tempo, numa distorção em espiral que não segue linha reta — por isso pode estar manifestado em várias formas e lugares ao mesmo tempo. É possível destruir a própria Morte?' }));

  A(Object.assign({}, M, { id: 'base-aracnasita', img: 'aracnasita', nome: 'Aracnasita', elemento: 'Morte', vd: 80, tamanho: 'Grande',
    presenca: 'DT 20 · 4d6 mental · NEX 40%+ é imune', presencaDano: '4d6',
    percepcao: '1d20+10', iniciativa: '3d20+10', defesa: 23, fortitude: '2d20+5', reflexos: '3d20+10', vontade: '1d20+5',
    pv: 140, imunidades: 'Dano (exceto fogo)',
    attrs: { agi: 3, for: 2, int: 1, pre: 1, vig: 2 }, periciasL: [['Furtividade', '3d20+8']], deslocamento: '12m / 8q',
    habilidades: [
      { nome: 'Percepção Tátil', desc: 'A aracnasita sente tudo o que encosta na teia dela. Contra objetos e seres em contato com a teia, ela ignora penalidades de visão e de condições que afetam os sentidos.' },
    ],
    acoes: [
      at('Padrão', 'Mordida', 'Corpo a corpo', '2d20+15', '2d10+10', 'Dano de perfuração.'),
      Object.assign(hab('Livre', 'Estacar', 'Quando a mordida causa dano, a aracnasita pode usar o Lodo da Morte para grudar o alvo no lugar: ele sofre +1d10 de dano de Morte e fica agarrado. Para se soltar, gasta uma ação padrão e passa em Atletismo (DT 20). Quem estiver adjacente também pode gastar uma ação padrão para soltá-lo com o mesmo teste (ou ajudar no teste dele).'), { dano: '1d10' }),
      hab('Reação', 'Desovar Aranhas', 'Uma vez por cena, quando fica machucada, a aracnasita solta uma ninhada de aranhas menores que se espalham ao redor. A partir daí, no início de cada turno dela, acontece o próximo efeito, nesta ordem. 1º turno: as aranhas se espalham — até o fim da cena, quem começa o turno em alcance curto dela sofre 2d6 de dano mental (Vontade DT 15 reduz à metade). 2º turno: as aranhas começam a atacar — até o fim da cena, quem começa o turno em alcance curto sofre também 2d8 de dano de Morte (Fortitude DT 15 reduz à metade). 3º turno: elas se espalham ainda mais e os dois efeitos passam a valer em alcance médio. 4º turno em diante: se alguém morrer em alcance médio, é consumido por uma aranha, que vira uma nova aracnasita com 70 PV (sem Desovar Aranhas).'),
      Object.assign(hab('Livre', 'Aranhas — dano mental', 'Efeito de Desovar Aranhas: 2d6 de dano mental (Vontade DT 15 reduz à metade).'), { dano: '2d6' }),
      Object.assign(hab('Livre', 'Aranhas — dano de Morte', 'Efeito de Desovar Aranhas: 2d8 de dano de Morte (Fortitude DT 15 reduz à metade).'), { dano: '2d8' }),
      Object.assign(hab('Movimento', 'Disparar Teia', 'Atira uma teia num quadrado de 3m de lado em alcance curto. Quem estiver na área ou entrar nela fica agarrado (Reflexos DT 20 evita). A teia é tomada pelo Lodo da Morte: quem começa o turno preso nela sofre 2d8+10 de dano de Morte. Para escapar, é preciso causar 15 de dano de corte na teia ou gastar uma ação padrão para rasgá-la (Atletismo DT 20). A teia dura até o fim da cena.'), { dano: '2d8+10' }),
    ],
    enigma: 'A aracnasita nasce de uma aranha que entra em contato com o Lodo da Morte por meio de um símbolo poderoso, e cresce quando captura um ser humano para parasitar. Por isso o Lodo cobre todo o corpo dela, com uma grande quantidade guardada no abdômen, junto da vítima. Esse Lodo funciona como uma proteção paranormal que torna o corpo impossível de ferir. Mas tem um ponto fraco: o Lodo foge do fogo e do calor, se afastando devagar da fonte quente. Quando sofre dano de fogo, a aracnasita perde a imunidade a dano até o início do próximo turno dela.',
    desc: 'A exposição ao paranormal pode deformar uma criatura de formas que nem dá para medir — e o resultado pode transformar uma aranhazinha numa entidade parasita enorme, que se alimenta do tempo de vida humano para crescer até virar uma aberração gigante. A aracnasita, também chamada de aranha preta da Morte, nasce de um bicho comum exposto a um símbolo de invocação de Morte e desenvolve um comportamento parasita. Ainda pequena, ela tenta pegar as vítimas de surpresa para se agarrar ao rosto delas e mantê-las desacordadas. Depois, vai absorvendo devagar o corpo inteiro, ainda vivo, num casulo enorme no abdômen. Quanto mais tempo ela suga a vítima, maior e mais forte fica, até conseguir se reproduzir rapidamente, criando várias cópias pequenas de si que não se reproduzem sozinhas e funcionam como invocações ligadas a ela. Até agentes experientes já foram pegos de surpresa e devorados por essa criatura, então enfrentá-la exige estratégia — principalmente em lugares desfavoráveis, como florestas.' }));

  A(Object.assign({}, M, { id: 'base-carnical', img: 'carnical-preto-da-morte', nome: 'Carniçal Preto da Morte', elemento: 'Morte', elementos2: ['Conhecimento'], vd: 200, tamanho: 'Médio',
    presenca: 'DT 30 · 6d6 mental · NEX 65%+ é imune', presencaDano: '6d6',
    percepcao: '3d20+15', iniciativa: '4d20+15', defesa: 38, fortitude: '3d20+15', reflexos: '4d20+15', vontade: '3d20+15',
    pv: 400, imunidades: 'Dano balístico', resistencias: 'Corte, impacto e perfuração 10, Morte 20',
    attrs: { agi: 4, for: 4, int: 3, pre: 3, vig: 3 }, periciasL: [['Atletismo', '4d20+15']], deslocamento: '12m / 8q',
    habilidades: [
      { nome: 'Físico Paranormal', desc: 'O carniçal é fisicamente poderoso e consegue saltar o dobro da distância normal.' },
      { nome: 'Instinto Mortal', desc: 'Normalmente ele age de forma precisa, quase calculista — mas isso muda quando está machucado (200 PV ou menos). A partir daí, usa Hipnose como ação livre no começo de cada turno e, se atacar o mesmo alvo com as duas garras, ganha um ataque extra de garra da Morte.' },
      { nome: 'Corpo Fechado', desc: 'Quem usar a ação mirar para atirar na cabeça do carniçal ignora a imunidade dele a dano balístico.' },
    ],
    acoes: [
      at('Padrão', 'Garra da Morte', 'Corpo a corpo x2', '4d20+25', '4d10+20', 'Dano de Morte.'),
      Object.assign(hab('Reação', 'Pancada Poderosa', 'Quando faz um acerto crítico com a garra da Morte, o carniçal pode arremessar o alvo 6m em qualquer direção. Se a vítima bater em algo resistente, como uma parede ou um carro, sofre 4d6 de dano de impacto. Se bater em outro ser, os dois sofrem esse dano.'), { dano: '4d6' }),
      hab('Movimento', 'Comando', 'Dá uma ordem a um ser em alcance curto, que precisa obedecer do jeito mais eficiente possível (Vontade DT 29 evita). Em regras, funciona como um dos efeitos básicos do ritual Perturbação.'),
      hab('Padrão', 'Hipnose', 'Domina a mente de um ser em alcance curto (Vontade DT 29 evita). A vítima fica sob controle telepático total e faz tudo o que ele mandar, menos se matar — na prática, passa para o controle do mestre. No fim de cada turno, ela pode repetir o teste de Vontade, com +1 cumulativo por teste já feito; se passar, se liberta. O carniçal pode manter até três seres hipnotizados ao mesmo tempo. Se usar isto em alguém que está enlouquecendo, a vítima falha automaticamente e fica sob domínio permanente até o carniçal ser destruído — e, nesse caso, pode até tirar a própria vida se ele mandar.'),
      hab('Completa', 'Reanimar Corpos', 'Uma vez por cena, usa a Morte para levantar até 2d4+2 cadáveres em alcance médio. Os reanimados agem de forma violenta e bestial, atacando o ser mais próximo até serem destruídos. Use a ficha do Esqueleto de Lodo para eles.'),
      Object.assign(hab('Completa', 'Reanimar Corpos — quantidade', 'Quantos corpos se levantam.'), { dano: '2d4+2' }),
    ],
    desc: 'Nasceu de uma tentativa fracassada de dar consciência à entidade da Morte dentro da Realidade. O carniçal preto é feito de Lodo entrelaçado a partir de um crânio humano apodrecido. Os sigilos de Conhecimento no símbolo usado para invocá-lo bastam para que o Lodo tente copiar a estrutura humana, criando uma forma resistente, magra e definida, que parece muito a musculatura humana exposta. Não dá para saber o quanto ele tem de consciência, mas a postura e o comportamento inteligentes intrigam: ele anda com ar de superioridade e arrogância, como se ninguém no caminho estivesse à altura dele. Quem já o enfrentou diz que ele age com estratégia, mas o mais perigoso é o símbolo hipnótico cravado na cabeça, que distorce a percepção de quem olha e faz as pessoas atacarem aliados que nunca teriam coragem de ferir. O tempo também pesa para ele: como se a casca que dá forma ao corpo não conseguisse conter a manifestação, ele fica mais irracional conforme o tempo passa.' }));

  A(Object.assign({}, M, { id: 'base-ceifador', img: 'ceifador-espiral', nome: 'Ceifador Espiral', elemento: 'Morte', vd: 380, tamanho: 'Grande',
    presenca: 'DT 45 · 9d8 mental', presencaDano: '9d8',
    percepcao: '5d20+20', iniciativa: '5d20+20', defesa: 58, fortitude: '5d20+25', reflexos: '5d20+25', vontade: '5d20+25',
    pv: 999, imunidades: 'Condições de paralisia, efeitos e dano de Morte', resistencias: 'Dano 50',
    attrs: { agi: 5, for: 5, int: 5, pre: 5, vig: 5 }, deslocamento: '15m / 10q',
    habilidades: [
      { nome: 'Decepar', desc: 'Se o Ceifador Espiral fizer um acerto crítico com a foice da Morte, o alvo cai para 25 PV e perde permanentemente 1 ponto de Força, Agilidade ou Vigor (sorteie qual). Se o alvo já estava com 25 PV ou menos, morre na hora. Cada vez que o Ceifador mata alguém, ganha 50 PV temporários e a foice causa +1d10 de dano até o fim da cena.' },
    ],
    acoes: [
      at('Padrão', 'Foice da Morte', 'Corpo a corpo x2', '5d20+40', '5d10+20', 'Dano de Morte.'),
      hab('Movimento', 'Transporte pelo Pó', 'Enquanto estiver dentro da área das Cinzas das Terras Desoladas, o Ceifador pode se desfazer em pó e reaparecer em qualquer outro ponto da área. Ao terminar o movimento, pode fazer um ataque com a foice da Morte como ação livre.'),
      Object.assign(hab('Completa', 'Contemplar a Espiral', 'O Ceifador usa a foice para revelar a verdadeira espiral da Morte. Todos em alcance médio que conseguem vê-lo sofrem 10d10+30 de dano mental (Vontade DT 43 reduz à metade). Quem sofreu dano disso fica imune a esta habilidade até o fim da cena.'), { dano: '10d10+30' }),
      Object.assign(hab('Completa', 'Cinzas das Terras Desoladas', 'Usando os muitos braços, o Ceifador faz um rito de invocação: toda a área em alcance longo ao redor dele vira as cinzas das terras desoladas, um lugar onde o tempo corre tão rápido que tudo vira pó. Cada ser na área sofre 10d10+20 de dano de Morte e fica enjoado (Fortitude DT 43 reduz o dano à metade e evita a condição). Depois disso, quem terminar o turno dentro da área sofre 20 de dano de Morte.'), { dano: '10d10+20' }),
    ],
    enigma: 'A espiral consome tudo, porque é o próprio tempo correndo ao contrário. Não dá para pará-la: cada corrida para um círculo mais de fora é só um caminho mais longo até o fim — é cansar em vez de terminar. Quem quebra a espiral é quem consegue transformá-la numa linha. Mesmo infinita, uma linha tem limites, é definida pelas pontas, e por isso existe saída. Transformar a espiral em linha, porém, é uma tarefa misteriosa, que exige esforço e energia quase inimagináveis. Quando o Enigma de Medo é resolvido, o Ceifador perde a resistência a dano, e qualquer área de Terras Desoladas volta a ser terreno normal no fim do próximo turno dele.',
    desc: 'Você já viu o rosto da Morte? Quem passou por experiências de quase morte diz ter visto a vida inteira passando diante dos olhos. E há quem tenha ido ainda mais longe: visitou por um instante o fim da própria vida antes de ser trazido de volta por uma massagem cardíaca ou um desfibrilador. Alguns desses casos raríssimos contam algo mais intenso: o que parecia uma sequência de momentos da vida ia se distorcendo, girando em espiral e revelando uma silhueta cada vez mais nítida — até ficar claro que todos aqueles momentos estavam sendo devorados por uma criatura no fim de tudo. O rosto da Morte: o Ceifador Espiral. Todos que viram esse rosto ficaram obcecados por imortalidade, desesperados com a chance de encontrá-lo de novo. Registros de civilizações isoladas pelo mundo descrevem algo parecido, mas quase tudo foi encontrado desintegrado pela Morte, no meio de grandes "desertos de cinzas" com dunas em espiral. A falta de evidências leva a uma única conclusão: quando o Ceifador Espiral aparece, a Morte leva tudo. Ninguém sobra para contar, nenhuma estrutura fica de pé — só as cinzas e o Lodo marcando o legado eterno da Morte.' }));

  A(Object.assign({}, M, { id: 'base-enraizado', img: 'enraizado', nome: 'Enraizado', elemento: 'Morte', vd: 120, tamanho: 'Médio',
    presenca: 'DT 20 · 4d6 mental · NEX 50%+ é imune', presencaDano: '4d6',
    percepcao: '1d20+10', iniciativa: '3d20+10', defesa: 28, fortitude: '3d20+10', reflexos: '3d20+10', vontade: '1d20+5',
    pv: 140, resistencias: 'Corte, impacto e perfuração 10, Morte 20',
    attrs: { agi: 3, for: 3, int: 1, pre: 1, vig: 3 }, periciasL: [['Atletismo', '3d20+10']], deslocamento: '9m / 6q',
    habilidades: [
      { nome: 'Imortalidade', desc: 'Quando morre, o enraizado se desfaz numa poça de Lodo, galhos e raízes — e volta depois de 1d2 rodadas com 70 PV. Se, enquanto estiver em forma de poça, sofrer 20 de dano de fogo ou de Energia (somados), é destruído de vez.' },
    ],
    acoes: [
      at('Padrão', 'Punho Espinhento', 'Corpo a corpo x2', '3d20+15', '2d8+8+2d12', 'Dano: 2d8+8 de impacto mais 2d12 de Morte.'),
      Object.assign(hab('Livre', 'Veneno Pútrido', 'Na primeira vez que alguém sofre dano do punho espinhento numa cena, fica envenenado. No início de cada turno, a vítima faz Fortitude (DT 23): se falhar, sofre 4d12 de dano de Morte; se passar, se cura do veneno.'), { dano: '4d12' }),
      Object.assign(hab('Livre', 'Imortalidade — retorno', 'Quantas rodadas até o enraizado voltar da poça.'), { dano: '1d2' }),
    ],
    desc: 'A Morte se espalha de jeitos misteriosos, mas parece ter preferência por lugares com muita vida e vegetação, como florestas, que ela corrompe e consome devagar. Nem cadáveres enterrados há anos escapam de virar uma casca infectada pela entidade. O enraizado é o resultado de um corpo enterrado perto de plantas infestadas pela Morte: raízes grossas o invadem e o enchem de Lodo, que move os membros reforçados por essa estrutura bizarra de raízes entrelaçadas, como um esqueleto de armadura.' }));

  A(Object.assign({}, M, { id: 'base-escutado', img: 'escutado', nome: 'Escutado', elemento: 'Morte', elementos2: ['Energia'], vd: 160, tamanho: 'Médio',
    presenca: 'DT 25 · 4d8 mental · NEX 55%+ é imune', presencaDano: '4d8',
    percepcao: '2d20+10', iniciativa: '4d20+10', defesa: 29, fortitude: '3d20+10', reflexos: '4d20+10', vontade: '2d20+5',
    pv: 290, imunidades: 'Dano', vulnerabilidades: '',
    attrs: { agi: 4, for: 3, int: 1, pre: 2, vig: 3 }, deslocamento: '12m / 8q',
    habilidades: [
      { nome: 'Multiplicação Melódica', desc: 'No início do turno, se estiver ouvindo a melodia que o criou, o escutado faz surgir uma cópia de si num ponto em alcance curto. A cópia tem 145 PV, não é imune a dano e age junto com o original a partir do próximo turno dele. As cópias também têm esta habilidade, então também se multiplicam. O escutado e todas as cópias vão atrás de quem estiver tocando a melodia para matá-lo.' },
    ],
    acoes: [
      at('Padrão', 'Mordida', 'Corpo a corpo x2', '3d20+20', '3d6+10', 'Dano de perfuração.'),
      at('Padrão', 'Cabeça Arremessada', 'Distância x2 · curto', '4d20+15', '1d10+10', 'Dano de impacto. A cabeça se solta do corpo e é arremessada, deixando um rastro de Lodo.'),
      Object.assign(hab('Movimento', 'Vomitar Lodo', 'Uma vez por cena, na primeira rodada depois de surgir, cada cópia do escutado vomita um jorro de Lodo num ser em alcance curto. O alvo sofre 4d10+10 de dano de Morte e fica lento até o fim da cena (Reflexos DT 25 reduz o dano à metade e evita a condição).'), { dano: '4d10+10' }),
    ],
    enigma: 'Para tocar a melodia do escutado, é preciso gastar uma ação padrão e passar em Artes (DT 25) a cada rodada — ou ligar um rádio, celular ou outro aparelho que tenha a música. Enquanto ela toca, o escutado se multiplica. Mas, se ele ouvir a melodia por 4 rodadas seguidas, perde a imunidade a dano até o fim da cena e finalmente pode ser derrotado. Atenção: em 4 rodadas ele se multiplica quatro vezes — se nenhuma cópia for destruída, no fim haverá 16 criaturas (o original e mais 15 cópias)! Para ter chance, os agentes precisam destruir as cópias enquanto a música toca, para impedir que elas também se multipliquem, e desligar a música assim que as 4 rodadas passarem.',
    desc: 'Nasce de alguém que ouviu a "Melodia Espiral", uma música paranormal proibida capaz de enlouquecer quem a escuta até o fim. O escutado é um corpo humanoide magro e retorcido que anda de quatro, de barriga para cima, de um jeito bizarro, com uma cabeça que consegue se soltar do corpo e deixa um rastro de Lodo vomitado. Quem já o enfrentou diz que ele parece imortal e é atraído por qualquer tipo de melodia. Mas, quando ouve justamente a música que o criou — a proibida "Spiralem Melodiam" —, fica extremamente agressivo e vai atrás da origem do som para destruí-la a qualquer custo. Ironicamente, é essa mesma melodia, tocada por tempo suficiente, que permite derrotá-lo.' }));

  A(Object.assign({}, M, { id: 'base-esqueleto-lodo', img: 'esqueleto-de-lodo', nome: 'Esqueleto de Lodo', elemento: 'Morte', vd: 20, tamanho: 'Médio',
    presenca: 'DT 14 · 2d4 mental · NEX 25%+ é imune', presencaDano: '2d4',
    percepcao: '1d20', iniciativa: '2d20', defesa: 14, fortitude: '1d20', reflexos: '2d20+5', vontade: '1d20',
    pv: 40, resistencias: 'Corte, impacto e perfuração 5, Morte 10',
    attrs: { agi: 2, for: 2, int: 0, pre: 1, vig: 1 }, deslocamento: '6m / 4q',
    habilidades: [
      { nome: 'Imortalidade', desc: 'Quando morre, o esqueleto se desfaz numa poça de Lodo e ossos e volta depois de 1d3 rodadas com 20 PV. Se sofrer qualquer dano de fogo ou de Energia enquanto estiver em forma de poça, é destruído de vez.' },
    ],
    acoes: [
      at('Padrão', 'Garras', 'Corpo a corpo x2', '2d20+5', '2d6+2', 'Dano de corte.'),
      Object.assign(hab('Completa', 'Espiral de Lodo', 'O esqueleto vira uma poça de Lodo e se lança para a frente como uma espiral perfurante, percorrendo até 9m em linha reta. Todo ser no caminho sofre 2d10 de dano de Morte (Reflexos DT 14 reduz à metade). No fim do trajeto, ele volta a se formar.'), { dano: '2d10' }),
      Object.assign(hab('Livre', 'Imortalidade — retorno', 'Quantas rodadas até o esqueleto voltar da poça.'), { dano: '1d3' }),
    ],
    desc: 'Um cadáver consumido pela Morte, que virou uma figura totalmente esquelética e acinzentada. O Lodo escorre por todos os buracos do corpo e deixa um rastro que parece perseguir a criatura por onde ela passa. De dentro do crânio saem sons bizarros, palavras sem sentido e rugidos ao contrário numa voz rouca e rasgada. O esqueleto de Lodo sempre parece se regenerar depois de destruído, mas essa regeneração pode ser atrasada ou até impedida se o Lodo for queimado ou exposto à Energia.' }));

  A(Object.assign({}, M, { id: 'base-marionete', img: 'marionete', nome: 'Marionete', elemento: 'Morte', vd: 280, tamanho: 'Médio',
    presenca: 'DT 35 · 8d6 mental · NEX 85%+ é imune', presencaDano: '8d6',
    percepcao: '5d20+15', iniciativa: '3d20+15', defesa: 40, fortitude: '2d20+10', reflexos: '3d20+15', vontade: '5d20+20',
    pv: 700, resistencias: 'Corte, impacto, perfuração e Morte 20',
    attrs: { agi: 3, for: 5, int: 1, pre: 5, vig: 2 }, deslocamento: '6m / 4q',
    habilidades: [
      { nome: 'Momento Passivo', desc: 'A marionete não é rápida, mas nada consegue reduzir o deslocamento dela, e ela ignora qualquer terreno difícil. Como flutua, também não sofre dano nem efeitos que dependam de tocar o chão.' },
    ],
    acoes: [
      at('Padrão', 'Foice Óssea', 'Corpo a corpo x2', '5d20+30', '10d8+10', 'Dano de Morte.'),
      hab('Reação', 'Reflexos Guiados por Corda', 'Uma vez por rodada, quando alguém se aproxima o bastante para ficar adjacente, os fios invisíveis puxam o braço da marionete e ela faz um ataque de foice óssea contra esse ser.'),
      hab('Completa', 'Ironia do Destino', 'A marionete faz dois ataques de foice óssea num ser adjacente. Se o segundo acertar, ela prende a vítima na lâmina e pode se mover 6m carregando-a. Enquanto estiver agarrando alguém assim, ela divide a própria dor: todo dano que a marionete sofrer é repartido entre ela e a vítima presa.'),
    ],
    desc: 'Tristeza, apatia e negação nascidas de um trauma também podem gerar manifestações terríveis. A marionete é o que sobra de uma memória distorcida por uma tragédia: uma possibilidade roubada, o momento que nunca aconteceu. Ela tem a forma de um esqueleto retorcido cheio de Lodo e é fruto da recusa em aceitar o luto, da tentativa desesperada de trazer alguém de volta dos mortos — por isso a aparência muda conforme quem a fez surgir. Mas algumas coisas sempre se repetem: um fio força a mandíbula a ficar aberta, com Lodo preto escorrendo sem parar, e os braços ficam erguidos como se pendurados por uma força invisível. No alto, uma grande lâmina de ossos em forma de foice está amarrada a um dos braços, e a ponta dela é a única parte do corpo flutuante que encosta no chão. Sempre dá para reconhecer nela traços de quem já se foi — e ceder à tentação dessa mentira pode ser a última coisa que você faz. Lembre-se: nada que a Morte levou volta a ser o que era.' }));

  A(Object.assign({}, M, { id: 'base-mumia', img: 'mumia-xipofaga', nome: 'Múmia Xipófaga', elemento: 'Morte', vd: 240, tamanho: 'Médio',
    presenca: 'DT 30 · 6d8 mental · NEX 75%+ é imune', presencaDano: '6d8',
    percepcao: '3d20+10', iniciativa: '5d20+15', defesa: 35, fortitude: '4d20+15', reflexos: '5d20+15', vontade: '3d20+10',
    pv: 400, resistencias: 'Corte, impacto e perfuração 10, Morte 20', vulnerabilidades: 'Energia, fogo',
    attrs: { agi: 5, for: 4, int: 2, pre: 3, vig: 4 }, deslocamento: '9m / 6q',
    habilidades: [
      { nome: 'Faixas da Permanência', desc: 'Chegar a 0 PV não destrói a múmia: ela continua agindo até o fim do próximo turno. Se não terminar esse turno com pelo menos 1 PV, aí sim morre. É nessa janela que ela tenta usar Amalgamar.' },
    ],
    acoes: [
      at('Padrão', 'Garra Enfaixada', 'Corpo a corpo x2', '4d20+30', '4d8+30', 'Dano de corte. Depois de amalgamar uma vez: 3 ataques e +5 de dano cada; depois de amalgamar duas vezes: 4 ataques e +10 de dano cada.'),
      at('Padrão', 'Vomitar Lodo', 'Distância x2 · curto', '5d20+25', '3d6+30+3d8', 'Dano: 3d6+30 de Morte mais 3d8 mental.'),
      Object.assign(hab('Livre', 'Agarrada Mumificadora', 'Se acertar uma garra enfaixada, a múmia pode agarrar o alvo (teste de agarrar 4d20+30). Enquanto estiver presa, a vítima sofre 4d8+30 de dano de Morte no início de cada turno dela, e a múmia recupera a mesma quantidade de PV. Se a vítima chegar a 0 PV assim, vira um esqueleto de Lodo no começo do turno dela.'), { dano: '4d8+30' }),
      hab('Padrão', 'Amalgamar', 'Enquanto está com 0 PV, a múmia pode se fundir a um ser morto ou a uma criatura de Morte adjacente, entrelaçando-se com ele e virando uma versão mais forte de si: recupera 200 PV, passa a atacar três vezes com a garra enfaixada e cada ataque causa +5 de dano. Uma múmia já amalgamada pode fazer isso mais uma vez (até dois seres no total): recupera mais 200 PV, passa a atacar quatro vezes e o bônus sobe para +10 por ataque.'),
    ],
    desc: 'Ninguém sabe quando o paranormal apareceu pela primeira vez na Realidade, mas a arqueologia mostra sinais do Outro Lado há milênios. Até no Antigo Egito, a mumificação em busca da imortalidade teve resultados macabros. A obsessão pela vida eterna, famosa pelo sepultamento dos faraós mas também praticada em segredo por seitas que cultuavam as entidades, alimentou um pavor coletivo da própria Morte — e trouxe consequências horrendas. O que levaria pessoas a se mumificarem vivas, com os corpos entrelaçados? A origem da múmia xipófaga é um mistério perturbador, e o comportamento dela é ainda pior: quem ela agarra e suga até o fim é fundido ao corpo dela, virando mais um dos seres amalgamados nas amarras da eternidade distorcida da Morte.' }));

  A(Object.assign({}, M, { id: 'base-nidere', img: 'nidere', nome: 'Nidere', elemento: 'Morte', elementos2: ['Sangue'], vd: 320, tamanho: 'Grande',
    presenca: 'DT 35 · 8d6 mental · NEX 95%+ é imune', presencaDano: '8d6', sentidos: 'Faro',
    percepcao: '6d20+25', iniciativa: '5d20+25', defesa: 50, fortitude: '5d20+25', reflexos: '5d20+25', vontade: '4d20+15',
    pv: 800, resistencias: 'Corte, impacto, perfuração e Morte 20',
    attrs: { agi: 5, for: 5, int: 3, pre: 4, vig: 5 }, periciasL: [['Furtividade', '5d20+23'], ['Sobrevivência', '5d20+20']], deslocamento: '24m / 16q',
    habilidades: [
      { nome: 'Caçador Veloz', desc: 'O nidere anda no deslocamento normal sem sofrer penalidade em Furtividade.' },
      { nome: 'Regeneração Acelerada', desc: 'O nidere tem Cura Acelerada 50 (recupera 50 PV no início de cada turno). Perde isso se o Enigma de Medo for resolvido.' },
      { nome: 'Senso de Direção Perfeito', desc: 'Nideres nunca se perdem e recebem +2d20 em Percepção e Sobrevivência (já incluídos na ficha). Perde isso se o Enigma de Medo for resolvido.' },
    ],
    acoes: [
      at('Padrão', 'Garra Invertida', 'Corpo a corpo x2', '5d20+35', '4d10+40', 'Dano de Morte.'),
      at('Padrão', 'Mordida Invertida', 'Corpo a corpo', '5d20+35', '4d12+40', 'Dano de Morte.'),
      hab('Livre', 'Reverter', 'Quem sofre dano das garras invertidas é atingido por um surto temporal que apodrece a carne e fica enjoado até o fim do próximo turno.'),
      Object.assign(hab('Livre', 'Rastrear e Abater', 'O nidere causa +6d6 de dano contra seres desprevenidos.'), { dano: '6d6' }),
    ],
    enigma: 'Antes de tudo, é preciso achar o covil do nidere — geralmente cavernas naturais nas profundezas da floresta — num momento em que ele não esteja lá. Se ele enfrentar os personagens dentro do covil, a familiaridade com esse lar labiríntico o torna ainda mais mortal. Para chegar à origem da manifestação, é preciso entender a lógica distorcida dos padrões formados pelos ossos das vítimas que ele deixa pendurados no covil. Esses ossos formam uma engenhoca bizarra montada pela própria criatura, como uma armadilha para atrair e distrair quem o caça, sempre com uma lógica ligada à identidade das vítimas que devorou — como um desafio. Quando a origem é destruída, o nidere entra numa fúria incontrolável: sofre –10 na Defesa e –2d20 nos testes de resistência, e perde Regeneração Acelerada e Senso de Direção Perfeito. Assim, passa a cair em armadilhas que normalmente evitaria com facilidade, e se torna possível capturá-lo e matá-lo.',
    desc: 'A origem desta criatura vem de cultos milenares de povos nativos da América do Sul. O culto virou lenda, a lenda virou folclore, e hoje a história do nidere é contada em rodas de amigos acampando na floresta. Só que não é só uma história. "Nidere, o lobo invertido" só aparece em ambientes selvagens e sob condições muito específicas, e entre equipes de resgate florestal é considerado, extraoficialmente, o maior responsável por sumiços misteriosos de campistas. Por ser tão misterioso, há grupos de caçadores, fóruns na internet e até programas de TV atrás de provas da existência dele — mas o Medo irracional no fundo da mente dessas pessoas as leva a forjar cenas falsas para entreter, o que só aumenta o pavor que ele causa. Parece um lobo enorme e desfigurado, com o corpo todo torcido de um jeito bizarro. Os poucos sobreviventes só descrevem um vulto negro na noite, olhos vermelhos brilhando no escuro e rosnados monstruosos distorcidos, como se tocados de trás para a frente. Nideres são caçadores brutais, os predadores do topo entre as criaturas paranormais, e é tolice achar que dá para se preparar para enfrentar um de frente. Ele só pode ser derrotado se o lar dele for encontrado e a causa da manifestação, destruída — e cuidado: a maioria das pistas que levam até lá são rastros deixados de propósito pela própria criatura, para atrair mais presas. Ele sempre estará caçando você.' }));

  A(Object.assign({}, M, { id: 'base-sempiternal', img: 'sempiternal', nome: 'Sempiternal', elemento: 'Morte', vd: 360, tamanho: 'Médio',
    presenca: 'DT 40 · 8d8 mental', presencaDano: '8d8',
    percepcao: '5d20+20', iniciativa: '5d20+25', defesa: 53, fortitude: '4d20+20', reflexos: '5d20+30', vontade: '5d20+25',
    pv: 990, imunidades: 'Condições de paralisia, dano e efeitos de Morte', resistencias: 'Corte, impacto e perfuração 20',
    attrs: { agi: 5, for: 5, int: 4, pre: 5, vig: 4 }, deslocamento: '12m / 8q',
    habilidades: [
      { nome: 'Toque Acelerador', desc: 'Cada vez que alguém sofre dano dos dedos alongados, envelhece 1d10 anos. Se envelhecer 20 anos ou mais assim, fica fraco até o fim da cena; 40 anos ou mais, fica debilitado até o fim da cena; 60 anos ou mais, morre. Seres com afinidade com Morte são imunes a esse efeito.' },
    ],
    acoes: [
      at('Padrão', 'Dedos Alongados', 'Corpo a corpo x4', '5d20+40', '4d10', 'Dano de Morte, mais envelhecimento (veja Toque Acelerador).'),
      Object.assign(hab('Livre', 'Toque Acelerador — anos', 'Anos que a vítima envelhece a cada golpe dos dedos alongados.'), { dano: '1d10' }),
      Object.assign(hab('Movimento', 'Correntes de Lodo', 'O sempiternal espalha vinhas de Lodo pelo chão, cobrindo toda a área em alcance médio. Todos na área sofrem 20d6 de dano de Morte (Fortitude DT 40 reduz à metade). Quem ficar machucado por esse dano é infectado pelo Lodo e fica vulnerável a Morte até o fim da cena. Quem chegar a 0 PV vira um enraizado.'), { dano: '20d6' }),
    ],
    desc: 'É comum ver ocultistas e pessoas muito expostas ao paranormal com a aparência e a percepção da Realidade deformadas pelo Outro Lado. Mas e se essa exposição se repetisse em ciclos, por incontáveis gerações? O sempiternal é a Morte se manifestando por meio de uma evolução lenta, ao longo de muitas gerações de uma civilização isolada. O que um dia foi humano hoje é uma figura esquelética, bizarra e retorcida, de olhos pretos e pele acinzentada. Ele emite sons invertidos e macabros, que parecem uma língua distorcida que só quem também foi distorcido pela Morte entende. Parece viver numa espécie de sociedade com outras criaturas parecidas, talvez um resto da sua origem, mas qualquer necessidade humana sumiu: ele não bebe, não come e não dorme. Não se engane pela magreza: é extremamente perigoso, principalmente porque desenvolveu uma espécie de sexto sentido — consegue manipular a própria percepção do tempo, vendo a Realidade acelerada ou em câmera lenta quando quiser. O sempiternal é um retrato da perversidade do paranormal. Será que ainda resta alguma consciência humana atrás daqueles olhos destruídos pela Morte?' }));

  A(Object.assign({}, M, { id: 'base-succ', img: 'succ', nome: 'Succ', elemento: 'Morte', elementos2: ['Energia'], vd: 40, tamanho: 'Médio',
    presenca: 'DT 15 · 3d6 mental · NEX 30%+ é imune', presencaDano: '3d6',
    percepcao: '1d20+5', iniciativa: '4d20+5', defesa: 20, fortitude: '1d20', reflexos: '4d20+10', vontade: '1d20+5',
    pv: 65, resistencias: 'Corte, impacto e perfuração 5, Morte 10',
    attrs: { agi: 4, for: 2, int: 0, pre: 1, vig: 1 }, deslocamento: '12m / 8q',
    acoes: [
      at('Padrão', 'Mordida', 'Corpo a corpo', '4d20+10', '2d8+2', 'Dano de perfuração.'),
      hab('Livre', 'Sucção', 'Se acertar a mordida, o succ crava os dentes no rosto da vítima e começa a sugar todo o ar dos pulmões dela. A vítima faz Fortitude (DT 17): se passar, consegue se soltar; se falhar, desmaia e, no início do próximo turno do succ, cai para 0 PV e fica morrendo. Enquanto estiver preso a alguém assim, o succ não pode fazer nenhuma ação além de reações e o deslocamento dele cai para 3m. Se o succ sofrer 10 de dano ou mais na mesma rodada, solta a vítima.'),
    ],
    desc: '"Impossível ser o succ…" É um bicho de quatro patas pontudas, pele enrugada e acinzentada, com dois buracos onde deveriam estar os pulmões e um pescoço comprido, enrugado e sem ossos que termina numa boca circular enorme, cheia de dentes em várias camadas. Tudo o que o succ quer é sugar todo o ar de dentro dos pulmões da vítima. Como ele aspira tudo ao redor, faz um barulho alto e constante, fácil de confundir com o de um aspirador de pó — e quando você percebe que não é um aspirador, pode ser tarde demais.' }));

  // ---------------- MEDO ----------------
  A({ id: 'base-degolificada', img: 'degolificada', nome: 'Degolificada', elemento: 'Medo', elementos2: ['Energia', 'Conhecimento', 'Sangue', 'Morte'], vd: 320, tamanho: 'Médio', vulnerabilidades: '',
    presenca: 'DT 40 · 9d6 mental · NEX 95%+ é imune', presencaDano: '9d6',
    percepcao: '4d20+15', iniciativa: '3d20', defesa: 45, fortitude: '4d20+20', reflexos: '3d20+15', vontade: '4d20+25',
    pv: 850, imunidades: 'Dano',
    attrs: { agi: 3, for: 5, int: 3, pre: 4, vig: 4 }, deslocamento: '6m / 4q',
    habilidades: [
      { nome: 'Criatura de Medo', desc: 'A degolificada é imune a dano até que o mistério da origem dela seja resolvido (veja o Enigma de Medo).' },
      { nome: 'Metamorfose: Energia (Conturbada)', desc: 'Se a degolificada enlouquecer alguém, vira a degolificada conturbada: o corpo fica fantasmagórico, como chamas irracionais mudando de forma o tempo todo. Como espectro de Energia, ela atravessa paredes, ignora coberturas, todo o dano dos seus ataques passa a ser de Energia e ela ganha resistência a Energia 20.' },
      { nome: 'Metamorfose: Conhecimento (Gnóstica)', desc: 'Se alguém der a resposta errada ao tentar resolver o enigma dela, vira a degolificada gnóstica: sigilos dourados do Outro Lado surgem ao redor do corpo. No fim de cada turno dela, o alvo visível mais próximo tem uma alucinação ligada ao enigma da degolificada, sofrendo 4d6 de dano mental e ficando atordoado até o fim do próximo turno (Vontade DT 35 reduz o dano à metade e evita a condição).' },
      { nome: 'Metamorfose: Sangue (Devoradora)', desc: 'Se ela matar alguém e mantiver o corpo agarrado até o próximo turno, absorve a vítima e vira a degolificada devoradora, uma forma de Sangue maior e mais agressiva. Ganha um ataque extra de mordida (5d20+35, 10d10+20 de Sangue) e resistência a Sangue 20.' },
      { nome: 'Metamorfose: Morte (Decrépita)', desc: 'Depois de 3 ataques errados seguidos contra ela, todo esse tempo perdido a transforma na degolificada decrépita, uma forma de Morte esquelética e retorcida, coberta de Lodo preto. O deslocamento sobe para 12m (8q), ela ganha resistência a Morte 20 e os cabelos viram Lodo capaz de agarrar: com uma ação de movimento, agarra uma criatura em alcance curto (Reflexos DT 35 evita).' },
    ],
    acoes: [
      at('Padrão', 'Pancada', 'Corpo a corpo x2', '5d20+35', '8d8+20', 'Dano de impacto.'),
      hab('Livre', 'Agarrar e Estrangular', 'Se acertar uma pancada num ser Médio ou menor, pode tentar agarrá-lo (teste de agarrar 5d20+35). Enquanto estiver agarrado assim, o ser também fica asfixiado. Ela consegue segurar até duas criaturas ao mesmo tempo.'),
      Object.assign(hab('Livre', 'Grito Rasgado', 'Uma vez por cena, a degolificada rompe o que veda a sua boca e solta um grito ensurdecedor. Cada ser em alcance médio sofre 4d10+10 de dano mental e um efeito sorteado com 1d4 (Vontade DT 35 reduz o dano à metade e evita o efeito). 1: surdo dos dois ouvidos para sempre. 2: surdo de um ouvido para sempre. 3: surdo dos dois ouvidos até o fim da cena. 4: surdo de um ouvido até o fim da cena.'), { dano: '4d10+10' }),
      Object.assign(hab('Livre', 'Grito Rasgado — efeito', 'Sorteio do efeito de surdez do Grito Rasgado.'), { dano: '1d4' }),
      Object.assign(hab('Movimento', 'Desfiguramento Capilar', 'Ela enfia os longos cabelos pelos orifícios do rosto das vítimas e usa os olhos vazios para perturbar a alma delas. Cada ser que estiver agarrando sofre 10d6+20 de dano de perfuração (Fortitude DT 35 reduz à metade) e 6d10 de dano mental (Vontade DT 35 reduz à metade).'), { dano: '10d6+20' }),
      Object.assign(hab('Movimento', 'Desfiguramento Capilar — mental', 'Parte mental do Desfiguramento Capilar.'), { dano: '6d10' }),
      at('Padrão', 'Mordida (Devoradora)', 'Corpo a corpo', '5d20+35', '10d10+20', 'Só na forma devoradora. Dano de Sangue.'),
    ],
    enigma: 'A degolificada precisa ser confrontada com a causa da própria morte, de um jeito que ela não consiga fugir desse confronto. Se isso acontecer, ela perde a imunidade a dano.',
    desc: 'Uma das criaturas paranormais mais temidas: poucos encontraram uma degolificada e viveram para contar. É uma manifestação direta do Outro Lado, formada por todos os elementos paranormais que a Realidade conhece. Tem a forma de uma figura humana flutuando a poucos centímetros do chão, sempre na mesma velocidade. A aparência é de fantasma: corpo retorcido, curvado e dilacerado, roupas rasgadas e sujas sobre uma pele cinzenta e escamosa. Um cabelo preto, liso e enorme cobre o rosto e cresce até o chão, se arrastando e se mexendo como se tivesse vontade própria. Por trás dos fios, um rosto assombrado, com dois buracos vazios e desesperados no lugar dos olhos e uma boca tampada ou costurada pela própria pele. Ao redor dela paira uma neblina pesada cheia de rostos atormentados, como se estivesse cercada de dezenas de almas torturadas — uma visão traumatizante. Todas as aparições registradas parecem ligadas a tragédias terríveis com gente muito jovem, crianças ou adolescentes que morreram de forma cruel envolvidos em rituais paranormais. Mentes inocentes são fontes poderosíssimas de Medo. A cada manifestação ela parece crescer e se distorcer mais. Por ser uma criatura de Medo, não basta lutar contra ela: é preciso investigar e descobrir a origem da manifestação e confrontá-la com a verdade terrível que a invocou — só depois disso ela pode ser dissipada ou combatida. E entre os agentes da Ordem corre um aviso, repetido como lenda: se você vir longos cabelos pretos flutuando na sua direção… corra.' });

  // ---------------- REALIDADE (ameaças mundanas) ----------------
  const R = { elemento: 'Realidade', tipo: 'Pessoa', tamanho: 'Médio', sentidos: '', vulnerabilidades: '', presenca: '', presencaDano: '' };
  const furtivo = (quem, d) => Object.assign(hab('Livre', 'Ataque Furtivo', `Uma vez por rodada, ${quem} causa +${d} de dano com ataques corpo a corpo, ou à distância em alcance curto, contra alvos desprevenidos ou que ele esteja flanqueando.`), { dano: d });
  const enxame = 'É uma aglomeração de bichos agindo juntos. Pode entrar no espaço de outro ser e, no fim do seu turno, causa automaticamente 2d6 de dano de perfuração em qualquer ser que esteja no mesmo espaço. É imune a manobras de combate e a efeitos que afetam só um ser e não causam dano, e sofre só metade do dano de ataques com armas — mas sofre 50% a mais de dano de efeitos de área.';

  A(Object.assign({}, R, { id: 'real-bandido', nome: 'Bandido', vd: 10,
    percepcao: '1d20', iniciativa: '2d20+5', defesa: 14, fortitude: '1d20', reflexos: '2d20+5', vontade: '1d20', pv: 8,
    attrs: { agi: 2, for: 2, int: 1, pre: 1, vig: 1 }, periciasL: [['Crime', '2d20+5'], ['Furtividade', '2d20+5']], deslocamento: '9m / 6q',
    acoes: [at('Padrão', 'Faca', 'Corpo a corpo', '2d20+5', '1d4+2', 'Dano de perfuração.'), furtivo('o bandido', '1d6')],
    desc: 'Um criminoso comum: o ladrão que te aborda na rua, o assaltante de loja de conveniência. Sozinho não é grande coisa, mas é esperto o bastante para atacar quem está distraído — e um grupo de bandidos pode ser um problema sério para agentes inexperientes. Criminosos e mercenários como ele podem estar trabalhando para mafiosos, gente poderosa ou até cultistas, servindo às entidades sem nem saber.' }));

  A(Object.assign({}, R, { id: 'real-capanga', nome: 'Capanga', vd: 20,
    percepcao: '1d20+5', iniciativa: '1d20+5', defesa: 13, fortitude: '2d20+5', reflexos: '1d20+5', vontade: '1d20', pv: 17,
    attrs: { agi: 1, for: 2, int: 1, pre: 1, vig: 2 }, periciasL: [['Intimidação', '1d20+5']], deslocamento: '9m / 6q',
    acoes: [
      at('Padrão', 'Bastão', 'Corpo a corpo', '2d20+5', '1d8+7', 'Dano de impacto.'),
      at('Padrão', 'Revólver', 'Distância · curto', '1d20+5', '2d6+5', 'Dano balístico.', '19/x3'),
      furtivo('o capanga', '2d6'),
    ],
    desc: 'Gente endurecida, que vive da violência. Serve para representar desde membros de gangue até executores da máfia e seguranças truculentos de boate — o tipo de pessoa que resolve as coisas no braço e não faz muitas perguntas.' }));

  A(Object.assign({}, R, { id: 'real-soldado', nome: 'Soldado de Aluguel', vd: 40,
    percepcao: '1d20+5', iniciativa: '2d20+10', defesa: 18, fortitude: '2d20+5', reflexos: '2d20+5', vontade: '1d20', pv: 25,
    attrs: { agi: 2, for: 2, int: 1, pre: 1, vig: 2 }, deslocamento: '9m / 6q',
    acoes: [
      at('Padrão', 'Machete', 'Corpo a corpo', '2d20+10', '1d6+9', 'Dano de corte.', '19'),
      at('Padrão', 'Fuzil de Assalto', 'Distância · médio', '2d20+10', '2d8+9', 'Dano balístico.', '19/x3'),
      hab('Completa', 'Ataque em Movimento', 'O soldado anda todo o seu deslocamento e pode atacar em qualquer ponto do caminho — atira correndo de uma cobertura para outra.'),
    ],
    desc: 'Um combatente profissional que trabalha para quem pagar mais. Treinado, bem armado e sem lealdade a nada além do contrato, é o tipo de oponente que aparece quando alguém com dinheiro quer resolver um problema na força.' }));

  A(Object.assign({}, R, { id: 'real-assassino', nome: 'Assassino', vd: 80,
    percepcao: '3d20+10', iniciativa: '4d20+15', defesa: 26, fortitude: '2d20+5', reflexos: '4d20+10', vontade: '3d20+10', pv: 90,
    attrs: { agi: 4, for: 2, int: 3, pre: 3, vig: 2 }, periciasL: [['Crime', '4d20+10'], ['Enganação', '3d20+10'], ['Furtividade', '4d20+10']], deslocamento: '9m / 6q',
    habilidades: [{ nome: 'Evasão', desc: 'Quando sofre um efeito que permite um teste de Reflexos para reduzir o dano à metade, o assassino não sofre dano nenhum se passar.' }],
    acoes: [
      at('Padrão', 'Faca', 'Corpo a corpo x2', '4d20+17', '1d4+11', 'Dano de corte.', '19'),
      at('Padrão', 'Pistola', 'Distância x2 · curto', '4d20+15', '1d12+14', 'Dano balístico.', '16/x4'),
      furtivo('o assassino', '4d6'),
      hab('Livre', 'Mão na Boca', 'Quando faz um ataque furtivo corpo a corpo contra uma pessoa desprevenida, o assassino pode tentar agarrá-la (teste de agarrar 2d20+15). Se conseguir, a vítima não consegue falar nem gritar enquanto estiver presa.'),
      hab('Movimento', 'Assassinar', 'O assassino estuda um ser em alcance curto. Até o fim do próximo turno, o primeiro Ataque Furtivo que causar dano nesse ser tem os dados extras do furtivo dobrados (8d6 em vez de 4d6).'),
    ],
    desc: 'Um matador habilidoso e silencioso, chamado quando alguém precisa sumir de forma discreta e eficiente. Ele estuda o alvo, espera o momento certo e ataca quando a vítima menos espera — se você só perceber o assassino quando ele já estiver do seu lado, provavelmente é tarde demais.' }));

  A(Object.assign({}, R, { id: 'real-comandante', nome: 'Comandante Mercenário', vd: 120,
    percepcao: '2d20+10', iniciativa: '3d20+15', defesa: 29, fortitude: '3d20+10', reflexos: '3d20+10', vontade: '2d20+5', pv: 145,
    resistencias: 'Balístico, corte, impacto e perfuração 5',
    attrs: { agi: 3, for: 3, int: 2, pre: 2, vig: 3 }, periciasL: [['Intimidação', '2d20+10'], ['Tática', '2d20+10']], deslocamento: '6m / 4q',
    habilidades: [{ nome: 'Sadismo', desc: 'Quando o comandante causa dano num inimigo, o próximo ataque dele ganha +1d20 no teste e, se acertar, causa um dado de dano extra do mesmo tipo.' }],
    acoes: [
      at('Padrão', 'Machete', 'Corpo a corpo x2', '3d20+17', '1d6+15', 'Dano de corte.', '19'),
      at('Padrão', 'Metralhadora', 'Distância x2 · médio', '2d20+17', '3d12+15', 'Dano balístico.', '19/x3'),
      hab('Completa', 'Ataque em Movimento', 'Anda todo o deslocamento e ataca em qualquer ponto do caminho, podendo fazer os dois ataques corpo a corpo ou os dois à distância.'),
      hab('Movimento', 'Ordens', 'Grita ordens para os aliados em alcance médio. Até o fim da cena, eles ganham +1d20 em testes de perícia e causam um dado de dano extra do mesmo tipo.'),
    ],
    desc: 'Um homem ou mulher calejado por anos de guerra. O comandante mercenário é ao mesmo tempo um oficial competente, que sabe coordenar os subordinados para tirar o máximo deles, e um combatente perigoso por conta própria. Onde ele está, os soldados de aluguel ficam bem mais perigosos.' }));

  A(Object.assign({}, R, { id: 'real-iniciado', nome: 'Cultista Iniciado', vd: 20,
    percepcao: '2d20+5', iniciativa: '1d20', defesa: 16, fortitude: '1d20', reflexos: '1d20', vontade: '2d20+5', pv: 15,
    attrs: { agi: 1, for: 1, int: 2, pre: 2, vig: 1 }, periciasL: [['Enganação', '2d20+5'], ['Ocultismo', '2d20+5']], deslocamento: '9m / 6q',
    habilidades: [{ nome: 'Conjurador', desc: 'Escolha dois rituais de 1º círculo de um mesmo elemento. O iniciado conjura esses rituais sem gastar PE, até um limite de 3 PE por conjuração, usando a ação que cada ritual pede. A DT para resistir aos rituais dele é 15.' }],
    acoes: [at('Padrão', 'Faca', 'Corpo a corpo', '1d20', '1d4+1', 'Dano de corte.', '19')],
    desc: 'Cultistas seguem as entidades e podem estar escondidos em qualquer camada da sociedade, do trabalhador humilde ao político ou empresário poderoso — o apelo do paranormal seduz qualquer um. O iniciado ainda está no começo do caminho de adoração, mas já sabe conjurar rituais, o que o torna um oponente perigoso para agentes inexperientes.' }));

  A(Object.assign({}, R, { id: 'real-investido', nome: 'Cultista Investido', vd: 40,
    percepcao: '2d20+5', iniciativa: '2d20+5', defesa: 17, fortitude: '1d20', reflexos: '2d20', vontade: '2d20+5', pv: 35,
    attrs: { agi: 2, for: 1, int: 2, pre: 2, vig: 1 }, periciasL: [['Enganação', '2d20+10'], ['Ocultismo', '2d20+10']], deslocamento: '9m / 6q',
    habilidades: [{ nome: 'Conjurador', desc: 'Escolha dois rituais de 1º círculo e dois de 2º círculo, de até dois elementos. O cultista conjura esses rituais sem gastar PE, até um limite de 5 PE por conjuração, usando a ação que cada ritual pede. A DT para resistir aos rituais dele é 17.' }],
    acoes: [
      at('Padrão', 'Faca', 'Corpo a corpo', '2d20+5', '1d4+1', 'Dano de corte.', '19'),
      at('Padrão', 'Revólver', 'Distância · curto', '2d20', '2d6', 'Dano balístico.', '19/x3'),
    ],
    desc: 'Já passou pelos ritos de admissão e provou lealdade ao seu Elemento. O cultista investido é alguém realmente comprometido com as Entidades — e, por isso mesmo, um perigo para a Realidade.' }));

  A(Object.assign({}, R, { id: 'real-lider-culto', nome: 'Líder de Culto', vd: 140,
    percepcao: '3d20+10', iniciativa: '2d20+10', defesa: 27, fortitude: '2d20+10', reflexos: '2d20+5', vontade: '3d20+15', pv: 150,
    attrs: { agi: 2, for: 1, int: 3, pre: 3, vig: 2 }, periciasL: [['Enganação', '3d20+15'], ['Ocultismo', '3d20+15']], deslocamento: '9m / 6q',
    habilidades: [{ nome: 'Conjurador', desc: 'Escolha dois rituais de 1º círculo, dois de 2º e dois de 3º, de até dois elementos. O líder conjura esses rituais sem gastar PE, até um limite de 10 PE por conjuração, usando a ação que cada ritual pede. A DT para resistir aos rituais dele é 25.' }],
    acoes: [
      at('Padrão', 'Faca', 'Corpo a corpo', '2d20+10', '1d4+1', 'Dano de corte.', '19'),
      at('Padrão', 'Revólver', 'Distância · curto', '2d20+5', '2d6', 'Dano balístico.', '19/x3'),
    ],
    desc: 'Experiente e capaz de conjurar rituais bem mais poderosos, o líder subiu na hierarquia do culto e colhe as recompensas da sua devoção às entidades. Ele mantém com habilidade o disfarce de cidadão exemplar, então pode ser qualquer um — até alguém muito próximo dos agentes.' }));

  A(Object.assign({}, R, { id: 'real-policial', nome: 'Policial', vd: 20,
    percepcao: '1d20+5', iniciativa: '2d20+5', defesa: 19, fortitude: '2d20+5', reflexos: '2d20+5', vontade: '1d20', pv: 15,
    attrs: { agi: 2, for: 2, int: 1, pre: 1, vig: 2 }, deslocamento: '9m / 6q',
    acoes: [
      at('Padrão', 'Bastão', 'Corpo a corpo', '2d20+5', '1d8+7', 'Dano de impacto.'),
      at('Padrão', 'Pistola', 'Distância · curto', '2d20+5', '1d12+5', 'Dano balístico.', '18'),
    ],
    desc: 'Agentes da Ordem às vezes acabam frente a frente com a lei — seja com policiais corruptos, seja com gente controlada pelas entidades. Este é o policial comum, que patrulha as ruas da maioria das cidades. Provavelmente nunca viu nada paranormal e vai achar que qualquer papo sobre monstros e magia é brincadeira de mau gosto, ou desculpa para esconder um crime. A ficha também serve para vigias, seguranças de empresa e qualquer pessoa com algum treino com armas.' }));

  A(Object.assign({}, R, { id: 'real-policial-elite', nome: 'Policial de Elite', vd: 60,
    percepcao: '1d20+10', iniciativa: '3d20+15', defesa: 27, fortitude: '3d20+10', reflexos: '3d20+10', vontade: '1d20+10', pv: 40,
    resistencias: 'Balístico, corte, impacto e perfuração 5',
    attrs: { agi: 3, for: 3, int: 1, pre: 1, vig: 3 }, deslocamento: '6m / 4q',
    habilidades: [{ nome: 'Fortificação', desc: 'Graças ao equipamento pesado, o policial de elite tem 50% de chance de ignorar o dano extra de um acerto crítico ou de um ataque furtivo.' }],
    acoes: [
      at('Padrão', 'Bastão', 'Corpo a corpo x2', '3d20+10', '1d8+13', 'Dano de impacto.'),
      at('Padrão', 'Fuzil de Assalto', 'Distância · médio', '3d20+10', '2d8+13', 'Dano balístico.', '17/x3'),
      Object.assign(hab('Padrão', 'Lança-Granadas', 'Uma vez por cena, dispara uma granada num ponto em alcance médio. Cada ser a até 6m do impacto sofre 8d6 de dano de impacto (Reflexos DT 19 reduz à metade).'), { dano: '8d6' }),
      at('Completa', 'Empurrar e Atirar', 'Corpo a corpo · adjacente', '4d20+10', '4d8+13', 'Empurra um personagem adjacente 3m para longe (Fortitude DT 19 evita) e atira com o fuzil à queima-roupa. Se conseguiu empurrar, ganha +1d20 no ataque e +2d8 no dano (já somados aqui; sem o empurrão, use o fuzil normal).'),
    ],
    desc: 'Treinados e equipados para situações extremas, os policiais de uma tropa de elite provavelmente serão os primeiros a chegar quando uma investigação discreta virar um tiroteio. Usam colete, capacete e armamento pesado, e trabalham em equipe.' }));

  A(Object.assign({}, R, { id: 'real-chefe-policia', nome: 'Chefe de Polícia', vd: 100,
    percepcao: '3d20+15', iniciativa: '2d20+10', defesa: 25, fortitude: '3d20+10', reflexos: '2d20+10', vontade: '3d20+15', pv: 105,
    attrs: { agi: 2, for: 3, int: 2, pre: 3, vig: 3 }, deslocamento: '9m / 6q',
    acoes: [
      at('Padrão', 'Bastão', 'Corpo a corpo x2', '3d20+15', '1d8+8', 'Dano de impacto.'),
      at('Padrão', 'Espingarda', 'Distância x2 · curto', '2d20+17', '4d6+12', 'Dano balístico.', 'x3'),
      hab('Reação', 'Teimoso', 'Uma vez por cena, o chefe de polícia pode ignorar um efeito que peça teste de resistência, ou cortar pela metade um dano que acabou de sofrer.'),
    ],
    desc: 'Um delegado ou coronel que já passou por muita coisa difícil e não se intimida fácil. Teimoso e experiente, é o tipo de autoridade que pode virar uma grande pedra no sapato dos agentes — ou um aliado valioso, se for convencido.' }));

  const AN = { tipo: 'Animal', sentidos: 'Faro, visão na penumbra' };
  A(Object.assign({}, R, AN, { id: 'real-cao', nome: 'Cão de Guarda', vd: 10,
    percepcao: '1d20+10', iniciativa: '2d20+5', defesa: 14, fortitude: '2d20+5', reflexos: '2d20+5', vontade: '1d20', pv: 12,
    attrs: { agi: 2, for: 2, int: 0, pre: 1, vig: 2 }, periciasL: [['Sobrevivência', '1d20+10']], deslocamento: '12m / 8q',
    acoes: [
      at('Padrão', 'Mordida', 'Corpo a corpo', '2d20+5', '1d6+2', 'Dano de corte.'),
      hab('Livre', 'Derrubar', 'Se acertar uma mordida, o cão pode tentar derrubar o alvo com a manobra derrubar (bônus 2d20+5).'),
    ],
    desc: 'Cães treinados para vigiar podem complicar muito a vida de um grupo que precisa ser discreto: farejam, latem e atacam. A ficha também serve para cães policiais ou lobos.' }));

  A(Object.assign({}, R, AN, { id: 'real-abelhas', nome: 'Enxame de Abelhas', vd: 10, tipo: 'Animal (Enxame)', sentidos: 'Visão na penumbra',
    percepcao: '1d20+5', iniciativa: '1d20+5', defesa: 15, fortitude: '-2d20', reflexos: '1d20+5', vontade: '1d20', pv: 10,
    attrs: { agi: 1, for: 0, int: 0, pre: 1, vig: 0 }, deslocamento: '3m / 2q · Voo 9m / 6q',
    habilidades: [{ nome: 'Enxame', desc: enxame }, { nome: 'Zumbido Nauseante', desc: 'Quem sofre dano do enxame de abelhas fica enjoado por 1 rodada (Fortitude DT 15 evita).' }],
    acoes: [Object.assign(hab('Livre', 'Ferroadas do Enxame', 'No fim do turno, todo ser no espaço do enxame sofre 2d6 de dano de perfuração automaticamente.'), { dano: '2d6' })],
    desc: 'Normalmente pacíficas, abelhas ficam agressivas quando a colmeia é ameaçada. São mais comuns na zona rural, mas podem montar colmeias em parques e casas abandonadas — justamente o tipo de lugar que agentes costumam investigar.' }));

  A(Object.assign({}, R, AN, { id: 'real-ratos', nome: 'Enxame de Ratos', vd: 10, tipo: 'Animal (Enxame)',
    percepcao: '1d20+5', iniciativa: '1d20+5', defesa: 13, fortitude: '1d20+5', reflexos: '1d20+5', vontade: '1d20', pv: 15,
    attrs: { agi: 1, for: 0, int: 0, pre: 1, vig: 1 }, deslocamento: '9m / 6q · Escalar/nadar 6m / 4q',
    habilidades: [{ nome: 'Enxame', desc: enxame }, { nome: 'Doença', desc: 'Quem sofre dano do enxame de ratos contrai febre hemorrágica (Fortitude DT 15 evita).' }],
    acoes: [Object.assign(hab('Livre', 'Mordidas do Enxame', 'No fim do turno, todo ser no espaço do enxame sofre 2d6 de dano de perfuração automaticamente.'), { dano: '2d6' })],
    desc: 'Ratos estão em praticamente todo lugar onde há gente. Normalmente são medrosos, mas podem formar enxames perigosos quando a fome aperta — ou quando energias paranormais misteriosas os empurram.' }));

  A(Object.assign({}, R, AN, { id: 'real-jacare', nome: 'Jacaré', vd: 40, tamanho: 'Grande', sentidos: 'Visão na penumbra',
    percepcao: '1d20+5', iniciativa: '1d20+5', defesa: 16, fortitude: '2d20+5', reflexos: '1d20+5', vontade: '1d20', pv: 40,
    attrs: { agi: 1, for: 3, int: 0, pre: 1, vig: 2 }, periciasL: [['Furtividade', '1d20+8']], deslocamento: '6m / 4q · Nadar 9m / 6q',
    habilidades: [{ nome: 'Giro da Morte', desc: 'Se o jacaré estiver agarrando alguém dentro da água e usar a manobra agarrar de novo para causar dano, gira o corpo e causa +2d8 de dano.' }],
    acoes: [
      at('Padrão', 'Mordida', 'Corpo a corpo', '3d20+5', '1d8+8', 'Dano de corte.'),
      at('Padrão', 'Cauda', 'Corpo a corpo', '3d20+5', '1d12', 'Dano de impacto.'),
      hab('Livre', 'Agarrão', 'Se acertar uma mordida num ser Médio ou menor, pode tentar agarrá-lo (teste de agarrar 3d20+7).'),
    ],
    desc: 'Existem várias espécies de jacaré, e algumas aparecem até em áreas urbanas. Esta ficha representa um exemplar grande, perigoso para agentes que se aventuram perto de rios, lagos e pântanos.' }));

  A(Object.assign({}, R, AN, { id: 'real-javaporco', nome: 'Javaporco', vd: 20,
    percepcao: '1d20+5', iniciativa: '1d20+5', defesa: 14, fortitude: '3d20+5', reflexos: '1d20+5', vontade: '1d20', pv: 35,
    attrs: { agi: 1, for: 2, int: 0, pre: 1, vig: 3 }, deslocamento: '12m / 8q',
    habilidades: [{ nome: 'Ferocidade', desc: 'Depois de sofrer dano, o javaporco fica enfurecido: até o fim da cena, ganha +1d20 nos testes de ataque e um dado extra em todas as rolagens de dano.' }],
    acoes: [
      at('Padrão', 'Mordida', 'Corpo a corpo', '2d20+5', '1d8+4', 'Dano de corte.'),
      hab('Reação', 'Mordida Final', 'Quando chega a 0 PV, o javaporco ainda faz um ataque de mordida contra um oponente aleatório ao alcance antes de morrer.'),
    ],
    desc: 'Cruzamento de javali com porco doméstico, o javaporco virou praga em muitas regiões rurais. Um grupo investigando uma fazenda ou um esconderijo no mato pode ser surpreendido por esses bichos vorazes e agressivos.' }));

  A(Object.assign({}, R, AN, { id: 'real-onca', nome: 'Onça-Pintada', vd: 40, tamanho: 'Grande',
    percepcao: '1d20+10', iniciativa: '3d20+10', defesa: 16, fortitude: '2d20+5', reflexos: '3d20+5', vontade: '1d20+5', pv: 55,
    attrs: { agi: 3, for: 3, int: 0, pre: 1, vig: 2 }, periciasL: [['Furtividade', '3d20+13']], deslocamento: '12m / 8q · Escalar/nadar 6m / 4q',
    acoes: [
      at('Padrão', 'Mordida', 'Corpo a corpo', '3d20+10', '1d8+5', 'Dano de corte.'),
      at('Padrão', 'Garras', 'Corpo a corpo x2', '3d20+10', '1d6+5', 'Dano de corte.', '19'),
      hab('Livre', 'Agarrão', 'Se acertar uma mordida num ser Médio ou menor, pode tentar agarrá-lo (teste de agarrar 3d20+7).'),
      hab('Completa', 'Bote', 'A onça faz uma investida e ataca com a mordida e as duas garras. Os três ataques ganham o bônus de +1d20 da investida, mas precisam ser contra o mesmo alvo.'),
    ],
    desc: 'O maior felino das Américas e o principal predador das matas brasileiras. Dificilmente aparece fora do seu território, mas pode ser um adversário mortal para agentes que se embrenham no campo de caça dela.' }));

  A(Object.assign({}, R, AN, { id: 'real-sucuri', nome: 'Sucuri', vd: 40, tamanho: 'Grande',
    percepcao: '1d20+5', iniciativa: '2d20+5', defesa: 16, fortitude: '3d20+5', reflexos: '2d20+5', vontade: '1d20', pv: 68,
    attrs: { agi: 2, for: 3, int: 0, pre: 1, vig: 3 }, periciasL: [['Furtividade', '2d20+8']], deslocamento: '6m / 4q · Escalar/nadar 9m / 6q',
    acoes: [
      at('Padrão', 'Mordida', 'Corpo a corpo', '3d20+10', '1d6+8', 'Dano de corte.'),
      hab('Livre', 'Agarrão', 'Se acertar uma mordida num ser Médio ou menor, pode tentar agarrá-lo (teste de agarrar 3d20+12).'),
      Object.assign(hab('Livre', 'Constrição', 'No início de cada turno, a sucuri aperta e causa 2d6+8 de dano de impacto em quem estiver agarrando.'), { dano: '2d6+8' }),
    ],
    desc: 'Uma cobra constritora enorme, nativa da Amazônia. Pode aparecer nas mãos de colecionadores de animais exóticos ou como o mascote perigoso de algum cultista excêntrico.' }));

  // ================= SOBREVIVENDO AO HORROR =================
  const S = { fonte: SAH };

  A(Object.assign({}, S, { id: 'sah-sepultado', img: 'sepultado', nome: 'Sepultado', elemento: 'Morte', vd: 20, tamanho: 'Grande', vulnerabilidades: 'Energia',
    presenca: 'DT 15 · 2d4 mental · NEX 25%+ é imune', presencaDano: '2d4',
    percepcao: '1d20', iniciativa: '1d20', defesa: 16, fortitude: '3d20+5', reflexos: '1d20', vontade: '1d20',
    pv: 50, resistencias: 'Balístico, corte, impacto e perfuração 5, Morte 10',
    attrs: { agi: 1, for: 3, int: 0, pre: 1, vig: 3 }, periciasL: [['Furtividade', '1d20+10']], deslocamento: '9m / 6q · Escalada 9m / 6q',
    habilidades: [
      { nome: 'Membros Longos', desc: 'Os braços e pernas ossudos que saem do caixão se esticam, dando ao Sepultado um alcance natural de 3m.' },
      { nome: 'Parte do Cenário', desc: 'Fechado, ele é só mais um caixão. Em lugares onde isso faz sentido — cemitérios, mausoléus, galerias mortuárias — recebe +10 em Furtividade e é quase impossível diferenciá-lo de um objeto qualquer. Mas quem é treinado em Ocultismo e está procurando ameaças ativamente pode fazer um teste (DT 20) como reação para sentir que há algo paranormal escondido por perto.' },
    ],
    acoes: [
      at('Padrão', 'Dedos Ósseos', 'Corpo a corpo x3', '3d20+5', '1d6+5', 'Dano de corte.'),
      hab('Livre', 'Agarrão', 'Se acertar os dedos ósseos, pode tentar agarrar o alvo (teste de agarrar 3d20+5).'),
      hab('Padrão', 'Bater Desesperado', 'O Sepultado bate na tampa por dentro, imitando alguém desesperado tentando sair — o som chega a 90m de distância e serve para atrair vítimas. Quem estiver a até 9m ouve tudo muito mais alto e desesperador: pessoas e animais nesse raio ficam atordoados por uma rodada (Vontade DT 14 reduz para abalado por uma rodada). Quem passar no teste fica imune a isto até o fim da cena.'),
      Object.assign(hab('Completa', 'Tragar', 'Se estiver agarrando um ser Médio ou menor, puxa a vítima para dentro do caixão e fecha a tampa. Lá dentro ela fica agarrada e imóvel, vivendo a experiência de ser enterrada viva: o peso da terra no peito, a falta de ar, vermes andando na pele. Ao ser tragada e no início de cada turno lá dentro, sofre 2d4 de dano mental (Vontade DT 14 reduz à metade). O único jeito de libertá-la é destruir o Sepultado, e ele só consegue tragar um ser por vez.'), { dano: '2d4' }),
    ],
    desc: 'Coveiros contam muito sobre batidas graves, como um tambor sem fim, vindo de dentro de túmulos e mausoléus abandonados há muito tempo. São os golpes de quem gritou até romper as cordas vocais e só sobrou bater na tampa por dentro — o som da esperança morrendo, repetido para sempre por um corpo amaldiçoado que sofreu a pior das punições: ser enterrado vivo, amaldiçoado pela espiral. O Sepultado é um sarcófago apodrecido e rachado, decorado com pedras preciosas sem cor e espirais malditas, muitas vezes com o rosto horrorizado do condenado gravado de forma distorcida na tampa. Às vezes está acorrentado; às vezes foi feito para nunca ser aberto. Pelas rachaduras saem membros ósseos deformados, de formas impossíveis, às vezes de vários corpos selados juntos na mesma maldição. O ritmo das batidas muda: às vezes quase some, e ele vira uma armadilha silenciosa para ladrões de túmulo; às vezes fica ensurdecedor, quando ele se arrasta rápido atrás da próxima vítima, que vai virar só mais um corpo na percussão eterna da morte.' }));

  A(Object.assign({}, S, { id: 'sah-mescla', img: 'mescla', nome: 'Mescla', elemento: 'Sangue', vd: 60, tamanho: 'Grande', sentidos: 'Faro, visão no escuro',
    presenca: 'DT 20 · 3d6 mental · NEX 35%+ é imune', presencaDano: '3d6',
    percepcao: '1d20+5', iniciativa: '3d20+10', defesa: 21, fortitude: '2d20+5', reflexos: '3d20+10', vontade: '1d20+5',
    pv: 100, imunidades: 'Químico', resistencias: 'Balístico, corte e perfuração 10, Sangue 20', vulnerabilidades: 'Morte, fogo e frio',
    attrs: { agi: 3, for: 3, int: 1, pre: 1, vig: 2 }, periciasL: [['Acrobacia', '3d20+10'], ['Atletismo', '3d20+10'], ['Furtividade', '3d20+8']], deslocamento: '12m / 8q · Escalada 12m / 8q · Voo 9m / 6q',
    habilidades: [
      { nome: 'Fluidos Repugnantes', desc: 'Os fluidos da Mescla são corrosivos e dão nojo. Quem causa dano nela corpo a corpo ou em alcance curto, ou sofre dano de Sangue dela, fica enjoado por uma rodada (Fortitude DT 20 evita).' },
      { nome: 'Percepção Multifacetada', desc: 'Com olhos e sentidos espalhados pelo corpo todo, a Mescla não pode ser flanqueada nem pega de surpresa.' },
    ],
    acoes: [
      at('Padrão', 'Garras', 'Corpo a corpo x2', '3d20+10', '2d6+5', 'Dano de corte.'),
      at('Padrão', 'Cuspe Ácido', 'Distância · curto', '3d20+10', '3d12', 'Dano de Sangue.'),
      Object.assign(hab('Livre', 'Vomitar Ácido', 'Se acertar as duas garras no mesmo ser na mesma ação agredir, a Mescla vomita uma quantidade nojenta de substância cáustica em cima dele: +1d12 de dano de Sangue.'), { dano: '1d12' }),
      hab('Reação', 'Agarrão', 'Se acertar as duas garras no mesmo ser na mesma ação agredir, pode tentar agarrá-lo (teste de agarrar 3d20+12).'),
      hab('Completa', 'Camuflagem Sobrenatural', 'Se ninguém estiver olhando para ela, a Mescla fica imóvel e muda de cor para se misturar ao ambiente, ganhando camuflagem total e +10 em Furtividade.'),
      Object.assign(at('Completa', 'Incubar Ovos', 'Ferrão na língua · alvo agarrado', '3d20+10', '', 'Com um ferrão fino como agulha escondido na língua, a Mescla perfura alguém que esteja agarrando. Se acertar, tenta botar 1d4 ovos (Fortitude DT 5 +5 por ovo evita). Quem é incubado pega uma versão da doença Sangue Quente com um Estágio IV: ao chegar nele, uma nova Mescla nasce do corpo da vítima, matando-a de dentro para fora.'), { dano: '1d4' }),
      hab('Completa', 'Investida Insectoide', 'Se estiver num ponto mais alto que um ser em alcance médio, a Mescla salta sobre ele e cai ao lado. Conta como investida, mas ela pode fazer os dois ataques de garra, ambos com o bônus da investida.'),
    ],
    desc: 'Fruto de um experimento biológico doentio, a Mescla é uma das manifestações mais nojentas já vistas. Já foi uma pessoa — alguém que se expôs de propósito a uma rotina repugnante de convivência com insetos, comendo e vivendo com vermes, larvas e parasitas, em busca de uma revelação "natural" sobre o que é ser humano. Essa tortura autoimposta foi devorando a humanidade dela até sobrar só uma fusão grotesca de gente e inseto: membros compridos terminando em garras, pele misturando carapaça dura com carne humana avermelhada exposta. Os olhos foram comidos pelo Sangue e viraram buracos fétidos onde moram larvas enormes e bichinhos que passeiam por dentro do corpo. Na pele, dá para ver pústulas e feridas se mexendo com os parasitas andando por baixo, além de carrapatos e sanguessugas por fora. O cheiro é insuportável, capaz de fazer desmaiar e vomitar quem passa perto. Há quem a tenha visto voando com asas de mosca gigante, e quem jure ter visto algo comprido e cheio de patas, como uma centopeia. Seja qual for a forma, a Mescla só quer o que os bichos que ela virou querem: se multiplicar e consumir.' }));

  A(Object.assign({}, S, { id: 'sah-espectro', img: 'espectro-inesquecido', nome: 'Espectro Inesquecido', elemento: 'Energia', elementos2: ['Conhecimento', 'Morte'], vd: 220, tamanho: 'Grande', sentidos: 'Percepção às cegas, visão no escuro',
    presenca: 'DT 35 · 6d8 mental · NEX 75%+ é imune', presencaDano: '6d8',
    percepcao: '3d20+15', iniciativa: '3d20+5', defesa: 27, fortitude: '3d20+5', reflexos: '3d20+15', vontade: '4d20+15',
    pv: 340, resistencias: 'Balístico, corte, impacto, perfuração, Conhecimento e Morte 15, Energia 25', vulnerabilidades: 'Conhecimento',
    attrs: { agi: 2, for: 2, int: 1, pre: 1, vig: 3 }, deslocamento: '9m / 6q',
    periciasL: [['Atletismo', '1d20+5'], ['Ciências', '3d20+10'], ['Furtividade', '2d20+5'], ['Intimidação', '3d20+5'], ['Intuição', '3d20+10'], ['Investigação', '3d20+10'], ['Medicina', '3d20+10']],
    habilidades: [
      { nome: 'Como criar um espectro (regra geral)', desc: 'Não existe uma ficha única: cada espectro nasce da ficha do Marcado (personagem) que morreu. Pegue a ficha dele e aplique: vira criatura de Energia com VD = 4 × NEX, mesmo tamanho e deslocamento. Ganha Presença Perturbadora conforme a tabela (seres com NEX 20 pontos acima do NEX original são imunes). Recebe +5 em Iniciativa e Percepção, percepção às cegas e visão no escuro. Ganha o bônus de Defesa da tabela e +1d20+5 em Fortitude, Reflexos e Vontade. PV = PV do Marcado × multiplicador da tabela. Resistência a balístico, corte, impacto, perfuração, Conhecimento e Morte igual ao valor da tabela, e a Energia igual a esse valor +10; vulnerável a Conhecimento. Atributos e perícias iguais aos do Marcado, mas Furtividade sobe um grau de treinamento (se já for expert, +5). Mantém os PE, mas não tem Sanidade. Mantém todas as habilidades e ataques (efeitos baseados em NEX usam o NEX original; DTs pela tabela). Ataques ganham +1d20+5 no teste e o dano extra da tabela (num ataque só ou dividido entre os ataques da ação), e tudo passa a causar dano de Energia.' },
      { nome: 'Tabela do espectro por VD', desc: 'VD 20–40: DT 15, Aterrorizar 2d8, Defesa/Res. +2, PV ×2, dano +5. VD 60–100: DT 20, 3d8, +5, ×3, +10. VD 120–160: DT 25, 4d8, +10, ×4, +20. VD 180–300: DT 35, 6d8, +15, ×5, +30. VD 320–400: DT 40, 8d8, +20, ×6, +40. (A ficha aqui é o exemplo do livro: uma médica Marcada de NEX 55%.)' },
      { nome: 'Pontos de Esforço', desc: 'Este espectro tem 66 PE para usar nas habilidades que herdou do Marcado.' },
      { nome: 'Balística Avançada', desc: 'Conserva a proficiência com armas táticas de fogo e +2 no dano com elas (já somado no ataque à distância).' },
    ],
    acoes: [
      at('Padrão', 'Lâmina Espectral', 'Corpo a corpo', '2d20+10', '1d4+31', 'Dano de Energia.', '19'),
      at('Padrão', 'Pistola Sinalizadora Espectral', 'Distância · curto', '3d20+15', '2d6+32', 'Dano de Energia.'),
      hab('Livre', 'Conhecimento Aplicado', 'Ao fazer um teste de perícia (menos Luta e Pontaria), gasta 2 PE para usar Intelecto como atributo-base.'),
      hab('Livre', 'Eclético', 'Ao fazer um teste de perícia, gasta 2 PE para ter os benefícios de treinado nela, ou 4 PE para os de veterano.'),
      hab('Livre', 'Investigação Científica', 'Uma vez por cena de investigação, procura pistas usando Ciências no lugar da perícia que seria pedida.'),
      hab('Livre', 'Na Trilha Certa', 'Sempre que acha uma pista, pode gastar 1 PE para ganhar +1d20 no próximo teste. É cumulativo: se acertar de novo, paga 2 PE para +2d20 no seguinte, e assim por diante.'),
      hab('Livre', 'Pensamento Ágil', 'Uma vez por rodada, numa cena de investigação, gasta 2 PE para fazer uma ação extra de procurar pistas.'),
      Object.assign(hab('Livre', 'Perito (Ciências e Medicina)', 'Num teste dessas perícias, gasta 2 PE para somar +1d6, 3 PE para +1d8 ou 4 PE para +1d10.'), { dano: '1d6' }),
      hab('Padrão', 'Equipe de Trauma', 'Gasta 2 PE para remover uma condição negativa (menos morrendo) de um aliado adjacente.'),
      Object.assign(hab('Padrão', 'Paramédico', 'Gasta 2 PE para curar 2d10 PV, ou 3 PE para curar 3d10, em si mesmo ou num aliado adjacente.'), { dano: '2d10' }),
      Object.assign(hab('Completa', 'Aterrorizar', 'Todo espectro tem isto. Ele vibra, geme, urra — lembrando a todos que é o eco de uma morte terrível. Pessoas e animais em alcance curto sofrem 2d8 de dano mental (Vontade DT 15 reduz à metade). Em outros espectros, use o dano e a DT da tabela.'), { dano: '2d8' }),
    ],
    enigma: 'Um espectro inesquecido nasce da morte de um Marcado, então as condições dessa morte sempre são imprevisíveis. Ele pode surgir, por exemplo, num flashback de uma história contada fora de ordem, ou quando os agentes voltam a um lugar de Membrana fraca onde um personagem de jogador morreu numa missão anterior. Por isso, algumas habilidades e as condições para dissipar cada espectro são únicas e ligadas à personalidade, às escolhas e aos atos daquele personagem em vida — mas distorcidas pelas Entidades do Outro Lado.',
    desc: 'É comum o Outro Lado ecoar memórias da Realidade em lugares de Membrana fragilizada, e isso costuma ser descrito como vozes ou visões de fantasmas — de entes queridos ou de completos estranhos. Mas são só ecos, lembranças distorcidas que escapam pela Membrana como luz atravessando um prisma de horrores; não são almas perdidas. Nem todo mundo merece ser lembrado pelo Outro Lado, mas todas as histórias são sobre os Marcados: pessoas escolhidas, por motivos que ninguém entende, e ligadas às entidades — e às vezes entre si. Mesmo quem nasceu para mudar o destino acaba tendo um fim, quase sempre brutal e inesquecível. E quando alguém sem futuro definido é relembrado pelo Outro Lado, a morte incerta dele cria um conflito, uma sobreposição quase quântica: um espectro que existe e não existe ao mesmo tempo, até que outro Marcado com a mesma Marca descubra seu passado. Espectros inesquecidos são versões translúcidas e distorcidas de um Marcado que morreu num passado em que poderia ter sobrevivido. "Encontrei alguém que não estava lá. O rosto que eu nunca esqueceria, mas não era o mesmo. E, mais uma vez, tudo o que eu queria era conseguir esquecer."' }));

  A(Object.assign({}, S, { id: 'sah-uivar', img: 'uivar', nome: 'O Uivar', elemento: 'Energia', vd: 100, tamanho: 'Médio', vulnerabilidades: '', sentidos: 'Percepção às cegas',
    presenca: 'DT 20 · 4d6 mental · NEX 45%+ é imune', presencaDano: '4d6',
    percepcao: '3d20+10', iniciativa: '3d20+10', defesa: 20, fortitude: '1d20+5', reflexos: '3d20+10', vontade: '3d20+10',
    pv: 100, imunidades: 'Dano',
    attrs: { agi: 3, for: '—', int: 3, pre: 3, vig: 1 }, deslocamento: 'Voo 12m / 8q',
    habilidades: [
      { nome: 'Alterações Climáticas', desc: 'O Uivar muda o clima o tempo todo num raio de 90m: frio extremo, neblina, neve e vento forte.' },
      { nome: 'Vibrações Térmicas', desc: 'O Uivar é invisível e incorpóreo, e o único som que faz é o assovio do vento gelado — que às vezes parece gritos de horror, às vezes unhas arranhando uma lousa. Quem consegue vê-lo enxerga, lá dentro, uma silhueta de tamanho Médio, "vazia", torta, curvada e gelada.' },
    ],
    acoes: [
      Object.assign(hab('Movimento', 'Granizo Perfurante', 'O Uivar começa a fazer cair granizo. Se usar Congelar na mesma rodada, além do efeito normal, todo ser sem cobertura na área sofre 2d8 de dano de perfuração (Reflexos DT 20 reduz à metade). Coberturas frágeis, como barracas e toldos, são destruídas facilmente pelo granizo.'), { dano: '2d8' }),
      Object.assign(hab('Padrão', 'Congelar', 'Solta ondas de frio que roubam o calor e derrubam a temperatura num raio de 90m. Todo ser na área sofre 2d8 de dano de frio (Fortitude DT 20 reduz à metade). O cenário também muda: o céu se fecha em nuvens (de dia vira penumbra, de noite vira escuridão), tudo fica coberto de gelo (a critério do mestre, mexer em itens dá –1d20) e começam granizo, chuva e vendaval. Isso dura até o fim da cena ou da missão, a critério do mestre.'), { dano: '2d8' }),
      Object.assign(hab('Padrão', 'Beijo Gélido', 'Aproxima a forma "vazia" de um ser adjacente e suga todo o calor dele: 6d6 de dano de Energia e fica lento (Fortitude DT 20 reduz à metade). Quem chega a 0 PV por isto (ou já estava com 0 PV) vira uma "estátua de gelo": fica petrificado até a camada de gelo ser destruída (20 PV, RD 20, só fogo atravessa). Nesse estado não recupera PV, mas também não está morrendo — porém qualquer dano no gelo que não seja de fogo fere a vítima lá dentro e a deixa morrendo. Ao criar uma estátua, o Uivar recupera 20 PV. Destruir uma estátua faz o Uivar perder 10 PV, mas, se a vítima congelada morrer junto, quem a matou sofre 6d6 de dano mental (Vontade DT 20 reduz à metade).'), { dano: '6d6' }),
    ],
    enigma: 'Alguns pesquisadores nem sabem se o Uivar é mesmo uma criatura: preferem tratá-lo como uma anomalia climática paranormal, algo incontrolável e irreversível — uma entidade a que se sobrevive, mas que não se enfrenta. O Uivar é imune a dano, e o livro não define uma forma de vencê-lo; cabe ao mestre decidir o que (se é que algo) pode acabar com a nevasca.',
    desc: 'Frio de congelar num país tropical, uma nevasca tomando conta de uma praia paradisíaca, ondas do mar congelando em arcos pontudos: o presságio de algo que não deveria existir. Numa paisagem devastada ficam formas de gelo, esculturas esbranquiçadas e tortas que um dia foram pessoas — congeladas por dentro, com a "essência" roubada e o calor sugado por algo sem ritmo, sem vontade e sem amor. A presença dele só é notada pelo vazio: os flocos de neve arrastados pelo vento desviam de um jeito antinatural, contornando uma forma invisível e curvada que parece ser arrastada, deixando um rastro na neve. O uivo do vento soa como dezenas de gritos misturados ao longe — pedaços das essências das vítimas que agora fazem parte dele —, junto de um clique constante e acelerado, sincronizado a pequenos flashes de luz fantasmagórica na neblina, como relâmpagos contornando a forma translúcida. Nas nevascas mais fortes dá para ver mais detalhes, que nunca são iguais: alguns descrevem um rosto vazio; outros juram ter visto o próprio rosto misturado a outros nos flashes. Mesmo assim, há gente corajosa (ou louca) o bastante para achar que pode encarar a nevasca de frente.' }));

  A(Object.assign({}, S, { id: 'sah-derretido', img: 'derretido', nome: 'Derretido', elemento: 'Sangue', elementos2: ['Energia'], vd: 80, tamanho: 'Enorme', sentidos: 'Percepção às cegas',
    presenca: 'DT 20 · 4d6 mental · NEX 40%+ é imune', presencaDano: '4d6',
    percepcao: '1d20+5', iniciativa: '1d20+5', defesa: 23, fortitude: '4d20+10', reflexos: '1d20+5', vontade: '1d20+5',
    pv: 140, imunidades: 'Balístico, corte, impacto e perfuração', resistencias: 'Sangue 20', vulnerabilidades: 'Morte, fogo e químico',
    attrs: { agi: 1, for: 4, int: 0, pre: 1, vig: 4 }, periciasL: [['Enganação', '1d20'], ['Furtividade', '1d20']], deslocamento: '9m / 6q · Escalada 9m / 6q',
    habilidades: [
      { nome: 'Amorfo', desc: 'É uma massa de Sangue e pedaços viscosos, quase sem consistência e muito maleável. Apesar do tamanho, nenhum obstáculo físico o segura: passa por qualquer fresta por onde a água passaria — por baixo da porta, pelo encanamento, por frestas na janela. Enquanto está se espremendo para atravessar algo, fica lento.' },
      { nome: 'Liberdade de Espaço', desc: 'Desde que continue ligado por um fiozinho da sua gosma, o Derretido não segue as regras normais de espaço ocupado e pode entrar em quadrados onde há outras criaturas. Os outros também podem passar pelo espaço dele, mas ali conta como terreno difícil.' },
    ],
    acoes: [
      Object.assign(hab('Livre', 'Matéria Nociva', 'Quem entra ou começa o turno dentro da área do Derretido sofre 6d6 de dano de Sangue e fica lento e enjoado por uma rodada (Fortitude DT 20 reduz o dano à metade e evita o lento). Cada criatura só sofre isso uma vez por rodada. A critério do mestre, ele também pode derreter objetos para abrir caminho.'), { dano: '6d6' }),
      Object.assign(hab('Padrão', 'Arrastar Repulsivo', 'Envolve objetos e seres com a própria massa. Até o início do próximo turno, sempre que se mover, arrasta junto os seres e objetos que quiser dentro da sua área (Atletismo DT 20 evita ser arrastado). Quem é arrastado sofre 4d6 de dano de Sangue e fica caído.'), { dano: '4d6' }),
      Object.assign(hab('Padrão', 'Rastro Corrosivo', 'Começa a soltar muco corrosivo. Até o início do próximo turno, deixa um rastro de ácido por onde passa, que vira terreno difícil. Quem entra ou começa o turno no rastro sofre 1d6 de dano de ácido (uma vez por rodada).'), { dano: '1d6' }),
      hab('Padrão', 'Simular Corpo', 'Molda o corpo para parecer uma pessoa, um animal ou um objeto. Na luz é fácil perceber, mas na penumbra ou no escuro ele usa isso para se esconder ou se disfarçar, ganhando +10 em Furtividade e em Enganação para disfarce.'),
      hab('Completa', 'Consumir', 'Consome um ser inconsciente e com 0 PV que esteja dentro da sua área (mesmo que não esteja morrendo): recupera 20 PV e dissolve a vítima por completo, que passa a fazer parte do seu amálgama grotesco.'),
      hab('Completa', 'Deslizar Nojento', 'Se não estiver se espremendo por algum lugar apertado, acelera como uma lesma-do-mar, deslizando e desviando de obstáculos: anda o triplo do deslocamento.'),
    ],
    desc: 'Se você for tolo a ponto de seguir um rastro de carne derretida, cheia de feridas, úlceras e gosma roxa ácida, uma hora vai encontrá-lo: uma onda incontrolável de dor e sofrimento que derrete e absorve tudo no caminho. O Derretido não tem forma nem empatia — só absorve, derrete e cresce. É uma estrutura nojenta de carne gelatinosa avermelhada, com veias, órgãos, vísceras e restos de corpos boiando lá dentro, cozinhando sem parar num ácido borbulhante e vivo. Mesmo sem estrutura fixa, muitas vezes consegue imitar por um tempo a silhueta do que já absorveu, como pessoas ou animais que tiveram o azar de cruzar com ele. Esse corpo alienígena deixa ele passar por frestas, canos e encanamentos, surgindo de surpresa para quem só queria usar o banheiro — e que acaba virando só mais um pedaço do reino de agonia que o Derretido espalha.' }));

  A(Object.assign({}, S, { id: 'sah-melancolia', img: 'melancolia', nome: 'Melancolia', elemento: 'Conhecimento', elementos2: ['Sangue', 'Morte'], vd: 140, tamanho: 'Minúsculo', vulnerabilidades: '', sentidos: 'Visão no escuro',
    presenca: 'DT 25 · 4d8 mental · NEX 50%+ é imune', presencaDano: '4d8',
    percepcao: '3d20+5', iniciativa: '1d20+5', defesa: 29, fortitude: '3d20+5', reflexos: '4d20+5', vontade: '3d20+5',
    pv: 200, imunidades: 'Dano',
    attrs: { agi: 4, for: '—', int: 4, pre: 3, vig: 1 }, periciasL: [['Furtividade', '4d20+5']], deslocamento: '9m / 6q',
    habilidades: [
      { nome: 'Parasita Invisível', desc: 'A Melancolia é invisível e incorpórea, e sobe numa pessoa sem que ela perceba. O único jeito de não virar vítima é passar num teste de Vontade (DT 25) no momento em que ela tenta infectar. Se passar, o parasita vai procurar outra pessoa — e a vítima nem fica sabendo que foi alvo.' },
      { nome: 'Parasitose Melancólica', desc: 'A infecção segue as regras de doença, por contato, com teste de Vontade. Cada estágio piora a vítima, e essas condições valem mesmo para quem é imune a medo ou a efeitos mentais. Estágio I (Medo): a pessoa fica insegura o tempo todo — abalada. Estágio II (Sangue): pensamentos irracionais e autocrítica tomam conta — alquebrada e frustrada. Estágio III (Morte): perde o apego à própria vida e a mente se desfaz — esmorecida. Estágio IV (Conhecimento): a vítima se convence da própria total insignificância e passa a agir de forma totalmente autodestrutiva. A cada estágio o parasita cresce e fica mais visível para a vítima (mas não tangível), e a DT do teste sobe: I Minúsculo (DT 25), II Pequeno (DT 30), III Médio (DT 35), IV Grande (DT 40). Se a vítima se recuperar, o parasita a abandona e procura outra pessoa, mas ela ainda leva um dia para melhorar cada estágio (do IV para o III, do III para o II...).' },
      { nome: 'Parasitas Poderosos', desc: 'Uma Melancolia que já consumiu outras pessoas fica maior e mais forte: a DT do Estágio I passa a ser a do tamanho atual dela, até o máximo de Grande (DT 40).' },
    ],
    enigma: 'Para aceitar ajuda, a vítima primeiro precisa perceber o parasita. Isso pode acontecer como um momento da história, ou quando ela quase passa no teste de Vontade contra a Melancolia (falhar por 5 ou menos já basta para notar que há algo paranormal acontecendo). Pessoas próximas também podem perceber que algo está errado, com um teste de Intuição, Medicina, Ocultismo ou Profissão (psicólogo) contra a DT atual do parasita. Diferente de um transtorno de humor comum, a Melancolia só é afetada por coisas paranormais: a vítima pode receber apoio por meio de pequenos rituais (Ocultismo contra a DT atual). Cada ajuda bem-sucedida reduz em 5 a DT do teste contra a entidade; o mestre decide com que frequência isso pode acontecer. Se a DT chegar a 0, a Melancolia perde invisibilidade, incorporeidade e imunidade a dano, fica vulnerável a todo tipo de dano não paranormal e tenta fugir ou infectar outra pessoa.',
    desc: 'Nada parece valer a pena. Levantar da cama fica cada vez mais difícil, tarefas simples pesam e parecem inúteis — dá para fazer depois. O filme favorito perdeu a graça e rever só serve para achar defeitos. Você ficou muito bom em achar defeitos: em tudo, em todos, em você mesmo e em quem tenta ajudar. O espelho incomoda cada vez mais: um rosto enrugado, sempre de cara fechada. Quando isso começou? Tanto faz. Ninguém mais está por perto, os dias passam sem importância, não sobra energia para trabalho, estudo ou lazer. Saiu a continuação do seu jogo favorito e você nem notou. Quando foi a última vez que riu? Aí você percebe: não consegue mais sorrir. Os músculos do rosto estão duros, inchados; no espelho, uma expressão congelada de tristeza exagerada, como o sorriso invertido de um palhaço triste, olhos fundos e vazios. E no banho você nota marcas que não lembra de ter feito: linhas e padrões como tatuagens correndo pelos braços e, nas costas, um desenho enorme agarrado à espinha, subindo pelos ombros — como um espírito grudado em você, consumindo seus sentimentos. É a Melancolia: um parasita cruel que cresce devagar, como uma infecção, até deixar a vítima completamente incapaz, com o rosto deformado numa expressão permanente de tristeza. As marcas se espalham conforme ela consome mais, e depois ela usa o hospedeiro para chegar à próxima pessoa.' }));

  A(Object.assign({}, S, { id: 'sah-quibungo', img: 'quibungo', nome: 'Quibungo', elemento: 'Sangue', vd: 160, tamanho: 'Grande', sentidos: 'Faro, visão no escuro',
    presenca: 'DT 25 · 4d8 mental · NEX 55%+ é imune', presencaDano: '4d8',
    percepcao: '3d20+10', iniciativa: '4d20+10', defesa: 34, fortitude: '4d20+10', reflexos: '4d20+10', vontade: '2d20+5',
    pv: 320, resistencias: 'Balístico, impacto, perfuração e Sangue 20',
    attrs: { agi: 4, for: 4, int: 1, pre: 3, vig: 4 }, periciasL: [['Atletismo', '4d20+10'], ['Furtividade', '4d20+10'], ['Sobrevivência', '2d20+10']], deslocamento: '15m / 10q · Escalada 15m / 10q · Natação 15m / 10q',
    habilidades: [
      { nome: 'Besta da Mata', desc: 'Em mata fechada, o Quibungo recebe +10 em Furtividade e camuflagem total contra quem estiver a mais de 9m.' },
      { nome: 'Regeneração Acelerada', desc: 'Predador perfeito, se recupera de quase qualquer ferimento: tem Cura Acelerada 10 (recupera 10 PV por turno), que só não funciona contra dano de Morte.' },
    ],
    acoes: [
      at('Padrão', 'Garras', 'Corpo a corpo x4', '4d20+20', '2d6+10', 'Dano de corte.'),
      at('Padrão', 'Mordida', 'Corpo a corpo', '4d20+20', '3d12+10', 'Dano de perfuração.'),
      hab('Reação', 'Agarrão', 'Se acertar as garras, pode tentar agarrar o alvo (teste de agarrar 4d20+22).'),
      Object.assign(hab('Livre', 'Dilacerar', 'Uma vez por rodada, se acertar duas garras no mesmo alvo, rasga a vítima e causa mais 1d12+10 de dano de perfuração.'), { dano: '1d12+10' }),
      hab('Reação', 'Instintos Bestiais', 'Uma vez por rodada, se esquiva totalmente de um ataque à distância ou de um efeito em área, sem sofrer nenhum dano.'),
      Object.assign(hab('Completa', 'Bocarra Torturadora', 'Enfia um ser que esteja agarrando na boca enorme que tem nas costas. A vítima continua agarrada, tem cobertura contra o que vem de fora (e vice-versa) e sofre 1d12+10 de dano de Sangue no início de cada turno do Quibungo. Pode escapar vencendo um teste de agarrar ou de Acrobacia contra ele, ou causando 25 de dano nele — aí é cuspida, caída, num espaço livre na frente dele. Ele só guarda uma vítima por vez. Se ela chegar a 0 PV lá dentro, não desmaia nem fica morrendo: só consegue gritar e sofrer, até o Quibungo gastar uma ação completa para engoli-la de vez (e recuperar 25 PV). Outros podem tentar puxá-la para fora vencendo um teste de agarrar contra ele; se falharem, sofrem 1d12+10 de dano de perfuração dos dentes. Quem sai com 0 PV fica inconsciente e morrendo normalmente. No início de cada turno em que houver alguém com 0 PV na bocarra, quem assistir à cena sofre 4d8 de dano mental (Vontade DT 25 reduz à metade).'), { dano: '1d12+10' }),
      hab('Completa', 'Investida Brutal', 'Corre até o dobro do deslocamento, mesmo sem ser em linha reta, até o alvo. Conta como investida (+1d20 nos ataques e –5 na Defesa até o próximo turno). No fim, faz dois ataques de garra.'),
    ],
    desc: 'Uma lenda nascida no oeste da África, que cresceu no Nordeste brasileiro em histórias contadas para assustar criança desobediente, e que o Sangue transformou em algo perturbador. O Quibungo vaga por lugares selvagens procurando presas fáceis. É uma fera de mais de 3 metros, coberta de pelos tomados pela carne avermelhada do Outro Lado, com quatro braços, duas pernas e uma boca cheia de mandíbulas para trucidar e mastigar. E tem uma arma ainda pior: uma boca enorme que se abre nas costas inteiras para engolir vítimas vivas. Quem é engolido pode passar horas, dias ou até semanas sendo digerido devagar, e o barulho perturbador que dizem anunciar a chegada dele são, na verdade, os gritos dessas vítimas lá dentro. É Sangue puro, sem lógica nem razão para tanta crueldade: deixa para trás corpos vomitados, membros arrancados e até gente que sobreviveu dias sendo digerida, destruída e traumatizada para o resto da vida. Talvez a morte fosse um destino menos cruel.' }));

  A(Object.assign({}, S, { id: 'sah-profundo', img: 'profundo', nome: 'Profundo', elemento: 'Energia', elementos2: ['Sangue'], vd: 200, tamanho: 'Enorme', sentidos: 'Percepção às cegas, visão no escuro',
    presenca: 'DT 30 · 6d6 mental · NEX 65%+ é imune', presencaDano: '6d6',
    percepcao: '2d20+10', iniciativa: '4d20+15', defesa: 34, fortitude: '2d20+10', reflexos: '4d20+15', vontade: '2d20+10',
    pv: 380, resistencias: 'Balístico, corte, impacto, perfuração, Energia e Sangue 20', vulnerabilidades: 'Morte e fogo',
    attrs: { agi: 4, for: 4, int: 2, pre: 2, vig: 2 }, periciasL: [['Furtividade', '4d20+10']], deslocamento: '6m / 4q · Natação 15m / 10q',
    habilidades: [
      { nome: 'Camuflagem Submersa', desc: 'Debaixo d\'água, tem camuflagem contra quem está a 1,5m e camuflagem total contra quem está mais longe, além de +10 em Furtividade.' },
      { nome: 'Regeneração Acelerada', desc: 'As luzes vermelhas que correm pelo corpo o alimentam de Energia: Cura Acelerada 20, que não funciona contra dano de Morte ou de fogo.' },
    ],
    acoes: [
      at('Padrão', 'Mordida', 'Corpo a corpo', '4d20+25', '4d10+20', 'Dano de perfuração.'),
      at('Padrão', 'Tentáculos', 'Corpo a corpo x6', '4d20+25', '2d10+10', 'Dano de impacto. No máximo dois ataques de tentáculo contra o mesmo ser na mesma ação agredir.'),
      hab('Reação', 'Agarrão', 'Quando acerta um tentáculo, pode tentar agarrar o alvo (teste de agarrar 4d20+30). Ele tem tentáculos incontáveis: só segura um ser assim por vez, mas não perde ataques de tentáculo por isso.'),
      hab('Livre', 'Mastigar', 'Uma vez por rodada, se acertar dois tentáculos no mesmo ser, ganha um ataque extra de mordida.'),
      Object.assign(hab('Completa', 'Engolir', 'Se começar o turno agarrando alguém com os tentáculos, faz um teste de agarrar contra ele (4d20+30). Se vencer, engole; se perder, a vítima se solta. Quem é engolido vai para um sistema digestivo vermelho cheio de ácido paranormal e fileiras de dentes: continua agarrado, fica cego, tem cobertura total contra o que vem de fora (e vice-versa) e sofre 2d10 de dano de Sangue e 2d10 de perfuração no início de cada turno do Profundo. Escapa vencendo um teste de agarrar ou de Acrobacia, ou causando 30 de dano nele — aí é regurgitado, caído, na frente dele. Ele só mantém um engolido por vez. Quem está fora pode ajudar atacando o mesmo ponto por fora: gasta uma ação de movimento e passa em Percepção (DT 25) para achar o lugar certo.'), { dano: '2d10+2d10' }),
      hab('Completa', 'Onda Energética', 'Emite uma onda invisível de Energia que enlouquece todos os aparelhos eletrônicos num raio de 90m: dispositivos, veículos e afins desligam, piscam, entram em curto ou até explodem, a critério do mestre. Quem estiver carregando o aparelho pode impedir isso com Vontade (DT 25).'),
    ],
    desc: 'Mergulhadores de grandes profundidades somem com certa frequência. É um trabalho perigoso — explorar o abismo do oceano sob pressão extrema, não só a da água, mas a de saber que qualquer erro é a morte. Se nem conseguimos catalogar todas as espécies da Realidade, quem sabe o que espreita onde nem a luz do Sol chega? Sobreviventes contam ter visto o que acharam ser uma lula rara e comprida, a Magnapinna. Aos poucos, porém, percebem que viraram presa de algo muito pior: ouvem gritos de fantasmas, veem silhuetas translúcidas se mexendo com violência pelas superfícies escuras... e por fim, a luz vermelha — a última coisa que todas as vítimas conseguem descrever. O vermelho é usado por muitos bichos marinhos como camuflagem, porque é a primeira cor a sumir conforme a profundidade aumenta. Nos arquivos secretos da Ordo Realitas há raras imagens dos momentos finais dessas vítimas. Os Profundos têm pele esverdeada e transparente, como uma membrana gelatinosa, e um corpo principal parecido com um humanoide muito alongado, de rosto vazio e cabeça de lula. O corpo tem uns dois metros, mas os tentáculos finíssimos podem chegar a oito. Pela pele dá para ver algo como um sistema nervoso brilhando em vermelho fraco, que se intensifica quando ele vai atacar — então o corpo se abre por inteiro, revelando uma quantidade absurda de dentinhos pontudos. Ele dilacera a vítima e derrete o corpo em segundos, deixando só mais uma mancha vermelha no abismo.' }));

  A(Object.assign({}, S, { id: 'sah-memento-mori', img: 'memento-mori', nome: 'Memento Mori', elemento: 'Morte', elementos2: ['Conhecimento'], vd: 260, tamanho: 'Médio', vulnerabilidades: 'Energia', sentidos: 'Visão no escuro',
    presenca: 'DT 35 · 8d6 mental · NEX 80%+ é imune', presencaDano: '8d6',
    percepcao: '4d20+20', iniciativa: '2d20+15', defesa: 44, fortitude: '4d20+20', reflexos: '2d20+15', vontade: '4d20+20',
    pv: 650, resistencias: 'Balístico, corte, impacto, perfuração e Morte 20',
    attrs: { agi: 1, for: 1, int: 3, pre: 3, vig: 3 }, periciasL: [['Furtividade', '2d20+30']], deslocamento: '9m / 6q',
    habilidades: [
      { nome: 'A Ampulheta da Morte', desc: 'O Memento Mori já chega à Realidade com um alvo, normalmente uma pessoa, cujo tempo de vida passa a ser contado pela areia da ampulheta dele. Nas mãos de alguém, a Ampulheta é um item amaldiçoado de Morte indestrutível, que ocupa 1 espaço e precisa ser segurado com uma mão. Quem a segura pode gastar uma ação padrão, 2 PE e 2 de Sanidade para descobrir o nome de quem está ligado àquela areia e quanto tempo de vida essa pessoa ainda tem — uma estimativa, nunca o valor exato.' },
      { nome: 'Ininterrupto', desc: 'O Memento Mori não corre: só pode usar uma ação por rodada para se deslocar. Em compensação, nenhuma condição ou efeito (paranormal ou não) consegue reduzir ou impedir o movimento dele. Jogue uma rede de pesca em cima dele, e num piscar de olhos ele já está de pé, livre, caminhando na direção do alvo.' },
      { nome: 'Inevitável Fim', desc: 'A morte é inevitável. Quando chega a 0 PV, o Memento Mori não morre: só se desfaz em cinzas e sombras até o fim da cena, e pode reaparecer depois para continuar a perseguição.' },
    ],
    acoes: [
      at('Padrão', 'Garras', 'Corpo a corpo x2', '5d20+30', '4d10+30', 'Dano de corte.'),
      hab('Movimento', 'Visagem', 'Até três vezes por cena, se teleporta para qualquer espaço livre em alcance extremo. Ou, gastando um desses usos, fica invisível até fazer qualquer coisa além de se mover.'),
      Object.assign(hab('Padrão', 'Encarar o Abismo', 'Encara um ser em alcance curto e o obriga a ver o vazio inevitável da morte no seu olhar. A vítima sofre 4d10+30 de dano de Morte e expõe suas memórias e pensamentos para ele (Vontade DT 35 reduz à metade e evita a exposição). Ele costuma usar isso para descobrir onde está a ampulheta quando a perde.'), { dano: '4d10+30' }),
      Object.assign(hab('Padrão', 'Revelar a Ampulheta', 'Tira a ampulheta das vestes. Todos a até 36m que conseguem vê-la são forçados a enxergar nas areias, por instantes, presságios de incontáveis mortes, das mais trágicas às mais banais, e sofrem 8d6 de dano mental (Vontade DT 35 reduz à metade).'), { dano: '8d6' }),
      hab('Completa', 'Atrair a Ampulheta', 'Se estiver em alcance curto da ampulheta, mesmo sem vê-la, sente a presença dela e a teletransporta para as próprias mãos.'),
    ],
    enigma: 'Pergaminhos antigos, perdidos no fundo de grandes bibliotecas, falam em enganar a morte. Quando alguém vira alvo do Memento Mori, não há como escapar, mas dá para distraí-lo e ganhar tempo: se ficar sem a ampulheta, ele para de perseguir o alvo e vai atrás do item amaldiçoado até recuperá-lo. Também há mitos sobre um ritual capaz de destruir a ampulheta, matando o Memento Mori de vez e libertando o alvo — mas, até onde se sabe, não existe nenhuma informação útil sobre ele.',
    desc: 'Ele chega devagar, como precisa ser. Os momentos finais escorrem na superfície embaçada de uma ampulheta decorada com crânios — o presságio do fim, a ave da morte vindo cobrar mais uma dívida. Lendas sobre ele aparecem na história humana há centenas de anos. Há quem diga que ele nasceu do pavor dos médicos da peste do século XIV, símbolo da onda de morte e doença que matou milhares — e uma história contada tantas vezes acaba virando real, principalmente quando o assunto é o Outro Lado. O Memento Mori é uma figura humanoide encapuzada, com um crânio de pássaro apodrecido no lugar do rosto e Lodo preto escorrendo de onde deveriam estar os olhos. Anda devagar, arrastando um manto escuro e uma capa que parece feita de penas de pássaro morto, e nas mãos de três dedos, cobertas por luvas de couro preto, carrega a ampulheta final, cheia de cinzas. Nem todo mundo consegue vê-lo, mas os escolhidos como vítimas são tomados pelo desespero: a lembrança daquilo que sempre esteve destinado, mas nunca esteve tão perto. Fugir é inútil — ele nunca vai estar mais longe do que antes. Lembre-se da morte.' }));

  A(Object.assign({}, S, { id: 'sah-rascunho', img: 'rascunho', nome: 'Rascunho', elemento: 'Conhecimento', elementos2: ['Energia'], vd: 300, tamanho: 'Médio', vulnerabilidades: 'Sangue', sentidos: 'Percepção às cegas, visão no escuro',
    presenca: 'DT 35 · 7d8 mental · NEX 90%+ é imune', presencaDano: '7d8',
    percepcao: '5d20+25', iniciativa: '3d20+15', defesa: 48, fortitude: '4d20+20', reflexos: '3d20+15', vontade: '5d20+25',
    pv: 750, resistencias: 'Balístico, corte, impacto, perfuração, Conhecimento e Energia 20',
    attrs: { agi: 2, for: 2, int: 5, pre: 5, vig: 2 }, deslocamento: '15m / 10q',
    habilidades: [
      { nome: 'Ele Não Existe', desc: 'O Rascunho não está lá — pelo menos não quando você procura por ele. Enquanto qualquer ser estiver olhando diretamente para ele (até por um reflexo no espelho), ele é invisível, inaudível e incorpóreo, e sempre passa nos testes de Furtividade. Quando ninguém está olhando diretamente, perde essas três coisas. Lutar sem olhar diretamente para ele dá as mesmas penalidades de estar cego.' },
      { nome: 'Vulnerabilidade à Luz', desc: 'O Rascunho não aguenta ficar num lugar com luz forte o bastante para iluminá-lo por inteiro. Nessa situação, sofre –10 na Defesa, perde todas as resistências a dano e faz de tudo para fugir.' },
    ],
    acoes: [
      Object.assign(hab('Movimento', 'Possuir Objeto', 'Se ninguém o estiver observando, uma vez por rodada usa uma telecinesia macabra para arremessar um objeto em alguém em alcance médio: 4d6 de dano de impacto (Reflexos DT 35 reduz à metade). Se o objeto for muito pesado — uma moto, uma geladeira —, o dano dobra.'), { dano: '4d6' }),
      Object.assign(hab('Padrão', 'Aterrorizar', 'Usa a forma instável para bagunçar a mente das vítimas: parado no canto do quarto, piscando no canto do olho, um arrepio na nuca, aparelhos falhando. Ele só fica satisfeito quando a vítima estiver tão instável quanto ele. Todos os seres que ele escolher a até 9m sofrem 7d8 de dano mental (Vontade DT 35 reduz à metade).'), { dano: '7d8' }),
      hab('Completa', 'Piscar', 'Até três vezes por cena, se teleporta para um espaço livre em alcance extremo, mesmo sem linha de visão. Se aparecer colado em alguém, pode usar Aterrorizar como ação livre contra essa pessoa.'),
    ],
    desc: 'Nos corredores abandonados pelo homem e pela fé vaga o erro de Deus: a ideia abortada de algo que nunca chegou a ser, uma criatura cuja existência é um paradoxo. São contornos negros rasgando o ar, mudando sem parar, como rabiscos de um projeto abandonado que não foi esquecido direito — aquela coceira no fundo da mente que nunca passa, o desconforto psíquico tornado real. O Rascunho nasce do horror esquecido: uma memória apagada que cresce como um tumor na mente, o vazio do esquecimento ganhando forma não pela lembrança, mas pela ideia de que ela existiu. Uma memória que podia ser qualquer coisa, mas que, por ter virado nada, se manifestou como o impossível. Costuma ser confundido com sintoma de transtorno psicológico ou com efeito de drogas, e o comportamento imprevisível e assustador o torna um dos maiores mistérios entre investigadores do paranormal — principalmente porque não dá para vê-lo diretamente. O movimento no canto do olho, o fio de cabelo na frente da vista, a sombra que você jura ter se mexido atrás de você, a silhueta parada no canto do quarto... O Rascunho se aproxima pelas brechas que o seu cérebro abre sem você perceber, e está cada vez mais perto.' }));

  A(Object.assign({}, S, { id: 'sah-medusa', img: 'medusa', nome: 'Medusa', elemento: 'Conhecimento', elementos2: ['Morte'], vd: 320, tamanho: 'Grande', vulnerabilidades: 'Sangue', sentidos: 'Faro, visão no escuro',
    presenca: 'DT 40 · 9d6 mental · NEX 95%+ é imune', presencaDano: '9d6',
    percepcao: '5d20+25', iniciativa: '4d20+20', defesa: 50, fortitude: '4d20+20', reflexos: '4d20+20', vontade: '5d20+25',
    pv: 380, imunidades: 'Conhecimento', resistencias: 'Corte, impacto, perfuração e Morte 20',
    attrs: { agi: 4, for: 3, int: 4, pre: 5, vig: 3 }, periciasL: [['Outras perícias (expert)', '4d20+20']], deslocamento: '12m / 8q · Escalada 12m / 8q · Natação 12m / 8q',
    habilidades: [
      { nome: 'Camuflagem Sombria', desc: 'Na penumbra ou no escuro, a Medusa tem camuflagem e +10 em Furtividade.' },
      { nome: 'Conhecimento de Eras', desc: 'Carrega a perfeição grega de eras: é expert em todas as perícias (as que não estão na ficha valem 4d20+20) e consegue conversar normalmente com pessoas.' },
      { nome: 'Olhar Petrificante', desc: 'Quem olhar diretamente nos olhos dela faz Reflexos (DT 40). Se falhar, não desvia a tempo e fica petrificado. A petrificação é do tempo, não da carne: o corpo não vira pedra, só fica parado. Se for atacado, se fere normalmente, mas o ferimento não mostra o tempo passando (o sangue nem escorre). O único jeito conhecido de salvar alguém assim é matar a Medusa que o petrificou. Lutar sem olhar para ela dá as mesmas penalidades de estar cego.' },
      { nome: 'Recuperação Acelerada', desc: 'Como nos mitos, é muito difícil de matar, regenerando como se a própria Morte a protegesse: Cura Acelerada 20. Essa cura não recupera dano de acertos críticos nem de golpes de corte mirados especificamente no pescoço (Defesa 60 para acertar o pescoço).' },
      { nome: 'Veneno Mortal', desc: 'Quem é atingido pelas garras ou pelo jato venenoso fica envenenado. No início de cada turno, faz Fortitude (DT 40): se falhar, sofre 4d10 de dano de Morte; se passar, se cura do veneno.' },
    ],
    acoes: [
      at('Padrão', 'Garras', 'Corpo a corpo x2', '5d20+35', '8d8+20', 'Dano de corte.'),
      at('Padrão', 'Cauda', 'Corpo a corpo', '5d20+35', '8d8+40', 'Dano de impacto.'),
      at('Padrão', 'Jato Venenoso', 'Distância · longo', '5d20+35', '8d12', 'Dano de Morte.'),
      hab('Reação', 'Agarrão', 'Se acertar a cauda, pode tentar agarrar o alvo (teste de agarrar 5d20+37).'),
      Object.assign(hab('Livre', 'Dilacerar', 'Se acertar as duas garras, rasga o alvo com uma violência admirável: mais 8d8 de dano de corte.'), { dano: '8d8' }),
      Object.assign(hab('Livre', 'Veneno Mortal (dano)', 'Dano do veneno no início do turno da vítima envenenada, se falhar em Fortitude DT 40.'), { dano: '4d10' }),
      Object.assign(hab('Padrão', 'Sussurrar Maléfico', 'A Medusa conhece a verdade por trás da natureza humana e sabe exatamente que palavras dizer para perturbar a mente e corromper a alma. Um ser em alcance médio sofre 6d10 de dano mental (Vontade DT 40 reduz à metade).'), { dano: '6d10' }),
      hab('Padrão', 'Sugestões Irresistíveis', 'Sibila palavras que convidam a mente a admirar toda a beleza que ela tem a oferecer. Um ser em alcance médio faz Vontade (DT 40); se falhar, não consegue deixar de olhar para ela até o início do próximo turno — o que o expõe ao Olhar Petrificante.'),
      hab('Completa', 'Rastejar Imparável', 'Dispara num rastejar assustadoramente rápido: anda até o dobro do deslocamento ignorando terreno difícil. Se terminar ao lado de alguém, pode atacá-lo com as garras ou a cauda como ação livre.'),
    ],
    desc: 'Um dos mitos mais famosos da humanidade — a criatura que transforma em pedra quem a olha nos olhos — distorcido pelo Outro Lado numa manifestação ainda mais cruel. A Medusa tem forma feminina e corpo de serpente, totalmente escuro, como uma sombra rastejante: uma silhueta esquelética mergulhada na escuridão, de onde só se destacam os olhos penetrantes, sussurrando e convidando a vítima para uma última visão irresistível. Ela quer ser consumida e admirada — não fisicamente, mas pelos olhares da Realidade. Coleciona vítimas como montanhas ou esculturas de pessoas paradas no tempo, cada segundo esticado por eras, obrigadas a ficar acordadas e petrificadas encarando sua carrasca pela eternidade. É poderosa, mas territorial: vive num covil de ruínas, um templo erguido para a própria adoração e esculpido com os corpos e almas de todos que não resistiram à tentação de contemplá-la para sempre.' }));

  A(Object.assign({}, S, { id: 'sah-amigo-imaginario', img: 'amigo-imaginario', nome: 'Amigo Imaginário', elemento: 'Morte', elementos2: ['Sangue'], vd: 360, tamanho: 'Grande', vulnerabilidades: 'Energia', sentidos: 'Percepção às cegas (alcance extremo)',
    presenca: 'DT 40 · 8d8 mental', presencaDano: '8d8',
    percepcao: '5d20+30', iniciativa: '5d20+30', defesa: 56, fortitude: '4d20+20', reflexos: '5d20+30', vontade: '5d20+30',
    pv: 1000, imunidades: 'Morte, Sangue', resistencias: 'Balístico, corte, impacto e perfuração 20',
    attrs: { agi: 5, for: 5, int: 3, pre: 5, vig: 4 }, periciasL: [['Furtividade', '5d20+30'], ['Furtividade (num quadro)', '5d20+50']], deslocamento: '12m / 8q',
    habilidades: [
      { nome: 'Quadros', desc: 'A presença do Amigo Imaginário nasce da interação das pessoas com sete quadros tomados pelo Medo. Essas interações, chamadas de "Entrar no Quadro", são tentativas de entender ou se conectar com a pintura — geralmente de propósito, mas às vezes sem querer. Quem observa uma das pinturas por algum tempo faz Vontade (DT 40); se falhar, vive experiências mentais profundas e perturbadoras (reviver memórias, encarar traumas, ilusões ligadas ao quadro, o que o mestre achar adequado) e sofre 8d8 de dano mental (Vontade DT 40 evita). Cada vez que alguém Entra no Quadro, a Membrana da região piora, e o Medo se alimenta da imaginação das pessoas do lugar.' },
      { nome: 'O Sino', desc: 'Quando ele aparece, todos em alcance extremo que conseguem ouvi-lo escutam um sino tocando cada vez mais alto de dentro dele, como gritos ritmados. Cada pessoa afetada fica pasma por 1 rodada (Vontade DT 40 evita, e quem passa não é mais afetado até o fim da cena). Quem falhou e também já tinha Entrado num Quadro não consegue se afastar dele até o fim da cena. O sino toca de novo no início de cada turno do Amigo Imaginário.' },
      { nome: 'Frenesi de Sangue', desc: 'Quando fica machucado (500 PV ou menos), é tomado por uma fúria sanguinária: Vigor vira 5, Fortitude vira 5d20+30, ganha escalada 15m (10q) e passa a ter duas ações padrão e duas de movimento por turno. O Sino fica distorcido e provoca formigamento por dentro, fome, abstinência e vontade de morder: em vez de ficar pasma, quem falhar gasta as ações correndo até o ser vivo mais próximo para mordê-lo com força — ou morde a si mesmo, a critério do mestre. Quem já tinha passado contra o Sino normal precisa testar de novo; quem passar contra esta versão fica imune a ela até o fim da cena.' },
    ],
    acoes: [
      Object.assign(hab('Livre', 'Quadros — dano', 'Dano mental ao Entrar no Quadro (Vontade DT 40 evita).'), { dano: '8d8' }),
      at('Padrão', 'Garras', 'Corpo a corpo x2', '5d20+40', '4d10+10', 'Dano de corte.'),
      at('Padrão', 'Tentáculos', 'Distância · médio', '5d20+40', '4d10+20', 'Dano de impacto.'),
      hab('Reação', 'Agarrão', 'Se acertar os tentáculos, pode tentar agarrar o alvo (teste de agarrar 5d20+42). Dá para libertar a vítima destruindo o tentáculo (Defesa 30, 50 PV, imune a Morte e Sangue, vulnerável a Energia); se isso acontecer, o Amigo Imaginário perde 50 PV.'),
      Object.assign(hab('Completa', 'Derreter', 'Puxa um alvo agarrado até o rosto e despeja nele a tinta corrosiva que jorra do seu abismo: 4d10+10 de dano de Morte e 4d10+10 de dano de Sangue (Fortitude DT 40 reduz à metade).'), { dano: '4d10+10+4d10+10' }),
      Object.assign(hab('Completa', 'Dissolver', 'Puxa um alvo agarrado e começa a envolvê-lo com outros tentáculos para consumi-lo: 4d10+20 de dano químico (Fortitude DT 40 reduz à metade), e ele recupera PV igual ao dano causado.'), { dano: '4d10+20' }),
    ],
    desc: 'A verdadeira arte é só um reflexo dos sentimentos de quem a contempla — e a criatura da ilha de Tipora é o resultado da devoção de um artista consumido pela própria obsessão pela perfeição: a obra de arte perfeita ganhando forma, impecável, viva. Nascido do delírio coletivo de uma pequena comunidade isolada, intensificado por um composto impossível criado juntos por Sangue e Morte num processo misterioso ligado a um objeto chamado Sino de Tenebris, o Amigo Imaginário é um ser encapuzado de mais de dois metros e meio, comprido e curvado. Tentáculos longos se mexem devagar sob um manto marrom de material irreconhecível, que também esconde braços podres de dedos esqueléticos e pontudos. Do abismo do rosto jorra sem parar uma cascata de Tinta vermelho-ocre. Tudo ao redor parece derreter; nada parece real — mas ele é. Ele se alimenta do medo de quem teve os segredos manipulados e consome quem é ingênuo demais para fugir ou tolo demais para enfrentá-lo. A manifestação original foi contida depois do "Incidente da Ilha", quando os moradores abandonaram Tipora, mas o trauma de quem viu o massacre na igrejinha da ilha nunca será esquecido — e, enquanto a história for recontada, o Medo que ele gera só vai crescer. "Quando o Sino tocar, a criatura vai voltar e todo mundo vai morrer."' }));

  A(Object.assign({}, S, { id: 'sah-terminal', img: 'terminal', nome: 'O Terminal', elemento: 'Morte', vd: 260, tamanho: 'Colossal', vulnerabilidades: 'Energia', sentidos: 'Percepção às cegas',
    presenca: 'DT 30 · 8d6 mental · NEX 85%+ é imune', presencaDano: '8d6',
    percepcao: '1d20+5', iniciativa: '3d20+15', defesa: 28, fortitude: '4d20+15', reflexos: '', vontade: '4d20+20',
    pv: 700, resistencias: 'Balístico, impacto e perfuração 10, Morte 20',
    attrs: { agi: 0, for: 5, int: 2, pre: 4, vig: 5 }, deslocamento: '15m / 10q (não se move — veja Corpo Tentacular)',
    habilidades: [
      { nome: 'Corpo Tentacular', desc: 'O corpo é uma massa emaranhada de tentáculos grossos de Lodo, com bolhas que parecem rostos em angústia, raiva e sofrimento. Ele não se move e não pode ser movido por nenhum efeito, falha automaticamente em testes de Reflexos e não tem ação de movimento — mas, com tantos membros, faz três ações padrão por rodada.' },
      { nome: 'Lamúrio Melancólico', desc: 'Os rostos nos tentáculos gritam e choram sem parar. Quem termina o turno a 9m ou menos dele faz Vontade (DT 30); se falhar, sofre 1d6 de dano mental e fica frustrado até o fim do próximo turno.' },
      { nome: 'Troca Equivalente', desc: 'O Terminal guarda as vítimas em casulos de Lodo, cada um preso ao corpo por um tentáculo imóvel. Sempre que sofre dano, transfere 10 pontos para um dos casulos ocupados. Cada vítima num casulo tem 20 PV e morre se chegar a 0, destruindo o casulo. Ele começa o combate com 8 casulos ocupados. Quem estiver ao lado de um casulo pode gastar uma ação padrão para abri-lo e libertar a vítima, ou destruir o tentáculo para desconectá-lo (Defesa 18, 25 PV, mesmas resistências, imunidades e vulnerabilidades do corpo).' },
      { nome: 'Úlcera Raivosa', desc: 'No fim de cada rodada em que sofreu 50 de dano ou mais, incha um tentáculo e forma uma bolha (Defesa 20, 100 PV). Duas rodadas depois, ela estoura e solta 2d4 esqueletos de Lodo, que agem a partir da rodada seguinte, na iniciativa do Terminal.' },
    ],
    acoes: [
      Object.assign(hab('Livre', 'Lamúrio Melancólico (dano)', 'Dano para quem falhar na Vontade DT 30 no fim do turno a até 9m.'), { dano: '1d6' }),
      at('Padrão', 'Tentáculos', 'Corpo a corpo (9m) x2', '5d20+30', '3d6+3d6', 'Dano: 3d6 de impacto mais 3d6 de Morte.'),
      hab('Reação', 'Surto de Negação', 'Uma vez por rodada, nega um efeito negativo que sofreria por causa de uma habilidade ou ritual.'),
      Object.assign(hab('Livre', 'Úlcera Raivosa — esqueletos', 'Quantos esqueletos de Lodo saem quando a bolha estoura.'), { dano: '2d4' }),
    ],
    enigma: 'O Terminal vive num covil protegido por uma neblina paranormal que não dá para atravessar. Para enfrentá-lo, primeiro é preciso fazer um ritual que permita cruzar a neblina: uma série de ações para se conectar às histórias que deixaram a criatura se manifestar (veja a missão "O mistério da Linha Magenta" no livro).',
    desc: 'Criatura da missão "O Terminal" do Sobrevivendo ao Horror. Nasce de um lugar ligado a uma grande tragédia pessoal, quando a obsessão das pessoas em mistificar o que aconteceu ali cria um efeito cascata — uma subcultura inteira dedicada ao lugar, até deformar o ambiente numa aberração. O Terminal aparece como uma massa imensa e pulsante de tentáculos e rostos distorcidos, girando e se retorcendo em espiral como se devorasse a si mesmo, cercada de névoa e de uma cacofonia de gritos e choros abafados. Ele absorve um lugar inteiro da Realidade, que se isola do resto do mundo como um casulo paranormal, e dali espalha sua influência por quilômetros. Dentro dessa área, ataca a sanidade de pessoas mergulhadas em pensamentos de desolação e, no fim, as leva para perto do corpo central, onde a vida delas é absorvida aos poucos até virarem só mais uma parte da massa disforme de tentáculos.' }));

  // ---------- Ameaças da Realidade (SaH) ----------
  const RS = Object.assign({}, R, S);
  A(Object.assign({}, RS, { id: 'sah-bebado', nome: 'Bêbado Local', vd: 10, percepcao: '1d20+5', iniciativa: '1d20', defesa: 12, fortitude: '1d20+5', reflexos: '1d20', vontade: '-2d20', pv: 6,
    resistencias: 'Químico 1', attrs: { agi: 1, for: 1, int: 0, pre: 0, vig: 1 }, periciasL: [['Diplomacia', '1d20+5']], deslocamento: '6m / 4q',
    habilidades: [
      { nome: 'Causos e Histórias', desc: 'Conhece muita história da região, antiga e recente. Quem interrogar o bêbado ganha +5 em Investigação, desde que a DT da informação seja 20 ou menos.' },
      { nome: 'Espião Involuntário', desc: 'Pode ser usado como espião por algum NPC interessado no que acontece na cidade. Quem conversar com ele faz Intuição ou Vontade (DT 15); se falhar, deixa escapar algo relevante. Cada informação vazada dá ao mestre um +5 que ele pode gastar durante a missão para aumentar a DT de um teste ligado à investigação, representando o uso dessa informação contra os agentes.' },
      { nome: 'Invisibilidade Social', desc: 'É fácil não reparar nele. Se não estiver fazendo nada chamativo, os outros precisam passar em Percepção (DT 15) para notar que ele está ali.' },
    ],
    acoes: [at('Padrão', 'Soco', 'Corpo a corpo', '1d20', '1d3+1', 'Dano de impacto.')],
    desc: 'Simpático, falante e cheio de histórias, é aquele sujeito que toda a vizinhança conhece. Alguns vendem miudezas, como doces ou panos de prato; outros vivem de bicos e da bondade alheia. Circula de bar em bar atrás do próximo gole e, em cidades pequenas, muitas vezes vira parte do folclore local, trocando causos e fofocas por uma bebida paga. Nem sempre tem boa fama, mas pode ser uma ótima fonte de informação para agentes de fora — ou um espião eficiente para quem quer saber o que os forasteiros andam fazendo.' }));

  A(Object.assign({}, RS, { id: 'sah-burocrata', nome: 'Burocrata', vd: 10, percepcao: '2d20+5', iniciativa: '-2d20', defesa: 11, fortitude: '1d20', reflexos: '1d20', vontade: '2d20+5', pv: 6,
    attrs: { agi: 1, for: 1, int: 2, pre: 2, vig: 1 }, periciasL: [['Diplomacia', '2d20+5'], ['Profissão (burocrata)', '2d20+10']], deslocamento: '9m / 6q',
    habilidades: [
      { nome: 'Atendimento Protocolar', desc: 'Com desconhecidos, a atitude inicial dele é sempre indiferente. Enquanto estiver indiferente (ou pior) com alguém, essa pessoa sofre –5 em testes de Intelecto e Presença contra ele.' },
      { nome: 'Burocracia Frustrante', desc: 'Lidar com um labirinto de regras sem sentido tira qualquer um do sério: sempre que alguém falha num teste de Intelecto ou Presença contra o burocrata, perde 1 de Sanidade.' },
      { nome: 'Morosidade', desc: 'Se ele aparecer numa cena em que o tempo importa (uma investigação urgente, por exemplo), cada personagem faz Diplomacia (DT 15) ao encontrá-lo pela primeira vez; quem falhar perde uma rodada preso em alguma discussão ou procedimento.' },
      { nome: 'Preencha o Formulário', desc: 'Pode ter informações importantes — desde que os agentes "preencham o formulário certo". Interrogá-lo exige uma perícia específica, escolhida pelo mestre conforme a área dele (Artes para a recepcionista de uma galeria, Crime para o funcionário de um tribunal, Religião para o secretário de uma igreja...). Usar a perícia errada falha automaticamente; os agentes podem tentar adivinhar ou conversar com ele para descobrir qual é.' },
    ],
    acoes: [at('Padrão', 'Soco', 'Corpo a corpo', '1d20', '1d3+1', 'Dano de impacto.')],
    desc: 'Do serviço público às empresas privadas, organizar procedimentos, normas e papéis é um mal necessário — e o burocrata é quem garante que cada trâmite seja cumprido à risca. Infelizmente, isso pode virar um grande problema quando o tempo está correndo contra os agentes.' }));

  A(Object.assign({}, RS, { id: 'sah-fazendeiro', nome: 'Fazendeiro Isolado', vd: 20, percepcao: '2d20+5', iniciativa: '1d20', defesa: 16, fortitude: '2d20+5', reflexos: '1d20', vontade: '2d20+5', pv: 16,
    attrs: { agi: 1, for: 2, int: 1, pre: 2, vig: 2 }, periciasL: [['Profissão (fazendeiro)', '2d20+5']], deslocamento: '9m / 6q',
    habilidades: [
      { nome: 'De Sol a Sol', desc: 'O fazendeiro não desmaia quando seus PV chegam a 0.' },
      { nome: 'Histórias de Pescador', desc: 'É uma fonte sem fim de causos da região. Se os agentes compartilharem a investigação com ele, a critério do mestre ele pode fazer um teste de revisar o caso usando Profissão (fazendeiro); se passar, dá uma pista usando a vivência no mato ou histórias dos antepassados.' },
      { nome: 'Resiliência do Campo', desc: 'Acostumado a resolver tudo com as próprias mãos e com a paciência da natureza, pode usar Profissão (fazendeiro) no lugar de perícias baseadas em Força ou Presença.' },
    ],
    acoes: [
      at('Padrão', 'Pancada', 'Corpo a corpo', '2d20+5', '1d3+5', 'Dano de impacto.'),
      at('Padrão', 'Peixeira', 'Corpo a corpo', '2d20+5', '1d8+5', 'Dano de corte.', '19'),
      at('Padrão', 'Espingarda', 'Distância · curto', '2d20+5', '4d6', 'Dano balístico.', 'x3'),
      Object.assign(hab('Movimento', 'Atiçar os Cães', 'Manda os cães de guarda para cima de um alvo em alcance curto; eles cercam a vítima esperando a hora de atacar. O próximo ataque que o fazendeiro acertar causa +1d8 de dano de perfuração e derruba o alvo (Luta DT 15 evita a queda).'), { dano: '1d8' }),
    ],
    desc: 'A vida na roça não é fácil. Longe dos vizinhos e da cidade, o povo do campo aprende a resolver tudo sozinho. Alguns ficam naturalmente desconfiados de estranhos, porque sabem que nem sempre vão ter ajuda por perto; acostumados a contar só consigo e com a família, acabam ficando esquisitos e pouco receptivos.' }));

  A(Object.assign({}, RS, { id: 'sah-investigador', nome: 'Investigador', vd: 40, percepcao: '2d20+5', iniciativa: '2d20+5', defesa: 18, fortitude: '1d20', reflexos: '2d20+5', vontade: '1d20+5', pv: 68,
    attrs: { agi: 2, for: 1, int: 2, pre: 1, vig: 2 }, periciasL: [['Crime', '2d20+5'], ['Diplomacia', '1d20+5'], ['Furtividade', '2d20+5'], ['Intuição', '1d20+5'], ['Investigação', '2d20+5']], deslocamento: '9m / 6q',
    habilidades: [{ nome: 'Fonte de Informações', desc: 'Um investigador amigável (atitude amistosa ou prestativa) é uma fonte valiosa. Uma vez por interlúdio, se puderem consultá-lo, os agentes ganham +5 numa ação de revisar o caso. Mas ele tem as próprias obrigações: o mestre decide se ele está disponível.' }],
    acoes: [
      at('Padrão', 'Soco', 'Corpo a corpo', '2d20+10', '1d3+1', 'Dano de impacto.'),
      at('Padrão', 'Revólver', 'Distância · curto', '2d20+10', '2d6+6', 'Dano balístico.', '19/x3'),
      Object.assign(hab('Movimento', 'Olhar do Investigador', 'Faz um teste de Investigação (DT 15) para achar uma fraqueza num ser em alcance médio. Se passar, seus ataques contra ele causam +1d6 de dano até o fim da cena.'), { dano: '1d6' }),
    ],
    desc: 'Um profissional a serviço da lei, especializado em investigar em campo. Pode ser um escrivão ou agente da polícia civil, um investigador de seguradora ou de uma grande empresa, ou um detetive particular — trabalhando a favor ou contra os agentes da Ordem.' }));

  A(Object.assign({}, RS, { id: 'sah-medico', nome: 'Médico', vd: 20, percepcao: '2d20+5', iniciativa: '1d20', defesa: 13, fortitude: '1d20+5', reflexos: '1d20', vontade: '2d20+5', pv: 14,
    attrs: { agi: 1, for: 1, int: 2, pre: 2, vig: 1 }, periciasL: [['Ciências', '2d20+5'], ['Medicina', '3d20+5']], deslocamento: '9m / 6q',
    habilidades: [{ nome: 'Conhecimento Anatômico', desc: 'Quem é atingido pelo bisturi fica atordoado por uma rodada e sangrando (Fortitude DT 15 evita). A mesma pessoa só pode ser atordoada assim uma vez por cena.' }],
    acoes: [
      at('Padrão', 'Bisturi', 'Corpo a corpo', '2d20+5', '1d4+1', 'Dano de corte.', '18'),
      Object.assign(hab('Padrão', 'Tratar Ferimentos', 'Cura 2d10+2 PV de si mesmo ou de alguém adjacente. Só pode usar isso uma vez por dia em cada pessoa.'), { dano: '2d10+2' }),
    ],
    desc: 'Treinados para salvar vidas, médicos podem ser a salvação de um grupo de sobreviventes ou de uma equipe em campo. Mas, nas mãos de um criminoso ou de alguém tomado pelo paranormal, esse mesmo conhecimento serve para causar dor — ou matar.' }));

  A(Object.assign({}, RS, { id: 'sah-religioso', nome: 'Religioso', vd: 40, percepcao: '3d20+5', iniciativa: '1d20+5', defesa: 15, fortitude: '1d20', reflexos: '1d20', vontade: '3d20+5', pv: 32,
    attrs: { agi: 1, for: 1, int: 2, pre: 3, vig: 1 }, periciasL: [['Diplomacia', '3d20+5'], ['Intuição', '3d20+5'], ['Religião', '3d20+5']], deslocamento: '9m / 6q',
    habilidades: [
      { nome: 'Fé Inabalável', desc: 'O único poder sobrenatural em que ele acredita é o da própria devoção: +10 em Vontade contra efeitos paranormais, rituais incluídos.' },
      { nome: 'Potência da Voz', desc: 'Com um microfone ou outro amplificador, o alcance das habilidades dele aumenta em um passo e a DT para resistir sobe +5.' },
      { nome: 'Seguidores', desc: 'Sempre anda com 1d4+1 fiéis devotos (use a ficha de Cultista Iniciado), dispostos a tudo para protegê-lo.' },
    ],
    acoes: [
      at('Padrão', 'Pancada', 'Corpo a corpo', '1d20+5', '1d3+1', 'Dano de impacto.'),
      hab('Padrão', 'Voz Guia', 'Aconselha alguém em alcance curto que possa ouvi-lo: a pessoa ganha +1d20 no próximo teste de perícia, se for feito até o fim da próxima rodada.'),
      Object.assign(hab('Padrão', 'Voz Acusadora', 'Escolhe alguém em alcance curto e o humilha esfregando na cara dele suas falhas, erros e culpas: 3d6 de dano mental e fica alquebrado (Vontade DT 15 reduz à metade e evita a condição).'), { dano: '3d6' }),
      hab('Reação', 'Sacrifício Sagrado', 'Uma vez por rodada, quando sofre dano, troca de lugar com um seguidor adjacente, que leva o dano no lugar dele.'),
      Object.assign(hab('Livre', 'Seguidores — quantidade', 'Quantos devotos acompanham o religioso.'), { dano: '1d4+1' }),
    ],
    desc: 'Seja qual for a fé, um líder religioso tem enorme carisma e arrasta a adoração dos fiéis. Os responsáveis usam esse poder para ajudar a comunidade; outros manipulam os seguidores atrás de dinheiro, influência e, às vezes, de uma ponte para o poder paranormal.' }));

  A(Object.assign({}, RS, { id: 'sah-predador', nome: 'Predador Sofisticado', vd: 60, percepcao: '3d20+10', iniciativa: '2d20+5', defesa: 21, fortitude: '1d20+5', reflexos: '2d20+10', vontade: '3d20+10', pv: 60,
    attrs: { agi: 2, for: 2, int: 2, pre: 3, vig: 1 }, periciasL: [['Diplomacia', '3d20+10'], ['Enganação', '3d20+10'], ['Intimidação', '3d20+10']], deslocamento: '9m / 6q',
    habilidades: [
      { nome: 'Escondido em Plena Vista', desc: 'Caça melhor em lugares cheios, como shoppings e metrôs. Ali, pode usar Enganação no lugar de Furtividade e não sofre penalidade nem perde deslocamento por fazer coisas chamativas enquanto está furtivo.' },
      { nome: 'Recursos Abundantes', desc: 'Dinheiro abre portas: ele entra onde não deveria, consegue documentos e aparelhos que não teria acesso e comete crimes menores (como agredir alguém num bar) sem ser punido. Para crimes mais graves, a critério do mestre, pode arranjar um "bode expiatório" para levar a culpa.' },
      { nome: 'Sorriso Sedutor', desc: 'Manipula e atrai as vítimas com carisma e objetos de luxo. Quem não sabe que ele é um assassino fica desprevenido contra ele e sofre –1d20 nos testes contra ele. Não precisa ser romance: ele pode, por exemplo, atrair um acionista para um quarto de hotel prometendo informações valiosas.' },
    ],
    acoes: [
      at('Padrão', 'Navalha', 'Corpo a corpo x2', '3d20+10', '1d8+13', 'Dano de corte.', '19/x3'),
      at('Padrão', 'Machado', 'Corpo a corpo x2', '3d20+10', '2d8+13', 'Dano de corte.', 'x3'),
      at('Padrão', 'Pistola Silenciada', 'Distância x2 · curto', '3d20+10', '1d12+13', 'Dano balístico.', 'x3'),
      Object.assign(hab('Livre', 'Ataque Furtivo', 'Uma vez por rodada, +3d6 de dano em ataques corpo a corpo, ou à distância em alcance curto, contra alvos desprevenidos ou flanqueados.'), { dano: '3d6' }),
      Object.assign(hab('Padrão', 'Guarda-Costas', 'Está sempre cercado de gente que manipulou ou comprou. Uma vez por cena, chama 1d4+1 capangas, que entram em cena no início da rodada seguinte.'), { dano: '1d4+1' }),
    ],
    desc: 'Serial killers matam várias pessoas em sequência, geralmente com algo em comum entre as vítimas ou no método, por motivos que vão do patológico ao paranormal. Costumam ser metódicos e preparados para fugir da lei — perigosos até para quem está acostumado ao Outro Lado. O predador sofisticado é o assassino que sobe na vida social: adora luxo, vive e trabalha no alto de arranha-céus, de onde olha com desprezo a vida medíocre lá embaixo e subestima tanto os concorrentes nos negócios quanto as vítimas ingênuas. Prefere mortes limpas e discretas (embora seja brutal quando tem oportunidade) e usa o status para que a vítima fique como "desaparecida" por muito tempo, até alguém achar algum resto do corpo.' }));

  A(Object.assign({}, RS, { id: 'sah-cacador-gente', nome: 'Caçador de Gente', vd: 80, percepcao: '1d20+5', iniciativa: '2d20+10', defesa: 23, fortitude: '3d20+10', reflexos: '2d20+10', vontade: '1d20+5', pv: 80,
    attrs: { agi: 2, for: 3, int: 1, pre: 1, vig: 3 }, periciasL: [['Atletismo', '3d20+10'], ['Sobrevivência', '1d20+10']], deslocamento: '9m / 6q',
    habilidades: [
      { nome: 'Abrutalhado', desc: 'É capaz de proezas físicas que parecem sobrenaturais: usa itens de duas mãos com uma só e itens feitos para criaturas Grandes sem penalidade. Enquanto está machucado, tem resistência a dano 10 (só dano paranormal atravessa).' },
      { nome: 'Área de Caça', desc: 'Num raio de 1km ao redor de onde mora, sabe ser furtivo mesmo sendo grande e bruto: ali recebe +1d20 em testes de perícia.' },
      { nome: 'Faro para Humanos', desc: 'Acostumado a caçar gente, recebe +2d20 em Sobrevivência envolvendo pessoas e consegue sentir o cheiro de humanos por perto, como se tivesse faro.' },
    ],
    acoes: [
      at('Padrão', 'Pancada', 'Corpo a corpo x2', '3d20+15', '1d4+15', 'Dano de impacto.'),
      at('Padrão', 'Machado', 'Corpo a corpo x2', '3d20+15', '2d8+15', 'Dano de corte.', 'x3'),
      at('Padrão', 'Motosserra', 'Corpo a corpo x2', '3d20+15', '3d6+15', 'Dano de corte.', 'x4'),
      Object.assign(hab('Livre', 'Ataque Furtivo', 'Uma vez por rodada, +4d6 de dano em ataques corpo a corpo, ou à distância em alcance curto, contra alvos desprevenidos ou flanqueados.'), { dano: '4d6' }),
      hab('Movimento', 'Imparável', 'Nunca para de caçar: anula qualquer efeito que esteja reduzindo seu deslocamento (outras consequências do efeito continuam valendo).'),
      Object.assign(hab('Padrão', 'Assustar', 'Faz algo aterrorizante — grita, gargalha, faz a motosserra roncar. Todas as pessoas e animais que podem vê-lo ou ouvi-lo em alcance curto sofrem 4d6 de dano mental (Vontade DT 20 reduz à metade).'), { dano: '4d6' }),
      hab('Padrão', 'Fatalidade', 'Faz um único ataque de pancada; se acertar, além do dano, deixa um ferimento debilitante. Cada ser só pode ser afetado por isso uma vez por cena.'),
    ],
    desc: 'O caçador de gente já não convive em sociedade. Seus métodos são brutais e grotescos, e a sede de sangue não tem controle racional. Tem pouquíssima tolerância para conviver com outras pessoas, e a natureza "monstruosa" que todos apontam nele faz com que se isole em casas de campo ou prédios abandonados — de onde sai para caçar.' }));

  A(Object.assign({}, RS, { id: 'sah-artista-morte', nome: 'Artista da Morte', vd: 140, percepcao: '3d20+15', iniciativa: '3d20+15', defesa: 27, fortitude: '1d20+5', reflexos: '3d20+15', vontade: '3d20+15', pv: 150,
    attrs: { agi: 3, for: 1, int: 3, pre: 3, vig: 1 }, periciasL: [['Artes', '3d20+15'], ['Enganação', '3d20+15'], ['Furtividade', '3d20+15']], deslocamento: '9m / 6q',
    habilidades: [
      { nome: 'Matar é uma Arte', desc: 'Estuda a morte como expressão artística: pode usar Artes no lugar de qualquer perícia em testes que envolvam mentes e corpos humanos (Artes em vez de Medicina numa necrópsia, ou em vez de Diplomacia para persuadir). Se tiver algumas horas para analisar uma cena de crime ou uma vítima, pode trocar Investigação por Artes com +1d20. Essa técnica é tão boa que departamentos de investigação às vezes usam artistas da morte presos como consultores para pegar outros.' },
      { nome: 'Cenas Imprevisíveis', desc: 'Se a intenção era disfarçar a morte como acidente ou algo sem relação com ele, todos os testes para achar pistas na cena têm DT +5. Se a intenção era deixar sua marca, a cena perturba a mente: quem a vê fica enjoado e, se não sair imediatamente, sofre 4d8 de dano mental (Vontade DT 25 reduz à metade e evita a condição).' },
    ],
    acoes: [
      at('Padrão', 'Bisturi', 'Corpo a corpo x2', '3d20+15', '1d4+17', 'Dano de corte.', '19/x4'),
      Object.assign(hab('Livre', 'Ataque Furtivo', 'Uma vez por rodada, +7d6 de dano em ataques corpo a corpo, ou à distância em alcance curto, contra alvos desprevenidos ou flanqueados.'), { dano: '7d6' }),
      Object.assign(hab('Padrão', 'Discurso Artístico', 'Se volta para todos que podem ouvi-lo em alcance curto e justifica sua arte mortal com argumentos expressionistas, frases racionais e ideias niilistas que fazem mentes frágeis encontrarem algum sentido no que ele diz. Quem é afetado sofre 4d8 de dano mental e fica alquebrado e frustrado (Vontade DT 25 reduz à metade e evita o frustrado). Cada pessoa só pode ser afetada uma vez por cena.'), { dano: '4d8' }),
    ],
    desc: 'Para ele, a morte é mais do que o fim da vida: é uma arte a ser dominada. Interromper o caminho de alguém na Realidade é um ato técnico e meticuloso, que deve ser vivido com atenção — por ele, pela vítima e por todos que vão ver a "obra" nos jornais. Artistas da morte não são combatentes; muitas vezes têm profissões comuns. Os métodos deles exigem tempo e não funcionam em qualquer lugar: até a cena do crime precisa ser perfeita.' }));

  const ANS = Object.assign({}, RS, { tipo: 'Animal', sentidos: 'Faro, visão na penumbra' });
  A(Object.assign({}, ANS, { id: 'sah-ariranha', nome: 'Ariranha', vd: 20, percepcao: '1d20+5', iniciativa: '2d20+5', defesa: 16, fortitude: '1d20', reflexos: '2d20+5', vontade: '1d20', pv: 32,
    attrs: { agi: 2, for: 1, int: 0, pre: 1, vig: 2 }, deslocamento: '12m / 8q · Natação 9m / 6q',
    habilidades: [
      { nome: 'Evasão', desc: 'Quando sofre um efeito que permite Reflexos para reduzir o dano à metade, não sofre dano nenhum se passar.' },
      { nome: 'Táticas Familiares', desc: 'Recebe +2 no ataque e no dano para cada outra ariranha atacando o mesmo oponente na mesma rodada.' },
    ],
    acoes: [at('Padrão', 'Mordida', 'Corpo a corpo', '2d20+5', '2d4+2', 'Dano de corte.')],
    desc: 'Típica do Pantanal e de partes do Rio Amazonas, a ariranha parece brincalhona, mas é uma predadora corajosa e habilidosa. Vive em bandos familiares que se protegem e, juntas, derrubam oponentes muito maiores. Animais como este podem aparecer fora do seu habitat como pets exóticos, bichos de circo ou laboratório, ou como parte de algum ritual de cultistas.' }));

  A(Object.assign({}, ANS, { id: 'sah-cavalo', nome: 'Cavalo', vd: 10, tamanho: 'Grande', percepcao: '1d20+5', iniciativa: '1d20+5', defesa: 13, fortitude: '2d20', reflexos: '1d20+5', vontade: '1d20', pv: 12,
    attrs: { agi: 1, for: 3, int: 0, pre: 1, vig: 2 }, deslocamento: '15m / 10q',
    habilidades: [{ nome: 'Montaria', desc: 'Quem é treinado em Adestramento pode montá-lo. Ele conta como um aliado que aumenta seu deslocamento para 15m e dá uma ação extra por rodada (só para se deslocar).' }],
    acoes: [at('Padrão', 'Cascos', 'Corpo a corpo', '1d20+5', '2d4+3', 'Dano de impacto.')],
    desc: 'Ainda hoje cavalos são usados em muitas situações: na cidade, pela polícia ou para esporte e lazer; no campo, como transporte e para puxar carga. Geralmente são calmos, mas dão coices poderosos.' }));

  A(Object.assign({}, ANS, { id: 'sah-tocandiras', nome: 'Enxame de Tocandiras', vd: 20, tipo: 'Animal (Enxame)', sentidos: 'Visão na penumbra', percepcao: '1d20+5', iniciativa: '1d20+5', defesa: 16, fortitude: '-2d20', reflexos: '1d20+5', vontade: '1d20', pv: 22,
    attrs: { agi: 1, for: 0, int: 0, pre: 1, vig: 0 }, deslocamento: '6m / 4q · Escalar 6m / 4q',
    habilidades: [
      { nome: 'Enxame', desc: enxame.replace('2d6', '4d4') },
      { nome: 'Dor Debilitante', desc: 'Quem sofre dano do enxame fica com uma dor tão profunda que sofre –1d20 em todos os testes (Fortitude DT 20 evita). Essa penalidade só sai com uma ação de interlúdio de dormir ou uma dose de antídoto.' },
      { nome: 'Por Dentro das Roupas', desc: 'Quem sai do espaço do enxame leva formigas dentro da roupa e continua sofrendo metade do dano (2d4) até gastar uma ação de movimento para se livrar delas.' },
    ],
    acoes: [Object.assign(hab('Livre', 'Ferroadas do Enxame', 'No fim do turno, todo ser no espaço do enxame sofre 4d4 de dano de perfuração automaticamente.'), { dano: '4d4' })],
    desc: 'Também chamada de formiga-bala, a tocandira é um insetinho da Amazônia famoso pela picada de dor intensa e incapacitante. Vive principalmente na floresta amazônica, mas aparece em outras partes da América do Sul.' }));

  A(Object.assign({}, ANS, { id: 'sah-gorila', nome: 'Gorila', vd: 40, tamanho: 'Grande', percepcao: '1d20+5', iniciativa: '2d20+5', defesa: 19, fortitude: '2d20+5', reflexos: '1d20+5', vontade: '1d20', pv: 70,
    attrs: { agi: 2, for: 3, int: 0, pre: 1, vig: 3 }, periciasL: [['Atletismo', '3d20+5']], deslocamento: '9m / 6q · Escalar 9m / 6q',
    acoes: [
      at('Padrão', 'Pancada', 'Corpo a corpo x2', '2d20+10', '1d6+3', 'Dano de impacto.'),
      at('Livre', 'Morder', 'Corpo a corpo', '2d20+10', '1d6+4', 'Se acertar as duas pancadas no mesmo ser na mesma rodada, o gorila também o morde. Dano de corte.'),
    ],
    desc: 'O maior dos primatas: forte o bastante para dobrar barras de ferro e, quando se sente ameaçado, um oponente brutal. Fora da África, pode aparecer em zoológicos, coleções ilegais ou laboratórios.' }));

  A(Object.assign({}, ANS, { id: 'sah-leao', nome: 'Leão', vd: 60, tamanho: 'Grande', percepcao: '1d20+10', iniciativa: '3d20+10', defesa: 18, fortitude: '2d20+5', reflexos: '3d20+10', vontade: '2d20+5', pv: 80,
    attrs: { agi: 3, for: 3, int: 0, pre: 1, vig: 2 }, periciasL: [['Atletismo', '3d20+10'], ['Furtividade', '3d20+8']], deslocamento: '15m / 10q',
    acoes: [
      at('Padrão', 'Garras', 'Corpo a corpo x2', '3d20+10', '1d6+4', 'Dano de corte.', '19'),
      at('Padrão', 'Mordida', 'Corpo a corpo', '3d20+10', '1d8+4', 'Dano de corte.'),
      hab('Livre', 'Agarrão', 'Se acertar a mordida num ser Médio ou menor, pode tentar agarrá-lo (teste de agarrar 3d20+12).'),
      hab('Completa', 'Bote', 'Faz uma investida e ataca com a mordida e as duas garras. Os três ataques ganham o +1d20 da investida, mas precisam ser no mesmo alvo.'),
    ],
    desc: 'O "rei da selva" é um dos maiores predadores das savanas africanas. Já foi comum em circos no Brasil e ainda pode ser encontrado em abrigos de animais selvagens ou em coleções (quase sempre ilegais) de bichos exóticos.' }));

  A(Object.assign({}, ANS, { id: 'sah-lobo', nome: 'Lobo', vd: 20, percepcao: '1d20+5', iniciativa: '1d20+5', defesa: 15, fortitude: '2d20+5', reflexos: '2d20+5', vontade: '2d20', pv: 18,
    attrs: { agi: 3, for: 3, int: 0, pre: 1, vig: 2 }, periciasL: [['Sobrevivência', '2d20+10']], deslocamento: '12m / 8q',
    habilidades: [{ nome: 'Táticas de Alcateia', desc: 'Quando flanqueia um inimigo, ganha +1d20 no ataque e +1d6 no dano da mordida, além do bônus normal de flanquear (no total, +2d20 no ataque e +1d6 no dano).' }],
    acoes: [
      at('Padrão', 'Mordida', 'Corpo a corpo', '2d20+5', '1d6+4', 'Dano de corte.'),
      hab('Livre', 'Derrubar', 'Se acertar a mordida num ser Médio ou menor, pode tentar derrubá-lo (teste 2d20+5).'),
    ],
    desc: 'Caçadores em grupo, lobos cercam a presa e atacam pelos flancos. Sozinho já é perigoso; em alcateia, pode acabar com um grupo despreparado.' }));

  A(Object.assign({}, ANS, { id: 'sah-touro', nome: 'Touro', vd: 20, tamanho: 'Grande', percepcao: '1d20+5', iniciativa: '1d20', defesa: 15, fortitude: '2d20+5', reflexos: '1d20', vontade: '1d20', pv: 38,
    attrs: { agi: 1, for: 3, int: 0, pre: 1, vig: 2 }, deslocamento: '12m / 8q',
    acoes: [
      at('Padrão', 'Chifres', 'Corpo a corpo', '2d20+5', '2d6+6', 'Dano de perfuração.'),
      Object.assign(hab('Completa', 'Atropelamento', 'Corre até o dobro do deslocamento em linha reta, passando por cima de qualquer ser menor que ele. Quem estiver no caminho sofre 2d6+6 de dano de impacto e fica caído (Reflexos DT 15 reduz à metade e evita a queda). Recarga: depois de usar, precisa gastar uma ação de movimento antes de usar de novo.'), { dano: '2d6+6' }),
    ],
    desc: 'Forte, teimoso e territorial, um touro bravo é um perigo real em fazendas e pastos — e uma boa razão para agentes investigando no interior não atravessarem qualquer cerca.' }));

  A(Object.assign({}, ANS, { id: 'sah-urso', nome: 'Urso Pardo', vd: 60, tamanho: 'Grande', percepcao: '1d20+5', iniciativa: '1d20+5', defesa: 19, fortitude: '3d20+10', reflexos: '2d20+5', vontade: '2d20', pv: 90,
    resistencias: 'Balístico, corte, impacto e perfuração 2',
    attrs: { agi: 1, for: 3, int: 0, pre: 1, vig: 3 }, periciasL: [['Atletismo', '3d20+10']], deslocamento: '12m / 8q',
    acoes: [
      at('Padrão', 'Garras', 'Corpo a corpo x2', '3d20+10', '1d6+4', 'Dano de corte.', '19'),
      at('Padrão', 'Mordida', 'Corpo a corpo', '3d20+10', '1d8+4', 'Dano de corte.'),
      hab('Livre', 'Agarrão', 'Se acertar a mordida num ser Médio ou menor, pode tentar agarrá-lo (teste de agarrar 3d20+12).'),
    ],
    desc: 'Um dos ursos mais perigosos que existem: o urso pardo é um predador imponente e muito forte, com pele grossa que segura parte dos golpes.' }));
})();

// ===== Arquivos Secretos 04 (Perigo / a Produção do Anfitrião) =====
// Conteúdo de jogo do pacote (já com as correções da versão 1.1): origens, poderes de classe, poderes gerais,
// poderes paranormais de Energia, ritual Backup, trilha Granadeiro Blaster, granadas, lançador e o simulacro.
// Textos escritos com palavras próprias; custos, dados, DTs, pré-requisitos e condições conforme o livro.
const AS4 = 'Arquivos Secretos 04';

window.LIVROS_EXTRA = window.LIVROS_EXTRA || [];
LIVROS_EXTRA.push({ nome: AS4, cls: 'fas4', img: 'img/livros/arquivos-secretos-04.jpg', nota: 'Arquivos Secretos 04 (a Produção do Anfitrião): pacote de conteúdo oficial de Ordem Paranormal, descrito com palavras próprias.' });

(function () {
  const add = (grupo, sub, nome, desc) => HABILIDADES.push({ grupo, sub, nome, desc, fonte: AS4 });

  // ---------- Origens ----------
  [
    ['Influencer Paranormal', AS4,
      'Você nunca acreditou em lenda urbana nem em vídeo de fantasma — então resolveu lucrar com quem acredita. Foi produzindo conteúdo falso e duvidoso para a internet que você esbarrou na verdade nada divertida que existe do outro lado da Membrana.',
      ['enganacao', 'tecnologia'], '', 'Registrar o Paranormal',
      'Uma vez por cena, com uma ação padrão e 2 PE, você registra (foto, vídeo ou algo do tipo) uma criatura paranormal ou um ritual conjurado nessa mesma cena. Uma vez por cena, gastando uma ação de interlúdio e um registro de criatura, você recebe +5 em testes de identificar criatura e de presença perturbadora envolvendo a criatura registrada, até o início da próxima cena de interlúdio. Como alternativa, uma vez por cena, gastando uma ação de interlúdio e um registro de ritual, você memoriza o ritual registrado e pode conjurá-lo como se o conhecesse até o início da sua próxima cena de interlúdio, desde que tenha o NEX necessário (1º círculo a partir de NEX 5%, 2º círculo a partir de NEX 45% e 3º círculo a partir de NEX 75%); você também recebe +5 em testes para identificar esse ritual. Ele não conta no seu limite de rituais conhecidos.'],
    ['Caçador de Recompensas', AS4,
      'A vontade de ganhar dinheiro fácil sempre levou você aos lugares mais sombrios. Você sabe muito bem que as situações mais insalubres escondem as melhores recompensas.',
      ['crime', 'investigacao'], '', 'Quem Não Arrisca, Não Petisca',
      'Você recebe +2 em testes para resistir a condições mentais e de medo. Além disso, se falhar num desses testes, recebe +1d20 no próximo teste que fizer até o fim da cena (não cumulativo com ele mesmo).'],
  ].forEach(o => {
    ORIGENS.push({ nome: o[0], fonte: o[1], desc: o[2], pericias: o[3], periciasTxt: o[4], poder: o[5], poderDesc: o[6] });
    add('Origens', 'Origens', o[5], `(${o[0]}) ${o[6]}`);
  });

  // ---------- Poderes de Combatente ----------
  [
    ['Chuva de Balas', 'Você sabe economizar munição durante o combate — e também sabe a hora de sentar o dedo. Todos os pacotes de munição no seu inventário têm a duração por cena dobrada. Além disso, ao disparar uma rajada, o ataque causa mais dois dados extras de dano do mesmo tipo, além do normal. Se a mesa usar a regra opcional de contagem de munição, a quantidade de ataques que cada pacote cobre aumenta em +10. Não funciona com foguetes, combustíveis e granadas 40mm.'],
    ['Combatente Esforçado', 'Seu treinamento físico intenso deu resultado. Você recebe +1 PE para cada NEX. Pré-requisitos: For 3 ou Vig 3.'],
    ['Treinamento Militarizado', 'Uma vez por cena de interlúdio, você pode se exercitar sem gastar ação. Além disso, o bônus por se exercitar numa cena de interlúdio muda para +1d8 e também pode ser usado em rolagens de dano, mas só um bônus por rolagem.'],
  ].forEach(([n, d]) => add('Combatente', 'Poderes de Combatente', n, d));

  // ---------- Poderes de Especialista ----------
  [
    ['Análise Conturbada', 'Suas teorias mórbidas e palavras angustiantes, por mais macabras que sejam, fazem os outros refletirem. Numa cena de investigação, você pode gastar uma ação padrão para expor em voz alta suas análises sombrias, plantando paranoia em quem ouvir. Agentes voluntários no ambiente, incluindo você, podem escolher dar ouvidos: quem aceitar rola 1d6, recebe o resultado como bônus em testes baseados em Intelecto e Presença até o fim da cena e perde a mesma quantidade em Sanidade.'],
    ['Profissão Perigo', 'Em situações difíceis, você transforma a tralha mais inútil em algo que serve. Com uma ação completa e 4 PE, você desmonta um item qualquer do seu inventário e, com o material, constrói um novo item operacional à sua escolha, que não pode ter categoria nem espaços maiores que os do item sacrificado. Você só pode fazer isso três vezes por missão.'],
    ['Quase Novo', 'Ao fazer uma ação de manutenção numa cena de interlúdio (Fabricação em Campo, SaH, p. 94), o item reparado recebe +10 PV adicionais. Além disso, com a mesma ação, você pode adicionar ao equipamento uma modificação temporária de uma categoria que possa acessar, que dura até o início da próxima cena de interlúdio.'],
  ].forEach(([n, d]) => add('Especialista', 'Poderes de Especialista', n, d));

  // ---------- Poderes de Ocultista ----------
  [
    ['Explorador da Névoa', 'Você já se acostumou a pisar onde ninguém quer. Uma vez por cena, pode gastar 2 PE para identificar o estado da Membrana de um ambiente (estável, danificada, arruinada etc.). Se fizer isso e a Membrana estiver danificada ou pior, você perde 1 de Sanidade, mas o custo de conjuração de todos os seus rituais cai em 1 PE.'],
    ['Sinestesia Paranormal', 'O Outro Lado embaralha seus sentidos ao extremo. Ao entrar numa cena em que a Membrana está danificada ou pior, você começa a perceber o paranormal de formas trocadas — ouvir o gosto do caos, sentir o som do imprevisível, saborear o cheiro do intangível. Você pode resistir (nada acontece e seus sentidos voltam ao normal) ou aceitar. Se aceitar, perde 1d6 de Sanidade e escolhe dois pares de perícias para trocar entre si os atributos que elas usam — por exemplo, Atletismo passa a usar Presença e Percepção passa a usar Força; Investigação passa a usar Agilidade e Reflexos passa a usar Intelecto. Não vale para perícias que exigem treinamento que você não tem. A sinestesia termina quando você sai da área afetada pela Membrana e só pode ser aceita de novo no dia seguinte.'],
    ['Terrores Noturnos', 'Os sussurros da escuridão ficam mais fortes quando você fecha os olhos. Ao dormir numa cena de interlúdio, role 1d100. Com 51 ou mais, nada acontece e você tem bons sonhos (recebe +2 PE pelo descanso agradável). Com 50 ou menos, você tem pesadelos paranormais: sua condição de descanso vira precária e você perde 1d4 de Sanidade. Em troca, escolha um poder paranormal ou ritual cujos pré-requisitos você cumpra: até o início da próxima cena de interlúdio, você pode usar esse poder ou conjurar esse ritual uma única vez, seguindo as regras dele normalmente.'],
  ].forEach(([n, d]) => add('Ocultista', 'Poderes de Ocultista', n, d));

  // ---------- Poderes gerais ----------
  [
    ['Gororoba', 'Sopa de cereal com energético? Seu paladar é, digamos, peculiar. Numa cena de interlúdio, você pode se alimentar uma vez sem gastar ação e sem precisar ter de fato acesso a uma refeição (você improvisa com os restos que encontrar).'],
    ['Ruído Branco', 'O barulho de um lugar caótico vira ruído de fundo para a sua concentração. Enquanto estiver num ambiente movimentado ou cheio de conversas paralelas, você recebe +1d6 em testes de Investigação e Percepção. Além disso, a critério do mestre, uma vez por cena, pode gastar 1 PE para pescar no meio das vozes uma conversa com alguma informação útil para a missão. Pré-requisito: Int 3.'],
    ['Uma Última Olhada', 'Melhor prevenir do que remediar. Na última rodada de uma cena de investigação, uma vez por cena, você pode gastar 2 PE para puxar um último esforço do grupo e analisar tudo às pressas: o número de rodadas disponíveis aumenta em +1.'],
  ].forEach(([n, d]) => add('Poderes Gerais', 'Poderes Gerais', n, d));

  // ---------- Poderes paranormais de Energia ----------
  [
    ['Foco Gravitacional', 'A gravidade não vai mais incomodar você (talvez). Gastando 2 PE, você recebe deslocamento de voo 9m até o fim do seu turno; quando o turno acaba, o voo termina e, se não estiver no chão, você cai. A cada uso depois do primeiro na mesma missão, há 10% de chance cumulativa (1 a 10 em 1d100) de o poder falhar: você é só arremessado 6m para cima e cai na hora, sofrendo 4d6 pontos de dano de impacto (no quarto uso da missão, por exemplo, a chance de falha é de 30%). Afinidade: a chance cumulativa cai para 5%.'],
    ['Sobrepor Imprevisível', 'Seus movimentos são caóticos: se nem você sabe o que vai fazer, o inimigo muito menos. Uma vez por rodada, e só no início dela, você pode gastar uma reação para rolar 1d20. Se der par, some o resultado à sua iniciativa; se der ímpar, subtraia. Sua posição na ordem de iniciativa muda conforme o novo valor. Afinidade: você rola 2d20 e escolhe o resultado de um dos dados.'],
    ['Traço de Inconsistência', 'Sua presença bagunça aparelhos que tentam registrá-lo. Com uma reação e 2 PE, no momento em que é fotografado ou filmado, você esconde sua identidade nas imagens digitais capturadas por câmeras de segurança ou fotográficas. Afinidade: sua presença passa a ser impossível de capturar em imagens digitais, permanentemente, e sua voz também sai distorcida em gravações.'],
  ].forEach(([n, d]) => add('Poderes Paranormais', 'Energia', n, d));

  // ---------- Ritual ----------
  RITUAIS.push({
    fonte: AS4, nome: 'Backup', elemento: 'Energia', circulo: 2,
    execucao: 'Completa', alcance: 'Curto', alvo: 'Veja o texto', duracao: '1 dia', resistencia: '', dano: '',
    desc: 'Você cria um chamariz com a sua aparência num espaço vazio dentro do alcance. A cópia de Energia repete movimentos simples e pode dizer uma única frase escolhida por você. Ela fica conectada a você num raio de 5 km: enquanto você estiver dentro dessa área, pode, a qualquer momento, gastar uma reação para trocar de lugar com o chamariz, perdendo 2d4 de Sanidade ao fazer isso. O ritual se dissipa se a cópia sofrer qualquer dano ou se você sair da área de conexão.',
    peDiscente: 3, discente: 'A duração muda para permanente. Com uma ação padrão, você pode cobrir os olhos e os ouvidos para alternar seus sentidos entre o seu corpo e a cópia: você vê e ouve pelos olhos e ouvidos dela até descobrir os seus. Enquanto isso, fica cego, surdo e pasmo. Requer 3º círculo.',
    peVerdadeiro: 7, verdadeiro: 'Como a versão discente, mas, com olhos e ouvidos cobertos, você também pode falar pela cópia e escolher a aparência dela com base em alguém que já tenha visto e saiba descrever. Além disso, ao trocar de lugar com a cópia, você pode dissipar o ritual para causar 6d6 pontos de dano de Energia (Reflexos reduz à metade) em todos os seres em alcance curto do ponto de onde seu corpo saiu e do ponto onde ele aparece. Requer 4º círculo e afinidade.',
  });

  // ---------- Trilha de Especialista: Granadeiro Blaster ----------
  const TRILHA = 'Granadeiro Blaster (AS)';
  const gran = [
    ['Meus Bebês', 'Se quer um trabalho bem feito, faça você mesmo. Você se torna treinado em Profissão (químico) (se já for, recebe +5 nela). Além disso, começa cada missão com 1 explosivo autoral, que não conta no seu limite de itens; esse número aumenta em +1 para cada outra habilidade desta trilha que você tiver. Explosivos autorais são explosivos feitos por você — dá para produzir mais com as regras de Fabricação em Campo (SaH, p. 94) — e contam como 1 categoria abaixo (mínimo 0).'],
    ['O Calor do Momento', 'Ninguém está preparado para tudo; na hora H, o improviso resolve. Uma vez por cena, você pode gastar uma ação padrão e 2 PE, mais 2 PE por categoria do explosivo escolhido, para criar um explosivo autoral na hora. Se você não usá-lo, ele explode no fim da cena de um jeito ou de outro. Além disso, você consegue usar granadas 40mm como se fossem granadas de arremesso.'],
    ['Fogo Amigo', 'Quem anda com você deveria assinar um termo de responsabilidade. Você recebe o poder Perito em Explosivos (OPRPG, p. 30). Se já o tiver, ou se o pegar de novo (permitido uma única vez), o valor que você soma para resistirem aos seus explosivos e a quantidade de alvos que pode excluir dos efeitos aumentam em +2. Além disso, a área dos seus explosivos aumenta em +6m — uma granada passa a afetar um raio de 12m, e uma mina antipessoal, um cone de 12m.'],
    ['Memória Muscular', 'Suas criações viram quase uma extensão do corpo de quem as usa. Você e qualquer aliado adjacente podem sacar qualquer explosivo autoral do seu inventário como ação livre, e você pode gastar 4 PE para usar um explosivo autoral como ação de movimento (mesmo num lançador de granadas). Além disso, seus explosivos autorais causam o dobro de dados de dano.'],
  ];
  if (typeof CLASSE_INFO !== 'undefined' && CLASSE_INFO.Especialista) CLASSE_INFO.Especialista.trilhas[TRILHA] = [
    'Quem acha que nerd não assusta ainda não conheceu um nerd de explosivos. Contra o paranormal, poder de fogo nunca é demais: granadas, bombas, pólvora, nitroglicerina — qualquer coisa que exploda funciona melhor na sua mão.',
    gran.map(p => p[0])];
  ['NEX 10%', 'NEX 40%', 'NEX 65%', 'NEX 99%'].forEach((nx, i) => add('Especialista', TRILHA, `${nx} - ${gran[i][0]}`, gran[i][1]));

  // ---------- Itens ----------
  GERAIS.push(
    { tipoItem: 'geral', fonte: AS4, nome: 'Granada de Gás Lacrimogêneo', categoria: 'I', espacos: 1, desc: 'Granada que solta uma nuvem química de ardência, irritação e sufocamento. Lançada como as outras granadas (empunhe e use uma ação padrão para arremessar num ponto em alcance médio). Seres num raio de 6m do ponto de impacto sofrem 4d6 pontos de dano químico e ficam enjoados e asfixiados (OPRPG, p. 293). Depois de saírem da área, continuam asfixiados por 1d4 rodadas e enjoados até o fim da cena. Fortitude (DT Agi) reduz o dano à metade e evita a condição enjoado.' },
    { tipoItem: 'geral', fonte: AS4, nome: 'Granada de Tinta', categoria: '0', espacos: 1, desc: 'Granada caseira que espalha tinta colorida e fosforescente pelo ambiente, marcando os alvos. Lançada como as outras granadas. Seres num raio de 6m do ponto de impacto ficam vulneráveis e sofrem –2d20 em Furtividade até o fim da cena (Reflexos DT Agi evita a condição).' },
    { tipoItem: 'geral', fonte: AS4, nome: 'Modificações para Granadas', categoria: '+I', espacos: 0, desc: 'Cada modificação aumenta a categoria da granada em I e dá um benefício; modificações iguais não se acumulam. <b>Adesiva:</b> a granada gruda no alvo. Contra um ser, faça um ataque à distância contra a Defesa dele: se errar, a granada gruda no espaço onde ele está; se acertar, gruda nele, e ele falha automaticamente em qualquer teste de resistência contra a granada. Se o efeito não for instantâneo, ela acompanha o alvo até ele gastar uma ação padrão para arrancá-la. <b>Dupla:</b> a granada tem um efeito adicional. Escolha o efeito de outra granada de categoria igual ou menor (menos itens amaldiçoados), diferente do efeito principal; ele se ativa junto. <b>Programada:</b> a granada tem um temporizador. Depois de arremessá-la ou posicioná-la, você define em quantos turnos ela vai se ativar.' },
  );
  MUNICOES.push({ tipoItem: 'municao', fonte: AS4, nome: 'Granada 40mm', categoria: 'Varia', espacos: 1, desc: 'Munição do lançador de granadas. Diferente de outras munições, cada granada 40mm vale um único disparo, não uma cena — para vários ataques, é preciso carregar várias. São modelos específicos das granadas normais (OPRPG, pp. 63-64) e seguem as mesmas regras, mas só funcionam disparadas por um lançador de granadas, não arremessadas. O livro não traz categoria e espaços próprios para elas: use os da granada correspondente.' });
  ARMAS.push({ tipoItem: 'arma', fonte: AS4, nome: 'Lançador de Granadas', proficiencia: 'Armas Pesadas', tipo: 'Arma de Fogo', empunhadura: 'Duas Mãos', dano: '—', critico: 20, mult: 2, tipoDano: 'Conforme a granada', semCritico: true, alcance: 'Longo', categoria: 'II', espacos: 2, municao: 'Granada 40mm',
    desc: 'Arma feita para lançar granadas longe, com mais precisão e velocidade. É uma arma de fogo pesada de duas mãos, com alcance longo, sem dano, tipo de dano ou crítico próprios: o efeito depende da granada. Comporta até 6 granadas 40mm, e recarregar 1 granada gasta uma ação de movimento; não dispara granadas de arremesso. O alvo atingido (ataque à distância contra a Defesa, resolvido normalmente) e todos os seres no raio da granada sofrem o efeito dela. Todos podem fazer o teste de resistência da granada, mas o alvo atingido diretamente só resiste a efeitos que não sejam dano. Você também pode disparar num ponto em alcance longo, em vez de num ser: aí não rola ataque e não erra, mas também não acerta ninguém diretamente (todos na área podem resistir). É impossível tornar um lançador de granadas uma arma automática.' });
  AMALDICOADOS.push({ tipoItem: 'amaldicoado', fonte: AS4, nome: 'Granada Ctrl+C Ctrl+V', elemento: 'Energia', categoria: 'II', espacos: 1,
    desc: 'Uma granada de fragmentação transparente, envolta em fios de cobre, que parece tremeluzir e ameaçar explodir a cada segundo. Para usá-la, empunhe-a e gaste uma ação padrão para arremessá-la num ponto à sua escolha em alcance médio. Ela afeta um raio de 6m a partir do impacto, espalhando fragmentos de Energia: seres na área sofrem 8d6 pontos de dano de Energia (Reflexos DT Agi reduz à metade). Quando ela explodir, role 1d4: se der par, surge uma segunda granada idêntica, que explode em outro espaço à sua escolha dentro da área da original. Isso se repete até a quarta explosão ou até o d4 dar ímpar (o que vier primeiro).' });

  // ---------- Criatura: Simulacro ----------
  const at = (tipo, nome, ataque, teste, dano, desc = '', critico = '') => ({ tipo, nome, ataque, teste, dano, critico, desc });
  const hab = (tipo, nome, desc) => ({ tipo, nome, ataque: '', teste: '', dano: '', critico: '', desc });
  AMEACAS_BASE.push(Object.assign(novaAmeaca(), {
    id: 'as4-simulacro', base: true, fonte: AS4, imagem: 'img/ameacas/simulacro.webp',
    nome: 'Simulacro', elemento: 'Energia', elementos2: ['Conhecimento'], duploElemento: true, tipo: 'Criatura', tamanho: 'Minúsculo', vd: 32,
    presenca: 'DT 15 · 2d6 mental · NEX 30%+ é imune', presencaDano: '2d6',
    sentidos: 'Percepção às cegas, visão no escuro', percepcao: '1d20+5', iniciativa: '1d20+5',
    defesa: 10, fortitude: '1d20+5', reflexos: '1d20+5', vontade: '1d20+5', pv: 70,
    imunidades: 'Dano (exceto Conhecimento)', vulnerabilidades: 'Conhecimento',
    attrs: { agi: 1, for: 0, int: 1, pre: 1, vig: 1 }, deslocamento: '0m / 0q',
    habilidades: [
      { nome: 'Sem Força', desc: 'O simulacro não tem valor de Força (aparece como "—" no livro).' },
      { nome: 'Forma Evolutiva', desc: 'O simulacro está sempre evoluindo. As mudanças são narrativas e ficam a critério do mestre, mas mudam a ficha, que mostra o estágio inicial, troyan. Krypto: VD 64, 100 PV, Defesa 20, todos os testes 1d20+10, tamanho Pequeno. Vvorm: VD 128, 200 PV, Defesa 30, todos os atributos menos Força viram 2, todos os testes 2d20+15, tamanho Médio. Botnetz: VD 256, 500 PV, Defesa 40, todos os atributos menos Força viram 3, todos os testes 3d20+20, tamanho Grande.' },
      { nome: 'Intangibilidade Digital', desc: 'O simulacro é incorpóreo e intangível e só pode ser afetado por efeitos de Conhecimento. A menos que ele se revele (com Perturbação Digital, por exemplo), perceber que há um simulacro num aparelho eletrônico exige um teste de Ocultismo (DT 4d10).' },
      { nome: 'Exorcismo Digital', desc: 'Além do dano de Conhecimento, dá para acabar com o simulacro (e dar paz à pessoa que ele foi) com uma liturgia paranormal feita por pelo menos dois personagens treinados em Ocultismo ou Religião: um encara a tela onde ele está e sobrevive à criatura enquanto o outro exorciza. É preciso passar num teste estendido de Ocultismo (DT 4d10, 3 sucessos); passar no primeiro teste já impede o simulacro de saltar para outro aparelho. Para começar, nenhum aparelho pode estar ligado num raio de 9m da criatura (exceto o dela), e é preciso escrever sigilos de Conhecimento em algum objeto analógico também num raio de 9m. No fim da liturgia, a criatura fica presa nesse objeto; basta destruí-lo. Se o teste estendido for uma falha total, o simulacro escapa paranormalmente pela internet e precisa ser encontrado de novo.' },
    ],
    acoes: [
      hab('Movimento', 'Saltar', 'O simulacro troyan se transporta paranormalmente para qualquer aparelho eletrônico em alcance curto. Krypto: alcance médio. Vvorm: alcance longo. Botnetz: alcance extremo.'),
      Object.assign(hab('Padrão', 'Perturbação Digital', 'O simulacro perturba pessoas que estejam olhando para algo enquadrado (aba de internet, post de rede social, tela de aparelho etc.), a qualquer distância: assusta, irrita, atrai para problemas, prejudica as finanças, cria confusão, aterroriza em cada tela que a pessoa olha. Troyan: 1 pessoa, 2d6 de dano mental (Vontade DT 3d10 reduz à metade). Krypto: até 2 pessoas, 3d6 (Vontade DT 4d10). Vvorm: até 3 pessoas, 4d6 (Vontade DT 5d10). Botnetz: até 4 pessoas, 6d8 (Vontade DT 6d10). Quem ficar insano por causa desta habilidade tem 50% de chance (1 a 50 em 1d100) de morrer na hora e 50% (51 a 100) de ser levado para o Jogo do Anfitrião — deixa de estar insano e fica com 1 de Sanidade, pronto para jogar.'), { dano: '2d6' }),
    ],
    desc: 'Algumas pessoas que fracassam no Jogo do Anfitrião — mortas de forma trágica, violenta e transmitida para um público sádico — acabam virando manifestações presas em telas. Sem os cinco sentidos, vivem só um reflexo do que foram: confusas, mas ainda conscientes, lutam para manter memórias e personalidade num ambiente caótico e virtual, desesperadas para sentir algo real, nem que seja dor. A única sensação humana que lhes sobra é a solidão. Mesmo existindo em coletivos de código, só se conectam superficialmente entre si, e por isso tentam infectar novas pessoas para aumentar essa amálgama digital de Energia e Conhecimento. Quando a morte foi traumática demais, as consciências se misturam num conjunto de simulacros que já não sabe quem é quem; sem novas vítimas, vão se perdendo em loop nas piores memórias. Sempre aparecem enquadrados — numa aba, num post, numa tela — e evoluem: começam como troyans, cópias malfeitas que se alimentam de restos de energia; viram kryptos, que mineram cliques e segundos de atenção; depois vvorms, que prendem as vítimas com notícias falsas e se alimentam de raiva; conjuntos maiores disputam entre si como botnetz, uma rede zumbi que corrompe tudo até um lado vencer. Nas formas mais avançadas, criam perfis falsos e enigmas em fóruns até consumir as pessoas de exaustão, danificando a Membrana, ou levá-las direto ao Jogo do Anfitrião.',
  }));
})();

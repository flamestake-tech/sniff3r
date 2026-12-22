// ===== Expandindo a Fenda v0.78 (João "Portill" Portilho) — CONTEÚDO NÃO OFICIAL =====
// Parte 1: origens e poderes de origem. As classes ficam em js/comunidade-2-classes.js.
// Fica no lado Comunidade do carrossel. As regras e mecânicas novas do suplemento não entram no site, a pedido.
// Textos com palavras próprias; custos, dados, DTs e condições conforme o suplemento.
const COM2 = 'Expandindo a Fenda';

window.LIVROS_EXTRA = window.LIVROS_EXTRA || [];
LIVROS_EXTRA.push({ nome: COM2, cls: 'fcom2', comunidade: true, img: 'img/livros/comunidade-2.jpg', nota: 'Expandindo a Fenda v0.78: conteúdo NÃO OFICIAL, feito por João "Portill" Portilho, descrito com palavras próprias. Combine com o mestre antes de usar.' });

(function () {
  const add = (sub, nome, desc) => HABILIDADES.push({ grupo: 'Origens', sub, nome, desc, fonte: COM2 });

  // ---------- Origens novas: cada uma tem dois poderes, e o personagem fica com um ----------
  // "Sociedade" é uma perícia própria do suplemento; ele mesmo manda trocar por Atualidades ou Ciências quando ela não é usada.
  const SOC = ' (Sociedade é uma perícia do suplemento; sem ela, use a que está marcada aqui)';
  const O = (nome, pericias, txt, desc, p1, d1, p2, d2) => {
    const nomes = txt || pericias.map(p => PERICIAS.find(x => x.id === p).nome).join(' e ');
    ORIGENS.push({ nome, fonte: COM2, desc, pericias, periciasTxt: txt, poder: `${p1} ou ${p2}`, poderDesc: `Escolha um dos dois. ${p1}: ${d1} — ${p2}: ${d2}` });
    add('Origens', p1, `${d1} Origem: ${nome} (perícias: ${nomes}).`);
    add('Origens', p2, `${d2} Origem: ${nome} (perícias: ${nomes}).`);
  };
  const soc = (a, sub) => `${a} e Sociedade (${sub})`;

  O('Açougueiro', ['luta', 'medicina'], '', 'Dias inteiros entre carcaças, facas e fregueses.',
    'Corte de Carne', 'Com facas, facões e armas de corte leves ou de uma mão, você soma o dobro da Força ao dano.',
    'Passou um Pouquinho', 'De tanto carregar peso, quando fica sobrecarregado você só sofre a penalidade nas perícias afetadas por carga.');
  O('Adestrador', ['adestramento', 'sobrevivencia'], '', 'Você treinou dezenas de animais. Falta descobrir se funciona com criaturas.',
    'Conexão Natural', 'Em terreno natural, você recebe +1d20 em todos os testes. Se falhar em um, pode gastar 3 PE para rolar de novo.',
    'Senta, Deita e Rola', 'Você recebe +2 em Adestramento e dá ordens complexas. Com uma ação de movimento e 2 PE, comande um animal treinado por você em alcance médio (Adestramento contra Vontade dele); por 10 ou mais, ele obedece até o fim da cena. Atacar: 1d6 + sua Presença, +1d6 por categoria de tamanho acima de Médio. Fugir: anda até 21m. Vasculhar: teste Investigação com Presença para achar uma pista.');
  O('Aeronauta', ['intuicao', 'pilotagem'], '', 'Você pilotava os aviões mais rápidos do país, até ver algo que mudou suas prioridades.',
    'Esqueça o Livro! Confie nos Instintos', 'Você recebe +5 em Intuição. Uma vez por missão, pode usar uma regra errada acreditando que está certa. Se outro jogador contestar até o fim da rodada, o benefício se perde, mas você recupera o uso para a próxima cena.',
    'Necessidade de Velocidade', 'Você recebe +2 em Reflexos, e os usos de Pilotagem gastam uma ação um passo menor.');
  O('Ajudante', ['diplomacia', 'percepcao'], '', 'Secretário, estagiário ou auxiliar, você aprendia tudo o que podia com quem ajudava.',
    'Aqui para Ajudar', 'A ação que você gasta para ajudar em um teste é um passo menor.',
    'Observando e Crescendo', 'No começo de cada missão, você recebe até o fim dela um poder de origem do personagem com quem mais conviveu na missão anterior.');
  O('Animador', ['artes', 'pontaria'], '', 'Horas e horas na frente do computador, quadro a quadro.',
    '24 Quadros', 'Gaste 2 PE para receber +3m de deslocamento e +2 em perícias de Agilidade até o fim da rodada.',
    'Prazo Apertado', 'Sofra –10 num teste para reduzir a ação dele em um passo (nunca vira ação livre). Depois, você fica fatigado até o fim da cena, de forma cumulativa.');
  O('Aposentado', ['fortitude', 'atualidades'], soc('Fortitude', 'no site, Atualidades'), 'Era para descansar, mas o tédio levou você ao paranormal.',
    'Uma Vida de Trabalho', 'Escolha outra origem para ser a sua antiga profissão: você recebe as duas perícias dela e +1d20 em testes de uma delas.',
    'Tempo para Pensar', 'Num teste de Intelecto, gaste o dobro do tempo ou das ações (menos livres e reações) para receber +5.');
  O('Apostador', ['enganacao', 'intuicao'], '', 'Sem risco, não tem graça. Nas missões, a aposta é a sua vida.',
    'All In', 'Uma vez por cena, some sua Presença a uma rolagem qualquer.',
    'Tudo ou Nada', 'Com uma ação padrão, proponha uma aposta a um ser em alcance médio. Se ele aceitar, você recebe +2 contra ele até ela acabar. Em geral, decide-se na hora com Vontade contra Vontade; o mestre pode propor outra disputa. O vencedor recebe +1d20 em testes até o fim da cena, e o perdedor fica frustrado.');
  O('Arqueólogo', ['ocultismo', 'atualidades'], soc('Ocultismo', 'no site, Atualidades'), 'O passado não fechava. Procurando o motivo, você encontrou o paranormal.',
    'Aprendendo com o Passado', 'Com uma ação de movimento e 1 PE, teste Sociedade. O resultado conta como ajuda no seu próximo teste de outra perícia de Intelecto na cena.',
    'Registros Paranormais', 'Você recebe +5 para identificar criaturas. Em testes de Sociedade ligados ao paranormal, gaste 2 PE para somar metade do seu bônus de Ocultismo.');
  O('Arquiteto', ['artes', 'ciencias'], '', 'Entre plantas e obras, uma delas era de um lugar que não devia existir.',
    'Belas Decorações', 'Ao construir uma base ou veículo sem modificações, você adiciona uma à sua escolha.',
    'Planejamento Estrutural', 'Bases que você cria têm +50% de PV iniciais. Seres e objetos criados pelos seus rituais têm +25% de PV.');
  O('Arquivista', ['iniciativa', 'percepcao'], '', 'Arquivo, biblioteca ou estoque: com você, tudo tem lugar.',
    'Lendo as Entrelinhas', 'Em Investigação, Percepção ou Reflexos, gaste 1 PE para reduzir a DT em 2. Cada vez que repetir isso no mesmo teste na cena, a redução aumenta em 1.',
    'Reposição Rápida', 'Recarregar qualquer item gasta uma ação um passo menor. Você também pode recarregar o item de um ser adjacente, se tiver o necessário em mãos.');
  O('Astrônomo', ['ciencias', 'investigacao'], '', 'Muita gente procurou respostas no céu. Você achou.',
    'Alinhamento dos Planetas', 'Gaste uma folga da Ordem e teste Ciências (DT 20) para saber o próximo lugar com a Membrana Rompida; por 10 ou mais, Arruinada; por 20 ou mais, Danificada. Você também começa a próxima missão com +1 PE máximo para cada dado que tenha saído repetido no teste.',
    'Mapa Astral', 'À noite, você recebe +2 em Investigação, Percepção e Sobrevivência.');
  O('Atendente', ['atualidades', 'diplomacia'], '', 'Anos de sorriso no rosto diante de clientes impossíveis.',
    'Mais um na Multidão', 'Em combate, gaste 2 PE e teste Presença (DT 15) para chamar a atenção de um alvo, que prioriza você até o fim da cena ou até algo o distrair.',
    'Paciência Incansável', 'Você recebe +2 em Vontade. Se atrasar o seu turno, seu limite de PE aumenta em 1 até o início da próxima rodada.');
  O('Ativista da Causa', ['atualidades', 'fortitude'], '', 'Você foi às ruas para mudar o mundo e descobriu que ele é bem pior do que pensava. (No suplemento, Ativista.)',
    'Quebrando as Regras', 'Ignore os pré-requisitos do primeiro poder que escolher, desde que ele não exija NEX acima de 50%, afinidade nem mais de 2 outros poderes.',
    'Tudo pela Causa', 'Ao chegar a 0 PV, teste Presença (DT 20 – seu Vigor). Passando, você fica com 1 PV em vez de cair. A DT sobe 1 a cada uso no mesmo dia.');
  O('Auxiliar de Limpeza', ['atletismo', 'furtividade'], '', 'Um trabalho exaustivo que ninguém notava. Alguém notou.',
    'Limpeza Impecável', 'Você recebe +2 em Furtividade, e a DT para rastrear seu grupo aumenta em 10 (20 se todos forem Auxiliares de Limpeza).',
    'O Lixo de Um é o Tesouro de Outro', 'Quando um ser em alcance médio tirar menos de 11 num teste, gaste 1 PE para guardar o resultado final dele e usá-lo no seu próximo teste daquela perícia na cena.');
  O('Barbeiro', ['atualidades', 'reflexos'], '', 'Na sua cadeira, os clientes contam tudo, até a verdade sobre o mundo.',
    'Barba, Cabelo e Bigode', 'Com uma ação de interlúdio, dê um trato num aliado: +2 em Artes, Diplomacia e Enganação até o fim da cena.',
    'Mãos Ágeis e Fofocas Quentes', 'Você recebe +1d20 em Atualidades e +1 na margem de ameaça. Em testes de Agilidade em que o objeto na sua mão importa, como um ataque, gaste 1 PE para receber +2.');
  O('Barista', ['acrobacia', 'diplomacia'], '', 'Nas madrugadas do bar, você ouviu histórias verdadeiras, inventadas e impossíveis.',
    'Arte da Fala', 'Ao testar Diplomacia para acalmar alguém, você pode escolher 10. Passando por 10 ou mais, a pessoa recebe +1d20 até o fim da cena ou até voltar a enlouquecer.',
    'Centenas de Histórias de Amor', 'Com uma ação padrão e 2 PE, passe para você uma condição de um aliado adjacente. Ela acumula com qualquer outra e não funciona se você for imune a ela.');
  O('Bombeiro', ['fortitude', 'iniciativa'], '', 'Você entrava onde todo mundo saía correndo.',
    'Altas Temperaturas', 'Você recebe +2 em Iniciativa, RD 5 contra fogo e +3m de deslocamento na primeira rodada de cada cena.',
    'De Frente com o Medo', 'Você recebe +2 contra efeitos de medo e é imune à condição apavorado.');
  O('Caça-Problemas', ['iniciativa', 'vontade'], '', 'Tempestades, lendas, prédios abandonados: se dá problema, você está lá.',
    'Problema Meu', 'Você recebe +5 em testes para fazer algo duvidoso que possa render uma nova encrenca.',
    'Sem Medo de Arriscar', 'Num teste em que falhar tenha consequências, sofra –1d20 para se arriscar. Passando, recebe 1 PE temporário.');
  O('Circense', ['acrobacia', 'artes'], '', 'A vida toda no picadeiro, entre truques e aplausos.',
    'Apresentação de Destaque', 'Você pode usar Agilidade no lugar de Força em Atletismo e de Presença em Artes. Ao impressionar com Artes, também recebe o bônus em perícias de Agilidade.',
    'Quem Faz o Palhaço Rir', 'Enquanto estiver com o bônus de impressionar, gaste 1 PE ao sofrer dano mental para receber RD igual à sua Presença contra ele.');
  O('Coach', ['vontade'], 'Diplomacia ou Enganação, e Vontade', 'Frases de efeito, palco e gente disposta a acreditar.',
    'Falsas Verdades', 'Uma vez por cena, com uma ação padrão e 2 PE, teste Enganação contra a Vontade de um aliado em alcance curto que perdeu Sanidade desde o último turno dele. Se ele falhar, recupera metade do que perdeu e recebe +2 em testes por 1d4 rodadas.',
    'Palavras Vazias', 'Gaste 1 PE para receber +2 em Enganação, e use Enganação no lugar de Diplomacia. Ao acalmar alguém, a pessoa recupera +1 de Sanidade para cada 5 pontos acima da DT.');
  O('Colecionador', ['artes', 'investigacao'], '', 'Moedas, gibis, miniaturas: uma das peças veio com algo a mais.',
    'Cuidados Excessivos', 'Na ação de manutenção, recupere os PV de um número de itens igual ao seu Intelecto. Num item já inteiro, ela dá 5 de RD.',
    'Tesouros Escondidos', 'Você pode identificar itens comuns com Investigação, como se faz com amaldiçoados, e recebe +2 em Investigação ao procurar um objeto.');
  O('Comerciante', ['diplomacia', 'iniciativa'], '', 'Dono do próprio negócio, você aprendeu a fazer de tudo um pouco.',
    'Ah, Deixa que Eu Faço', 'Quando um aliado em alcance médio falhar num teste, gaste 1 PE: você recebe +1d20 na próxima vez que fizer o mesmo uso de perícia na cena.',
    'Planejamento Econômico', 'Uma vez por cena, com uma ação de movimento, escreva tudo o que fará no próximo turno e entregue ao mestre. Cada ação custa 1 PE a menos (mínimo 1).');
  O('Controlador de Pragas', ['ciencias', 'sobrevivencia'], '', 'Depois de baratas e ratos, a pior praga de todas.',
    'Prevenção Nunca é Demais', 'Com uma ação de interlúdio, proteja um cômodo: animais pequenos não entram e criaturas não surgem nele. Ou dê a até 5 pessoas +2 para resistir a doenças e venenos.',
    'Vermes Malditos', 'Contra criaturas, seu multiplicador de crítico aumenta em +1.');
  O('Costureiro', ['artes', 'atualidades'], '', 'Mãos precisas, prazos curtos e desfiles importantes.',
    'Closet Lotado', 'Você pode usar uma vestimenta a mais, num total de 3.',
    'Toques Pessoais', 'Com uma ação de interlúdio e 1 PE, una duas vestimentas numa só; quem a usa troca entre os dois bônus com uma ação de movimento. Você também conserta uma vestimenta com 1 PE e 1 minuto.');
  O('Coveiro', ['atletismo', 'percepcao'], '', 'Alguém precisa cuidar dos corpos depois das missões.',
    'Enterrando o Passado', 'Uma vez por cena, quando um aliado ficar morrendo, você recebe um dos benefícios de inspiração resoluta à sua escolha.',
    'Ladrão de Tumbas', 'Quem você enterra não vira criatura. Com uma ação de interlúdio, você desenterra um corpo, o examina e o devolve à terra.');
  O('Cria da Ordem', ['investigacao', 'ocultismo'], '', 'Você cresceu sabendo do que o mundo não sabe.',
    'Herança Familiar', 'Alguém querido deixou para você um item de até categoria III, que não conta no limite. As maldições dele só funcionam quando sua patente permitir. Se for quebrado ou roubado, você perde 1d6 de Sanidade por categoria e fica alquebrado e frustrado até recuperá-lo; perdido de vez, são 2d8 de Sanidade permanente.',
    'Nascido do Outro Lado', 'Você recebe +5 de Sanidade e +25 Pontos de Prestígio.');
  O('Crítico', ['artes', 'atualidades'], soc('Artes', 'no site, Atualidades'), 'Você vivia de apontar o que podia ser melhor.',
    'Avaliação Criteriosa', 'Com uma ação completa e 2 PE, avalie um inimigo em alcance curto: até o fim da cena, você tem uma reação especial defensiva a mais contra ele.',
    'Olhar Analítico', 'Com uma reação e 2 PE, dê +2 no teste de um aliado em alcance médio.');
  O('Cuidador', ['medicina'], 'Adestramento ou Diplomacia, e Medicina', 'Crianças, idosos ou animais: você cuidava de quem precisava.',
    'Acalentar a Fúria', 'Com uma ação de movimento e 2 PE, teste Diplomacia (ou Adestramento, com animais) contra a DT do efeito que tirou o controle de um alvo adjacente; passando, ele volta a si. Se ele estiver enlouquecendo, recupera 1 de Sanidade, +1 por ponto acima da DT (máximo 10).',
    'Rotina Programada', 'Com uma ação de movimento, lembre um alvo em alcance curto de fazer algo no próximo turno. Ele faz, com +2 no teste. Pode resistir com Vontade (DT Pre, +1 por falha anterior).');
  O('Dançarino', ['acrobacia', 'artes'], '', 'Seu corpo pensa em ritmo.',
    'Música de Batalha', 'Com 2 PE e uma ação de movimento, entre no ritmo: até o fim da cena, você ataca usando Artes.',
    'Ritmo Esguio', 'Você pode se esquivar mesmo sem treino em Reflexos e usa Artes para calcular a esquiva. Em testes de Reflexos, gaste 1 PE para usar Artes.');
  O('Delinquente', ['crime', 'vontade'], '', 'Pequenos crimes por rebeldia. Um deles deu errado do jeito certo.',
    'Caminhos Pouco Ortodoxos', 'Com uma ação de interlúdio e 2 PE, use meios ilegais para imitar o poder de outra origem que gaste até uma ação de interlúdio. Se houver teste, use Crime.',
    'Rebeldia Institucional', 'Gaste 1 PE para somar sua Presença a uma rolagem de dano.');
  O('Desafiador', ['atletismo', 'vontade'], '', 'Alpinismo, parkour, paraquedas: faltava enfrentar o Outro Lado.',
    'Buscando por Adrenalina', 'Ao resistir a um dano massivo em perigo real, você recebe 1d6 PE temporários até o fim da cena.',
    'Sem Medo do Perigo', 'Você é imune a abalado e apavorado. Se falhar contra um efeito de medo, gaste 2 PE para rolar de novo.');
  O('Designer de Produtos', ['artes', 'tecnologia'], '', 'Você desenhava objetos do dia a dia. A Ordem precisava dos outros.',
    'Projeto Ergonômico', 'Ao fabricar um item, tire uma penalidade dele para uma pessoa escolhida. Para os outros, essa penalidade é dobrada.',
    'Protótipo', 'Escolha um item de até categoria I. Em NEX 25%, 45%, 65% e 85%, ele ganha um benefício. Danoso: vira arma simples de uma mão, com 2d10 corpo a corpo ou 2d8 em alcance curto. Motivador: uma habilidade ou ritual custa 1 PE a menos com ele. Utilitário: +2 numa perícia. Modular (só em 85%): uma capacidade especial combinada com o mestre. Se for destruído, refazê-lo leva 6 meses de folga.');
  O('Deslocado no Tempo', ['percepcao'], 'Atualidades ou Sobrevivência, e Percepção', 'Congelado ou mandado de volta por uma maravilha da ciência, você não é desta época.',
    'O Passado Está Presente', 'Uma vez por cena, use Sobrevivência no lugar de Artes, Medicina, Ocultismo, Religião ou de um teste de fabricação. Quem escolhe este poder não pode escolher Atualidades.',
    'Um Deslumbrante Futuro', 'Em testes de Intelecto, gaste 2 PE para usar Atualidades. Quando algo de grande impacto histórico está prestes a acontecer, você tem uma visão e fica pasmo por uma rodada.');
  O('Diarista', ['atletismo', 'percepcao'], '', 'Luxo para os patrões, exaustão para você.',
    'Ao Seu Dispor', 'Ao dar um bônus numérico não paranormal a um aliado, gaste 2 PE para aumentá-lo em +1 (ou +1,5m, se for deslocamento).',
    'Cuidado Impecável', 'Seus itens entram brilhando na cena: +2 no ataque e no dano do primeiro ataque, ou +2 na Defesa se estiver usando proteção; em investigação, +2 no primeiro teste com um acessório. Para repetir, gaste uma ação de interlúdio polindo.');
  O('Enigmático', ['investigacao', 'vontade'], '', 'Seu passatempo era resolver o que ninguém resolvia.',
    'Cifra de César', 'Com uma ação de interlúdio, teste Investigação para ler um texto cifrado ou em outro idioma: DT 20 para uma frase, 25 para um parágrafo e 30 para uma página. Textos maiores pedem uma folga da Ordem.',
    'Enigma do Milênio', 'Cada teste bem-sucedido numa cena de investigação dá +1 nos seguintes, até o seu Intelecto.');
  O('Entregador', ['atletismo', 'diplomacia'], '', 'Chuva ou sol, você cruzava a cidade por uns trocados. Atenção: canídeos causam +1 de dano em você.',
    'Clientes Fiéis', 'Escolha três bairros. Com uma ação de interlúdio, teste Diplomacia para saber algo sobre alguém que more neles. Um bairro novo custa 2 meses de folga.',
    'Rotina Ingrata', 'Você recebe +2 para resistir a efeitos que já atingiram você antes.');
  O('Espadachim', ['luta', 'reflexos'], '', 'Esgrima, artes marciais ou tradição de família: a espada faz parte de você.',
    'Caminho da Espada', 'Defina um código com o mestre. Enquanto o cumprir, você recebe +2 em ataque e dano com espadas. Quebrá-lo tira o bônus e deixa você alquebrado até o fim da missão.',
    'Tempo de Treino', 'Você é proficiente com todas as espadas e com proteções leves. Se receber uma delas de novo, ganha +1 no ataque com espadas ou +1 na Defesa com proteções.');
  O('Espião', ['enganacao', 'furtividade'], '', 'Governo, máfia ou empresa: você vendia segredos.',
    'Retirada Tática', 'Machucado, gaste uma ação completa e 2 PE para planejar a fuga: até o fim da cena, você recebe +3m de deslocamento e uma ação de movimento a mais por turno.',
    'Vivendo nas Sombras', 'Uma vez por missão, gaste 1 PE para trocar o dado de um teste de Enganação ou Furtividade por 20 (não conta como 20 natural). Recupera num interlúdio.');
  O('Espiritualizado', ['ocultismo', 'religiao'], '', 'Tarô, vidência ou fé: um dia, algo respondeu.',
    'Fé Ancestral', 'Com uma ação padrão, faça uma pergunta ao universo (sim, não ou inconclusivo) ou peça proteção aos ancestrais. Mortos recentes no lugar podem interferir. Custa 1d6 de Sanidade, +1d6 por uso anterior na missão.',
    'Saberes Futuros', 'Com uma ação de movimento e 1 PE, role 1d6: se não der 6, some sua Presença ao próximo teste ligado à pergunta na rodada. Ou some sua Presença à Defesa até o próximo turno.');
  O('Famoso da Internet', ['atualidades', 'tecnologia'], '', 'Vídeos ou jogos deram a você fama e contatos estranhos.',
    'Coordenação Perfeita', 'Você recebe +2 em Reflexos e pode gastar 1 PE para usar Agilidade em Percepção ou Tecnologia.',
    'Público Nichado', 'Escolha um nicho, como futebol: você recebe +2 em testes ligados a ele e, com uma ação de interlúdio, fala com alguém importante da área.');
  O('Fanático', ['vontade'], 'uma perícia de Intelecto ligada à sua fixação e Vontade', 'Banda, série ou pessoa: disso, você sabe tudo.',
    'Discussões Revigorantes', 'Falando da sua fixação, você usa Intelecto em Diplomacia, Enganação ou Intimidação e recupera 1 PE quando passa.',
    'Hiperfixação', 'Escolha um assunto: nos testes ligados a ele, você tem os efeitos de Perito.');
  O('Ferreiro', ['fortitude', 'profissao'], 'Fortitude e Profissão (Armeiro)', 'Suas armas iam para coleções. Agora, vão para o arsenal da Ordem.',
    'Armas Bem-Feitas', 'Você recebe +2 em Profissão (Armeiro). Ao fabricar, sofra –10 no teste para fazer dois itens em vez de um.',
    'Conhecendo a Própria Obra', 'Com uma arma feita por você, receba +1 em ataque e dano; com uma proteção feita por você, +1 na Defesa.');
  O('Festeiro', ['artes', 'iniciativa'], '', 'Noites demais, sono de menos e muitos amigos.',
    'Até Cair', 'Ao sofrer um dano que levaria você a 0 PV, gaste 3 PE (+1 por uso no dia) e teste Fortitude (DT igual ao dano + os PE gastos). Passando, fica com 1 PV.',
    'Virando o Copo', 'Usar um consumível gasta uma ação um passo menor.');
  O('Filósofo', ['ciencias', 'religiao'], '', 'Você refletiu tanto que encontrou algo que derruba todas as verdades.',
    'Autoconsciência', 'Sacrifique 1d6 de Sanidade para receber RD 2 até o fim da cena, +2 por 1d6 a mais (dados até o seu Intelecto).',
    'Reflexão Profunda', 'Com uma ação padrão e 1d4 de Sanidade, feche os olhos: você fica cego até o próximo turno. Depois, recebe 1d4 PE temporários e +1d20 em testes de atributos mentais até o fim da cena.');
  O('Físico Nuclear', ['ciencias', 'fortitude'], '', 'O átomo escondia algo que não estava nos livros.',
    'Eu Virei a Morte', 'Com uma ação de interlúdio, altere um ritual ou item (Ciências, DT 15 +5 por círculo ou categoria): o dano de Energia dele vira químico. Seus danos químicos usam um dado maior (d6 vira d8, d8 vira d10 etc.).',
    'Materiais Radioativos', 'Você recebe +2 em Fortitude e RD químico igual a 5 + Vigor.');
  O('Fisioterapeuta', ['atletismo', 'medicina'], '', 'Você tirava dor dos outros com as mãos.',
    'Exercícios Preventivos', 'Se você e um aliado gastarem uma ação de interlúdio, ele recebe +2 em testes de atributos físicos na próxima cena de combate ou perseguição.',
    'Relaxamento Corporal', 'Com uma ação de movimento e 2 PE, massageie um aliado adjacente: ele recebe PV temporários iguais ao seu Intelecto, perde fraco e fatigado, e debilitado e exausto viram fraco e fatigado.');
  O('Forasteiro', ['profissao', 'atualidades'], soc('Profissão', 'no site, Atualidades'), 'Você veio de outro país, e algo aqui não deixou você ir embora.',
    'Aprendendo Novas Culturas', 'Você tem +2 espaços de carga. Uma vez por cena, gaste 1 PE num teste para contar como treinado na perícia.',
    'Equipamento Importado', 'Escolha um item raro no Brasil, mas comum no seu país: o primeiro deles que você ou um aliado pegar em cada missão tem 1 categoria a menos.');
  O('Gerente', ['diplomacia', 'intimidacao'], '', 'Dezenas de funcionários e uma agenda cheia de contatos.',
    'Estagiário', 'Uma vez por missão, com uma ligação de 1 minuto, chame um aliado, que chega em 1d4+1 cenas. Sempre que você sofrer dano, role 1d20: com 5 ou menos, ele foge; com 1, ele sofre o dano no seu lugar e morre, e você fica 1d3 missões sem este poder.',
    'Façam Direito!', 'Gaste 2 PE para dar +1 em perícias aos aliados no alcance, ou +2 a um deles, até o fim da cena. Ação de movimento, alcance curto; padrão, médio; completa, longo.');
  O('Guerrilheiro', ['sobrevivencia'], 'Luta ou Pontaria, e Sobrevivência', 'Você lutou pelo seu povo, fora de qualquer exército.',
    'Guerra na Mata', 'Você recebe +2 para criar armadilhas. Em florestas, +2 em Furtividade e pode usar Sobrevivência no lugar de Investigação.',
    'Lutando por um Ideal', 'Você recebe proficiência com proteções pesadas.');
  O('Guia Turístico', ['atualidades', 'ciencias'], soc('Atualidades', 'no site, Ciências'), 'Num passeio comum, apareceu algo que não estava no roteiro.',
    'Apresentando a Cidade', 'Na viagem, estude o lugar da missão. Enquanto estiver nele, gaste 1 PE para receber +1d20 em Atualidades, Diplomacia, Enganação, Investigação, Sobrevivência ou Sociedade.',
    'Joias Ocultas', 'Gaste 2 PE para usar Atualidades no lugar de Diplomacia ou Enganação.');
  O('Historiador', ['investigacao', 'atualidades'], soc('Investigação', 'no site, Atualidades'), 'Você conhece o passado, inclusive as partes que tentaram apagar.',
    'Relíquias do Passado', 'Você acessa itens amaldiçoados uma patente antes. Se já tiver a patente, a cada 1d4–1 missões pode levar um de até categoria II fora do limite.',
    'Solo Conhecido', 'Gaste 2 PE para usar Sociedade no lugar de Tática. Ao analisar terreno, quem usar o benefício também recebe +2 no ataque.');
  O('Hoteleiro', ['atualidades', 'percepcao'], '', 'Entre hóspedes exigentes, você viu coisas inexplicáveis.',
    'Certo, Senhor!', 'Com uma ação de interlúdio e 2 PE, consiga entradas para o grupo em qualquer restaurante ou evento. Na próxima missão, seu limite de crédito cai uma categoria.',
    'Suíte Presidencial', 'Quando você descansa num interlúdio, todos que também descansarem recuperam PE a mais, iguais à sua Presença.');
  O('Humorista', ['diplomacia', 'enganacao'], '', 'Rir ajuda a não enlouquecer.',
    'Cotidiano Fascinante', 'Sempre que um aliado tirar 1 natural, você recupera 1 de Sanidade.',
    'Qual a Graça?', 'Num momento tranquilo, gaste 4 PE para contar uma piada: teste Diplomacia ou Enganação, e todos em alcance curto recuperam 1 de Sanidade a cada 10 do resultado (até a sua Presença). Em tensão, gasta uma ação padrão, e, se o clima não ajudar, os aliados perdem Sanidade (Vontade contra o seu teste anula).');
  O('Ilusionista', ['artes', 'enganacao'], '', 'Mãos rápidas e olhares desviados. Um dia, o truque foi de verdade.',
    'Mãos Astutas', 'Você recebe +1 em Agilidade (máximo 3). (No suplemento, também dá uma Manifestação Primária, regra que não está no site.)',
    'Truques Sorrateiros', 'Você recebe +2 para fintar e pode gastar 1 PE para usar Artes no lugar de Crime.');
  O('Ilustrador', ['artes', 'pontaria'], '', 'Você põe no papel o que os outros só conseguem contar.',
    'Gravura Detalhada', 'Seus relatórios ilustrados rendem +1 Ponto de Prestígio por missão. Rituais com símbolos desenhados por você têm +1 na DT.',
    'Inspiração Deslumbrante', 'Uma vez por missão, ao ver algo belo, recupere 1d6 PE. No próximo interlúdio, gaste uma ação para ilustrar a cena e recuperar este uso.');
  O('Incitador do Paranormal (Fenda)', ['artes', 'enganacao'], '', 'O que você inventou ajudou o paranormal a se espalhar.',
    'Proteção Improvável', 'O Outro Lado protege quem o espalha: RD 5 e +5 em Vontade contra efeitos paranormais. Ao começar a enfrentá-lo, em geral em NEX 5%, este poder vira Vem pro Pai.',
    'Vem pro Pai', 'Escolha o elemento das suas histórias: você recebe +5 em Vontade contra criaturas em que ele é o principal.');
  O('Juiz', ['investigacao', 'atualidades'], soc('Investigação', 'no site, Atualidades'), 'No esporte ou no tribunal, a decisão era sua.',
    'Arbitragem Justa', 'Quando houver um teste oposto em alcance médio, gaste 1 PE para igualar os bônus numéricos (se a diferença for de 5 ou mais, o maior sofre –2 e o menor recebe +2). Se não fizer isso, perde 1 de Sanidade.',
    'Jurisprudência', 'Num teste, gaste 3 PE para repetir o dado do seu último teste com aquela perícia. Só pode repetir de novo depois de uma rolagem nova.');
  O('Linguista', ['intuicao', 'atualidades'], soc('Intuição', 'no site, Atualidades'), 'Entre tantas línguas, você achou uma que não é daqui.',
    'Escritas Ancestrais', 'Você recebe +5 para decifrar idiomas e pode tentar ler sigilos do Outro Lado, com +10 na DT e perdendo 1 de Sanidade por palavra.',
    'Padrões de Fala', 'Você recebe +1d20 em Sociedade e pode usá-la no lugar de Diplomacia.');
  O('Marido Troféu', ['atletismo', 'atualidades'], '', 'Casado com alguém de sucesso, sobrou tempo para academia e hobbies perigosos.',
    'Beleza Desinteressante', 'Quando uma ameaça tem vários alvos, você é sempre a última opção, a não ser que seja o mais óbvio, como quem mais a feriu.',
    'Esculpido no Ócio', 'Você recebe +1 em Presença (máximo 3).');
  O('Mascote', ['artes', 'acrobacia'], '', 'Todo mundo amava a fantasia. Ninguém sabia quem estava dentro.',
    'Entrando no Personagem', 'Ao impressionar, você também recebe o bônus em Acrobacia, Atletismo, Luta, Pontaria e Reflexos.',
    'Levantando o Clima', 'Uma vez por cena, com uma ação completa e 3 PE, um alvo em alcance curto recupera 1d4 x sua Presença de Sanidade.');
  O('Mecânico', ['profissao', 'tecnologia'], 'Profissão (Engenheiro) e Tecnologia', 'Se tem motor, você conserta.',
    'Só uns Ajustes', 'Quando um item quebrar, remende-o com uma ação completa e 2 PE. A cada uso, ele tem 25% de chance de quebrar (1 em 1d4).',
    'Turbinando', 'Escolha um veículo como projeto pessoal: ele custa metade do crédito base. Com uma folga da Ordem, teste Profissão (DT 20, +10 por uso anterior) para dar a ele uma modificação sem custo.');
  O('Meretriz', ['diplomacia', 'fortitude'], '', 'Um trabalho duro, que ensinou você a se adaptar e a não desistir.',
    'Resistindo às Adversidades', 'Você recebe +2 contra clima, doenças, fome e sede, e RD 5 contra frio.',
    'Só no Amor', 'Você recebe +2 em perícias de Presença contra quem possa se atrair por você. Ao vencer por 5 ou mais em Adestramento, Diplomacia, Enganação ou Intimidação, a atitude do alvo melhora uma categoria.');
  O('Miliciano', ['crime', 'diplomacia'], '', 'Dinheiro, influência e métodos pouco legais.',
    'Recebendo com Juros', 'Ao começar uma missão, abra mão de um espaço de item. Na missão seguinte, receba um item a mais, uma categoria acima, sorteado entre quatro que você entregar ao mestre. Não vale abrir mão numa missão em que estiver recebendo.',
    'Sorte no Jogo', 'Quando você e um aliado fizerem o mesmo teste, gaste 1 PE para ele sofrer –1d20 e você receber +1d20. Pode usar em vários aliados, até metade da sua Presença.');
  O('Modelo', ['artes', 'intimidacao'], '', 'Postura impecável e um olhar que para a sala.',
    'Beleza Ofuscante', 'Quem vê você pela primeira vez fica ofuscado por 1d4 rodadas. Com uma ação padrão e 2 PE, teste Diplomacia contra a Vontade de alguém ofuscado para deixá-lo pasmo por 1 rodada. Outros Modelos são imunes.',
    'Olhar Matador', 'Você recebe +1d20 em Intimidação, e os usos dela gastam uma ação um passo menor.');
  O('Muquirana', ['diplomacia', 'sobrevivencia'], '', 'Nada se joga fora, nada se paga se der para pedir.',
    'Pão-Duro', 'Itens de uso único rendem um segundo uso com você, quando fizer sentido.',
    'Vai Me Negar um Prato de Comida?', 'Uma vez por cena, teste Diplomacia contra a Vontade de alguém em alcance curto. Vencendo, você usa uma habilidade e a pessoa paga os PE (se não tiver, fica fatigada). Cada uso no mesmo alvo dá +5 para ele resistir.');
  O('Musicista', ['artes', 'percepcao'], '', 'A música guiava tudo, até o dia em que ela parou.',
    'Ouvido Treinado', 'Você recebe +2 em Percepção para ouvir, ou +5 de olhos fechados.',
    'Vozeirão', 'O alcance dos seus usos de perícias de Presença aumenta um passo, e também o de outras habilidades em que faça sentido.');
  O('Nutricionista', ['ciencias', 'medicina'], '', 'Você cuidava da saúde dos outros pelo prato.',
    'Alimentação Equilibrada', 'Quem se alimenta num interlúdio com você recebe também PV temporários iguais ao seu Intelecto.',
    'Nutrição Preparatória', 'Se você e um aliado gastarem uma folga da Ordem num plano alimentar, ele recebe +2 numa perícia ligada ao treino por 1d3 missões.');
  O('Olheiro', ['intuicao', 'percepcao'], '', 'Você achava craques antes de todo mundo.',
    'Em Busca de Novos Talentos', 'Com uma ação de movimento e 1 PE, descubra os maiores atributos e perícias de alguém e que tipo de aliado seria. Com uma ação de interlúdio, tente recrutá-lo; se aceitar, leve-o em missões gastando um espaço de item de categoria I.',
    'Lapidar o Diamante', 'Se você e um aliado gastarem a folga da Ordem num treino, ele fica treinado numa perícia ou recebe +1 em uma. Com três folgas, recebe um poder de classe.');
  O('Pacifista', ['diplomacia', 'atualidades'], soc('Diplomacia', 'no site, Atualidades'), 'Você quer paz e evita violência a todo custo. Se cometer um ato violento, fica alquebrado, e cada repetição aumenta os custos em +1 PE.',
    'A Única Opção', 'Com uma ação completa e 3 PE, teste Diplomacia (ou Adestramento, com animais e criaturas) contra a Vontade do alvo: ele reduz à metade os bônus numéricos dos ataques até o fim da cena. Quem passar fica imune até o fim do dia.',
    'Fúria de um Pacifista', 'Quando um aliado morrer, você pode reduzir seus PE e Sanidade a 1. Por 5 rodadas, recebe +5 em testes e uma ação padrão a mais por turno, sofre metade do dano e causa dano máximo. Até o fim da missão, não recupera PE nem Sanidade, e fica alquebrado pelas próximas 1d3–1 missões.');
  O('Padeiro', ['diplomacia', 'profissao'], 'Diplomacia e Profissão (Cozinheiro)', 'Calor do forno, paciência com a massa e azar com o paranormal.',
    'Deixe Fermentar', 'Com uma ação de interlúdio, quem se alimentar na cena recebe o dobro do bônus da refeição especial.',
    'Esperar Calmamente', 'Com uma ação padrão e 2 PE, acalme um aliado adjacente que sofreu um efeito mental desde o seu último turno (DT do efeito + a diferença pela qual ele falhou). Passando, os efeitos que restam acabam.');
  O('Pai ou Mãe Solo', ['fortitude', 'vontade'], '', 'Casa, filhos e trabalho, tudo ao mesmo tempo, todos os dias.',
    'Não Posso Desistir', 'Se falhar em Vontade, gaste 2 PE para rolar de novo com +2.',
    'Jornada Tripla', 'Num interlúdio, gaste 2 PE para receber uma ação a mais.');
  O('Pescador', ['enganacao', 'fortitude'], '', 'O que você viu no mar, ninguém acredita. Quase ninguém.',
    'Esperando a Maré', 'Você recebe +2 contra calor e frio extremos. Se for o último na iniciativa, tem uma ação de movimento a mais no primeiro turno.',
    'Histórias de Pescador', 'Fora de combate, com uma ação padrão e 3 PE, teste Enganação contra a Vontade de um ser em alcance curto: ele fica pasmo até o seu próximo turno ou, se passar, imune por 1 dia. Repetir contra o mesmo alvo na cena custa 1 PE.');
  O('Pesquisador Paranormal', ['ciencias', 'ocultismo'], '', 'Você estudou manifestações pequenas demais para assustar. Assustaram depois.',
    'Experimentos Elementais', 'Escolha um elemento: +2 para resistir a ele, RD 2 contra o dano dele e +1 na DT dos seus rituais dele. Custa 2d4 de Sanidade permanente.',
    'Proto-Ocultista', 'No suplemento, você aprende uma Manifestação Primária e mais uma a cada poder paranormal. Essa regra não está no site: combine com o mestre.');
  O('Político (Fenda)', ['crime', 'enganacao'], '', 'Eleito, bem relacionado e sabendo mais do que devia.',
    'Favores Políticos', 'Uma vez por missão, peça um favor a outro político. O mestre classifica: simples, dá certo; plausível, 50%; improvável, 20%; impossível, 5%.',
    'Manipulador de Informações', 'Num teste oposto de Adestramento, Artes, Atualidades, Diplomacia, Intimidação ou Sociedade, gaste 2 PE para usar Enganação.');
  O('Porteiro', ['diplomacia', 'percepcao'], '', 'Todo mundo passa por você, e você vê quem entra e quem sai.',
    'Boca de Túmulo', 'Você recebe +5 em testes para guardar segredos.',
    'Ouvidos nas Paredes', 'As informações chegam até você: +5 em testes de persuasão.');
  O('Powerlifter', ['atletismo', 'vontade'], '', 'Levantar peso era a profissão. Agora, é ferramenta.',
    'Força de Vontade', 'Se falhar num teste de Força, gaste 2 PE para somar sua Presença ao resultado.',
    'Músculos Reforçados', 'Você recebe +1 em Força (máximo 3) e +2 espaços de carga.');
  O('Praieiro', ['atletismo', 'fortitude'], '', 'Sol, onda e dias calmos, com algumas exceções.',
    'Fritando no Sol', 'Você recebe RD 5 contra Energia e fogo e +2 contra calor extremo. Descansando ao sol, recupera PV como numa categoria melhor.',
    'Tá Dando Onda', 'Você segura o fôlego pelo triplo do tempo e nada sem precisar de testes. Com uma ação de movimento, passe rodadas de fôlego a um aliado adjacente (até o Vigor dele). Na água, recebe +2 em Iniciativa.');
  O('Prodígio', ['intuicao', 'percepcao'], '', 'Você aprende mais rápido do que deveria.',
    'Mente Poderosa', 'Você recebe +1 em Intelecto (máximo 3), e os poderes exigem 15% a menos de NEX.',
    'Padrões Lógicos', 'Cada teste de atributo mental em que passar contra um alvo dá +1 nos seguintes contra ele (até o seu Intelecto). Falhar leva o bônus a –2.');
  O('Profissional de RH', ['intuicao', 'investigacao'], '', 'Contratar, demitir e dar notícia ruim com jeito.',
    'Amenização', 'Quando um aliado em alcance curto sofrer dano mental, gaste 3 PE para que ele seja o mínimo possível. Uma vez por missão para cada pessoa.',
    'Melhor para a Função', 'Ao usar uma habilidade, gaste 1 PE para saber quem, entre os que você vê no alcance, é o alvo mais útil. Pode perguntar ao mestre e ao grupo.');
  O('Profissional Incomum', ['atualidades', 'sobrevivencia'], '', 'Sereia profissional, manobrista de navio, limpador de dinossauro. Alguém precisa fazer.',
    'Combinação Única', 'Escolha duas perícias ligadas ao seu trabalho: você fica treinado nelas.',
    'Superespecialização', 'Defina um tema para o seu trabalho e escolha um poder de outra origem que combine com ele. Ou gaste 2 PE para receber +5 em testes ligados diretamente à profissão.');
  O('Publicitário', ['ciencias', 'diplomacia'], '', 'Você fazia qualquer coisa parecer indispensável.',
    'Análise de Mercado', 'Com uma ação de movimento e 1 PE, descubra a classe social e a idade prováveis de quem está em volta e receba +1d6 em Artes, Diplomacia, Enganação ou Intimidação até o fim da rodada.',
    'Fortalecendo a Imagem', 'Com uma ação de interlúdio, prepare um aliado para um discurso (Ciências DT 25): ele recebe +1d6 no próximo teste de Diplomacia, +1d6 a cada 10 pontos acima da DT.');
  O('Químico', ['ciencias', 'profissao'], 'Ciências e Profissão (Químico)', 'Uma das reações do laboratório não estava em tabela nenhuma.',
    'Desequilíbrio Químico', 'Com uma folga da Ordem, estude um item ou ritual (Ciências, DT 20 +5 por círculo ou categoria). Passando, ao usá-lo, gaste uma ação padrão e 2 PE para trocar o dano por frio, fogo ou químico. O dano original precisa ser de eletricidade, fogo, frio, paranormal ou químico.',
    'Química do Bem', 'Você cria venenos como itens (DT do veneno +5) e faz dois medicamentos com uma ação de interlúdio.');
  O('Radialista', ['artes', 'diplomacia'], '', 'Rádio ou podcast, sua voz chegou longe demais.',
    'Desenrolando o Assunto', 'Ao ajudar sozinho em Diplomacia, Enganação ou Intimidação, gaste 3 PE para rolar duas ajudas cumulativas.',
    'Palavras Profundas', 'Habilidades suas que dependem da voz têm +2 na DT. Com +2 PE, o bônus ou penalidade delas aumenta em 1 (menos atributos).');
  O('Reabilitado', ['sobrevivencia', 'vontade'], '', 'Anos preso, muita injustiça e uma segunda chance.',
    'Já Estive Pior', 'Uma vez por missão, reduza uma perda de Sanidade à metade. Relaxar recupera o uso.',
    'Vivendo de Migalhas', 'Num interlúdio, qualquer comida conta como prato especial para você. Um prato especial de verdade dá um segundo efeito.');
  O('Rejeitado', ['furtividade', 'vontade'], '', 'Você cansou de tentar se encaixar.',
    'Presença Ignorável', 'Você recebe +2 em Furtividade e em testes de resistência quando for o único alvo.',
    'Sem Esperanças', 'Você sofre –1d20 em Diplomacia. Ao sofrer dano mental, pode falhar de propósito no teste para receber RD 10 contra ele.');
  O('Revisor', ['artes', 'atualidades'], soc('Artes', 'no site, Atualidades'), 'Nenhum erro passa por você.',
    'Ações Revistas', 'Quando um aliado falhar em algo, gaste uma ação de movimento e 2 PE para explicar o erro: ele recebe +1d20 para fazer aquilo até o fim da cena.',
    'Revisão Completa', 'Perto do fim da missão, use um interlúdio para organizar as pistas: se ela for um sucesso, o grupo recebe +1d4 Pontos de Prestígio.');
  O('Roteirista', ['atualidades'], 'Atualidades e Ciências, Religião ou Ocultismo', 'Chegou a hora de escrever a sua própria história.',
    'Escrevendo Minha Própria História', 'Uma vez por missão, aponte pelo menos dois clichês de roteiro na cena para passar automaticamente num teste ligado a eles. Recupera após dois interlúdios.',
    'Seguindo o Roteiro', 'No começo do primeiro turno, gaste 3 PE e descreva o que fará até o fim da cena. Cada turno seguindo o plano dá +1 em testes; sair dele encerra o bônus.');
  O('Selvagem', ['fortitude', 'furtividade'], '', 'Você cresceu longe das pessoas e perto dos predadores.',
    'Bote do Predador', 'Contra quem não percebe você, gaste uma ação completa e 1 PE para uma investida que conta como agredir, permitindo mais de um ataque. Em terreno natural, você recebe +1d20 em Furtividade.',
    'Metabolismo Reforçado', 'Você recebe +1 em Vigor (máximo 3). Se falhar contra doença ou veneno, gaste 2 PE para rolar de novo.');
  O('Sobrevivente Oprimido', ['atletismo', 'fortitude'], '', 'Você viveu preso a um trabalho sem direitos nem saída, até se libertar.',
    'Doce Liberdade', 'Você recebe +5 contra agarrado, atordoado, enredado, paralisado e petrificado.',
    'Extração Mineral', 'Ao fazer um crítico numa criatura, gaste 3 PE para deixá-la vulnerável até o seu próximo turno. Pedaços dela caem e servem de componente ritualístico.');
  O('Subempregado', ['diplomacia', 'profissao'], '', 'Bicos, pouca renda e muita insistência.',
    'Persistência Necessária', 'Cada falha num uso de perícia contra um alvo dá +1 nas próximas tentativas contra ele.',
    'Por Conta Própria', 'Sem aliados adjacentes, você recebe +1 na Defesa; sem aliados em alcance curto, +2; em alcance extremo, +5.');
  O('Tatuador', ['artes', 'fortitude'], '', 'Ocultistas também precisam de alguém com mão firme.',
    'Ilustração Irregular', 'Com uma folga da Ordem e componentes, tatue o símbolo de um ritual: você não precisa mais de componentes para conjurá-lo.',
    'Pulso Firme', 'Você recebe +2 em Artes e +1d20 para se segurar em algo ou resistir a manobras enquanto empunha um objeto.');
  O('Tripulante', ['acrobacia', 'vontade'], '', 'Navio de carga, de guerra ou pirata: seu chão balança.',
    'Lutando pelo Povo', 'Em desvantagem numérica, você recebe 2 PV temporários para cada inimigo a mais.',
    'Vivendo em Alto-Mar', 'Embarcado, você recebe +2 em Luta, Acrobacia, Atletismo, Crime, Reflexos, Percepção, Pontaria e Vontade; em terra, sofre –2 em Acrobacia, Atletismo e Reflexos. Segura o fôlego pelo triplo do tempo.');
  O('Ventríloquo', ['artes', 'enganacao'], '', 'Sua voz sai de onde você quiser.',
    'Controle de Voz', 'Você fala sem mexer a boca. Ao agir usando a fala, gaste 2 PE para que isso não conte como ação hostil.',
    'Manipulação Sonora', 'Você recebe +2 em Enganação, ou +10 quando só ouvem a sua voz.');
  O('Vigia', ['iniciativa', 'percepcao'], '', 'Você protegia pessoas e lugares. Agora, protege a Realidade.',
    'Desafiar o Perigo', 'Você sofre –2 na Defesa e em Reflexos, mas recebe +2 em Vontade e nas outras perícias físicas.',
    'Essa é pela Equipe', 'Uma vez por cena, quando um aliado que possa se mover for atingido por um efeito, gaste uma reação e 2 PE para correr e empurrá-lo: ele escapa, e os dois ficam caídos.');
  // Singularidade tem quatro poderes
  ORIGENS.push({ nome: 'Singularidade', fonte: COM2, pericias: ['fortitude', 'ocultismo'], periciasTxt: '', desc: 'Você não deveria existir. Um dos elementos simplesmente não funciona em você, e o Outro Lado vive no seu encalço.', poder: 'Um poder de Singularidade',
    poderDesc: 'Escolha um dos quatro em Habilidades → Origens: Anomalia Energética, Conhecimento Raro, Excedendo a Morte ou Sangue Único.' });
  [['Anomalia Energética', 'Você não tem PE. Ao usar uma habilidade, role 1d4: com 5 ou menos, ela funciona, com o limite de PE do seu NEX. A cada dois usos, o dado aumenta (d6, d8, d10, d12, d20). Dormir faz o dado voltar três passos.'],
    ['Conhecimento Raro', 'Nada fica na sua cabeça por muito tempo. No começo de cada missão, escolha de novo suas perícias treinadas, veteranas e expert, conforme seu NEX e sua classe.'],
    ['Excedendo a Morte', 'Você não morre. Cada rodada morrendo custa 1 de Sanidade permanente; depois de três, você fica inconsciente por 1d4 dias e acorda recuperado, com 1d6 de Sanidade permanente a menos. Depois dos 25 anos, você não envelhece, a não ser por efeitos que causem isso.'],
    ['Sangue Único', 'Você recebe +2 em Vontade. Com uma ação padrão, fique sangrando para passar seu sangue num ser adjacente, que recupera 1d4 de Sanidade. Sem todos os PV, você atrai seres paranormais a até 10km e é o alvo preferido das criaturas.'],
  ].forEach(([n, d]) => add('Origens', n, `${d} Origem: Singularidade (perícias: Fortitude e Ocultismo).`));

  // ---------- Um segundo poder para as origens que já existiam ----------
  const E = (origem, nome, desc) => add('Poderes extras', nome, `${desc} Poder extra da origem: ${origem}.`);
  add('Poderes extras', 'Sobre os poderes extras', 'O suplemento dá um segundo poder a cada origem oficial. Você escolhe entre ele e o original. O mestre também pode liberar os dois.');
  E('Acadêmico', 'Estudos Aprofundados', 'Escolha uma perícia de Intelecto ligada aos seus estudos: nela, um 19 no dado conta como 20 natural.');
  E('Agente de Saúde', 'Tratamento Preventivo', 'Com uma ação de interlúdio, trate um número de aliados igual ao seu Intelecto. Na próxima vez que ficarem morrendo, eles rolam 1d4: com 4, ficam com 1 PV.');
  E('Amigo dos Animais', 'Vínculo Natural', 'Você recebe +1d20 em Adestramento. Em terreno natural, pode chamar animais e negociar com eles usando Adestramento como se fosse Diplomacia.');
  E('Amnésico', 'Doces Lembranças', 'Ao sofrer dano massivo, uma memória volta e você recupera 1 PE, +1 a cada 30% de NEX.');
  E('Artista', 'Fandom Engajado', 'Com duas ações de interlúdio e Diplomacia (DT 20, +5 por uso anterior), seus fãs causam tumulto, buscam informações ou cancelam alguém. Se falhar, perde o poder até gastar uma folga e passar em Diplomacia (DT 25, +5 por vez), o que também volta a DT para 20.');
  E('Astronauta', 'Treinamento Espacial', 'Você recebe +2 em Fortitude e segura o fôlego pelo dobro do tempo.');
  E('Atleta', 'Indo Além do Limite', 'Se falhar num teste de atributo físico, gaste 1 PE para refazê-lo. Falhando de novo, fica fatigado até o fim da cena.');
  E('Blaster', 'Plantando Explosivos', 'Com uma ação padrão, programe um explosivo para detonar em um número de rodadas ou quando for pego ou sofrer um tranco.');
  E('Body Builder', 'Corpo Escultural', 'Em Adestramento, Diplomacia, Enganação ou Intimidação, gaste 1 PE para usar Força no lugar de Presença.');
  E('Chef', 'Cozinha Eficiente', 'Com uma ação de interlúdio, todos recebem os benefícios de se alimentar sem gastar a própria ação.');
  E('Chef do Outro Lado', 'Neutralização Paranormal', 'Com uma ação de movimento e 1 ingrediente paranormal, tire doença ou veneno de uma comida. Um ingrediente do elemento opressor troca a perda de Sanidade permanente de um prato por perda comum.');
  E('Cientista Forense', 'Reconstrução de Cena', 'Com uma pista incompleta, gaste 1 PE e teste Investigação (DT 20) para recuperar parte dela; por 10 ou mais, recupera tudo, se for possível.');
  E('Criminoso', 'Contatos no Submundo', 'Com uma ação de interlúdio, peça a um contato: um aliado numa cena, um item de categoria I ou uma informação confidencial.');
  E('Colegial', 'Sonhos Vivos', 'Escolha uma habilidade: ela custa 1 PE a menos até você falhar num teste ligado a ela. Com uma ação de interlúdio, passe o bônus para outra, nunca para uma que já o perdeu.');
  E('Cosplayer', 'Apresentação Estressante', 'Some sua Presença ao limite de carga e receba +2 contra calor e frio extremos.');
  E('Cultista Arrependido', 'Conhecimento Selado', 'Escolha um ritual de 1º círculo: você sabe usá-lo e não sofre o Custo do Paranormal por ele.');
  E('Desgarrado', 'Adaptado ao Ambiente', 'Gaste 1 PE para receber +2 em perícias em que não é treinado até o fim da cena.');
  E('Diplomata', 'Sangue Bom', 'Todos os NPCs têm uma atitude um nível melhor com você. Falhar por 5 em Diplomacia não a piora.');
  E('Dublê', 'Explosões e Quedas', 'Ao sofrer dano de arma (menos natural), explosão ou queda, gaste 1 PE para receber RD 5 + Vigor contra ele.');
  E('Engenheiro', 'Projetos Patenteados', 'Você recebe +1d20 para fabricar itens gerais e não sofre penalidade por não ter kit. Com kit, recebe +2.');
  E('Escritor', 'Cenas Marcantes', 'Efeitos com duração definida, vindos dos seus testes de Presença, duram o dobro.');
  E('Executivo', 'Rotina Cansativa', 'Cada vez que um efeito atinge você, receba +1 para resistir a ele (até o seu Vigor), até o fim da cena ou até falhar duas vezes seguidas.');
  E('Explorador', 'Vivência Selvagem', 'Ao descansar, sua recuperação conta como uma categoria acima.');
  E('Experimento', 'Adaptação Inata', 'Você aprende um poder geral cujos pré-requisitos cumpra.');
  E('Fanático por Criaturas', 'Identificando Padrões', 'Ao ver uma criatura pela primeira vez, teste Investigação (DT 20, +1 a cada 20 de VD): passando, receba +1d20 para resistir a ela.');
  E('Fotógrafo', 'Capturando a Beleza', 'Ao relaxar, gaste 2 PE para tirar uma foto do grupo: quem participar recupera 1d4 de Sanidade.');
  E('Gaudério Abutre', 'Gangue Armada', 'Você recebe proficiência com armas de fogo simples e táticas. Se já tiver, recebe +5 em Intimidação com uma arma de fogo na mão.');
  E('Ginasta', 'Acrobata Impressionante', 'Ao se mover, gaste 1 PE e teste Acrobacia (DT 20): passando, receba +1d20 no próximo teste de Iniciativa, Luta ou Reflexos da rodada. Você também pode impressionar com Acrobacia.');
  E('Inventor Paranormal', 'Gambiarra Inventiva', 'Com uma ação de movimento e 2 PE, faça um item enguiçado ou quebrado funcionar até o fim da cena. Depois, ele não pode mais ser usado nem consertado na missão.');
  E('Investigador', 'Detetive Insistente', 'Ao falhar num teste de investigação, você recebe 1 PE temporário.');
  E('Jovem Místico', 'Coincidência? Acho que Não!', 'Escolha um símbolo, número ou frase. Sempre que aparecer, você recebe +2 em Iniciativa, Reflexos e Percepção e 1d4 PE temporários.');
  E('Jornalista', 'Histórias Incontáveis', 'Você recebe RD 2 contra dano mental e soma sua Presença à Sanidade máxima.');
  E('Legista do Turno da Noite', 'Registro de 1.000 Mortes', 'Com uma ação de movimento e 2 PE, analise um alvo: o próximo ataque que você acertar nele é um crítico.');
  E('Lutador', 'Domínio do Octógono', 'Uma vez por rodada, ao agredir, gaste 1 PE para fazer mais um ataque desarmado.');
  E('Magnata', 'Carteirada', 'Uma vez por cena, receba +5 num teste de Presença, menos Vontade.');
  E('Mateiro', 'Ervas Medicinais', 'Você recebe +2 em Fortitude contra doenças e venenos. Em terreno natural, com uma ação de interlúdio, faz o antídoto de uma doença ou veneno (1 espaço).');
  E('Mercenário', 'Alvo Marcado', 'No começo da missão, defina um objeto, grupo ou pessoa: você recebe +2 em testes diretamente ligados a achar, neutralizar ou recuperar o alvo, e 1d4 PE ao encontrá-lo.');
  E('Mergulhador', 'Mergulhos Profundos', 'Você nada com seu deslocamento normal (+3m com Fôlego de Nadador). Sem fazer mais nada na rodada, pode se fingir de morto (Enganação contra Percepção ou Medicina).');
  E('Militar', 'Treinamento Grupal', 'Se outra pessoa do grupo tiver este poder, as duas recebem uma ação de movimento a mais por turno, para fazer a mesma coisa em sincronia.');
  E('Motorista', 'Nascido para Correr', 'Movendo-se 18m ou mais na rodada, você recebe +1 em todos os testes, +1 a cada 6m além disso (até a sua Agilidade).');
  E('Nerd Entusiasta', 'Conhecimento Superaprofundado', 'Uma perícia de Intelecto em que você é treinado vira veterana.');
  E('Operário', 'Força Direcionada', 'Você recebe +1d20 em Fortitude. Com uma ação de movimento, prepare o golpe para somar o dobro da Força ao dano do ataque.');
  E('Personal Trainer', 'Até a Falha', 'Uma vez por cena, quando um aliado em alcance curto falhar num teste de atributo físico, gaste 1 PE para ele rolar de novo.');
  E('Policial', 'Vigília Noturna', 'Você recebe +2 em Vontade e visão na penumbra.');
  E('Professor', 'Aula de Reforço', 'Com uma ação de interlúdio, até 3 personagens ficam treinados até o fim da missão numa perícia em que você seja veterano (até 10, se for expert).');
  E('Profetizado', 'Não Morrerei Aqui', 'Morrendo por algo que não é a causa da sua morte anunciada, teste Vigor (DT 15) no início de cada turno: passando, acorda com 1 PV.');
  E('Psicólogo', 'Sessão de Terapia (Fenda)', 'A DT para você acalmar alguém é sempre 20, mas cada falha dá –1 permanente e cumulativo em Vontade.');
  E('Religioso', 'Força, Foco e Fé', 'Uma vez por rodada, gaste 2 PE para trocar um teste de resistência por Religião.');
  E('Repórter Investigativo', 'Notícias em Primeira Mão', 'Você recebe +5 em Iniciativa. Sendo o primeiro numa cena de investigação, tem uma ação a mais no primeiro turno.');
  E('Revoltado', 'Insatisfeito com os Padrões', 'Cada falha seguida num teste dá +1 para repeti-lo contra o mesmo alvo ou na mesma situação. Zera ao passar ou ao falhar com 5 pontos, quando você também perde 1d4 PE.');
  E('Servidor Público', 'Resgate de Benefícios', 'Na cidade em que trabalhou, teste Diplomacia para conseguir um favor de alguém importante: DT 25 para algo simples, 35 para complexo e 45 para quase impossível.');
  E('Teórico da Conspiração', 'Explicações Infundadas', 'Diante de algo inexplicável, apresente uma teoria ao mestre: enquanto ela não for desmentida, você recebe +5 em Vontade contra aquilo. Quando cair, fica frustrado até o fim da cena.');
  E('T.I.', 'Pesquisa Direcionada', 'Com uma ação de interlúdio, fique treinado numa perícia até o fim da missão.');
  E('Trabalhador Rural', 'Conhecimento Geracional', 'Você pode usar perícias só treinadas mesmo sem treino nelas.');
  E('Trambiqueiro', 'Jogando Sujo', 'Ao testar contra um ser, gaste 2 PE para fingir que falhou, com –5 no resultado. Se ainda assim passar, o efeito só acontece no fim da rodada, e ninguém pode reagir nem rolar de novo.');
  E('Universitário', 'Sem Tempo, Irmão (Fenda)', 'Num interlúdio, você relaxa e descansa com uma ação só.');
  E('Vítima', 'Passado Assombrado', 'Escolha a origem do seu medo. Ao encontrá-la, você fica apavorado (Vontade anula). Medo simples, DT 20: passando, +2 em Vontade até o fim da missão. Fobia, DT 30: +2 em testes e dano. O pior de todos, DT 40: +5 em perícias e imunidade a efeitos mentais.');
})();

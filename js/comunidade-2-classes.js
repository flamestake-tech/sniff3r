// ===== Expandindo a Fenda v0.78 (João "Portill" Portilho) — CONTEÚDO NÃO OFICIAL =====
// Parte 1 (continuação): trilhas, poderes de classe, poderes gerais e estilos de combate.
// Ficaram de fora: as regras novas (multiclasse, evolução natural, peritos preparados, manifestações primárias,
// conjuração simbólica) e o que só funciona com elas (Escrita Ambidestra). A variante Muambeiro já é trilha oficial.
(function () {
  const add = (grupo, sub, nome, desc) => HABILIDADES.push({ grupo, sub, nome, desc, fonte: COM2 });
  const C = 'Combatente', E = 'Especialista', O = 'Ocultista';

  // ---------- Trilhas novas: a habilidade de NEX 10% é comum aos dois caminhos ----------
  const guarda = (cl, nome, intro, hs) => { // hs: [nex, nome, desc]
    nome += ' (Fenda)';
    CLASSE_INFO[cl].trilhas[nome] = [intro, hs.map(h => h[1]), COM2];
    hs.forEach(([nex, n, d]) => add(cl, nome, `NEX ${nex}% - ${n}`, d));
  };
  const NX = [40, 65, 99];
  const nova = (cl, trilha, intro, dez, caminhos) => caminhos.forEach(([cam, txt, tres], i) =>
    guarda(cl, `${trilha}: ${cam}`, `${intro} ${txt} (O outro caminho desta trilha é ${caminhos[1 - i][0]}.)`, [[10, ...dez], ...tres.map((h, j) => [NX[j], ...h])]));
  // ---------- Variantes: trocam as habilidades de 40%, 65% e 99% de uma trilha oficial ----------
  const variante = (cl, trilha, cam, txt, tres) =>
    guarda(cl, `${trilha}: ${cam}`, `${txt} Variante da trilha oficial ${trilha}: a habilidade de NEX 10% é a mesma da original. Em NEX 40%, 65% e 99%, você escolhe a próxima habilidade de um dos dois caminhos.`, tres.map((h, j) => [NX[j], ...h]));

  // ===== COMBATENTE =====
  variante(C, 'Agente Secreto', 'Incógnito', 'A cada missão, você vira outra pessoa.', [
    ['Novo Eu', 'No começo de cada missão, fique treinado numa perícia e receba um poder geral ou de origem que combinem com o seu disfarce. Dura até a próxima missão.'],
    ['Treinamento Especial (Incógnito)', 'Escolha um número de perícias igual ao seu Intelecto +2. Num teste delas, gaste 1 PE para rolar de novo um dos dados; se der 20, você recebe 2 PE temporários.'],
    ['Informante', 'Você recebe +2 em Investigação e Percepção. Passando com Treinamento Especial num teste para obter informações, consegue uma a mais. Uma vez por missão, com uma ação de interlúdio, peça uma informação a alguém de missões passadas.'],
  ]);
  variante(C, 'Aniquilador', 'Ambidestro', 'Você tem duas armas favoritas e usa as duas ao mesmo tempo.', [
    ['As Favoritas', 'Você passa a ter duas armas favoritas, com todos os benefícios de A Favorita. Podem ser de tipos diferentes. Empunhadas, a RD delas é dobrada.'],
    ['Armas Gêmeas', 'Você empunha as duas favoritas como se tivesse Combater com Duas Armas. Se já tiver o poder, usa duas armas de uma mão sem penalidade. Com o Estilo Duplo, recebe +2 na Defesa e na RD de bloqueio.'],
    ['Maldição Sanguinária', 'Cada favorita recebe uma maldição do elemento cujas criaturas você mais matou com ela. Ao matar uma criatura, some Agilidade e Força ao dano com as favoritas por 1d4 rodadas.'],
  ]);
  variante(C, 'Caçador', 'Predador', 'Você caça para matar.', [
    ['Marca da Presa', 'Com uma ação de movimento e 2 PE, analise um ser em alcance curto: até o fim da cena, você causa +1d10 de dano nele.'],
    ['Farejando a Caça', 'Você recebe +4,5m de deslocamento para se aproximar do alvo marcado e soma sua Presença ao dano à distância contra ele. A Marca da Presa passa a ter alcance médio.'],
    ['Presa Favorita', 'Escolha um elemento: contra ele, os bônus de Marca da Presa e Farejando a Caça dobram. A marca passa a ter alcance longo.'],
  ]);
  variante(C, 'Comandante de Campo', 'General', 'Você lidera o grupo direto para a vitória.', [
    ['Delegação', 'Uma vez por rodada, com uma ação de movimento e 2 PE, dê uma ordem a até 2 + sua Presença de seres em alcance curto: cada um recebe +2 no primeiro teste ligado a ela até o seu próximo turno.'],
    ['Movimentando Tropas', 'Ao usar Delegação, gaste +2 PE para mover cada afetado até 6m na direção que você escolher.'],
    ['Estratego', 'O +2 de Delegação passa a valer para todos os testes ligados à ordem até o seu próximo turno.'],
  ]);
  variante(C, 'Guerreiro', 'Extremo', 'Você leva o corpo ao limite.', [
    ['Técnicas Defensivas', 'Uma vez por rodada, quando um ser errar um ataque corpo a corpo contra você, tente derrubá-lo como reação. Vencendo por 5 ou mais, também faz um ataque corpo a corpo.'],
    ['Sacrifício Heroico', 'Ao atacar, você pode sofrer metade do dano que causar para aumentar seu multiplicador de crítico em +1.'],
    ['Batalha Extrema', 'Sempre que um inimigo atacar você sem fazer um crítico, você recupera 1d4 PE e recebe RD 2 contra o dano dele.'],
  ]);
  variante(C, 'Monstruoso', 'Catalisador', 'O paranormal se concentra numa parte do seu corpo e a transforma.', [
    ['Núcleo Corrompido', 'Escolha coração, mão ou olho. A parte muda conforme o elemento de Ser Amaldiçoado, e quem a vê pela primeira vez perde 1d6 de Sanidade.<br><b>Coração.</b> Conhecimento: ao sofrer dano massivo, 1d4 PE temporários e +1 em Intelecto (sem perícias novas). Energia: limite de PE +2 e +1 PE a cada 5% de NEX. Morte: imune a sangramento e cura acelerada 2. Sangue: machucado, +2 em testes de atributos físicos (menos Crime e Furtividade).<br><b>Mão.</b> Conhecimento: tocando um sigilo (ação de movimento), entende por alto o que ele diz; quando um ritual é usado em alcance médio, +2 em manobras com esse braço até o fim da rodada. Energia: 1 PE para +1d8 de fogo ou frio no ataque desarmado; quem você agarra sofre 2d8 por rodada em que usar o efeito. Morte: ao agarrar ou acertar um ataque desarmado, o alvo sofre –1d20 em testes físicos e perde 1d4 PV, que você recupera. Sangue: ataques com a mão têm +2 no dano, +1 na margem de ameaça e +1,5m de alcance.<br><b>Olho.</b> Conhecimento: o alvo que você encara perde 3m de deslocamento, e, quando falha num teste, você recebe +1d20 contra ele no próximo teste daquela perícia. Energia: +2 em Reflexos e, ao se esquivar, 2 PE para devolver metade do dano. Morte: +2 contra Intuição e Percepção; com uma ação de movimento e 2 PE, lágrimas causam 1d12 químico + 1d12 de Morte num ser adjacente (Reflexos DT Pre). Sangue: +5 em Intuição e +2 em Percepção e Sobrevivência.'],
    ['Transformação Parcial', 'A parte escolhida evolui, e o dano mental de vê-la dobra.<br><b>Coração vira torso.</b> Conhecimento: ao ativar o coração, suas habilidades custam 1 PE a menos até o fim da cena. Energia: seres adjacentes ficam ofuscados, e quem causar dano em você fica cego por 1 rodada. Morte: machucado, +2 em testes de resistência, mas vulnerabilidade a Energia; morrendo, você continua consciente e agindo. Sangue: +2 em Atletismo, +5 espaços de carga e +10 de dano nos críticos.<br><b>Mão vira braço.</b> Conhecimento: com uma ação de movimento e 2 PE, ligue-se a um item paranormal ou amaldiçoado empunhado para trocar os testes dele por Vontade; você percebe rituais em alcance longo e recebe +2 em Vontade até o fim da rodada. Energia: o ataque desarmado causa dano de fogo ou frio e deixa o alvo em chamas ou lento por 1d4 rodadas; agarrar causa 6d8. Morte: –1d20 em testes de Força com o braço; com uma ação padrão e 5 PE, a arma dele ganha +3m de alcance, metade do dano vira de Morte e você recupera esse tanto em PV. Sangue: conta como +1 em Força, e ataques desarmados causam +1 dado.<br><b>Olho vira face.</b> Conhecimento: visão no escuro, vê o invisível, e quem você encara sofre –1d20 em perícias mentais. Energia: no primeiro crítico da rodada, 2 PE para um ataque extra. Morte: +5 em Intimidação; com 3 PE, +3m de deslocamento, e quem ficar adjacente ao seu caminho perde o mesmo tanto. Sangue: +1 em Presença e 2 PE para rolar de novo um teste de Presença que falhou.'],
    ['Criatura Viva', 'Os bônus e penalidades da parte transformada dobram. Sempre que for usá-la, role 1d6: com 1, a ação se perde, e a parte age sozinha até o seu próximo turno.'],
  ]);
  variante(C, 'Operações Especiais', 'Batedor', 'Você entra primeiro e sem ser visto.', [
    ['Ponta de Lança', 'Proteções não atrapalham sua Furtividade. Você recebe +2 em Furtividade e Sobrevivência e, escondido, não perde deslocamento.'],
    ['Reflexos Ágeis', 'Gaste 2 PE para receber uma ação de movimento ou uma ação especial defensiva a mais até o fim da rodada.'],
    ['Agindo Primeiro', 'Com a maior iniciativa da cena, você tem uma ação completa a mais no primeiro turno. Também fica imune a desprevenido e vulnerável.'],
  ]);
  variante(C, 'Tropa de Choque', 'Resiliente', 'Você já apanhou muito, e nada conseguiu derrubar você.', [
    ['Paredão', 'Depois do primeiro dano que sofrer num combate, você recebe RD igual a 1 + Vigor, que já vale contra esse dano.'],
    ['Resiliência Inquebrável', 'Quando Paredão é ativado, você recebe PV temporários iguais ao seu limite de PE + Vigor.'],
    ['Te Levo Junto!', 'Quem causar dano em você com ataque desarmado ou arma natural perde PV iguais à sua RD.'],
  ]);

  nova(C, 'Conjurador', 'Você junta rituais e combate numa coisa só.',
    ['Rituais de Combate', 'Você fica treinado em Ocultismo (ou recebe +2) e aprende 1 ritual de um círculo que conheça, mais 1 a cada nova habilidade desta trilha. Em NEX 35% e 70%, Ocultismo sobe para veterano e expert.'], [
    ['Entalhador', 'As feridas do inimigo viram os símbolos dos seus rituais.', [
      ['Feridas Ritualísticas', 'Cada crítico com arma de corte ou perfuração põe um marcador no alvo. Gaste 3 marcadores (+1 por círculo acima do 1º) para conjurar um ritual sem gastar a execução, só os outros custos. Vale para rituais de execução até completa. Os marcadores somem no fim da cena.'],
      ['Reforço Doloroso', 'Quem tem as feridas sofre –2 para resistir ao ritual feito com elas, ou –5 se estiver machucado. A DT pode usar Força ou Agilidade no lugar de Presença.'],
      ['Rito Final', 'Você aprende um ritual de 4º círculo que só pode ser conjurado com Feridas Ritualísticas. Conjurar assim pede 1 marcador a menos e custa 1 PE a menos.'],
    ]],
    ['Rúnico', 'Você grava runas nos objetos e conjura por elas.', [
      ['Escrita Rúnica', 'Com uma ação de interlúdio, grave uma runa num item (máximo 1 + 2 por espaço que ele ocupa). Quem é da trilha conjura o ritual da runa enquanto empunha ou veste o item. Você conhece runas iguais ao seu Intelecto, +1 por outra habilidade desta trilha, sempre de círculos que conhece.'],
      ['Runas de Força', 'Gaste uma ação de movimento numa dança com a arma: a próxima runa usada se apaga, mas o ritual custa PE a menos igual ao seu Intelecto, e os bônus ou penalidades dele aumentam em 1.'],
      ['Conjurador Agressivo', 'Com uma ação completa e 6 PE, conjure um ritual e ataque o mesmo alvo. Se acertar, a DT aumenta pela sua Força; se ele falhar na resistência, o multiplicador de crítico do ataque aumenta pelo círculo do ritual.'],
    ]]]);
  nova(C, 'Guardião', 'Você vai às missões com um objetivo: trazer todos de volta.',
    ['Espírito Defensor', 'Em alcance curto de um aliado com menos PV que você, você recebe +2 na Defesa e RD 2.'], [
    ['Baluarte', 'Seu escudo protege todos.', [
      ['Proteger os Mais Fracos', 'Um aliado adjacente por vez recebe o bônus de Defesa do seu escudo. Se ele for sofrer dano massivo, use sua ação especial defensiva para bloquear o ataque.'],
      ['A Defesa Mais Forte', 'Quando o aliado protegido sofrer um ataque que não seja crítico, gaste 2 PE para desviá-lo (+1 PE por uso na rodada). Quando ele se mover, gaste 2 PE para ir junto.'],
      ['Estandarte de Confiança', 'O aliado protegido recebe todos os bônus do escudo, e você protege até a sua Presença de aliados adjacentes.'],
    ]],
    ['Mártir', 'Você dá tudo pelos seus, até a vida.', [
      ['Autossacrifício', 'Gaste sua ação especial defensiva para sofrer o dano no lugar de um aliado adjacente, ficando caído, ou para evitar que ele receba um fracasso numa perseguição. Os bônus de Espírito Defensor aumentam em +1.'],
      ['Sofrimento Constante', 'Cada uso de Autossacrifício aumenta os bônus de Espírito Defensor em +1, até o fim da cena ou até você ficar morrendo.'],
      ['Aspecto Protetor', 'Uma vez por cena, gaste 3 PE para sofrer um ferimento mortal no lugar de um aliado adjacente. Aliados adjacentes recebem RD 5, e tudo o que ela reduzir você perde em PV (é sempre a última RD aplicada).'],
    ]]]);
  nova(C, 'Insano', 'Você queima a Sanidade que resta para ficar mais forte.',
    ['Mente Deteriorada', 'Cada habilidade desta trilha conta como poder paranormal de um elemento escolhido, e, no nível em que a recebe, sua Sanidade não aumenta. Você fica treinado em 1 perícia, +1 a cada 2 outros poderes paranormais. Com NEX 35%, pode em vez disso subir uma de treinado para veterano; com 70%, de veterano para expert.'], [
    ['Ganancioso', 'Quanto mais você dá, mais quer.', [
      ['Sacrifício do Corpo', 'Você perde 1 PV a cada 5% de NEX, mas recebe RD 2 contra tudo, +1 por poder paranormal que tiver.'],
      ['Crescimento de Poder', 'Receba um poder de classe (menos paranormal e de trilha) e escolha: perder 1 de Sanidade a cada 5% de NEX ou 1 ponto num atributo. A cada 4 poderes paranormais, recebe outro poder de classe, com a mesma perda.'],
      ['Dor Gananciosa', 'Você recebe +1 no multiplicador de crítico, +1 a cada 5 poderes paranormais, e +2 no dano, +1 por criatura que você mesmo matar.'],
    ]],
    ['Quebrado', 'Sua mente vai embora e deixa força no lugar.', [
      ['Mente Sofrida', 'Gaste 1d4 de Sanidade permanente para receber, até o fim da cena, um poder paranormal do elemento desta habilidade.'],
      ['Proteção do Corpo', 'Perturbado, você recebe +1 num atributo físico, +1 a cada 3 outros poderes paranormais (sem PV, PE, Sanidade nem perícias a mais). Acaba quando a condição acabar.'],
      ['Perda da Mente', 'Enlouquecendo, você continua agindo, sob Ódio Incontrolável (Verdadeiro), e a DT para acalmar você aumenta em 5. Gaste 1 de Sanidade permanente para anular uma habilidade que atinja você, até um uso por poder paranormal na cena.'],
    ]]]);
  nova(C, 'Pugilista', 'Suas armas são os próprios punhos.',
    ['Punhos Letais', 'Seus ataques desarmados causam +1 dado de dano. Uma vez por rodada, ao fazer um, gaste 2 PE para fazer outro. Sem proteção pesada, você soma o Vigor à Defesa.'], [
    ['Mãos Leves', 'Você usa a força do inimigo contra ele.', [
      ['Derrubar os Gigantes', 'Você recebe +2 em manobras, +1 por categoria de tamanho do alvo acima da sua. Na primeira vez da rodada em que um inimigo errar você, gaste 2 PE para fazer uma manobra contra ele.'],
      ['Jogo Sujo', 'Ao atacar, gaste 2 PE para trocar o golpe por um destes. Cabeçada: o alvo fica desprevenido contra o próximo ataque. Rasteira: fica caído e sem reações até o próximo turno dele. Voadora (só numa investida): dois ataques desarmados com o bônus da investida e +1 no dano a cada 1,5m; se os dois forem críticos, empurra 1d4 x 1,5m. Depois, você fica caído.'],
      ['A Força Inimiga', 'Quem sofre uma manobra sua perde PV iguais à soma da própria Força e Vigor.'],
    ]],
    ['Mãos Pesadas', 'Você põe o corpo inteiro no soco.', [
      ['Golpes Imparáveis', 'Some o Vigor ao dano desarmado, +1 por ataque que acertar na rodada.'],
      ['Golpes Perfurantes', 'Seus ataques desarmados ignoram 5 de RD, +5 a cada ataque que acertar na rodada.'],
      ['Golpes Devastadores', 'Seu multiplicador de crítico desarmado aumenta em +1, e cada crítico empurra o alvo 1,5m. Você pode usar o ataque extra de Punhos Letais duas vezes por rodada.'],
    ]]]);
  nova(C, 'Selado', 'Há um poder enorme preso em você, e as limitações existem para ele não escapar.',
    ['Poder Selado', 'Você perde 1 de Vigor, mas pode receber poderes paranormais sem perder Sanidade.'], [
    ['Limitante', 'Você quebra selos de verdade para soltar o poder.', [
      ['Liberar Selo', 'Com uma ação de movimento e 3 PE, rompa um selo até o fim da cena e teste Fortitude (DT 25; +5 por selo já aberto e +5 por outra cena com selos no dia). Falhando, fica debilitado; com dois selos, exausto; com três, inconsciente por 1d4 rodadas. O máximo é três, sempre na ordem.<br><b>1º, Visão:</b> +5 em Percepção para observar e imune a flanqueado, surpreendido e vulnerável.<br><b>2º, Audição:</b> +5 em Percepção para ouvir e em Reflexos, e +2 na margem de ameaça.<br><b>3º, Tato:</b> percepção às cegas em 3m e 25% de chance de ignorar críticos e ataques furtivos.'],
      ['Liberação Avançada', 'Você abre o 4º, o 5º e o 6º selos (6 PE, DT inicial 30).<br><b>4º, Olfato:</b> imune a desprevenido e indefeso, e percepção às cegas em 12m.<br><b>5º, Paladar:</b> +5 em Adestramento, Diplomacia, Enganação e Intimidação.<br><b>6º, Intuição:</b> +5 na Defesa e em Intuição e, uma vez por rodada, 3 PE para rolar de novo um teste.'],
      ['Libertar o Potencial', 'Você abre o 7º e o 8º selos (10 PE, DT inicial 35). No fim da cena, perde 1d12 PV permanentes, +1 por rodada com os dois abertos.<br><b>7º, Milagre:</b> +1 em todos os atributos (sem PV, PE nem perícias).<br><b>8º, Consciência:</b> imune a críticos; PV e Sanidade viram um valor só e são divididos de novo no fim.'],
    ]],
    ['Valoroso', 'Seus códigos morais seguram o poder.', [
      ['Códigos Morais', 'Escolha pelo menos três códigos. Quebrar um custa 3d6 de Sanidade (+1d6 por código além do terceiro) e tira o bônus até você relaxar num interlúdio. No começo da missão, pode adquirir ou renovar um.<br><b>Calmaria</b> (nunca perder o controle): aumente em um passo a ação de um teste para receber +2.<br><b>Castidade</b> (nada de prazeres): +2 em Vontade e +5 contra efeitos que controlem você.<br><b>Compaixão</b> (sempre dar outra chance): +5 em Intuição e 1 PE ao descobrir uma mentira num interrogatório.<br><b>Petulância</b> (nunca fugir): 2 PE para anular uma penalidade por uma cena, até sua Presença por missão.<br><b>Veracidade</b> (nunca mentir): +2 em Adestramento, Diplomacia e Intimidação.<br><b>Matador</b> (nunca ferir inocentes): ataques não letais sem penalidade e +2 em ataque e dano contra quem você viu machucar inocentes.<br><b>Silêncio</b> (nunca falar): +2 em testes de resistência, e uma habilidade custa 1 PE a menos.'],
      ['Quebrando Códigos', 'Ao quebrar um código, você também recebe um efeito.<br><b>Calmaria:</b> Ódio Incontrolável (Discente), sustentado.<br><b>Castidade:</b> consumíveis dão o dobro por 1d4+1 rodadas.<br><b>Compaixão:</b> RD 10 e +5 no dano por 1d4 rodadas.<br><b>Petulância:</b> +12m de deslocamento por 1d4 rodadas, mas apavorado (só em testes mentais).<br><b>Veracidade:</b> +2 em Crime e +5 em Enganação por 1d4 rodadas.<br><b>Matador:</b> seus ataques atingem um cone de 3m por 1d4 rodadas.<br><b>Silêncio:</b> sua próxima frase funciona como Perturbação (Verdadeiro; Vontade DT Pre, +1 por ano calado).'],
      ['Mente Livre', 'Uma vez por missão, por 1d4 rodadas, receba ao mesmo tempo os bônus de manter e de quebrar todos os seus códigos. Custa 1d8 de Sanidade permanente.'],
    ]]]);
  nova(C, 'Sombrio', 'Você espera nas sombras até a hora certa.',
    ['Em Meio à Escuridão', 'Você fica treinado em Furtividade (ou recebe +2). A escuridão dá camuflagem a você até contra quem enxerga nela. Só funciona com roupas pretas.'], [
    ['Fantasma', 'No escuro, você quase não existe.', [
      ['Presença Nula', 'Em lugar escuro, você recebe +2d20 em Furtividade e, em perseguições, pode despistar com qualquer número de sucessos (passando, fica com 3).'],
      ['Toque Fantasma', 'Escondido no escuro, você pode usar Furtividade com Presença no lugar de Intimidação. O primeiro ataque da cena contra um alvo desprevenido soma seu bônus de Furtividade ao dano (multiplicado num 20 natural).'],
      ['Invisibilidade', 'No escuro, você está sempre escondido e só testa Furtividade se fizer uma ação hostil. Com uma ação completa, apague as luzes em alcance curto. Ou cegue um alvo: até o fim da cena, vencendo com um ataque contra Reflexos; ou só contra você, até o fim da rodada, com uma ação de movimento e Atletismo contra Percepção. Para um cego, você conta como no escuro.'],
    ]],
    ['Sicário', 'Quem se distrai não vê a morte chegar.', [
      ['Movimentação das Sombras', 'Mover-se furtivo não dá penalidade. Escondido numa sombra, use uma ação de movimento para ir a outra em alcance médio, se houver um caminho de sombras.'],
      ['Evanescer', 'Escondido, você recebe +5 para agarrar, e quem você agarra não consegue falar. Ao sair do esconderijo para atacar, causa +1 dado de dano.'],
      ['Cortar Garganta', 'Você pode dar golpe de misericórdia em alvos desprevenidos.'],
    ]]]);

  // ===== ESPECIALISTA =====
  variante(E, 'Atirador de Elite', 'Franco-Atirador', 'Quanto mais longe, melhor.', [
    ['Mira Veloz', 'Uma vez por rodada, mire como ação livre. O alcance dos seus disparos aumenta um passo (extremo vira 150m).'],
    ['Tiro Preciso', 'Com armas de disparo e de fogo, você recebe +2 na margem de ameaça, ignora camuflagem leve, cobertura leve e alvo caído, e tem +1 no ataque a cada 30m de distância.'],
    ['Feridas Dolorosas', 'Com uma ação completa e 3 PE, um disparo deixa o alvo fraco e lento por 1d3 rodadas. Enquanto ele estiver assim, você causa +1 dado de dano nele.'],
  ]);
  variante(E, 'Bibliotecário', 'Estudioso', 'Você leu mais do que devia ser possível.', [
    ['Saber Vasto', 'O número de perícias de Perito passa a ser o seu Intelecto. Engenhosidade custa 1 PE a menos em perícias de Intelecto.'],
    ['Estudante Perspicaz', 'O bônus da ação ler vale para um número de testes igual ao seu Intelecto (os primeiros que fizer).'],
    ['Mestre do Saber', 'O dado de ler sobe de +1d6 para +1d10. O primeiro uso de Perito da cena numa perícia de Intelecto não custa PE.'],
  ]);
  variante(E, 'Infiltrador', 'Assassino', 'Discreto, rápido e mortal.', [
    ['Manipulador de Venenos', 'Some sua Agilidade à DT dos seus venenos. Se o golpe que o aplicou for crítico, o alvo sofre –1d20 para resistir.'],
    ['Sanguessuga', 'Ao acertar um ataque furtivo, tire do alvo 1 PE por d6 do ataque (mesmo que ele não tenha PE) e receba o total em PE temporários. Usos por cena iguais à sua Agilidade.'],
    ['Presas Duplas', 'Com uma ação completa, faça dois ataques num alvo. Se os dois acertarem, os dois contam como ataque furtivo.'],
  ]);
  variante(E, 'Médico de Campo', 'Socorrista', 'Medicina e paranormal na mesma maleta.', [
    ['Cura Compartilhada', 'Ao curar um aliado, você recupera metade dos PV. A primeira cura da cena pode gastar só uma ação de movimento, mas o alvo perde 1 de Sanidade por dado.'],
    ['Cura Máxima', 'Gaste também uma ação de movimento ao curar um aliado para que a cura seja a máxima.'],
    ['Desfibrilação', 'Uma vez por cena, com uma ação padrão e 5 PE, anule um efeito que atingiu um aliado adjacente desde o seu último turno. Em Paramédico, gaste +1 PE para curar mais um aliado adjacente.'],
  ]);
  variante(E, 'Negociador', 'Diplomático', 'Nem toda batalha precisa de luta.', [
    ['Voz Poderosa', 'Perícias de Presença e habilidades desta trilha que tenham alcance curto passam a ter alcance longo.'],
    ['Acordo de Guerra', 'Com uma ação padrão e 2 PE, faça um acordo com um inimigo (Enganação contra Vontade): a Defesa dele cai pela sua Presença. Sempre que atacar você, ele repete o teste.'],
    ['Discurso Marcante', 'Eloquência pode afetar criaturas, com 5 PE e –5 no teste. No primeiro uso da cena, aliados em alcance curto recebem +2 no dano, 10 PV temporários, +3m de deslocamento e 1d4 PE temporários.'],
  ]);
  variante(E, 'Perseverante', 'Inexorável', 'Sua mente não se abala por nada.', [
    ['Nunca Me Pegarão', 'Falhando por até 5 num teste de resistência, Atletismo ou Furtividade, gaste 3 PE para passar.'],
    ['Mente Inquebrável', 'Enlouquecendo ou sob efeito de medo, gaste 4 PE e teste Vontade contra a DT do efeito: passando, ele acaba, ou você volta a 1 de Sanidade. Você também recebe RD mental igual à sua Presença.'],
    ['Feitos Épicos', 'Uma vez por missão, receba +10 num teste. Dormir num interlúdio recupera o uso.'],
  ]);

  nova(E, 'Ardiloso', 'Você se adapta a qualquer situação.',
    ['Criando um Encaixe', 'No lugar de Perito, gaste PE num teste para receber +2 por PE. O limite é a sua Presença, +1 em cada NEX em que Perito evoluiria.'], [
    ['Mentiroso', 'Sua lábia abre qualquer porta.', [
      ['Confia!', 'Num teste de Adestramento, Diplomacia, Intimidação ou outra perícia em que faça sentido, gaste 1 PE para usar Enganação.'],
      ['Efeito Placebo', 'Com uma ação padrão e 3 PE, teste Enganação (DT 20): um aliado adjacente recupera 2d6 PV, +1d6 a cada 5 pontos acima da DT, até no máximo metade dos PV dele.'],
      ['Amigos em Todos os Lugares', 'Com uma ação de interlúdio, teste Intelecto (DT 15) para lembrar a história que contou a um conhecido. Em 1d4 cenas, chega um aliado, ou o grupo escolhe de novo os equipamentos. Com +2 PE, Confia! vale para qualquer perícia.'],
    ]],
    ['Traiçoeiro', 'Você vive das falhas do sistema.', [
      ['Audácia Intocável', 'Com todos os PV, some sua Presença à Defesa, a Atletismo e a Furtividade.'],
      ['Desafiador', 'Com uma ação de movimento e 2 PE, proponha uma aposta a um alvo em alcance curto (Vontade DT Pre evita; uma vez por alvo na missão). Se você a cumprir até o fim da cena, ele fica frustrado por 1d4 cenas, e você escolhe: 1d6 PE; 2d10 PV temporários; ou, contra ele, +2 em ataque e dano, na Defesa e em resistência, ou em duas perícias ligadas à aposta.'],
      ['Feitos Magníficos', 'Ao passar num teste de DT acima de 50, fazer um crítico ou tirar 20 natural, recupere 2 PE (por cena, até a sua Presença).'],
    ]]]);
  nova(E, 'Condutor', 'Animal ou máquina, você guia.',
    ['Condução Segura', 'Escolha Adestramento (caminho Cavaleiro) ou Pilotagem (caminho Motorizado): você fica treinado nela, ou recebe +2. Na montaria ou no veículo, recebe +2 em testes de resistência.'], [
    ['Cavaleiro', 'Você e sua montaria são um só.', [
      ['Movimentação Inabalável', 'Montado, você recebe +3m de deslocamento e ignora terreno difícil. Ao comandar a montaria com uma ação de movimento, gaste 2 PE para ela ter uma ação padrão a mais.'],
      ['Ligação Poderosa', 'Escolha um poder geral e um paranormal: montado, você recebe os dois.'],
      ['Dois Como Um', 'Montado, some Agilidade, Força e Vigor da montaria aos seus (sem PV, PE nem perícias).'],
    ]],
    ['Motorizado', 'Você é o motorista do grupo.', [
      ['Veículos Turbinados', 'Seus veículos têm um aprimoramento a mais, sem custo. Você dirige com uma mão só e pode usar objetos com a outra.'],
      ['Em Alta Velocidade', 'Perseguições motorizadas começam com 1 sucesso seu. Veículos têm +6m de deslocamento com você.'],
      ['Mestre Manobrista', 'Dirigindo, gaste 2 PE para trocar qualquer teste por Pilotagem. Seu limite de crédito para veículos é 50% maior, e você pilota qualquer um.'],
    ]]]);
  nova(E, 'Experimentalista', 'Fórmulas que juntam ciência e paranormal.',
    ['Química do Mal', 'Ciências e Ocultismo contam como uma perícia só, inclusive em Perito: treinado em uma, treinado nas duas. Se já for treinado em ambas, recebe +2 nelas.'], [
    ['Mutacionista', 'A cobaia é você.', [
      ['Efeitos Mutagênicos', 'Você aprende rituais de 1º ou 2º círculo iguais ao seu Intelecto. Em NEX 65%, pode trocar um por outro de 3º.'],
      ['Mudanças Permanentes', 'Escolha uma. Sangue: +3m de deslocamento e +1 em Força, mas come o dobro. Conhecimento: +1 em Intelecto e, ao passar numa perícia mental, +1d20 nelas até o próximo turno, mas precisa de 12 horas de sono. Energia: +1 em Agilidade e +5 em Reflexos, mas sua RD cai 2. Morte: +1 em Vigor, e a primeira habilidade da cena custa 1 PE a menos, mas fica desatento. Medo: +1 em Presença e +2 em Intimidação, mas fica inexpressivo.'],
      ['Aspectos Impossíveis', 'Ao ficar morrendo, conjure como reação um ritual de Efeitos Mutagênicos. Você recebe mais 3 rituais para ela, de até 4º círculo.'],
    ]],
    ['Químico Paranormal', 'Misturas instáveis e bonitas. (O suplemento marca este caminho como em teste.)', [
      ['Reações Perigosas', 'Com uma ação completa e 2 PE, ou uma ação de interlúdio sem PE, faça uma dose de veneno (Ciências, DT do veneno) ou um explosivo (DT de fabricação em campo). Você também pode usar Ciências no lugar de Crime. Sem kit de ciências, sofre –5.'],
      ['Malditas Explosões', 'Escolha um ritual de até 2º círculo para cada dupla de explosivos ou venenos que saiba fazer. Se um alvo falhar contra os dois, gaste 2 PE + o custo do ritual para conjurá-lo nele, com a maior DT entre os dois.'],
      ['Armas Bioquímicas', 'Ao criar um veneno ou explosivo, aumente a DT em 10 para somar a ele o efeito de uma doença ou de uma maldição perversa.'],
    ]]]);
  nova(E, 'Logístico', 'Você cuida do grupo e do que ele carrega.',
    ['Carregamento Grupal', 'No começo da missão, você monta o arsenal do grupo, somando os itens de todos. O grupo recebe um item a mais de categoria I, e cada um tem +1 espaço de carga.'], [
    ['Abastecedor', 'Sua função é não deixar faltar nada.', [
      ['Abastecer Organização', 'Entre missões, teste uma perícia de Intelecto ou Presença (DT 20). A cada 5 pontos acima, ganhe um item de até categoria II, se o grupo já levar duas cópias dele. Falhando, você conta como uma patente abaixo na próxima missão.'],
      ['Qualidade Preservada', 'A cada 10 pontos no teste de Abastecer Organização, um item do grupo tem os bônus numéricos aumentados em +1 (+1,5m, se for deslocamento).'],
      ['Organização Desesperada', 'Com uma ação completa e 5 PE, teste Intelecto (DT 15, +1 por uso na missão): aliados em alcance curto recebem uma ação de movimento em combate, ou uma ação a mais em furtividade, investigação ou perseguição. Dormir ou relaxar reduz a DT em 1.'],
    ]],
    ['Suplementar', 'Você cuida do que a equipe come.', [
      ['Suplementos Poderosos', 'Gaste a folga da Ordem estudando um aliado. Depois, em cada missão, gaste um espaço de categoria I para ele receber +1 num atributo (sem perícias a mais).'],
      ['Refeições Rápidas', 'Com uma ação de interlúdio, faça 5 porções de uma refeição especial (0,5 espaço cada), comidas com uma ação de movimento. As refeições favorita e nutritiva dão os bônus de relaxar e de dormir em condição normal.'],
      ['Ápice Alimentício', 'Suas refeições especiais dão dois efeitos. Em Suplementos Poderosos, gaste um espaço de categoria II para o aliado também ter +2 nas perícias do atributo.'],
    ]]]);
  nova(E, 'Polímata', 'Você sabe de tudo e resolve com a cabeça.',
    ['Perícia Embasada', 'Perito custa 1 PE a menos (mínimo 1). A cada nova habilidade desta trilha, escolha mais uma perícia para Perito e troque uma das atuais.'], [
    ['Detetive', 'Você leva o grupo até a verdade.', [
      ['Um Passo à Frente', 'Você tem uma ação a mais no primeiro turno de cada investigação. Falhando num teste nela, gaste 3 PE para rolar de novo.'],
      ['Rotina Investigativa', 'Ao revisar o caso, revise até 3 cenas de uma vez e receba +1d20 em Investigação e Percepção até o próximo interlúdio.'],
      ['Mestre da Investigação', 'Escolha uma perícia em que é expert: +5 nela. Eclético, Engenhosidade, Perito e Um Passo à Frente custam 1 PE a menos.'],
    ]],
    ['Sábio', 'O que você sabe, os outros aproveitam.', [
      ['Estudo Grupal', 'Quando um aliado em alcance curto que ouça você testar uma perícia do seu Perito, gaste 2 PE + o custo de Perito para dar o bônus a ele.'],
      ['Sede de Conhecimento', 'Fique treinado numa perícia, suba uma para veterano e outra para expert. Ao superar a DT por 10 ou mais usando Perito, recupere os PE dele.'],
      ['Encaixando Todas as Peças', 'Escolha perícias não treinadas iguais ao seu Intelecto: nelas, Eclético e Engenhosidade custam 1 PE a menos, e 2 PE dão +1d6. Uma vez por missão, com uma ação de movimento e 10 PE, seja expert em todas as perícias até falhar num teste; depois, fica alquebrado por 1d3 cenas.'],
    ]]]);
  nova(E, 'Projetista', 'Suas invenções mudam quem chega perto delas.',
    ['Mentalidade Criativa', 'Escolha uma profissão: +2 nos testes dela. Em cada interlúdio, você tem uma ação a mais, só para manutenção.'], [
    ['Artífice', 'Você tira dos materiais mais do que eles têm.', [
      ['Invenções Refinadas', 'Você fabrica itens com modificações. No começo da missão, um item seu recebe uma modificação a mais.'],
      ['Ápice da Tecnologia', 'Ao fabricar, a cada 5 pontos acima da DT, o bônus de uma modificação aumenta em +1. Num teste de Profissão, gaste 2 PE para tirar 15 no dado.'],
      ['O Céu é o Limite', 'Crie a sua obra-prima, com efeito combinado com o mestre. Por padrão, é um item de categoria IV fora do limite, com que você conjura um ritual de até 3º círculo sem Custo do Paranormal, gestos nem componentes; o efeito não conta como paranormal.'],
    ]],
    ['Macabro', 'Você põe o Outro Lado dentro do que fabrica.', [
      ['Fornalha Malevolente', 'Com um componente ritualístico, ponha maldições do mesmo elemento no item que fabricar (DT +10 por maldição). Não há Preço da Maldição, mas cada uma custa 1 de Sanidade permanente.'],
      ['Desafiando o Outro Lado', 'Você combina maldições de qualquer elemento, até opostos, e a DT sobe só 5 por maldição. O bônus de Mentalidade Criativa vira +5.'],
      ['Criações Impossíveis', 'Você ignora as restrições das maldições: pode pôr as de arma em acessórios e proteções, e assim por diante.'],
    ]]]);

  // ===== OCULTISTA =====
  variante(O, 'Conduíte', 'Natural', 'O paranormal corre solto em você.', [
    ['Rituais Selvagens', 'Ao conjurar, role 1d10: com 10, você entra em fluxo até o fim do próximo turno, e você e seus aliados recebem +2 para resistir ao paranormal. Em fluxo, a chance aumenta para 9–10 e depois 8–10. Cinco ativações seguidas dão fluxo perpétuo, até o fim do dia.'],
    ['Fluxo Opressor', 'Enquanto você está em fluxo, ninguém em alcance curto usa rituais ou poderes paranormais: quem tentar gasta os recursos à toa (Vontade DT Pre evita). Você escolhe quem fica livre disso.'],
    ['Fluxo Intenso', 'Em fluxo, você tem uma ação de movimento a mais por turno; em fluxo perpétuo, uma ação padrão.'],
  ]);
  variante(O, 'Exorcista', 'Devotado', 'Sua fé protege quem está com você.', [
    ['Invólucro da Fé', 'Uma vez por interlúdio, com uma ação e PE iguais à sua Presença, abençoe até 10 aliados até o próximo interlúdio: metade da sua Presença em testes de ataque, ou em testes de investigação, ou PV temporários iguais ao dobro da Presença.'],
    ['Égide Paranormal', 'Pagando o dobro dos PE, o Invólucro pode dar Sanidade temporária igual ao dobro da sua Presença ou PE temporários iguais a ela.'],
    ['Capacitor Elemental', 'Bônus que você dá a aliados aumentam em +1, a não ser que sejam do elemento que oprime a sua afinidade; contra esses, suas penalidades aumentam em 1. O Invólucro pode dar um segundo bônus, pagando os PE dele.'],
  ]);
  variante(O, 'Flagelador', 'Sangrento', 'A dor de todos alimenta você.', [
    ['Absorção Ambiente', 'A cada 10 de dano sofridos por seres em alcance curto, você recupera 1 PV, que pode usar em Poder do Flagelo.'],
    ['Receptores Inibidos', 'Depois de usar Poder do Flagelo, você recebe RD igual à metade dos PV convertidos até o próximo turno.'],
    ['Dilúvio da Dor', 'Uma vez por cena, com uma ação de movimento, 5 PE e 2d8 PV, marque um alvo em alcance médio: até o fim da cena, ele perde 5 PV a cada PE que você gastar.'],
  ]);
  variante(O, 'Graduado', 'Doutorado', 'Anos de estudo sobre o paranormal.', [
    ['Poder da Mente', 'Rituais de 1º círculo sem aprimoramentos não causam o Custo do Paranormal; em NEX 65%, os de 2º também não. Você aprende um ritual de 2º círculo.'],
    ['Estudos Aplicados', 'Sabendo o que vai enfrentar, gaste uma ação de interlúdio: na cena desse encontro, seu limite de PE aumenta pelo seu Intelecto. Você aprende um ritual de 3º círculo.'],
    ['Aterramento', 'Ao sofrer dano, gaste 3 PE para passar metade dele para a Membrana. Com 250 de dano assim, o estado dela piora.'],
  ]);
  variante(O, 'Intuitivo', 'Holístico', 'Você enxerga como a realidade se encaixa.', [
    ['Percepção Holística', 'Você recebe +2 em Percepção e Intuição e, com uma ação de movimento, sabe o estado da Membrana em alcance longo.'],
    ['Conjuração Intuitiva', 'A Percepção Holística também analisa as criaturas na área: elas sofrem –2 para resistir aos seus rituais e efeitos paranormais e não têm cobertura nem camuflagem total contra você.'],
    ['Compreensão Roubada', 'Depois de usar Percepção Holística na cena, gaste uma ação padrão e 5 PE contra uma criatura adjacente (Intuição contra Fortitude; uma vez por cena em cada): por 1d4+1 rodadas, os benefícios que ela tem pela Membrana passam para você. Falhando, dura 1 rodada.'],
  ]);
  variante(O, 'Lâmina Paranormal', 'Artilheiro', 'Você amaldiçoa armas de longo alcance.', [
    ['Artilharia Paranormal', 'Armas à distância com Amaldiçoar Arma têm +1 na margem de ameaça. Ao se esquivar de um ataque corpo a corpo, gaste 2 PE para um tiro à queima-roupa: +1 dado de dano, mas –1d20 no ataque, além das penalidades normais.'],
    ['Tiros Elementais', 'Conjurar Amaldiçoar Arma com uma ação de movimento não custa mais PE extra. Para cada outra versão do ritual que conheça, gaste +1 PE para somar +1d6 daquele elemento.'],
    ['Reposicionamento Emergencial', 'Ao se esquivar, se o ataque errar, você se move 3m para o lado. Se ele superar sua Defesa por menos de 5, você sofre metade do dano e recua 1,5m. Por 5 ou mais, acerta em cheio.'],
  ]);
  variante(O, 'Parapsicólogo', 'Curandeiro', 'Pequenas doses do paranormal contra ele mesmo.', [
    ['Mitridatismo', 'Com uma ação de interlúdio, trate um aliado contra um elemento: RD 10 e +5 em Vontade contra criaturas dele até o próximo interlúdio.'],
    ['Terapia de Choque', 'Com uma ação padrão e 5 PE, use Mitridatismo num aliado adjacente até o fim da cena. Feito em interlúdio, a RD sobe para 20.'],
    ['Terapia de Grupo', 'As duas terapias afetam até a sua Presença de alvos. Com mais uma ação de interlúdio e 20 PE, Mitridatismo vale para todos os elementos.'],
  ]);
  variante(O, 'Possuído', 'Descontrolado', 'O que vive em você cobra cada empréstimo.', [
    ['Perdição Atraente', 'Dormir recupera 3 Pontos de Possessão (PP). Além de PV e PE, você pode gastar PP assim. 1 PP: +1 dado de dano ou +2 na DT de um ritual. 2 PP: rolar de novo ou somar a Presença à Defesa contra um ataque. 3 PP: +5 num teste ou uma ação de movimento a mais. 4 PP (só em NEX 99%): mudar o elemento de um ritual para o da sua afinidade ou reduzir a execução em um passo.<br>Abaixo de metade dos PP, você recebe um grau de frenesi; com 0, mais um. Leve: ofuscado e –1d20 para se concentrar. Moderado: em efeitos de um alvo só, role 1d4, e num par o alvo muda para outro no alcance. Grave: seus efeitos priorizam, nesta ordem, criaturas do elemento oprimido pelo seu, pessoas, outras criaturas, animais e criaturas do seu elemento.'],
    ['Descontrole Forçado', 'O frenesi também ajuda. Leve: +1d20 em testes. Moderado: habilidades custam 1 PE a menos. Grave: uma ação padrão a mais por turno.'],
    ['Perda Total', 'Gaste 1 de Sanidade permanente para receber 4 PP temporários até o fim da cena. Se eles chegarem a 0, você recebe um grau de frenesi.'],
  ]);

  nova(O, 'Adaptativo', 'Você muda de plano mais rápido que o paranormal.',
    ['Aprendendo Rapidamente', 'Se viu um ritual ser usado ou o encontrou num objeto, gaste uma ação do próximo interlúdio e 3 PE para usá-lo até o fim da missão como se o conhecesse.'], [
    ['Gradual', 'Um passo de cada vez, para nunca esquecer.', [
      ['Estudo em Etapas', 'Você pode reaprender rituais com Aprendendo Rapidamente. A cada vez, teste Presença (DT 15 +1 por círculo): passando, o ritual recebe um marcador. Com 3, você o aprende de vez.'],
      ['Revisão Rápida', 'Com 4 PE, use Aprendendo Rapidamente como ação padrão. Se falhar no teste de Presença, não aprende e perde 1d12 de Sanidade.'],
      ['Pensamentos Impossíveis', 'Aprendendo Rapidamente vale para qualquer ritual, mesmo que você não saiba nada sobre ele.'],
    ]],
    ['Metódico', 'Sua mente é um arquivo organizado.', [
      ['Divisões de Controle', 'Ao usar Aprendendo Rapidamente, sacrifique 1 PE permanente para aprender o ritual de vez. Seus rituais ficam divididos por igual em 4 grupos, com um ativo por vez. Uma ação de interlúdio troca o grupo; uma folga da Ordem reorganiza. Conjurar de outro grupo aumenta a DT do Custo do Paranormal em 10, e falhar deixa você alquebrado até o fim da cena.'],
      ['Gravado nas Memórias', 'Rituais iguais ao seu Intelecto saem dos grupos: estão sempre disponíveis e não têm Custo do Paranormal. Você reorganiza os grupos uma vez de graça.'],
      ['Extraindo Memórias', 'Com uma ação de movimento e 2d8 de Sanidade, troque o grupo ativo na hora.'],
    ]]]);
  const NAIPES = '<b>Naipes.</b> Copas: RD no próximo dano. Espadas: próxima rolagem de dano. Ouros: próximo teste de uma perícia. Paus: Defesa no próximo ataque. Valor: 2 a 4, +1; 5 a 7, +2; 8 a 10, +3; valete, dama e rei, +4; ás, +5.';
  const TARO = '<b>Tarô.</b> Mago: rituais custam 1 PE a menos até o próximo turno. Sacerdotisa: +2 em Atualidades, Intuição, Investigação e Percepção por 1d4 rodadas. Imperatriz: 3 PE temporários. Imperador: vira um item de categoria I, escolhido pelo mestre, até o fim da cena. Hierofante: paralisado até o próximo turno, depois +5 em Intelecto e Intuição na cena. Amantes: um aliado recebe +1d20 e outro sofre –1d20 na cena. Carro: imune a condições de paralisia e de sentidos enquanto gastar metade do limite de PE por turno. Justiça: até o próximo turno, falhas e sucessos se alternam. Eremita: guarde um teste de Intuição para trocar por um de Intuição, Investigação, Ocultismo ou Percepção até o próximo interlúdio. Roda da Fortuna: limite de PE +2 se sair um 20 antes de um 1, ou –2 se for o contrário, na cena. Força: +5 no próximo Atletismo ou Fortitude. Sacrifício: o próximo dano mental é máximo, mas dá 1d10 PE temporários. Morte: troque uma perícia ou poder na próxima missão. Temperança: +5 no próximo teste de Vontade. Diabo: +2 em resistência até o próximo turno. Torre: –2 em resistência, mas anula o dano que seria reduzido à metade. Estrela: +3 na Defesa na cena. Lua: +2 em Intuição e Vontade, e o escuro não atrapalha a Percepção. Sol: cura acelerada 5 na cena. Julgamento: na próxima vez que ficar morrendo ou enlouquecendo, role 1d4; com 4, fica com 1 PV ou 1 de Sanidade. Mundo: imune a condições e penalidades por uma rodada. Louco: recupera 1d8 de Sanidade e 1d4 PE.';
  nova(O, 'Cartomante', 'A energia que sobra dos rituais fica presa nas suas cartas. Leve um baralho de verdade para a mesa. Aqui não dá para misturar os dois caminhos.',
    ['Tirando Cartas', `Escolha um baralho (item de categoria 0, 0,5 espaço). Ao conjurar um ritual, tire 1 carta energizada por círculo, +1 se usar aprimoramento; elas duram uma semana. No de naipes, ativar uma carta gasta uma ação de movimento, e ela só volta na próxima missão ou após dormir em três interlúdios. No de tarô, ao conjurar, gaste 2 PE para ativar uma das cartas na hora (as outras desse ritual se perdem), ou ative depois com uma ação de movimento e 2 PE.<br>${NAIPES}<br>${TARO}`], [
    ['Jogador', 'Você aposta em combinações, com o baralho de naipes.', [
      ['Combinando Cartas', 'Com uma ação padrão, jogue até 5 cartas energizadas juntas.<br><b>Par:</b> bônus de uma +2. <b>Dois pares:</b> os dois efeitos. <b>Trinca:</b> bônus de uma +5. <b>Sequência</b> (5 cartas): o bônus da maior vale para tudo daquele naipe até o próximo turno. <b>Naipe</b> (5 iguais): bônus da maior e, por +1 de bônus, 5 PV temporários (copas), 1 PE temporário (espadas) ou +1,5m na cena (paus); em ouros, habilidades iguais à metade do bônus custam 1 PE a menos na cena. <b>Full house:</b> trinca e par. <b>Quadra:</b> bônus de uma +5 e refaz, até o próximo turno, o dano de um inimigo (copas), o teste de um aliado (espadas), o dano de um aliado (ouros) ou o teste de um inimigo (paus), em alcance curto. <b>Sequência de naipe:</b> os dois efeitos. <b>Sequência real</b> (10 ao ás do mesmo naipe): o mesmo, com a sequência até o fim da cena e o naipe em dobro.'],
      ['Descarte', 'Quando uma carta energizada for gasta sem efeito, gaste 2 PE para energizar outra, aleatória.'],
      ['Apostando Tudo', 'Uma vez por cena, com uma ação de movimento e 5 PE, energize 5 cartas aleatórias e jogue-as como em Combinando Cartas.'],
    ]],
    ['Profeta', 'As cartas mostram o futuro, e você o ajusta.', [
      ['Recolhendo Cartas', 'Ao conjurar, gaste +3 PE para energizar o dobro de cartas. Se ativar uma na hora, pode ativar duas.'],
      ['Sorte no Jogo (Profeta)', 'Cada 20 natural energiza uma carta. Gaste 1 PE para ativá-la na hora.'],
      ['Jogada Decisiva', 'Com uma ação de movimento e 4 PE, energize e use a carta que quiser. Com Recolhendo Cartas, ative três na hora, em vez de duas.'],
    ]]]);
  nova(O, 'Investigador Paranormal', 'A estranheza assusta e atrai você.',
    ['Curiosidade Persistente', 'Ao falhar em Investigação ou Ocultismo numa cena de investigação, receba +1d20 no próximo teste de uma delas na cena (cumulativo, até o seu Intelecto).'], [
    ['Marcado', 'Você arranca respostas da própria marca, o jogador que controla você.', [
      ['Saberes Marcantes', 'Ao transcender da próxima vez, receba um poder paranormal a mais, ligado a uma característica do jogador (o mestre decide). Para cada poder paranormal, receba +1 permanente numa perícia ligada à marca.'],
      ['Revivendo Sua Marca', 'Receba uma perícia e um poder de classe ou de origem de um personagem antigo do jogador.'],
      ['Metagame', 'Não role mais para deduzir ou lembrar informações: se o jogador souber a resposta, gaste 2 PE, e o personagem também sabe.'],
    ]],
    ['Rastreador', 'Você segue o eco de quem tocou o Outro Lado.', [
      ['Sensibilidade Oculta', 'Com a Membrana Danificada ou pior, gaste uma ação completa e 3 PE e teste Ocultismo para ouvir até 15 segundos da última conversa no lugar: DT 15 (1 dia), 20 (1 semana), 25 (1 mês), 30 (1 ano) ou 40 (mais).'],
      ['Pistas Assombradas', 'Uma vez por missão, com uma ação padrão e 2 PE, energize uma pista: ela brilha onde houver outra ligada a ela. Uma ação de interlúdio desfaz e devolve o uso.'],
      ['Resquícios de Energia', 'Com um objeto que o ser tocou na última hora, gaste 2 PE e teste Ocultismo (DT 50, –1 a cada 10 de VD ou 5% de NEX dele) para farejar o caminho até ele. O rastro some em 1 hora.'],
    ]]]);
  nova(O, 'Radiante', 'Você absorve a aura do Outro Lado e brilha com ela.',
    ['Canalizar Aura', 'Com uma ação padrão e 2d6 de Sanidade (ou 2d4 PD), receba bônus conforme a Membrana, somando os anteriores. Estável: +1d20 em resistência na cena. Danificada: PV temporários iguais ao limite de PE + Presença. Arruinada: +2 em testes na cena. Rompida: RD 10.'], [
    ['Devorador', 'Você também tira a aura dos outros.', [
      ['Presença Carnívora', 'Ao usar Canalizar Aura, gaste 2 PE e teste Vontade contra a de uma criatura em alcance curto: vencendo, você perde só metade da Sanidade, e ela fica fraca por 1d4 rodadas.'],
      ['Sugar Energia', 'Com 2 aliados em alcance curto, a Membrana conta como um estado pior para você. Se já estiver Rompida, Canalizar Aura também reduz em 1 PE suas habilidades.'],
      ['Aura Avassaladora', 'Canalizar Aura vira ação de movimento. Você pode pagar 1d6 de Sanidade permanente (ou 1d4 PD) para melhorar em um estado a Membrana em alcance longo. Nesse caso, Presença Carnívora atinge as criaturas em alcance médio, e quem falhar fica esmorecido e fatigado até o fim da cena.'],
    ]],
    ['Manipulador', 'A aura é um material nas suas mãos.', [
      ['Controlar Aura', 'Depois de canalizar na cena, gaste 1d6 de Sanidade (ou 1d4 PD) para criar em alcance médio uma esfera de 1,5m de raio até o fim da cena: dentro dela, a Membrana conta como um estado pior, e rituais de Ocultistas são resistidos com –1d20.'],
      ['Ascender Aura', 'Com uma ação de movimento e 1d6 de Sanidade (ou 1d4 PD), um aliado adjacente conta como tendo +10% de NEX até o fim da cena (sem PV, PE, Sanidade nem poderes a mais).'],
      ['Suprimir Aura', 'Com uma ação completa e 2d6 de Sanidade (ou 2d4 PD), uma criatura perde os benefícios da Membrana (Vontade evita, repetida a cada turno). Falhando por 5 ou mais, a DT das habilidades dela também cai 2.'],
    ]]]);
  nova(O, 'Tecnológico', 'Você burla a Membrana com tecnologia. Exige treino em Tecnologia.',
    ['Nulificador de Membrana', 'Você tem uma invenção (categoria 0, 0,5 espaço, Defesa 10, 50 PV, RD 10). Com ela, usa Tecnologia no Custo do Paranormal e Intelecto na DT dos rituais. Com uma ação de movimento, ative-a: até a próxima rodada, você conjura qualquer ritual que tenha, em qualquer estado da Membrana.'], [
    ['Armazenador', 'Você guarda rituais em objetos pequenos.', [
      ['Canalizador de Poder', 'Escolha um tipo de objeto pequeno. Ao conjurar, guarde o ritual num deles, decidindo tudo menos o alvo ou a área; enquanto estiver guardado, você não recupera os PE gastos nele. Para soltá-lo, ative o Nulificador na rodada e gaste a execução do ritual. Não conta no limite de PE.'],
      ['Ativação Cronometrada', 'Gastando a execução do ritual, ligue um canalizador ao Nulificador: na próxima ativação, o ritual acontece, a qualquer distância. Um por vez.'],
      ['Conexão em Paralelo', 'Você liga mais canalizadores (Tecnologia DT 30, +5 por um já ligado; falhar desfaz o canalizador). Na próxima ativação, todos disparam juntos.'],
    ]],
    ['Potencializador', 'Módulos aumentam o poder da invenção.', [
      ['Módulos Potencializadores', 'Com uma ação de interlúdio, teste Tecnologia (DT 25) para fazer 3 módulos, +1 a cada 5 pontos acima (0,5 espaço cada). Gaste um ao ativar o Nulificador; os efeitos duram até o próximo turno. Amarelo: se o alvo resistir ao seu ritual, vença-o com Vontade para ele rolar de novo. Azul: some o Intelecto ao limite de PE. Rosa: criaturas em alcance curto ficam ofuscadas, você toca seres intangíveis e a luz conta como solar. Verde: o próximo ritual tem a execução um passo menor. Vermelho: RD paranormal 10.'],
      ['Divisão de Poder', 'Um aliado voluntário perde 1d4 PV para você criar módulos que dão, até o próximo turno, um poder paranormal dele. A afinidade só vale se você já tiver o poder.'],
      ['Sobrecarga de Poder', 'Ao ativar o Nulificador, gaste 3 PE e teste Tecnologia (DT 30, +5 por uso desde que dormiu) para gastar dois módulos. Dois iguais de um poder paranormal dão a versão com afinidade.'],
    ]]]);
  const SUBV = '<b>Subversões.</b> Custo: não gasta os PE do ritual, mas ele só acontece com um gatilho definido por você (uma vez por dia). Gestos e componentes: dispensados. Elemento: muda. Execução: ação livre. Alcance: qualquer ponto que você veja. Alvo: escolha quem não será afetado. Área: vira cone, linha, esfera ou cubo. Origem: duas áreas com metade do tamanho; se causar dano, metade dos dados +1 em cada. Linha de efeito: ignorada. Duração: definida vira cena; instantânea vira sustentada; sustentada vira rodadas até o seu Intelecto. Resistência: outra entre Fortitude, Reflexos e Vontade, ou um teste de atributo (DT 12 + Pre). Aprimoramento: ignore os pré-requisitos de um. Limite de PE: não conta.';
  nova(O, 'Teórico', 'Você sabia tudo sobre o paranormal antes de encontrá-lo.',
    ['Conhecimento Ritualístico', 'Rituais escolhidos, iguais ao seu Intelecto, custam 1 PE a menos; a cada nova habilidade da trilha, troque um. Você sofre –1d20 em Luta e para manter a concentração.'], [
    ['Testador', 'A teoria foi para o campo.', [
      ['Teoria em Prática', `Você não sofre mais a penalidade de Conhecimento Ritualístico. Ao usar um dos rituais escolhidos, gaste +4 PE para subverter uma regra dele. Cada uso no dia faz o Custo do Paranormal contar +1 PE; com usos iguais ao seu Intelecto, você fica alquebrado até o fim do dia.<br>${SUBV}`],
      ['Conjuração Teórica', 'A DT dos seus rituais aumenta em 2. Ao conjurar, gaste +2 PE para aumentar a execução em um passo: o bônus vira +5, e o ritual não pode ser dissipado nem refletido.'],
      ['Pináculo do Conhecimento', 'Teoria em Prática vale para todos os seus rituais. Nos escolhidos, gaste mais 2 PE para subverter duas regras.'],
    ]],
    ['Versado', 'Você prefere o laboratório ao campo de batalha.', [
      ['Ambiente Controlado', 'Fora de combate, furtividade e perseguição, aumente a execução de um ritual em um passo para escolher: +1 rodada de duração (menos instantâneos e sustentados), +3m de raio ou lado (ou +6m de comprimento), +6m de alcance ou +1 alvo (menos pessoais).'],
      ['Experimentando ao Máximo', 'Com uma ação de interlúdio, conjure um ritual como se o seu limite de PE fosse o dobro.'],
      ['Laboratório de Testes', 'Você tem uma ação de interlúdio a mais. Fora de combate, furtividade e perseguição, não sofre o Custo do Paranormal e recebe +2 em perícias de Intelecto.'],
    ]]]);

  // ===== SOBREVIVENTE =====
  const sobr = SOBREVIVENTE_INFO.trilhasCom = SOBREVIVENTE_INFO.trilhasCom || {};
  const S = (nome, intro, n2, d2, n4, d4) => { nome += ' (Fenda)'; sobr[nome] = intro; add('Sobrevivente', nome, 'Estágio 2 - ' + n2, d2); add('Sobrevivente', nome, 'Estágio 4 - ' + n4, d4); };
  S('Atlético', 'Se ninguém alcança você, não há o que temer.', 'Pernas para que Te Quero', 'Você recebe +1,5m de deslocamento, ou +3m a partir do 4º estágio.', 'Fugindo para Viver', 'Fugindo, você recebe +2 em Acrobacia e Atletismo.');
  S('Compreensivo', 'Você mantém a calma, a sua e a dos outros.', 'Tá Tudo Bem', 'Você recebe +1d20 para acalmar pessoas e não precisa de treino em Diplomacia para isso.', 'Calma!', 'Uma vez por missão, grite com alguém para a pessoa voltar a si e recuperar 1d8 de Sanidade.');
  S('Desastrado', 'Tropeçar já faz parte da rotina.', 'Erros Acontecem', 'Cada falha em teste de Sanidade na missão dá 1 de RD mental.', 'Ops', 'Uma vez por cena, ao falhar num teste, tropece para passar. Você fica caído; se estiver num lugar alto, sofre a pior queda possível.');
  S('Destemido', 'Você tem medo, mas vai mesmo assim.', 'Mente Corajosa', 'Você recebe +3 de Sanidade, e +1 a cada novo estágio.', 'Coragem Inabalável', 'Você recebe 1 de RD mental e pode gastar 1 PE para receber +2 contra efeitos de medo.');
  S('Engraçadão', 'Você é o alívio cômico do grupo.', 'Bom de Papo', 'Falhando em Diplomacia ou Enganação, gaste 1 PE para rolar de novo.', 'Amenizador', 'Uma vez por cena, com uma ação de movimento e 1 PE, cada aliado recupera 1 de Sanidade.');
  S('Figura Religiosa', 'Sua fé já falava do paranormal.', 'Lendas Esquecidas', 'Você fica treinado em Religião. Se já for, com uma ação de interlúdio, identifique criatura, item amaldiçoado ou ritual com Religião +5.', 'Crenças de Proteção', 'Com uma ação completa e 2 PE, teste Religião (DT 20): aliados em alcance curto recebem +1 em resistência até o fim da cena, +1 a cada 10 pontos acima da DT.');
  S('Furtivo', 'O melhor jeito de sobreviver é não ser visto.', 'Presença Imperceptível', 'Uma vez por missão, gaste 3 PE para passar num teste de Furtividade que falhou.', 'Permanecer Escondido', 'Já furtivo, você recebe +2 em Furtividade.');
  S('Heroico', 'No desespero, você corre na direção de quem precisa.', 'Salvar Quem Amo', 'Se ficar insano, tudo o que você fizer nesse estado será para salvar seus aliados.', 'Reforço Protetivo', 'Você recebe proficiência com proteções leves. Se já tiver, com proteções pesadas.');
  S('Mal-Agourado', 'O Outro Lado já conhecia você.', 'Despertar Simplório', 'No suplemento, você aprende uma Manifestação Primária, regra que não está no site: combine com o mestre.', 'Sentidos Revelados', 'Você sente quando há criatura, item amaldiçoado, ritual ou habilidade paranormal em alcance médio.');
  S('Privilegiado', 'Nada nunca faltou, até agora.', 'Equipamento Patrocinado', 'Você recebe um item de categoria I a mais.', 'Ausência de Problemas', 'Na primeira falha de cada cena, gaste 1 PE para rolar de novo.');
  S('Sabido', 'Você conhece um pouco de tudo.', 'Especialização', 'Escolha uma perícia: um número de vezes por missão igual ao seu Intelecto, gaste 1 PE para rolar de novo um teste dela.', 'Saberes Somáticos', 'Num teste de perícia de Intelecto, gaste 2 PE para contar como treinado. Se virar especialista, você perde esta habilidade, mas Perito custa 1 PE a menos nessas perícias.');
  S('Salvador', 'Você cuida de quem se machuca.', 'Torniquete', 'Uma vez por cena, com uma ação de movimento, um aliado adjacente recupera 1d4 PV.', 'Recuperação Emergencial', 'Sofra –5 num teste para salvar alguém para fazê-lo com uma ação de movimento.');
  S('Sortudo', 'Você sempre escapa por um triz.', 'Confiando na Sorte', 'Você recebe +2 PE, e +1 no 4º estágio.', 'Sorte Salvadora', 'Falhando por até 2 num teste de resistência, gaste 1 PE para rolar de novo.');
  S('Traidor', 'Os outros são úteis enquanto durarem.', 'Oculto entre os Demais', 'No começo da sessão, gaste 1 PE para copiar a habilidade de 2º estágio de um aliado em alcance curto, até usar de novo.', 'Sacrifícios Necessários', 'Quando um aliado morrer, você recebe 1d4 PE.');

  // ===== PODERES DE CLASSE =====
  const P = (cl, L) => L.forEach(([n, d]) => add(cl, 'Poderes de ' + cl, n, d));
  P(C, [
    ['Aproveitando o Embalo', 'Com a vida em risco, ao receber uma ação a mais, gaste 5 PE para duplicá-la. Se tiver Surto de Adrenalina, ele passa a custar 2 PE. Pré-requisitos: NEX 30% e Iniciativa Aprimorada.'],
    ['Arma Amada', 'Com sua arma favorita, você recebe +2 no dano e +5 contra desarmar, quebrar e outros efeitos que separem vocês. Pré-requisitos: A Favorita e NEX 30%.'],
    ['Armadura de Pele', 'Quem ataca você desarmado ou com arma natural perde PV iguais ao seu Vigor. Pré-requisito: Vig 3.'],
    ['Corpo Escultural (Combatente)', 'Em Adestramento, Artes, Diplomacia, Enganação ou Intimidação, gaste 2 PE para usar Vigor. Uma vez por cena, pague uma habilidade com PV no lugar de PE. Pré-requisitos: For 3 e Vig 3.'],
    ['Duelo', 'Quem falha contra Cai Dentro sofre –1d20 para atacar os outros, mas recebe +2 contra você, e o mesmo vale para você em relação a ele. A DT de Cai Dentro aumenta em 2. Pré-requisitos: Cai Dentro e Pre 3.'],
    ['Espírito de Luta', 'No começo de cada cena com risco de vida, você recebe PV temporários iguais ao dobro da Força. Pré-requisito: For 2.'],
    ['Faíscas Cintilantes', 'Ao fazer dois disparos, erre de propósito para eles se chocarem: um ser no alcance da arma fica cego até o seu próximo turno. Você também recebe o bônus de flanquear contra quem já estiver flanqueado. Pré-requisitos: expert em Pontaria e Agi 5.'],
    ['Falha na Defesa', 'Uma vez por rodada, quando um aliado em alcance curto for atacado, gaste 2 PE para atacar o agressor como reação. Pré-requisito: expert em Reflexos.'],
    ['Gigante', 'Você conta como uma categoria de tamanho maior, menos no espaço que ocupa. Pré-requisitos: For 3 e Vig 3.'],
    ['Golpe de Raspão', 'Ao errar um ataque, você ainda causa dano igual à sua Força. Com 2 PE, causa metade do dano do ataque. Pré-requisito: Revidar.'],
    ['Golpe Imparável', 'Ao atacar, gaste PE para ignorar 5 de RD por PE, até o bônus máximo do seu Ataque Especial. Pré-requisito: NEX 30%.'],
    ['Grudar o Cano', 'Atirando num alvo adjacente, seu multiplicador de crítico aumenta em +1. Pré-requisito: veterano em Pontaria.'],
    ['Impulso Desesperado', 'Uma vez por rodada, quando um aliado for alvo de um efeito, gaste uma reação e 1 PE permanente para correr até ele (Atletismo contra a DT ou o teste do efeito). Passando, o efeito é anulado; falhando, você vira o alvo. O aliado é empurrado 1d6 x 1,5m e perde 3 PV a cada 1,5m. Com For 5, o caminho vira terreno difícil.'],
    ['Instinto de Luta', 'Você recebe +2 na Defesa. Ao sofrer um ataque ou efeito de toque, gaste 2 PE para o autor rolar 1d4: com 4, ele erra. Não funciona sob condição de paralisia. Pré-requisito: expert em Luta.'],
    ['Liderança Motivadora', 'No começo da cena, com uma ação de movimento, você e os aliados em alcance médio recebem PE temporários iguais à sua Presença. Pré-requisito: Estrategista.'],
    ['Lutador Marcial', 'Você recebe +2 em manobras. Com uma ação completa, imobilize quem está agarrando: vencendo a manobra, você fica imóvel e ele, paralisado. Uma vez por rodada, ele pode tentar escapar.'],
    ['Rajada de Disparos', 'Com uma arma de disparo, sofra –5 para fazer três ataques de uma vez, em um ou mais alvos. Pré-requisito: veterano em Pontaria.'],
    ['Revide Oportunista', 'Ao bloquear, gaste 2 PE para causar no agressor o tanto de dano que você evitou. Pré-requisito: veterano em Fortitude.'],
    ['Tanque Camuflado', 'Proteções pesadas não penalizam suas perícias. Sem elas, você recebe +3m de deslocamento e +2 em Acrobacia, Atletismo e Furtividade. Pré-requisito: proficiência com proteções pesadas.'],
    ['Velocidade Super-Humana', 'Você recebe +3m de deslocamento. Se tiver se movido fora de linha reta, o próximo alvo do turno fica desprevenido contra o seu ataque. Pré-requisito: Agi 5.'],
  ]);
  P(E, [
    ['Actually', 'Quando um aliado em alcance curto falhar numa perícia em que você é treinado, gaste 3 PE para ele rolar de novo com o seu Intelecto. Um NPC piora a atitude com você em um passo, só na primeira vez. Pré-requisito: treinado em 10 perícias.'],
    ['Amante da Pólvora', 'Depois de disparar uma arma de fogo, você recebe +2 em testes de resistência até o próximo turno. Pré-requisito: Mira de Elite.'],
    ['Análise', 'Com uma ação de movimento, analise um inimigo em alcance médio: com 2 PE, a Defesa dele cai 2 contra você; com 5 PE, você recebe +2 em testes contra ele até o fim da cena. Pré-requisito: treinado em Percepção.'],
    ['Argumentação Inteligente', 'Em Adestramento, Diplomacia, Enganação ou Intimidação, gaste 1 PE para usar Intelecto. Se você e o alvo forem treinados na mesma perícia de Intelecto, gaste 2 PE para usá-la no lugar das três últimas. Pré-requisito: Int 4.'],
    ['Arsenal Carregado', 'Você saca armas de disparo, armas de fogo e munições como ação livre, e munições ocupam metade do espaço.'],
    ['Bombardeiro', 'Seus explosivos têm +3m de raio, e quem estiver na metade de dentro da área sofre –1d20 para resistir. Pré-requisito: Perito em Explosivos.'],
    ['Bugigangas', 'Numa investigação, gaste uma ação e 2d6 de Sanidade para inventar algo: +5 no próximo teste de uma perícia na cena. Pré-requisito: Int 5.'],
    ['Cabeça Dura', 'Você usa Intelecto no lugar de Agilidade na Defesa, em Acrobacia e em Reflexos. Pré-requisitos: Int 3 e NEX 45%.'],
    ['Colcha de Retalhos', 'Com 0 PE, sacrifique 1 de Sanidade permanente para recuperar 2d4 PE.'],
    ['Conhecimento Acumulado', 'Gaste 1 PE para rolar de novo um teste de Atualidades, Artes, Ciências ou Sobrevivência (uma vez por teste).'],
    ['Discurso Agressivo', 'Quem recebe Discurso Motivador também tem +2 no dano para cada +1d20 recebido. Pré-requisito: Discurso Motivador.'],
    ['Errou?', 'Quando errar um ataque em você um inimigo que já perdeu um teste oposto ou teve uma habilidade anulada por você na cena, você recebe 1 PE temporário (cumulativo). Pré-requisito: veterano em Reflexos.'],
    ['Humilhação Desdenhosa', 'Quando um ser errar um ataque em você, gaste uma reação e 2 PE e teste Diplomacia, Enganação ou Intimidação contra a Vontade dele: vencendo, ele sofre –2 em testes até o seu próximo turno. Pré-requisito: Pre 3.'],
    ['Kaboom!!!', 'Ao usar um explosivo que cause dano, gaste PE até o seu Intelecto: +1 dado de dano por PE. Pré-requisito: Perito em Explosivos.'],
    ['Mandão', 'Com uma ação completa e 4 PE, dê uma ordem simples a um inimigo em alcance curto (Intimidação contra Vontade): vencendo, ele obedece. Pré-requisito: Pre 5.'],
    ['Mente Combativa', 'Num teste de ataque, gaste 1 PE para usar Intelecto. Pré-requisito: Int 4.'],
    ['Migué', 'Você testa qualquer perícia mesmo sem treino. Uma vez por sessão, Eclético não custa PE.'],
    ['Mira Teleguiada', 'Com uma ação completa e 2 PE, mire num alvo até o fim da cena. Atirar em outro dá –5, e mirar em outro encerra. Pré-requisitos: veterano em Pontaria e Balística Avançada ou Mira de Elite.'],
    ['Pensamento Estratégico', 'Você usa plano de ação com uma ação de movimento; com uma ação padrão, afeta os aliados em alcance médio. O bônus de iniciativa aumenta em +1 a cada 10 pontos acima da DT, e cada ponto a mais dá +1,5m no primeiro turno. Pré-requisitos: Int 4 e veterano em Tática.'],
    ['Perícia Avançada', 'Perito vale para mais uma perícia. Com NEX 60%, você pode escolher este poder de novo.'],
    ['Perito Medicinal', 'Suas curas usam um dado maior (d4 vira d6, d6 vira d8, d8 vira d10, d10 vira d12). Pré-requisitos: Paramédico e expert em Medicina.'],
    ['Sinais', 'Você recebe +2 em Intuição, para rastrear e contra efeitos que já viu o alvo usar em outro ser. Pré-requisito: veterano em Intuição e Percepção.'],
  ]);
  P(O, [
    ['Bênção Paranormal', 'Você recebe 2 rituais de 1º círculo do elemento da sua afinidade. Pré-requisito: afinidade com um elemento.'],
    ['Compartilhamento de Poder', 'Gaste 3 PE para mudar o alcance de um ritual de pessoal para toque; o alvo vira 1 pessoa voluntária. Pré-requisito: NEX 75%.'],
    ['Conjuração Corporal', 'Rituais resistidos com Fortitude ou Reflexos têm +2 na DT. Nos seus testes dessas perícias, gaste 2 PE para usar Presença. Pré-requisito: NEX 45%.'],
    ['Conjuração Metafísica', 'Você usa proteções leves e conjura normalmente com elas. Condição ruim não atrapalha sua conjuração.'],
    ['Conjuração Reforçada', 'Gaste 3 PE para somar o Intelecto à DT de um ritual. Depois, você fica alquebrado até o fim da cena e frustrado por 1d4 rodadas. Pré-requisito: Acelerar Ritual.'],
    ['Cubo Mágico', 'Ao usar um ritual sustentado, ponha PE num cubo (até o seu Intelecto): ele paga 1 por rodada para sustentá-lo e some com 0. Quem estiver adjacente pode recarregá-lo com uma ação de movimento. Pré-requisito: NEX 30%.'],
    ['Disparo Paranormal', 'Com uma mão livre, gaste uma ação padrão para disparar pelos dedos, usando Ocultismo no lugar de Pontaria: arma de disparo simples, 1d6 de dano balístico por círculo que conhece, crítico 20/x2.'],
    ['Disparo Elemental', 'O Disparo Paranormal causa 1d8 por círculo, do seu elemento. Com 2 PE, o alvo também fica: Sangue, sangrando; Conhecimento, alquebrado por 1d4 rodadas; Energia, em chamas; Morte, fraco por 1 rodada. Pré-requisitos: Disparo Paranormal e afinidade.'],
    ['Duplicação de Efeitos', 'Num ritual pessoal ou de toque, gaste +2 PE por aliado a mais em alcance curto (até o seu Vigor). Pré-requisitos: Compartilhamento de Poder e NEX 75%.'],
    ['Extensão do Corpo', 'Empunhando uma arma ou com soqueira, faça o Disparo Paranormal por ela: ele recebe os efeitos das maldições, modificações, rituais e propriedade especial da arma. Pré-requisito: Disparo Paranormal.'],
    ['Fio Elemental', 'Com uma ação de movimento e 2 PE, uma arma causa +1d6 de um elemento de maldição que ela tenha. Se depois usar Amaldiçoar Arma nela, todo o dano vira desse elemento. Pré-requisito: Lâmina Maldita.'],
    ['Fortalecido pelo Oculto', 'Com uma ação de interlúdio, teste Ocultismo (DT 30): +1 no limite de PE e na DT dos rituais; +1 no limite a cada 5 pontos acima e +1 na DT a cada 10. Pré-requisito: 2º círculo.'],
    ['Letrado no Oculto', 'Num teste de Investigação, Ocultismo ou Percepção, gaste 1 PE depois de ver o resultado para rolar +1d20. Rituais resistidos com Vontade têm +2 na DT. Pré-requisito: veterano em Ocultismo.'],
    ['Mimetismo', 'Quando um ser conjurar um ritual, gaste 2 PE e teste Ocultismo (DT do ritual): passando, você pode conjurá-lo até o fim do próximo turno. Pré-requisito: Int 4.'],
    ['Partilhar Sofrimento', 'Num ritual de um alvo só, gaste +2 PE para um segundo alvo e +1 PE por outro (até a sua Presença).'],
    ['Presente do Outro Lado', 'Some o dobro da Presença aos PV e o dobro do Vigor aos PE. Anote na ficha: o site não soma sozinho. Pré-requisito: Abraçar a Dor.'],
    ['Professor Ritualístico', 'Com duas ações de interlúdio, ensine um ritual de até 2º círculo do seu grimório. Aliados que gastarem uma ação ouvindo podem conjurá-lo até o próximo interlúdio. Pré-requisito: Grimório Ritualístico.'],
    ['Ocultismo Devastador', 'Escolha um ritual: ao conjurá-lo, gaste +2 PE e teste Ocultismo. O resultado vira a DT, e o dano aumenta em +1 dado a cada 10 pontos do teste. Pré-requisitos: Ritual Predileto (no mesmo ritual), expert em Ocultismo e Int 5.'],
  ]);

  // ===== PODERES GERAIS =====
  const G = (sub, L) => L.forEach(([n, d]) => add('Poderes Gerais', sub, n, d));
  G('Poderes Gerais', [
    ['Acrobata Veloz', 'Você se esquiva com Acrobacia, mesmo sem treino em Reflexos. Num teste de Reflexos, gaste 1 PE para usar Acrobacia ou Atletismo. Pré-requisitos: treinado em Acrobacia e Agi 2.'],
    ['Ataque Nada Especial', 'Ao atacar, gaste 1 PE para não rolar: o dado conta como 10, + Intelecto, +1 ou –1 por d20 extra que não venha de atributo. Só é crítico se passar da Defesa por 5 ou mais. Pré-requisito: Int 3.'],
    ['Bate, É Só Bater', 'Com uma ação de movimento e 2 PE, incentive um aliado em alcance curto: +2 em ataques no próximo turno dele. Pré-requisito: Pre 3.'],
    ['Bronco', 'Você recebe +2 no ataque contra quem está flanqueado ou sob condição de paralisia ou de sentidos. Pré-requisito: não ter Princípios.'],
    ['Cético', 'Sem poderes paranormais, rituais nem itens amaldiçoados, você recebe conforme o NEX. 15%: +2 na Defesa. 30%: +1 num atributo. 45%: +2 no dano. 50%: +2 em resistência e ataque. 60%: +5 na Defesa. 75%: +1 num atributo. 90%: +5 no dano. Bônus iguais não se somam. Usar ou receber algo paranormal tira tudo até a próxima missão.'],
    ['Cheio de Graça', 'Se sua piada quebrar a tensão, você e quem rir de verdade em alcance curto recebem +5 no próximo teste de Vontade da cena contra o alvo dela. Se ninguém rir, você fica frustrado até o fim da cena. Pré-requisito: Pre 3.'],
    ['Chuva de Canivetes', 'Com o Estilo Duplo ativo, na primeira rodada, gaste uma ação completa e 5 PE para quatro ataques, dois com cada arma. Pré-requisitos: Estilo Duplo e expert em Luta.'],
    ['Combate Grupal', 'Escolha um parceiro que também tenha este poder: em alcance curto um do outro, os dois recebem +2 em testes. Se ele morrer, você sofre 1d6 de dano mental por missão juntos e fica abalado e alquebrado até o fim da missão. Pré-requisito: NEX 30%.'],
    ['Concentração Inabalável', 'Ao conjurar, gaste +1 PE para receber +10 em testes de concentração. Você ignora condição ruim e tem +5 em condição terrível. Pré-requisito: veterano em Vontade.'],
    ['Confessionário Móvel', 'Em vantagem numérica, você recebe +2 em Intimidação (+5, se já tiver esse bônus por Interrogador) e pode usar Intimidação para interrogar e no lugar de Diplomacia. Pré-requisito: Interrogador.'],
    ['Parede de Escudos', 'Com uma ação de movimento, vire o escudo para um lado: quem estiver em linha atrás dele tem cobertura, e você fica lento. Com uma ação padrão, prenda-o no chão para dar o mesmo efeito.'],
    ['Corpo Exuberante', 'Suas DTs de Agilidade, Força e Vigor aumentam em 2. Pré-requisitos: Agi 2, For 2 e Vig 2.'],
    ['Desacreditado', 'Você recebe RD paranormal igual a 1 + Presença. Acaba junto com os bônus de Cético. Pré-requisitos: Cético e Pre 3.'],
    ['Desprezar os Covardes', 'Você recebe RD 5 quando está caído, flanqueado ou sob condição de paralisia ou de sentidos. Pré-requisito: Princípios.'],
    ['Disparada', 'Em investidas, você recebe +5 em vez de +1d20. Com 1 PE, ganha +4,5m de deslocamento até o fim da rodada. Pré-requisito: treinado em Atletismo.'],
    ['Disparo Silencioso', 'Agarrando um ser, atire através dele: não conta como ação hostil e atinge os dois, se superar as duas Defesas. Pré-requisito: Estilo Silencioso.'],
    ['Duro como Pedra', 'Com proteção pesada e escudo, gaste 2 PE ao ser atingido por um efeito para somar o bônus de Defesa do escudo à resistência. Pré-requisitos: NEX 60% e Estilo Escudeiro.'],
    ['Endividado', 'Uma vez por missão, gaste 5 Pontos de Prestígio para receber um item a mais da maior categoria da sua patente.'],
    ['Escapista Formidável', 'Você recebe +5 para escapar do que limite seus movimentos. Ao ser atingido por um efeito que cause dano, gaste uma reação e 2 PE para se jogar no chão e receber RD igual ao triplo da Agilidade contra ele.'],
    ['Espertalhão', 'Suas DTs de Intelecto e Presença aumentam em 2. Pré-requisitos: Int 3 e Pre 3.'],
    ['Fuga Grupal', 'Ao usar Escapista, gaste 3 PE para dar os mesmos bônus aos aliados em alcance médio. Você também recebe deslocamento de escalada igual ao seu e de natação igual à metade. Pré-requisito: Int 4.'],
    ['Fugitivo Resiliente', 'Numa perseguição, gaste seu turno e sofra uma falha para receber +6m de deslocamento, +5 em Acrobacia e Atletismo e ignorar terreno difícil até o fim da cena, ou até fazer algo que não ajude a fugir. Pré-requisito: Int 3.'],
    ['Ladrão Silencioso', 'Você recebe +2 em Crime. Uma vez por rodada, com uma ação de movimento e 1 PE, furte e esconda um item, fazendo os testes. Pré-requisito: treinado em Crime.'],
    ['Lança Giratória', 'Com o Estilo Lanceiro ativo, gaste uma ação padrão preparando um ataque para receber +5 na Defesa contra o alvo até atacar. Um contra-ataque que o acerte é um crítico. Pré-requisito: Estilo Lanceiro.'],
    ['Levantar Escudos', 'Com o Estilo Escudeiro ativo, gaste uma ação de movimento: até o fim da rodada, a RD do bloqueio dobra, e quem está atrás de você tem os benefícios de Parede de Escudos. Pré-requisito: Estilo Escudeiro.'],
    ['Manipulação Venenosa', 'Aplique até dois venenos na mesma arma com uma ação de movimento. A DT deles aumenta em 2, ou em 5 se usar uma ação padrão para aplicar um só. Pré-requisito: Profissão (Químico).'],
    ['Mente Acima do Corpo', 'Intelecto conta no lugar de qualquer atributo exigido em pré-requisitos. Pré-requisito: Int 3.'],
    ['Monólogo', 'Nada interrompe suas habilidades de fala, Diplomacia, Enganação ou Intimidação. Falando com vários alvos, você recebe +2 nas três. Pré-requisito: Pre 3.'],
    ['Mudança de Trajetória', 'Com o Estilo Dançante ativo, ao ser atingido, gaste 3 PE e faça um ataque contra o resultado: vencendo, o golpe erra, e você contra-ataca. Por 10 ou mais, pode redirecioná-lo a um ser no alcance da arma. Pré-requisito: Estilo Dançante.'],
    ['O Valor do Saber', 'Falhando numa perícia de Intelecto, sacrifique 1 PE permanente para passar.'],
    ['Presença Aterradora', 'Num teste de Intimidação, gaste 2 PE para afetar os seres que escolher no alcance. Pré-requisitos: treinado em Intimidação e Pre 3.'],
    ['Princípios', 'Defina um código moral. Enquanto o cumprir, você recebe +2 em Vontade e RD mental (o suplemento não dá o valor: combine com o mestre). Quebrá-lo tira os benefícios até o fim da missão.'],
    ['Queda de Gigantes', 'Contra um ser Grande ou maior, com uma ação completa e 2 PE, seu ataque o derruba e causa +1d6 por categoria acima de Médio. Pré-requisito: For 3.'],
    ['Segurar o Gatinho', 'Uma vez por sessão, faça carinho num animal que aceite para recuperar 1d6 de Sanidade.'],
    ['Táticas de Combate', 'Com uma ação de movimento e 2 PE, teste Tática (DT 20): aliados que seguirem o plano causam +1 de dano na cena, +1 a cada 5 pontos acima da DT. Pré-requisito: veterano em Tática.'],
  ]);
  G('Estilos de Combate', [
    ['Sobre os estilos de combate', 'Assumir um estilo gasta uma ação de movimento e 2 PE, e dá para manter dois, se não forem opostos. Além de escolhê-los como poder, você pode trocar dois graus de treinamento por um estilo.'],
    ['Estilo de Arremesso', 'Com armas de arremesso, escolha Agilidade ou Força para o ataque e para o dano. Ao sacar uma, saque duas.'],
    ['Estilo de Artilharia', 'O alcance das suas armas de disparo e de fogo aumenta um passo (extremo vira 150m). O alvo a mais de 30m fica vulnerável ao seu tiro; a mais de 75m, desprevenido.'],
    ['Estilo Cavalaria de Distância', 'Montado, você pode se mover 3m a cada disparo, até o seu deslocamento.'],
    ['Estilo de Descarga', 'Com arma de disparo ou de fogo, gaste uma ação completa para atacar com 2 disparos.'],
    ['Estilo de Precisão', 'Ao mirar, você recebe até o fim da rodada +1 na margem de ameaça e +1 dado de dano.'],
    ['Estilo Bruto', 'Com arma de duas mãos, some Vigor e Força ao dano. Cada crítico pode empurrar o alvo 1,5m.'],
    ['Estilo Cavalaria de Investida', 'Investindo montado, seu multiplicador de crítico aumenta em +1, e a penalidade na Defesa cai para –2.'],
    ['Estilo Desarmado', 'Seus ataques desarmados contam para efeitos de armas ou objetos, mas cada acerto custa PV iguais ao Vigor do alvo.'],
    ['Estilo Esgrimista', 'Só com uma arma leve ou ágil, use Luta para se esquivar. Você tem +2 na margem de ameaça contra quem errou você na última rodada por causa da esquiva.'],
    ['Estilo Lanceiro', 'Armas de haste têm +1,5m de alcance. Uma vez por rodada, quando um inimigo entrar no alcance, gaste 1 PE para atacá-lo.'],
    ['Estilo Dançante', 'Cada contra-ataque certeiro dá +1 na Defesa no combate (até a Agilidade) e soma a Força do alvo ao dano.'],
    ['Estilo Duplo', 'Com uma arma em cada mão, você tem os efeitos de Combater com Duas Armas. Se já tiver o poder, usa duas armas de uma mão sem penalidade.'],
    ['Estilo Escudeiro', 'Com um escudo, você recebe RD balística, de corte, impacto e perfuração igual ao bônus de Defesa dele.'],
    ['Estilo Meia-Distância', 'Com chicote, corrente ou parecidos, uma vez por rodada, gaste 1 PE para agarrar ou desarmar com a arma.'],
    ['Estilo Silencioso', 'O primeiro ataque da rodada não conta como ação hostil e causa +1d6 em alvo desprevenido, vulnerável ou flanqueado.'],
  ]);
  G('Estilos Complexos', [
    ['Sobre os estilos complexos', 'Juntam dois ou três estilos. Exigem todos eles e ser expert em Luta e/ou Pontaria. Ativar gasta uma ação de movimento e 5 PE, e nenhum outro estilo pode ficar ativo. Poderes que pedem um dos estilos de base também funcionam. Não dá para comprá-los com graus de treinamento.'],
    ['Artista da Lâmina', 'Com uma arma de duas mãos numa só mão, troque a empunhadura como ação livre; depois de atacar, ela conta como arma de uma mão até o fim da rodada. Você se esquiva e contra-ataca ao mesmo tempo, usa Luta para se esquivar e soma Agilidade e Vigor ao dano. Cada acerto empurra 1,5m e dá +1 na margem de ameaça e na Defesa até o próximo turno. Pré-requisitos: estilos Bruto, Dançante e Esgrimista.'],
    ['Assassino (estilo)', 'Você tem os benefícios do Estilo Duplo. Contra alvo desprevenido, indefeso, vulnerável ou flanqueado, causa +2d6; role os dois ataques antes do dano e, se ambos acertarem, ele fica vulnerável ao dano deles. Pré-requisitos: estilos Duplo e Silencioso.'],
    ['Atirador de Lanças', 'Você tem os benefícios de Arremesso com lanças, com o dobro do alcance (curto, se não tiver). Um crítico empurra 1,5m e deixa o alvo imóvel (Força DT 15 e uma ação de movimento para sair; não afeta Enormes ou maiores). Pré-requisitos: estilos de Arremesso e Lanceiro.'],
    ['Cavaleiro de Justa', 'Com arma de haste, você tem os dois estilos e usa Adestramento ou Pilotagem no lugar de Reflexos. Um crítico em investida pode atingir também quem está atrás do alvo; se os dois forem críticos, você os leva junto até o fim do movimento. Pré-requisitos: estilos Cavalaria de Investida e Lanceiro.'],
    ['Concussivo', 'Com escudo e sem arma, você tem os dois estilos e ataca com o escudo como ataque desarmado, sem perder PV e com +1 dado de dano. Num crítico com ele, gaste 2 PE para outro ataque desarmado, sem o escudo. Pré-requisitos: estilos Desarmado e Escudeiro.'],
    ['Deslumbrante', 'Você tem os dois estilos e +1 no ataque por manobra seguida bem-sucedida (até a Agilidade). Pode agarrar um objeto com a arma para empunhá-lo ou lançá-lo, com Pontaria e +2d6 de impacto. Pré-requisitos: estilos Dançante e Meia-Distância.'],
    ['Disparador', 'Com arma de disparo ou de fogo, o alcance dobra, e você mira como ação livre uma vez por rodada. Ataques em quem está na mira são críticos; cada acerto dá +1 em ataque e dano contra ele na cena e deixa você se mover 3m. Pré-requisitos: estilos de Artilharia, Cavalaria de Distância e Precisão.'],
    ['Guerreiro Armadurado', 'Com arma versátil, escudo e proteção pesada, você recebe +5 no ataque, –3m de deslocamento, o dobro da RD do Estilo Escudeiro e o Vigor na Defesa e no dano, e pode se esquivar com Fortitude. Um crítico pode deixar o alvo fraco ou vulnerável até o próximo turno. Pré-requisitos: estilos Bruto, Escudeiro e Esgrimista.'],
    ['Incessante', 'Você tem os benefícios de Arremesso. Quando um inimigo gastar uma ação padrão, completa ou de movimento, gaste uma reação e 2 PE (+1 por uso na cena) para atacá-lo com arma de arremesso, até a sua Agilidade por rodada. Pré-requisitos: estilos de Arremesso e Descarga.'],
    ['Proximal', 'Você tem os dois estilos. Ao acertar com a arma de meia-distância um alvo com menos Força que você, mova-o 3m. Depois de mover um alvo, seu próximo ataque desarmado nele causa +2 dados. Pré-requisitos: estilos Desarmado e Meia-Distância.'],
    ['Saraiveiro', 'Você tem os dois estilos. Com uma ação completa, dispare num cone de 9m ou num círculo de 3m de raio, com um só teste contra todos; quem não for atingido sofre metade. Pré-requisitos: estilos Cavalaria de Distância e de Descarga.'],
    ['Sniper', 'Furtivo e com arma de fogo, você fica imóvel e recebe +2 em ataque e dano, +1 na margem de ameaça e no multiplicador e o dobro do alcance; um 20 natural ignora RD. Mire de novo no mesmo alvo para somar +1 a esses bônus no próximo ataque (até a Agilidade). Pré-requisitos: estilos de Artilharia, Precisão e Silencioso.'],
    ['Terebrante', 'Montado, você não precisa das mãos para conduzir. Com duas armas, tem os dois estilos, e a investida atinge todos adjacentes ao caminho: um ataque para a direita e um para a esquerda. Quem estiver na frente, no fim, sofre os dois. Pré-requisitos: estilos Cavalaria de Investida e Duplo.'],
  ]);
  G('Poderes Evolutivos', [
    ['Audacioso', 'Com o Estilo Esgrimista ativo, você está sempre vulnerável, mas tem +1 no multiplicador de crítico contra quem errou você por esquiva desde o último turno. Ao se esquivar, ignore penalidades de condições na Defesa. Pré-requisito: Estilo Esgrimista.'],
    ['Carregamento Leve', 'Armas de arremesso ocupam metade do espaço, e as idênticas têm 1 categoria a menos. Pré-requisito: Estilo de Arremesso.'],
    ['Corpo e Arma', 'Com o Estilo Desarmado ativo, seus ataques desarmados podem contar como arma de uma ou de duas mãos. Críticos com eles ignoram RD igual ao seu Vigor. Pré-requisito: Estilo Desarmado.'],
    ['Disparos Sequenciais', 'Os 2 disparos do Estilo de Descarga gastam uma ação padrão, e cada acerto dá +1 no dano contra o alvo até o próximo turno. Pré-requisito: Estilo de Descarga.'],
    ['Finalização Brutal', 'Com o Estilo Bruto ativo, você recebe +1d20 no ataque e +1 na margem de ameaça contra machucados. Pré-requisito: Golpes Destruidores.'],
    ['Finta Efetiva', 'Você finta com uma ação de movimento. Uma vez por investigação, finte um alvo para ganhar 1 rodada de urgência. Pré-requisito: Mentiroso Nato.'],
    ['Golpes Destruidores', 'Com o Estilo Bruto ativo, role de novo todo 1 ou 2 nos dados de dano, até não sobrar nenhum. Pré-requisito: Estilo Bruto.'],
    ['Golpes Planejados', 'Com o Estilo Esgrimista ativo, some o Intelecto ao dano, e cada crítico seguido no mesmo alvo dá +1 na margem de ameaça contra ele (até o Intelecto). Pré-requisitos: Audacioso e Estilo Esgrimista.'],
    ['Influência Transcendental', 'Seu animal de Pai de Pet passa a ter as capacidades de um pet paranormal da espécie. Pré-requisito: Pai de Pet.'],
    ['Manipular Inimigo', 'Agarrando com uma arma do Estilo Meia-Distância, derrube o alvo como ação livre. Seus ataques com ela sofrem –5, mas ele também sofre metade do dano que causar e 1d8 de impacto a cada 3m que você o arrastar. Pré-requisitos: Estilo Meia-Distância e For 3.'],
    ['Montaria Combativa', 'Com um estilo de cavalaria ativo, você recebe +2 na Defesa e os PV da montaria como PV temporários. Se ficar morrendo, os dois ficam, e cada um precisa ser salvo. Pré-requisito: um dos estilos de cavalaria.'],
    ['Pegando Velocidade', 'Com o Estilo de Artilharia ativo, você causa +1 de dano a cada 15m de distância. Pré-requisito: Estilo de Artilharia.'],
    ['Primor Humano', 'Os bônus de Corpo Exuberante e Espertalhão viram +3, e você recebe +1 num atributo. Pré-requisitos: Corpo Exuberante e Espertalhão.'],
    ['Projétil Imparável', 'Com o Estilo de Precisão ativo, quem está na sua mira fica vulnerável ao próximo ataque quando você acerta e não pode reagir ao seu primeiro tiro na cena. Pré-requisito: Estilo de Precisão.'],
    ['Vai Logo!', 'Em Bate, É Só Bater, gaste +2 PE para afetar todos os aliados no alcance, ou um só com +5. Pré-requisito: Bate, É Só Bater.'],
  ]);
  G('Trilha Geral: Inspirado', [
    ['Sobre a trilha Inspirado', 'Serve para qualquer classe, no lugar da trilha normal. Em NEX 10%, você recebe a inspiração da sua classe; em 40% e 65%, as outras duas, na ordem que quiser; em 99%, a Plena. Usar uma inspiração é ação livre (ou reação), até 2 vezes por rodada cada. Duas ao mesmo tempo podem virar uma Inspiração Avançada, uma vez por rodada cada, pagando só o custo dela. Você testa sempre por último.'],
    ['Inspiração Combativa', 'Quando um ser em alcance curto sofrer dano, gaste 2 PE: até o fim do turno, todo dano daquele tipo nele aumenta em +2.'],
    ['Inspiração Especial', 'Falhando num teste, gaste 2 PE para usar o resultado de um aliado em alcance curto que tenha testado a mesma perícia desde o seu último turno.'],
    ['Inspiração Oculta', 'Ao sofrer dano mental, se outro ser já sofreu na rodada, gaste 1 PE para recuperar 1d6 de Sanidade.'],
    ['Inspiração Plena (NEX 99%)', 'Com 2 PE, passe uma inspiração sua para um aliado em alcance médio ou aumente os alvos dela para 2. Também libera a Musa Inspiradora: gaste 1d8 de Sanidade e 1d8 de PE permanentes para usar, por 1d3 rodadas, cada inspiração uma vez por rodada sem PE.'],
    ['Inspirações Avançadas', '<b>Astuta</b> (Oculta e Combativa): quando um aliado em alcance curto falhar, 1 PE para +2 no mesmo tipo de teste até o fim da rodada.<br><b>Audaciosa</b> (Combativa e Especial): ao ar livre, 2 PE para +4,5m e ignorar terreno difícil na rodada, ou +5 em Atletismo para fugir numa perseguição.<br><b>Determinada</b> (Especial e Combativa): 2 PE para somar a Presença contra um efeito mental.<br><b>Mística</b> (Oculta e Especial): 3 PE para usar até o fim da rodada um ritual de 1º círculo que não conhece.<br><b>Seleta</b> (Especial e Oculta): 1 PE para poupar um aliado do seu efeito em área.<br><b>Sombria</b> (Combativa e Oculta): 1 PE para reduzir em 10% o dano de um inimigo em alcance médio.'],
  ]);
})();

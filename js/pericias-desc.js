// Descrições das perícias (reescritas com palavras próprias a partir das regras)
// Formato: { t: intro, u: [[termo, texto], ...] }  (u é opcional)
const PERICIA_DESC = {
  acrobacia: { t: 'Você é ágil e equilibrado, bom em manobras que exigem flexibilidade e coordenação.', u: [
    ['Equilíbrio', 'Para andar por uma superfície estreita ou escorregadia, faça um teste (DT definida pela situação). Se falhar, você cai ou fica parado naquele ponto.'],
    ['Escapar', 'Gaste uma ação padrão para tentar se soltar de amarras ou de uma criatura que te agarrou, com um teste oposto contra quem te prende.'],
    ['Reduzir Queda', 'Ao cair, você pode fazer um teste (DT 20) para reduzir em 3m a altura considerada para o dano, +3m a cada 10 pontos acima da DT.'],
  ] },
  adestramento: { t: 'Você sabe lidar com animais: acalmar, treinar e dar ordens. Uma montaria ou animal treinado obedece melhor conforme o seu resultado. Também serve para interagir com criaturas de inteligência animal durante uma cena.' },
  artes: { t: 'Você tem talento artístico (música, pintura, atuação, dança etc.). Serve para se apresentar e ganhar dinheiro ou prestígio, para criar uma obra, e para fingir que sabe fazer algo artístico. A DT depende da dificuldade da apresentação.' },
  atletismo: { t: 'Cobre esforço físico bruto: correr, escalar, nadar, saltar e forçar.', u: [
    ['Escalar', 'Subir superfícies difíceis custa deslocamento e pode exigir um teste por trecho, conforme a parede.'],
    ['Natação', 'Nadar exige teste em águas agitadas; em situações calmas é automático.'],
    ['Salto', 'A distância que você pula depende do resultado; em geral, um bom teste dobra o alcance normal do salto.'],
  ] },
  atualidades: { t: 'Seu conhecimento geral sobre o mundo atual: política, economia, celebridades, geografia, história recente e cultura popular. Use para lembrar de um fato relevante ou reconhecer algo famoso. A DT depende de quão obscura é a informação.' },
  ciencias: { t: 'Conhecimento acadêmico das ciências (biologia, química, física etc.). Serve para identificar substâncias, analisar evidências, entender fenômenos naturais e responder questões técnicas. Só pode ser usada treinada. A DT varia com a complexidade.' },
  crime: { t: 'Você sabe exercer atividades ilícitas.', u: [
    ['Arrombar', 'Abrir uma fechadura trancada: DT 20 para fechaduras comuns (porta de apartamento), 25 para reforçadas (loja) e 30 para avançadas (cofre de banco). Gasta uma ação completa.'],
    ['Furto (DT 20)', 'Pegar um objeto de outra pessoa (ou plantar algo nela). Gaste uma ação padrão e teste Crime. A vítima tem direito a um teste de Percepção (DT igual ao seu resultado) para perceber a tentativa, mesmo que você tenha sucesso.'],
    ['Ocultar', 'Esconder um objeto em você mesmo: ação padrão e teste de Crime oposto pela Percepção de quem possa te ver. Se te revistarem, quem procura ganha +10 na Percepção.'],
    ['Sabotar (Veterano)', 'Desabilitar um dispositivo. Ação simples (desativar um alarme): DT 20. Ação complexa (sabotar uma arma para explodir): DT 30. Se falhar por 5 ou mais, algo dá errado sem você perceber.'],
  ] },
  diplomacia: { t: 'Convencer os outros pela conversa, negociação e simpatia — sem mentir nem ameaçar. Use para melhorar a atitude de alguém, pedir um favor, barganhar preços ou acalmar um conflito. É um teste, muitas vezes oposto pela Vontade do alvo.' },
  enganacao: { t: 'Mentir, blefar e disfarçar intenções de forma convincente.', u: [
    ['Mentir', 'Teste oposto pela Intuição do alvo para fazê-lo acreditar em algo falso. Mentiras muito absurdas dão penalidade.'],
    ['Fintar', 'Em combate, gaste uma ação padrão e teste Enganação contra os Reflexos do oponente; se passar, ele fica desprevenido contra o seu próximo ataque até o fim do seu turno.'],
    ['Disfarce', 'Criar uma identidade falsa ou se passar por outra pessoa, oposto pela Percepção de quem observa.'],
  ] },
  fortitude: { t: 'Sua resistência física e saúde. É usada em testes para aguentar veneno, doença, cansaço, fome, sufocamento e outros efeitos que castigam o corpo. Normalmente é um teste de resistência pedido pelo mestre contra uma DT.' },
  furtividade: { t: 'Mover-se sem ser visto nem ouvido, e se esconder.', u: [
    ['Esconder-se', 'Enquanto tem cobertura ou está na escuridão, teste Furtividade oposto pela Percepção de quem procura por você.'],
    ['Furtivo', 'Se ninguém sabe onde você está, seu primeiro ataque pega o alvo desprevenido. Depois de agir, você costuma revelar sua posição.'],
  ] },
  iniciativa: { t: 'Mede o quão rápido você reage no começo de um combate. No início da cena, todos testam Iniciativa e agem na ordem do maior para o menor resultado. Quem tem bônus alto age antes.' },
  intimidacao: { t: 'Dobrar a vontade dos outros por medo, pressão ou ameaça. Gaste uma ação e teste Intimidação oposto pela Vontade do alvo; se passar, ele fica abalado (ou coopera por medo) por um tempo. Também serve para interrogar e forçar informações.' },
  intuicao: { t: 'Seu instinto e percepção social. Serve para sentir quando alguém está mentindo (oposto pela Enganação), avaliar o humor ou as intenções de uma pessoa, ter um palpite sobre uma situação perigosa e perceber que algo está errado.' },
  investigacao: { t: 'Procurar pistas e deduzir o que aconteceu. Use para vasculhar uma cena de crime, encontrar objetos escondidos, analisar evidências e ligar os pontos de um mistério. A DT depende de quão escondida ou sutil é a pista. Buscar com calma dá mais chances.' },
  luta: { t: 'Sua capacidade de brigar corpo a corpo, com as mãos ou armas brancas. É o teste de ataque dos golpes de perto, contra a Defesa do alvo. O dano usa normalmente a Força. Um bom resultado pode confirmar acerto crítico.' },
  medicina: { t: 'Cuidar de ferimentos e tratar a saúde.', u: [
    ['Primeiros Socorros', 'Ação completa para estabilizar quem está morrendo (DT 20) ou tratar uma condição como sangramento.'],
    ['Diagnóstico', 'Identificar uma doença, veneno ou a causa de um ferimento.'],
    ['Tratamento', 'Com tempo e recursos, ajudar na recuperação de PV ou aliviar condições. Fora de combate, um bom teste acelera a cura.'],
  ] },
  ocultismo: { t: 'Conhecimento sobre o paranormal: entidades, rituais, símbolos, lendas e os quatro elementos (Sangue, Morte, Conhecimento, Energia). Serve para identificar criaturas e rituais, entender fenômenos do Outro Lado e pesquisar o sobrenatural. Só treinada.' },
  percepcao: { t: 'Notar o que está ao seu redor: ver, ouvir e cheirar. É um dos testes mais usados — para perceber inimigos escondidos, ouvir um som suspeito, achar uma armadilha óbvia ou reparar em um detalhe fora do lugar. Muitas vezes é oposto pela Furtividade de quem se esconde.' },
  pilotagem: { t: 'Você sabe operar veículos terrestres e aquáticos, como motos, carros e lanchas. Pilotar gasta uma ação de movimento por turno. Situações comuns (dirigir numa estrada, velejar em clima tranquilo) não exigem teste. Situações ruins (estrada de chão, sem luz, chuva) pedem teste contra DT 15; situações terríveis (terreno acidentado, tempestade), contra DT 25. Com treinamento veterano, você pilota veículos aéreos, como aviões e helicópteros.' },
  pontaria: { t: 'Sua capacidade de acertar à distância, com armas de fogo, arcos ou objetos arremessados. É o teste de ataque dos disparos, contra a Defesa do alvo. Cobertura e distância podem dar penalidade. Um bom resultado pode confirmar acerto crítico.' },
  profissao: { t: 'Representa um ofício ou carreira que você exerce (advogado, mecânico, jornalista, cozinheiro etc.). Serve para ganhar a vida, saber coisas específicas da sua área e realizar tarefas ligadas a ela. Escolha a profissão ao treinar a perícia. Só treinada.' },
  reflexos: { t: 'Reagir depressa a um perigo repentino. É o teste de resistência para desviar de explosões, armadilhas, quedas e ataques em área — em geral, passar reduz ou anula o dano. Quanto maior o bônus, mais fácil escapar no susto.' },
  religiao: { t: 'Conhecimento sobre religiões, fés, cultos, mitologias e tradições espirituais do mundo. Serve para reconhecer símbolos e rituais religiosos, lidar com membros de uma fé e lembrar de lendas e crenças. Não se confunde com Ocultismo, que trata do paranormal real. Só treinada.', u: [
    ['Resguardar Espírito (treinado, DT 20)', 'Com uma ação completa, você faz um breve rito de proteção (reza, oferenda, mantra) para você ou uma pessoa adjacente. Se passar, o alvo recebe +2 em testes de Vontade até o fim da cena. Se falhar, não pode tentar de novo na mesma pessoa nessa cena. O bônus vem da motivação da fé, sem nada de paranormal. (Arquivos Secretos 07)'],
  ] },
  sobrevivencia: { t: 'Virar-se em ambientes selvagens e hostis. Serve para rastrear pegadas, se orientar, achar comida e água, prever o clima, montar acampamento e evitar os perigos naturais de um lugar. A DT depende da aspereza do ambiente.' },
  tatica: { t: 'Seu preparo para o combate pensado e coordenado. Serve para planejar abordagens, reconhecer a melhor posição numa luta, lembrar de treinamentos militares e, em algumas trilhas, dar vantagens aos aliados. Só treinada.', u: [
    ['Analisar Perigo (treinado, DT 15)', 'Com uma ação de movimento, você avalia a melhor forma de lidar com um perigo específico, como achar explosivos perto de uma criatura ou um caminho seguro no meio de um tiroteio. Até o fim do seu próximo turno, recebe +2 em testes e na Defesa, +1 para cada 5 pontos acima da DT. Só uma vez por cena. (Arquivos Secretos 09)'],
  ] },
  tecnologia: { t: 'Lidar com computadores, eletrônicos e sistemas. Serve para operar e consertar aparelhos, programar, e invadir sistemas (hackear). Invasões pedem teste contra a segurança do alvo, e falhar pode disparar alarmes. Só treinada.' },
  vontade: { t: 'Sua força mental e equilíbrio emocional. É o teste de resistência contra medo, controle mental, ilusões e muitos efeitos paranormais que atacam a mente. Também costuma resistir a Intimidação e a presenças perturbadoras. Um bom bônus protege sua sanidade.' },
};
function descPericia(id) { return PERICIA_DESC[id] || null; }

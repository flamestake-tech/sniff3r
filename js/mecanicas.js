// ===== Mecânicas Úteis (regras reescritas com palavras próprias) =====
const Mecanicas = {
  _aba: 'Básicas',
  pagina(root) {
    root.innerHTML = `<div class="wrap mec" style="max-width:900px">
      <h2 class="mec-h1">Mecânicas Úteis</h2>
      <p class="mec-sub">Um resumo rápido das regras de Ordem Paranormal RPG, com palavras próprias, para consultar durante o jogo.</p>
      <div class="mec-host"></div></div>`;
    this.montar($('.mec-host', root));
    window.scrollTo(0, 0);
  },
  modal() {
    const corpo = document.createElement('div'); corpo.className = 'mec mec-modal';
    this.montar(corpo);
    UI.modal({ titulo: 'Mecânicas Úteis', corpo, classe: 'grande' });
  },
  montar(host) {
    const abas = ['Básicas', 'Elementos', 'Interlúdio', 'Patentes', 'Doenças e Venenos', 'Regras Opcionais', 'Veículos', 'Criar Ameaças', 'Hexatombe'];
    host.innerHTML = `<div class="tabs grandes mec-tabs"></div><div class="mec-corpo"></div>`;
    const tabs = () => {
      const t = $('.mec-tabs', host);
      t.innerHTML = abas.map(a => `<button class="${a === this._aba ? 'on' : ''}">${a}</button>`).join('');
      $$('button', t).forEach(b => b.onclick = () => { this._aba = b.textContent; tabs(); corpo(); });
    };
    const corpo = () => {
      const c = $('.mec-corpo', host);
      c.innerHTML = this._aba === 'Básicas' ? this.basicas()
        : this._aba === 'Elementos' ? this.elementos()
        : this._aba === 'Interlúdio' ? this.interludio()
        : this._aba === 'Doenças e Venenos' ? this.doencas()
        : this._aba === 'Regras Opcionais' ? this.opcionais()
        : this._aba === 'Hexatombe' ? this.hexatombe()
        : this._aba === 'Veículos' ? this.veiculos()
        : this._aba === 'Criar Ameaças' ? this.criarAmeacas()
        : this.patentes();
      c.scrollTop = 0;
    };
    tabs(); corpo();
  },

  bloco(titulo, html) { return `<div class="mec-bloco"><h3>${titulo}</h3>${html}</div>`; },

  // Arquivos Secretos 06 (as Indústrias Panacea)
  doencas() {
    const D = [
      ['Crise Alérgica', 'Fortitude DT 20', 'O sistema imunológico reage com exagero a algo de fora do corpo.', ['–2 em testes, com sintomas leves.', '–5 em testes, com sintomas intensos.', '–5 em testes e fica <b>enjoado</b>.', '–5 em testes e fica <b>enjoado</b> e <b>asfixiado</b>.']],
      ['Crise Hipertensiva', 'Vontade DT 20', 'Vem de ataques de pânico, sustos extremos ou ansiedade grave.', ['Fica <b>trêmulo</b> (–1d20 em testes de Força e Vigor por 3 rodadas).', 'Fica <b>trêmulo</b> e <b>abalado</b>.', 'Fica <b>trêmulo</b>, <b>abalado</b> e <b>enjoado</b>.', 'Sofre um infarto e <b>morre</b>.']],
      ['Crise Hipocondríaca', 'o livro não informa a DT', 'Um pavor paralisante de ter pegado uma doença perigosa.', ['Fica <b>abalado</b>.', 'Fica <b>abalado</b> e <b>confuso</b>.', 'Toma todos os medicamentos do grupo sem receber nenhum efeito positivo, perde <b>2d12 PV</b> e fica <b>abalado</b> e <b>confuso</b>.', '<b>Morre</b> intoxicado pela mistura de remédios.']],
      ['Infecção Cerebral', 'Fortitude DT 20', 'Microrganismos atacam as membranas do cérebro.', ['Fica <b>frustrado</b>.', 'Fica <b>esmorecido</b>.', 'Fica <b>esmorecido</b>, o Intelecto cai para 0 e não consegue mais se comunicar nem raciocinar.', 'Sofre <b>morte</b> cerebral.']],
      ['Infecção Generalizada', 'Fortitude DT 20', 'Microrganismos atacam vários órgãos ao mesmo tempo.', ['Fica <b>fatigado</b>.', 'Fica <b>exausto</b>.', 'Fica <b>exausto</b> e <b>inconsciente</b>.', 'Os órgãos infectados falham e o personagem <b>morre</b>.']],
    ];
    const linhas = VENENOS.map(v => `<tr><td><b>${esc(v.nome)}</b></td><td>${esc(v.tipoVeneno)}</td><td>${v.dtVeneno}</td><td>${v.desc}</td></tr>`).join('');
    return `<div class="mec-destaque">Conteúdo do Arquivos Secretos 06 (as Indústrias Panacea).</div>
    ${D.map(([n, dt, d, e]) => this.bloco(n, `<p>${d} <b>Teste:</b> ${dt}.</p><table class="mec-tab"><tr><th>Estágio</th><th>Efeito</th></tr>${['I', 'II', 'III', 'IV ou superior'].map((x, i) => `<tr><td>${x}</td><td>${e[i]}</td></tr>`).join('')}</table>`)).join('')}
    ${this.bloco('Venenos', `<p>Também dá para colocar no inventário: na ficha, Inventário → Adicionar → Arquivos Secretos 06 → Venenos.</p><div style="overflow-x:auto"><table class="mec-tabela"><thead><tr><th>Veneno</th><th>Tipo</th><th>DT</th><th>Efeito</th></tr></thead><tbody>${linhas}</tbody></table></div>`)}`;
  },

  // Arquivos Secretos 02 (Hexatombe)
  hexatombe() {
    return `<div class="mec-destaque">Resumo do ritual do Arquivos Secretos 02, para o mestre que quiser levar um Hexatombe para a mesa.</div>
    ${this.bloco('O que é', `
      <p>Um ritual cruel de <b>6 dias</b>, perto de uma Lua de Sangue, com <b>6 equipes de 6 pessoas</b>. Cada equipe tem um <b>sacrifício</b>, marcado por um estigma da <b>Coroa de Espinhos</b>, e os outros cinco ficam ligados a ele. A cada noite, um sacrifício tem de morrer. No fim, os 6 que restarem podem pedir um desejo.</p>
      <p>Para entrar, a equipe faz um <b>tributo</b>, um ato grandioso e terrível que abre o portal até a arena. Quem atravessa não volta.</p>`)}
    ${this.bloco('Regras do ritual', `
      <ul class="mec-lista">
        <li>Um sacrifício morre por noite; a sexta noite é a da Lua de Sangue. Se numa noite ninguém morrer, o ritual fracassa.</li>
        <li>Quem perde o seu sacrifício ou abandona a Coroa vira <b>desertor</b> e é castigado a cada novo sacrifício.</li>
        <li>Se um segundo sacrifício for morto na mesma noite, ou se um for morto de dia, o responsável herda o estigma. Se não houver responsável que possa herdá-lo, a Coroa escolhe outra pessoa digna.</li>
        <li>Os sacrifícios originais não sobrevivem ao sexto dia.</li>
        <li>O sacrifício final exige exatamente 6 pessoas presentes. Com menos, ou sem ninguém digno, tudo fracassa.</li>
        <li>Sem o sacrifício final até a meia-noite, os desertores morrem.</li>
      </ul>`)}
    ${this.bloco('Estigmas e intenções', `
      <p>Quando um sacrifício morre, o sino toca e o estigma dele vira uma tarefa para todos. Quem cumprir ganha a recompensa.</p>
      <div style="overflow-x:auto"><table class="mec-tab"><tr><th>Estigma</th><th>Tarefa</th><th>Recompensa</th></tr><tr><td><b>Desejo</b> (ambição, inveja)</td><td>Encarar a morte e se recuperar por completo</td><td>A primeira vez que cair morrendo no dia, recebe +15 PV temporários e se levanta</td></tr><tr><td><b>Rancor</b> (frustração, ansiedade, ira)</td><td>Matar duas pessoas no mesmo dia</td><td>+5 de dano do mesmo tipo sempre que causar dano</td></tr><tr><td><b>Obsessão</b> (servidão, paixão)</td><td>Ser gravemente ferido por alguém da própria equipe</td><td>RD 5</td></tr><tr><td><b>Culpa</b> (vergonha, arrependimento, sofrimento)</td><td>Deixar morrer um aliado que poderia ter salvado</td><td>Um poder de quem morreu</td></tr><tr><td><b>Prazer</b> (euforia, luxúria, gula)</td><td>Consumir 3 águas e 3 comidas na mesma noite</td><td>+10 PV máximos</td></tr><tr><td><b>Orgulho</b> (desprezo, arrogância)</td><td>Matar alguém sem ser ferido por essa pessoa</td><td>+10 PE máximos</td></tr></table></div>`)}
    ${this.bloco('Desertores', `
      <ul class="mec-lista">
        <li>–1d20 em testes e PV máximos pela metade.</li>
        <li>A cada novo sacrifício: Fortitude (DT 20) ou fica inconsciente até amanhecer ou ser acordado.</li>
        <li>A cada sacrifício, também perde 1d10 PV máximos e atuais e sofre –1 em testes, acumulando até –6d10 PV e –6.</li>
      </ul>`)}
    ${this.bloco('O dia', `
      <p><b>Preparação:</b> o grupo decide quem fica na base e quem explora. <b>Execução</b> (manhã e tarde): cada um faz o que decidiu, e acontecem os encontros. <b>Conclusão</b> (noite): o grupo se reúne, gasta os recursos e dorme, com descanso precário se a base não tiver camas.</p>
      <p>As fases são uma sugestão de ritmo: o grupo pode agir de madrugada, se separar etc.</p>`)}
    ${this.bloco('Base', `
      <p><b>Descansar</b> à tarde vale uma única ação de interlúdio: dormir (precário), exercitar-se, ler, manutenção ou relaxar.</p>
      <p><b>Fazer uma melhoria:</b> tenha a sucata e teste uma perícia que faça sentido (DT 20). Passando, constrói e gasta a sucata. Falhando, não gasta. Falhando por 5 ou mais, perde a sucata.</p>
      <div style="overflow-x:auto"><table class="mec-tab"><tr><th>Melhoria</th><th>Custo</th><th>Benefício</th></tr><tr><td>Limpeza da base</td><td>0 sucata</td><td>Libera as outras melhorias</td></tr><tr><td>Filtro de água</td><td>1</td><td>6 águas por dia</td></tr><tr><td>Geladeira</td><td>1</td><td>6 comidas por dia</td></tr><tr><td>Camas</td><td>1</td><td>Descanso passa de precário para normal</td></tr><tr><td>Casa na árvore</td><td>2</td><td>1 pergunta por dia sobre o estado do Hexatombe</td></tr><tr><td>Defesas externas</td><td>1</td><td>Quem está na base recebe +2 em Iniciativa, Luta, Pontaria e Defesa</td></tr><tr><td>Academia</td><td>1</td><td>Exercitar-se passa a dar +2d6</td></tr><tr><td>Enfermaria improvisada</td><td>Materiais de enfermaria</td><td>Dormir sempre conta com cuidados prolongados (OPRPG, p. 46)</td></tr><tr><td>Biblioteca do Pomba*</td><td>Documentos</td><td>Informações novas todo dia, ou ler passa a dar +2d6</td></tr><tr><td>Adega de vinho*</td><td>Vinhos dos Vampiros</td><td>Quem beber recebe, até o fim do dia, +2 em testes de For e Vig e –2 nos de Int e Pre</td></tr><tr><td>Sala de música*</td><td>Produtos da Psikolera</td><td>Dançar como ação de interlúdio: até o fim do dia, +2 em testes de Agi e Pre e –2 nos de For e Vig</td></tr><tr><td>Garagem*</td><td>Carro dos Couraças</td><td>Guarda o carro; sem efeito em regras</td></tr></table></div>
      <p class="mec-obs">As marcadas com * são ligadas às equipes da história; adapte ou use de inspiração.</p>`)}
    ${this.bloco('Exploração', `
      <p>Ao ir para uma área nova, o grupo faz um <b>teste de jornada</b>: Sobrevivência, com ajuda dos outros. Dá para usar outra perícia que faça sentido, mas cada uma só uma vez em todo o Hexatombe. Falhar não impede de chegar; só traz um problema:</p>
      <div style="overflow-x:auto"><table class="mec-tab"><tr><th>1d6</th><th>O que acontece</th></tr><tr><td>1</td><td><b>Encontro inesperado:</b> role um encontro de exploração do horário</td></tr><tr><td>2</td><td><b>Barranco:</b> alguém sorteado cai, sofre 2d6 de impacto e fica fatigado até o fim da próxima cena (Fortitude DT 20 reduz à metade e evita a condição)</td></tr><tr><td>3</td><td><b>Animal peçonhento:</b> alguém sorteado perde 1 PV e fica enjoado até dormir (Fortitude DT 20 evita a condição)</td></tr><tr><td>4</td><td><b>Solo instável:</b> todos ficam agarrados e vão afundando; no fim da 3ª rodada, ficam asfixiados e paralisados. Atletismo ou Acrobacia (DT 20) para sair</td></tr><tr><td>5</td><td><b>Espinheiro:</b> dois sorteados sofrem 2d4 de perfuração (Reflexos DT 20 reduz à metade)</td></tr><tr><td>6</td><td><b>"Pacote" aéreo:</b> uma ave acerta alguém sorteado, que fica alquebrado e com –2 em testes de Presença até se limpar</td></tr></table></div>`)}
    ${this.bloco('Procurar recursos', `
      <p>Num ambiente novo, cada um pode fazer um teste de Investigação (ou outra perícia que faça sentido) e rolar 1d12 na coluna do resultado:</p>
      <div style="overflow-x:auto"><table class="mec-tab"><tr><th>1d12</th><th>Teste 15+</th><th>Teste 20+</th><th>Teste 25+</th></tr><tr><td>1</td><td>Comida</td><td>Bandagem</td><td>Bússola</td></tr><tr><td>2</td><td>Sucata</td><td>Incenso</td><td>Caixa de Ferramentas</td></tr><tr><td>3</td><td>Água</td><td>Pedra de Amolar</td><td>Kit de Escalada</td></tr><tr><td>4</td><td>Bandagem</td><td>Comida</td><td>Catalisador Ampliador</td></tr><tr><td>5</td><td>Incenso</td><td>Sucata</td><td>Catalisador Perturbador</td></tr><tr><td>6</td><td>Dose de Álcool</td><td>Água</td><td>Catalisador Potencializador</td></tr><tr><td>7</td><td>Balas Curtas</td><td>Bússola</td><td>Comida</td></tr><tr><td>8</td><td>Balas Longas</td><td>Caixa de Ferramentas</td><td>Sucata</td></tr><tr><td>9</td><td>Cartuchos</td><td>Dose de Álcool</td><td>Água</td></tr><tr><td>10</td><td>Catalisador Ampliador</td><td>Balas Curtas</td><td>Pedra de Amolar</td></tr><tr><td>11</td><td>Catalisador Perturbador</td><td>Balas Longas</td><td>Munição Explosiva</td></tr><tr><td>12</td><td>Catalisador Potencializador</td><td>Cartuchos</td><td>Dinamite</td></tr></table></div><p class="mec-obs">Catalisadores (p. 44) e dinamite (p. 41) estão no Sobrevivendo ao Horror.</p>
      <p>Até o fim do dia, cada um precisa de <b>1 água</b> (senão –10 PV máximos no dia seguinte) e <b>1 comida</b> (senão –10 PE máximos). Para recuperar, consuma 1 unidade extra no fim do dia seguinte. As regras normais de fome e sede continuam valendo.</p>`)}
    ${this.bloco('Encontros na base', `<table class="mec-tab"><tr><th>Dia (1d8)</th><th>O que acontece</th></tr><tr><td>1-2</td><td><b>Uma ajuda extra:</b> um rival forte propõe uma parceria; se aceitarem, ele aparece depois para ajudar</td></tr><tr><td>3-4</td><td><b>Bisbilhoteiro:</b> barulhos em volta da base. Percepção contra Furtividade para achar um rival espionando</td></tr><tr><td>5-6</td><td><b>Visita mal-intencionada:</b> dois rivais fazem perguntas demais e deixam um presente adulterado na porta</td></tr><tr><td>7-8</td><td><b>Invasão acanhada:</b> um animal assustado entra na base. Matá-lo rende 3 comidas; poupá-lo faz ele ficar, até virar uma criatura no fim do 5º dia</td></tr></table><table class="mec-tab"><tr><th>Noite (1d6)</th><th>O que acontece</th></tr><tr><td>1-2</td><td><b>Acerto de contas:</b> um rival chega exigindo uma luta de um contra um</td></tr><tr><td>3-4</td><td><b>Sobrevivente:</b> alguém muito ferido chega pedindo ajuda. Ou é uma armadilha?</td></tr><tr><td>5-6</td><td><b>Caçadores:</b> três rivais atacam o sacrifício do grupo e vão embora assim que algum sacrifício acontecer</td></tr></table>`)}
    ${this.bloco('Encontros explorando', `<table class="mec-tab"><tr><th>Dia (1d8)</th><th>O que acontece</th></tr><tr><td>1-2</td><td><b>Armadilha:</b> prende o grupo no lugar, e três rivais aparecem para ameaçar</td></tr><tr><td>3-4</td><td><b>Negociação:</b> dois rivais vasculham o local; dá para dividir os recursos, conforme a relação entre as equipes</td></tr><tr><td>5-6</td><td><b>Encontro às escondidas:</b> dois membros de equipes diferentes conversam em segredo</td></tr><tr><td>7-8</td><td><b>Pedágio:</b> um rival forte exige toda a comida e a água, ou luta</td></tr></table><table class="mec-tab"><tr><th>Noite (1d10)</th><th>O que acontece</th></tr><tr><td>1-2</td><td><b>Fogo cruzado:</b> o grupo fica no meio de duas equipes lutando</td></tr><tr><td>3-4</td><td><b>Predador noturno:</b> um animal ataca. Quem falhar em Percepção contra a Furtividade dele fica surpreendido na 1ª rodada</td></tr><tr><td>5-6</td><td><b>Criatura noturna:</b> igual, mas com uma criatura paranormal</td></tr><tr><td>7-8</td><td><b>Confronto antecipado:</b> uma equipe a caminho de caçar outra tromba com o grupo; com um sacrifício presente, há luta até um morrer</td></tr><tr><td>9-10</td><td><b>Armadilha:</b> como a do dia</td></tr></table>`)}
    ${this.bloco('Batalhas de intenções', `
      <p>Do <b>Arquivos Secretos 03</b>. Quando a intenção de uma pessoa é enfrentar outra, a Coroa pode criar um duelo entre as duas. Enquanto durar, cada uma causa <b>+1d10</b> de dano do mesmo tipo na rival e reduz <b>à metade</b> qualquer dano que não venha dela. Assim fica difícil alguém interferir.</p>`)}
    ${this.bloco('Troca de recursos', `
      <p>Do <b>Arquivos Secretos 03</b>. Um NPC pode vender o que sabe por água, comida ou sucata. Uma <b>informação</b> (um gosto, uma opinião, um comportamento) custa 1 recurso. Um <b>segredo</b> (uma fraqueza, um conflito, um dado de regras) custa 3. O mestre pode exigir um recurso específico.</p>`)}
    ${this.bloco('Construir de verdade', `
      <p>Do <b>Arquivos Secretos 03</b>. As melhorias da base são remendos de uma tarde. Para obras completas, uma pessoa leva <b>7 dias</b> por melhoria, gastando todas as ações nisso. Cada pessoa a mais tira 1 dia, até o mínimo de <b>3</b>.</p>`)}
    ${this.bloco('Jogos do circo', `
      <p>Do <b>Arquivos Secretos 03</b>, do circo abandonado dos irmãos Davo. Quem fizer mais pontos vence.</p>
      <p><b>Acerte os Dardos:</b> três testes de Pontaria, somando os pontos. DT 10, 5 pontos; DT 15, 10; DT 20, 15; DT 25, 25; DT 30, 50.</p>
      <p><b>Máquina de Soco:</b> role seu dano desarmado; cada ponto vale 100. Antes de rolar, escolha como bater e quanto gastar, até o seu limite de PE: <b>descuidado</b>, +2 de dano a cada 2 PV; ou <b>intenso</b>, +2 de dano a cada 2 PE. Com 18 de dano ou mais num soco só, a máquina quebra.</p>
      <p><b>Foto de recordação:</b> no painel de rostos vazados, recupere 1d4 de PV, PE ou Sanidade. Uma vez por missão, olhar a foto com uma ação padrão dá +1d6 num teste até o fim do dia.</p>`)}
    ${this.bloco('O dia final', `
      <p>A arena vira um Inferno: tudo fica corrompido, os animais viram hordas de criaturas e as presas que cercam o lugar vão se fechando até todos se encontrarem. Falhar num teste de jornada leva direto a uma criatura infernal.</p>
      <p>Com 6 pessoas restantes, todas herdam o último estigma, e qualquer uma pode ser o sacrifício. Depois dele, cada sobrevivente faz um desejo. Cuidado: nada tocado pela Morte volta a ser como era, e um pedido mal explicado pode ser atendido do pior jeito possível.</p>`)}`;
  },

  // Veículos Operacionais (Arquivos Secretos 03) e as regalias dos pacotes 03, 09 e 11
  veiculos() {
    return `<div class="mec-destaque">Regra opcional do Arquivos Secretos 03, para quando o veículo faz parte do combate. Para viajar basta o mestre decidir o tempo, e perseguições usam as regras do Sobrevivendo ao Horror (pp. 90-91).</div>
    ${this.bloco('Categorias', `
      <div style="overflow-x:auto"><table class="mec-tab"><tr><th>Categoria</th><th>Exemplo</th><th>Tamanho</th><th>Defesa</th><th>RD</th><th>PV</th><th>Leva</th><th>Regalias</th></tr><tr><td>II</td><td>Carro popular</td><td>Grande</td><td>8 + Agi do motorista</td><td>5</td><td>100</td><td>4 seres e 20 espaços (ou 100 espaços)</td><td>1</td></tr><tr><td>III</td><td>Van reforçada da Ordem</td><td>Grande</td><td>10 + Agi</td><td>10</td><td>150</td><td>5 seres e 30 espaços (ou 130)</td><td>2</td></tr><tr><td>IV</td><td>Trailer ou motorhome</td><td>Enorme</td><td>12 + Agi</td><td>15</td><td>200</td><td>6 seres e 40 espaços (ou 160)</td><td>3</td></tr><tr><td>III</td><td>Moto dos Gaudérios Abutres</td><td>Médio</td><td>14 + Agi</td><td>5</td><td>120</td><td>2 seres e 5 espaços (ou 45)</td><td>Arsenal Secreto e Aprimoramentos de Velocidade</td></tr></table></div>
      <p class="mec-obs">A categoria disponível depende da maior patente do grupo.</p>`)}
    ${this.bloco('Velocidade em combate', `
      <p>No começo da cena, o motorista testa <b>Pilotagem</b>. A DT superada define o deslocamento de manobra até o fim da cena; terreno difícil e sobrecarga podem mudá-lo. Com uma ação completa, dá para testar de novo.</p>
      <table class="mec-tab"><tr><th>DT</th><th>Deslocamento por rodada</th></tr><tr><td>5</td><td>15m (10q)</td></tr><tr><td>10</td><td>18m (12q)</td></tr><tr><td>15</td><td>21m (14q)</td></tr><tr><td>20</td><td>24m (16q)</td></tr><tr><td>25</td><td>27m (18q)</td></tr><tr><td>30 ou mais</td><td>30m (20q)</td></tr></table>
      <p class="mec-obs">Fora de manobra, a uns 100 km/h, um veículo faz cerca de 162m por rodada.</p>`)}
    ${this.bloco('Direção combativa', `
      <ul class="mec-lista">
        <li><b>Dirigir</b> gasta uma ação completa por rodada. Dá para gastar só uma ação de movimento passando em Pilotagem (DT 20); falhando, gasta a completa; falhando por 5 ou mais, causa um acidente, a critério do mestre.</li>
        <li><b>Colidir:</b> Pilotagem contra Reflexos do alvo. Vencendo, ele sofre 1d6 de impacto para cada 1,5m que o veículo andou nesta rodada antes da batida. O veículo segue o caminho e sofre metade desse dano.</li>
        <li><b>Atirar em movimento:</b> –1d20 em Pontaria de dentro do veículo. Usar a ação mirar para se posicionar para fora tira a penalidade, mas também a cobertura.</li>
        <li><b>Manobras evasivas:</b> se for treinado em Pilotagem, uma vez por rodada, gaste uma reação quando o veículo em movimento for atacado e some seu bônus de Pilotagem à Defesa dele contra esse ataque.</li>
      </ul>`)}
    ${this.bloco('Combustível', `
      <p>O tanque cheio tem <b>5d6</b>. A cada percurso ou parada, a critério do mestre, role os dados que restam e tire os que derem <b>1</b>. Sem dados, acabou o combustível. Um posto enche o tanque; um galão de gasolina (SaH, p. 41) devolve 2d6.</p>`)}
    ${this.bloco('Danificando o veículo', `
      <p>Com metade dos PV, o veículo fica <b>danificado</b>: deslocamento pela metade e sem cobertura para quem está dentro. Também dá para mirar num ponto vital, contra Defesa do veículo +10:</p>
      <ul class="mec-lista">
        <li><b>Tanque:</b> só com arma de fogo e se ele estiver à vista. O piloto rola 1d6; se der ímpar, explode num raio de 9m: 12d6 (metade perfuração, metade fogo) e em chamas. Quem está fora pode testar Reflexos (DT 25) para reduzir à metade e evitar a condição.</li>
        <li><b>Janelas:</b> 2d4 de perfuração no ser mais próximo delas (Reflexos DT 20 reduz à metade).</li>
        <li><b>Pneu:</b> –1d20 em Pilotagem e –3m de deslocamento, acumulando por pneu.</li>
        <li><b>Faróis:</b> dirigir no escuro sem eles é como dirigir cego.</li>
      </ul>
      <p><b>Dano massivo:</b> se um único ataque tirar metade ou mais dos PV totais, role 1d8. O defeito fica até o conserto.</p>
      <table class="mec-tab"><tr><th>1d8</th><th>Defeito</th></tr><tr><td>1</td><td><b>Perda total:</b> o carro apaga. Ação padrão e Pilotagem (DT 20) para religar; falhando, não funciona mais</td></tr><tr><td>2</td><td><b>Freio defeituoso:</b> ao frear, Pilotagem (DT 20) ou anda mais metade do deslocamento</td></tr><tr><td>3</td><td><b>Pneu furado</b> (como acima)</td></tr><tr><td>4</td><td><b>Suspensão danificada:</b> perde 2d6 PV por rodada em terreno difícil</td></tr><tr><td>5</td><td><b>Motor superaquecido:</b> ao andar metade do deslocamento ou mais na rodada, role 1d6; ímpar é perda total</td></tr><tr><td>6</td><td><b>Faróis quebrados</b> (como acima)</td></tr><tr><td>7</td><td><b>Tanque furado:</b> ao rolar combustível, um dos dados já conta como 1</td></tr><tr><td>8</td><td><b>Portas danificadas:</b> a cada manobra evasiva, quem está dentro testa Reflexos (DT 20) ou cai do carro: 2d6 de impacto e caído</td></tr></table>`)}
    ${this.bloco('Consertando', `
      <p>Cada ação de interlúdio gasta dá direito a um teste de Profissão ligada a consertos:</p>
      <table class="mec-tab"><tr><th>DT</th><th>Resultado</th></tr><tr><td>10</td><td>Recupera 20 PV</td></tr><tr><td>15</td><td>Metade dos PV totais e tira 1 defeito</td></tr><tr><td>20</td><td>Metade dos PV totais e tira 3 defeitos</td></tr><tr><td>25</td><td>Metade dos PV totais e tira todos os defeitos</td></tr><tr><td>30</td><td>Todos os PV e todos os defeitos</td></tr></table>`)}
    ${this.bloco('Regalias para veículos', `
      <p>Do <b>Arquivos Secretos 03</b>. A categoria do veículo diz quantas o grupo escolhe.</p>
      <ul class="mec-lista">
        <li><b>Arsenal Secreto:</b> até três vezes por missão, alguém vai ao veículo e pega um item (arma, proteção, equipamento ou amaldiçoado) da patente que pode acessar, como se já estivesse guardado ali. Não ocupa carga do veículo.</li>
        <li><b>Aprimoramentos de Velocidade:</b> +5 em Pilotagem em viagens, perseguições e para definir o deslocamento de manobra.</li>
        <li><b>Bancos Reclináveis:</b> dormir no veículo vale como descanso confortável, em vez de precário.</li>
        <li><b>Estação de Trabalho:</b> escolha uma perícia (menos Luta, Pilotagem e Pontaria): +2 nela dentro do veículo.</li>
        <li><b>Janelas Blindadas:</b> +5 na RD do veículo. Quem está dentro tem cobertura total, mesmo com o veículo danificado, se ele estiver todo fechado.</li>
        <li><b>Lataria Reforçada:</b> +5 na Defesa do veículo. Pode pegar duas vezes.</li>
        <li><b>Para-choques Letais:</b> atropelar causa 2d6 por 1,5m percorrido, e a DT para desviar sobe +5. Ao instalar, dá para trocar o dano para corte ou perfuração.</li>
        <li><b>Quadro de Investigação:</b> +5 para revisar o caso num interlúdio.</li>
        <li><b>Tração nas Quatro Rodas:</b> ignora a penalidade de terreno difícil.</li>
      </ul>
      <p>Do <b>Arquivos Secretos 09</b>.</p>
      <ul class="mec-lista">
        <li><b>Central de Drones:</b> controles, carregadores e compartimentos de lançamento. Quem está dentro do veículo recebe +5 em Tecnologia para operar drones. Uma vez por rodada, guardar ou pegar um drone na central é ação livre.</li>
        <li><b>Estação de Armas:</b> um suporte no teto ou na lateral para uma arma de fogo de duas mãos. Um passageiro a opera com a própria Pontaria, sem a penalidade por atirar de um veículo em movimento, mas fica sem a cobertura do veículo. Arma e munição são requisitadas à parte e ficam na carga do veículo.</li>
        <li><b>Lançadores de Fumaça:</b> uma vez por cena, um tripulante gasta uma ação de movimento para cobrir os arredores do veículo de fumaça, com os efeitos de uma granada de fumaça (OPRPG, p. 64).</li>
      </ul>
      <p>Do <b>Arquivos Secretos 11</b>. As marcadas como <b>menor</b> valem um terço: escolha três para completar uma regalia inteira.</p>
      <ul class="mec-lista">
        <li><b>Computador de Bordo:</b> funciona como notebook e GPS. Com internet, +2 em testes para conseguir informações. Relaxar com ele num interlúdio recupera 1 de Sanidade a mais. Com internet ou satélite, permite navegar usando Tecnologia.</li>
        <li><b>Carrinho Lateral:</b> o side-car. A moto passa a levar mais um ser Médio ou 10 espaços de itens.</li>
        <li><b>Painéis Solares Avançados:</b> recarregam baterias e outros componentes. O carro não tem mais problemas elétricos ou eletrônicos e, se for elétrico, a autonomia dobra.</li>
        <li><b>Airbag (menor):</b> para o motorista e o passageiro da frente. Pegue de novo para cobrir todos os outros assentos.</li>
        <li><b>Ar-condicionado (menor):</b> controla a temperatura dentro do veículo.</li>
        <li><b>Carregador de aparelhos (menor):</b> recarrega celulares e outros eletrônicos no painel.</li>
        <li><b>Estepe (menor):</b> um pneu reserva. Pegue de novo para ter mais um, até 3 extras.</li>
        <li><b>Extintor (menor):</b> um extintor para apagar incêndios. Pegue de novo para ter mais um, até 3 extras.</li>
        <li><b>GPS (menor):</b> permite navegar usando Tecnologia.</li>
        <li><b>Sensores e câmeras (menor):</b> +2 em Pilotagem.</li>
        <li><b>Travas elétricas e alarme (menor):</b> controlados pela chave; o alarme se ouve em alcance extremo.</li>
      </ul>`)}`;
  },

  // Tabela para criar ameaças (Arquivos Secretos 03, Inquérito Mensal)
  criarAmeacas() {
    const L = `10|1d20+5|6|15|14|1d20+5|1d20|1d20|13|1d6
20|2d20+5|12|35|16|2d20+5|1d20|1d20|14|2d6
40|2d20+10|17|70|19|2d20+5|1d20+5|1d20|15|2d8
60|3d20+10|26|105|21|3d20+10|2d20+5|2d20|19|3d6
80|3d20+10|32|140|23|3d20+10|2d20+5|2d20|20|3d8
100|3d20+15|38|200|25|3d20+10|2d20+5|2d20|21|4d6
120|3d20+15|62|240|28|4d20+10|3d20+10|2d20+5|23|4d6
140|4d20+15|69|280|31|4d20+10|3d20+10|2d20+5|24|4d8
160|4d20+20|77|320|34|4d20+10|3d20+10|2d20+5|25|4d8
180|4d20+20|104|360|36|4d20+15|3d20+15|2d20+10|28|6d6
200|4d20+25|113|400|38|4d20+15|3d20+15|2d20+10|29|6d6
220|5d20+25|122|550|40|4d20+15|3d20+15|2d20+10|30|7d6
240|5d20+30|131|600|42|4d20+20|4d20+15|3d20+10|31|6d8
260|5d20+30|140|650|44|4d20+20|4d20+15|3d20+10|37|8d6
280|5d20+30|150|700|46|5d20+20|4d20+15|3d20+10|38|8d6
300|5d20+35|159|750|48|5d20+25|4d20+20|3d20+15|39|7d8
320|5d20+35|192|800|50|5d20+25|5d20+20|4d20+15|40|9d6
340|5d20+35|202|1020|53|5d20+25|5d20+20|4d20+15|41|10d6
360|5d20+40|212|1080|56|5d20+30|5d20+25|4d20+20|42|8d8
380|5d20+40|223|1140|58|5d20+30|5d20+25|5d20+20|43|9d8
400|5d20+45|233|1200|60|5d20+35|5d20+30|5d20+25|44|10d8`.split('\n').map(l => l.split('|'));
    const pat = { 10: 'Recruta', 60: 'Operador', 120: 'Agente Especial', 180: 'Oficial de Operações', 320: 'Agente de Elite' };
    return `<div class="mec-destaque">Valores médios por VD, do Arquivos Secretos 03. São um ponto de partida: mude à vontade para surpreender os jogadores.</div>
    ${this.bloco('Valores médios para criaturas', `
      <div style="overflow-x:auto"><table class="mec-tab" style="white-space:nowrap"><tr>${['VD', 'Ataque', 'Dano por rodada', 'PV', 'Defesa', 'Resistência forte', 'Média', 'Fraca', 'DT', 'Presença'].map(h => `<th>${h}</th>`).join('')}</tr>
        ${L.map(l => (pat[l[0]] ? `<tr><td colspan="10"><b>${pat[l[0]]}</b></td></tr>` : '') + `<tr>${l.map((c, i) => `<td>${i ? c : `<b>${c}</b>`}</td>`).join('')}</tr>`).join('')}</table></div>
      <p class="mec-obs">As resistências são os testes de Fortitude, Reflexos e Vontade: escolha qual é a forte, a média e a fraca.</p>`)}
    ${this.bloco('Como usar', `
      <ul class="mec-lista">
        <li><b>Pessoas e animais (Realidade)</b> usam os valores de pelo menos duas linhas abaixo. Um policial de VD 100, por exemplo, fica com os números de VD 60.</li>
        <li><b>Dano:</b> monte dados que deem, em média, o valor da tabela. 26 de dano é mais ou menos 4d8+8.</li>
        <li><b>Quantas habilidades dar:</b> VD 10 a 30, até 2; VD 60 a 100, até 4; VD 120 a 160, até 6; VD 180 a 300, até 8; VD 320 a 400, até 10.</li>
        <li>Para montar a ficha, use Homebrew → Ameaças.</li>
      </ul>`)}`;
  },

  opcionais() {
    return `${this.bloco('Evolução Modular', `
      <p>Regra opcional do <b>Arquivos Secretos 06</b>, criada por um fã e publicada no pacote (não oficial e não canônica). Serve para mesas que querem agentes úteis tanto em combate quanto nas outras cenas: cada personagem ganha <b>um poder por NEX</b> a partir de 10%, alternando entre dois grupos.</p>
      <p>Troque a habilidade "Poder" da classe por <b>Poder de Classe</b>:</p>
      <table class="mec-tab"><tr><th>NEX</th><th>Você recebe</th></tr>
        <tr><td>10% e a cada NEX par depois</td><td>1 poder de <b>utilidade</b> da classe</td></tr>
        <tr><td>15% e a cada NEX ímpar depois</td><td>1 poder de <b>combate</b> da classe</td></tr></table>
      <p>Com NEX 55%, por exemplo, são 5 poderes de utilidade e 5 de combate.</p>
      <p><b>Versatilidade</b> também muda: em NEX 50%, você recebe o primeiro poder de outra trilha da sua classe.</p>`)}
    ${this.bloco('Os dois grupos', `
      <p><b>Poderes de combate:</b> os que ajudam a enfrentar um perigo. Proficiência com armas ou proteções, bônus em ataque, resistência, Defesa, dano ou DT, ignorar penalidades em cenas de ação e fazer mais ataques ou ações mais rápidas.</p>
      <p><b>Poderes de utilidade:</b> os que não são gerais, paranormais nem de combate. Achar pistas, baixar a visibilidade em furtividade, ganhar dados em testes sociais e por aí vai.</p>
      <p>Os dois continuam sendo poderes da classe, e no lugar de qualquer um deles você pode pegar um <b>poder geral</b> (SaH, p. 33).</p>
      <p class="mec-obs">No nível 20, isso dá 9 poderes de combate e 10 de utilidade, contra 7 no total da regra normal. O mestre pode diminuir a quantidade até ficar bom para a mesa.</p>`)}
    ${this.bloco('Formas supremas (as máscaras)', `
      <p>Do <b>Arquivos Secretos 02</b>: como os Mascarados, um agente pode ganhar uma segunda forma, muito mais forte e perigosa para ele mesmo. Precisa do aval do mestre.</p>
      <p><b>1. O motivo.</b> Uma vestimenta, arma ou item ligado à desumanização do personagem, de preferência tocado pelo elemento de Intenção.</p>
      <p><b>2. A segunda ficha.</b> Monte com o mestre uma versão suprema. Sugestões: formas avançadas de rituais sem gastar PE por elas, +2 dados em todos os danos, +5 em testes, +5 na DT das habilidades e uma habilidade nova ou melhorada.</p>
      <p><b>3. Na ficha:</b></p>
      <ul class="mec-lista">
        <li><b>Ativar custa</b> 1 ação de movimento e 6 de Sanidade, mais 2 de Sanidade por rodada depois da primeira.</li>
        <li><b>Você recebe</b> +20 PV e +10 PE atuais e máximos e +10 na Defesa.</li>
        <li><b>Desativar</b> é ação livre e tira todos os benefícios. Com menos de 20 PV atuais, você vai a 0 e fica morrendo.</li>
        <li>Se ficar insano (OPRPG, p. 310) nessa forma, o personagem vira um NPC controlado pela intenção assassina.</li>
      </ul>`)}
    ${this.bloco('Aliados em perigo', `
      <p>Do <b>Arquivos Secretos 02</b>, para a regra de aliados (OPRPG, p. 170). Eles continuam sem PV e PE, mas podem se ferir. Quando a habilidade de um aliado for usada numa situação de risco, como combate, perseguição ou furtividade, quem a usou rola <b>1d6</b>: par, nada sério; ímpar, ele se fere. Ferido <b>duas vezes na mesma cena</b>, o aliado morre.</p>`)}
    ${this.bloco('Regras da paixão', `
      <p>Do <b>Arquivos Secretos 03</b>. Num interlúdio, ao dormir, personagens que quiserem podem passar a noite juntos e criar um laço de intimidade forte. Todos ficam <b>apaixonados</b> e recebem <b>1d8 PV e 1d8 PE</b>, atuais e máximos. O bônus só vale uma vez por personagem, mas dá para se apaixonar por mais de uma pessoa.</p>
      <p>Anote esse valor separado: se uma das pessoas morrer, a outra o perde para sempre, junto com a condição.</p>
      <ul class="mec-lista">
        <li><b>Apaixonado:</b> sofre, em todos os testes contra a pessoa amada, uma penalidade igual à soma dos PV e PE que ganhou com ela.</li>
        <li><b>Trêmulo:</b> –1d20 em testes de Força e Vigor por 3 rodadas.</li>
      </ul>
      <p class="mec-obs">Assunto sensível: combine antes com a mesa toda, trate com respeito e pare para conversar se alguém ficar desconfortável.</p>`)}
    ${this.bloco('Animais treinados', `
      <p>Do <b>Arquivos Secretos 03</b>. Só leve para missões um bicho adestrado para isso. Os que vêm de uma habilidade já contam como treinados; os outros precisam de uma folga da Ordem (SaH, p. 94) dedicada a eles. Passando ou não nos testes de relacionamento, o animal sai treinado.</p>
      <p><b>Como aliado</b> (OPRPG, p. 170), com uma destas opções ou outras parecidas:</p>
      <ul class="mec-lista">
        <li><b>Corvo:</b> +2 em Percepção e Sobrevivência. Ao causar dano, gaste 1 PE para deixar o alvo ofuscado por 1 rodada, ou cego se foi um crítico.</li>
        <li><b>Gato:</b> +2 em Percepção e Reflexos. No escuro, menos o paranormal, gaste 1 PE para ter visão na penumbra até o fim da cena.</li>
        <li><b>Serpente:</b> +2 em Enganação e Intimidação. Ao causar dano, gaste 1 PE para o alvo também perder 1d12 PV por veneno.</li>
      </ul>
      <p><b>Como ficha própria</b>, controlada pelo dono e aprovada pelo mestre. O VD acompanha o NEX do agente: até 10%, VD 10; 15%, VD 20; 20%, VD 40; e mais 20 a cada 5% de NEX, até VD 360 em 99%. Use os números da aba <b>Criar Ameaças</b> direto nesse VD, sem descer linhas.</p>
      <ul class="mec-lista">
        <li>Animais não são afetados por presença perturbadora: sentem o perigo e querem fugir, mas não enlouquecem.</li>
        <li>Ele recupera PV como um personagem. Em interlúdios, o NEX dele é o VD dividido por 4: com VD 100, NEX 25%, recupera 5 PV em descanso normal.</li>
        <li>Assim ele faz mais diferença, mas também corre mais risco, principalmente no começo.</li>
      </ul>`)}
    ${this.bloco('Limite de Dados', `
      <p>Regra opcional do <b>Arquivos Secretos 11</b>, criada pela comunidade (não oficial e não canônica). Nenhum teste rola mais de <b>5d20</b>, mesmo com atributo e bônus maiores que isso.</p>
      <ul class="mec-lista">
        <li>Com atributo e bônus passando de 5, você rola 5 dados, e as penalidades são descontadas desses 5.</li>
        <li>Com 0, role 2d20 e fique com o menor. Cada ponto abaixo de zero soma mais um dado, até 5d20 em –3, sempre ficando com o menor.</li>
        <li>Atributos acima de 5 continuam valendo para PV, PE, Defesa, perícias treinadas etc.</li>
        <li>Vale também para ameaças, menos as que têm Enigma de Medo: até o enigma ser resolvido, elas usam o atributo inteiro.</li>
      </ul>`)}
    ${this.bloco("Debaixo d'água", `
      <p>Regra não oficial da Dragão Brasil, republicada no <b>Arquivos Secretos 07</b>. Pessoas e animais precisam prender a respiração para não se afogar (OPRPG, p. 42). Criaturas paranormais normalmente não dependem de oxigênio, a critério do mestre.</p>
      <ul class="mec-lista">
        <li><b>Nadar:</b> teste de Atletismo, com a DT das condições da água. Em água calma e sem risco, o mestre pode deixar escolher 10.</li>
        <li><b>Proteção pesada:</b> dá para andar no fundo com deslocamento de 3m, sem testar Atletismo, desde que a pessoa consiga respirar ou prender a respiração.</li>
        <li><b>Sentidos:</b> não dá para falar normalmente. Percepção para ver e ouvir sofre –10. Achar pistas visuais em água turva ou escura sofre mais –5, a não ser com lanterna subaquática, infravermelho ou sonar.</li>
        <li><b>Rituais:</b> só dá para conjurar se você conseguir fazer o ritual sem fala e sem gestos.</li>
      </ul>`)}
    ${this.bloco('Combate submerso', `
      <ul class="mec-lista">
        <li>–5 em testes de ataque, e só se desloca testando Atletismo para nadar. Quem tem deslocamento de natação ignora os dois.</li>
        <li>Armas de fogo têm o alcance reduzido para 3m. Outras armas à distância não funcionam, menos as de arremesso de perfuração, balestras e redes.</li>
        <li>Armas de corte e impacto que não sejam naturais causam metade do dano.</li>
        <li>Quem está submerso tem camuflagem e cobertura leve contra quem está fora d'água.</li>
      </ul>
      <p class="mec-obs">O mestre pode ignorar isso quando o ataque envolver efeitos paranormais.</p>`)}
    ${this.bloco('Pressão', `
      <table class="mec-tab"><tr><th>Profundidade</th><th>Efeito</th></tr>
        <tr><td>50m a 99m</td><td>Fica <b>fatigado</b> (Fortitude DT 20 evita).</td></tr>
        <tr><td>100m a 299m</td><td>Perde <b>1d6 PV</b> no início de cada turno e fica <b>exausto</b> (Fortitude DT 25, +1 por teste anterior, reduz a perda à metade e evita a condição).</td></tr>
        <tr><td>300m ou mais</td><td>Fortitude por rodada (DT 25, +5 por teste anterior). Falhando, fica <b>inconsciente</b> e perde <b>1d6 PV</b> por rodada.</td></tr></table>`)}`;
  },

  basicas() {
    return `
    ${this.bloco('Testes', `
      <p>Quase tudo no jogo é resolvido por um <b>teste</b>: role <b>1d20</b>, some o valor do <b>atributo</b> ligado à perícia e o <b>bônus da perícia</b> (treinamento + outros), e compare com uma <b>DT</b> (Dificuldade). Se igualar ou passar da DT, você teve sucesso.</p>
      <p>Alguns testes são <b>opostos</b>: em vez de uma DT fixa, os dois lados rolam e o maior vence (como Furtividade contra Percepção).</p>`)}
    ${this.bloco('Graus de treinamento', `
      <p>Ser treinado numa perícia soma um bônus fixo, que cresce conforme o seu NEX:</p>
      <table class="mec-tab"><tr><th>Grau</th><th>Bônus</th></tr>
        <tr><td>Destreinado</td><td>+0</td></tr>
        <tr><td>Treinado</td><td>+5</td></tr>
        <tr><td>Veterano (NEX 35%+)</td><td>+10</td></tr>
        <tr><td>Expert (NEX 70%+)</td><td>+15</td></tr></table>
      <p>Algumas perícias (marcadas com <b>*</b> na ficha) só podem ser usadas se você for treinado nelas.</p>`)}
    ${this.bloco('Dificuldades (DT) comuns', `
      <table class="mec-tab"><tr><th>Dificuldade</th><th>DT</th></tr>
        <tr><td>Muito fácil</td><td>10</td></tr>
        <tr><td>Fácil</td><td>15</td></tr>
        <tr><td>Média</td><td>20</td></tr>
        <tr><td>Difícil</td><td>25</td></tr>
        <tr><td>Muito difícil</td><td>30</td></tr>
        <tr><td>Quase impossível</td><td>40</td></tr></table>`)}
    ${this.bloco('Acerto crítico', `
      <p>Ataques têm uma <b>margem de ameaça</b> (por padrão, 20) e um <b>multiplicador</b> (por padrão, ×2). Se o dado de ataque cair dentro da margem e o ataque acertar, o dano é multiplicado. Armas e habilidades podem melhorar a margem (ex.: 19–20) ou o multiplicador (×3).</p>`)}
    ${this.bloco('NEX — Nível de Exposição', `
      <p>O <b>NEX</b> mede o quanto você já foi exposto ao paranormal, de <b>5%</b> a <b>99%</b>. Quanto maior, mais poderoso (e mais em risco) o agente: ele abre novos graus de treinamento, habilidades e círculos de ritual, mas também aproxima a pessoa do Outro Lado.</p>`)}
    ${this.bloco('Vida, Sanidade e Esforço', `
      <p><b>PV (Vida):</b> sua saúde física. Chegar a 0 te deixa morrendo.</p>
      <p><b>SAN (Sanidade):</b> sua estabilidade mental. Perder sanidade causa traumas; chegar a 0 enlouquece o personagem.</p>
      <p><b>PE (Pontos de Esforço):</b> o combustível para habilidades e rituais. Você gasta PE para ativar poderes, e tem um limite de PE por turno.</p>`)}
    ${this.bloco('Ações no turno', `
      <p>No seu turno você pode fazer, por padrão, <b>uma ação padrão</b>, <b>uma ação de movimento</b> e <b>ações livres</b>. Fora do seu turno, pode usar <b>uma reação</b> por rodada.</p>
      <ul class="mec-lista">
        <li><b>Padrão:</b> atacar, lançar um ritual, usar uma habilidade.</li>
        <li><b>Movimento:</b> se deslocar, sacar um item, levantar.</li>
        <li><b>Completa:</b> ocupa a ação padrão e a de movimento juntas.</li>
        <li><b>Livre:</b> coisas rápidas, como falar uma frase.</li>
        <li><b>Reação:</b> responde a um gatilho, como uma esquiva ou um ataque de oportunidade.</li>
      </ul>
      <p>O deslocamento padrão de um humano é <b>9 metros</b> (6 quadrados) por ação de movimento.</p>`)}
    `;
  },

  elementos() {
    const E = [
      { nome: 'Conhecimento', cor: '#e6a800', tx: '#000', tema: 'A verdade proibida e a loucura de saber além do que a mente humana aguenta.', manif: 'Língua da Verdade — sigilos e símbolos impossíveis de ler sem enlouquecer.', sub: 'Sonho', subm: 'Gás de Morpheus (portal ao mundo dos sonhos).', bate: 'Energia', fraco: 'Sangue' },
      { nome: 'Energia', cor: '#9b30ff', tx: '#fff', tema: 'O caos e a transformação — o elemento que não segue regra nenhuma, nem a própria.', manif: 'Desordem Prismática — plasma sólido prismático que distorce tudo ao redor.', sub: 'Paradoxo', subm: 'Vapor Causal (plasma paradoxal).', bate: 'Morte', fraco: 'Conhecimento' },
      { nome: 'Morte', cor: '#1a1a1a', tx: '#fff', tema: 'O fim, o apodrecimento e a entropia que consome toda a existência.', manif: 'Lodo Parasita — lodo entrópico que corrói, apodrece e mata.', sub: 'Tinta', subm: 'Força Criativa (tinta física).', bate: 'Sangue', fraco: 'Energia' },
      { nome: 'Sangue', cor: '#8b0000', tx: '#fff', tema: 'A vida, a violência, o desejo e o instinto levados ao extremo.', manif: 'Sangue de Demônio — sangue lascivo, vivo e corrompido.', sub: 'Música', subm: 'Instrumentos de Âmago (instrumentos semirreais).', bate: 'Conhecimento', fraco: 'Morte' },
    ];
    const sym = (n) => (typeof SKIN_SYMBOL !== 'undefined' && SKIN_SYMBOL[n]) ? `<img src="${SKIN_SYMBOL[n]}" alt="">` : '';
    const cards = E.map(e => `
      <div class="elem-card" style="--ec:${e.cor}">
        <div class="elem-top"><div class="elem-sim">${sym(e.nome)}</div><h4>${e.nome}</h4></div>
        <p class="elem-tema">${e.tema}</p>
        <p class="elem-l"><b>Manifestação física:</b> ${e.manif}</p>
        <p class="elem-l"><b>Sub-elemento:</b> ${e.sub} — ${e.subm}</p>
        <p class="elem-l"><b>Afinidade:</b> forte contra <b>${e.bate}</b>, vulnerável a <b>${e.fraco}</b>.</p>
      </div>`).join('');
    return `
    ${this.bloco('Os quatro elementos', `
      <p>O paranormal se divide em quatro elementos principais. Cada um tem um tema, uma forma de se manifestar no mundo físico e um <b>sub-elemento</b> que faz a ponte para o próximo. Eles formam um ciclo: cada elemento é forte contra um e vulnerável a outro (quem é vulnerável sofre <b>dano dobrado</b>).</p>
      <div class="elem-grid">${cards}</div>`)}
    ${this.bloco('O ciclo', `
      <div class="ciclo"><img class="ciclo-sig" src="${typeof IMG_OCULTISTA !== 'undefined' ? IMG_OCULTISTA : ''}" alt="">
        <p><b>Conhecimento → Energia → Morte → Sangue → Conhecimento.</b></p>
        <p>Cada elemento é forte contra o próximo da seta e vulnerável ao anterior. Então: Conhecimento vence Energia, Energia vence Morte, Morte vence Sangue e Sangue vence Conhecimento.</p></div>`)}
    ${this.bloco('Medo e Realidade', `
      <p><b>Medo:</b> não é um quinto elemento "puro", mas a soma de todos eles — o terror primordial que nasce quando o Outro Lado se mostra por inteiro. Criaturas de Medo raramente podem ser só combatidas: é preciso <b>desvendar o enigma</b> por trás delas.</p>
      <p><b>Realidade:</b> é o nosso lado, o mundo comum e as pessoas normais. Na ficha de ameaças, as entradas de Realidade são pessoas e animais mundanos — o oposto do paranormal, e muitas vezes as vítimas dele. Sua manifestação "impossível" é o <b>Vislumbre de Deus</b> (matéria impossível), o que surge quando a Realidade é dobrada ao limite.</p>`)}
    `;
  },

  interludio() {
    const acao = (nome, tag, html) => `<div class="mec-acao"><div class="mec-acao-top"><h4>${nome}</h4>${tag ? `<span class="mec-tag">${tag}</span>` : ''}</div>${html}</div>`;
    const prato = (nome, combo, efeito, txt) => `<div class="mec-prato"><div class="mec-prato-nome">${nome}</div><p>${txt}</p><div class="mec-combo"><span>+ ${combo}</span>${efeito}</div></div>`;
    return `
    <div class="mec-destaque">Em cada interlúdio, cada personagem escolhe <b>até duas</b> das ações abaixo.</div>
    ${this.bloco('Alimentar-se', `
      <p>Não é um lanche qualquer: é uma refeição caprichada. Pode ser algo que o personagem cozinha com cuidado, uma encomenda de um lugar bom ou uma ida a um restaurante específico. Você escolhe <b>um prato</b> e recebe o efeito dele.</p>
      <p>Cada personagem só aproveita <b>uma refeição por interlúdio</b>. O mestre pode pedir que exista um lugar onde conseguir a comida, como um mercado ou o restaurante da pousada.</p>
      <div class="mec-pratos">
        ${prato('Prato Favorito', 'Relaxar', '<b>+2 SAN</b> a mais na recuperação.', 'A comida preferida do personagem, um pouco de conforto no meio do horror.')}
        ${prato('Prato Nutritivo', 'Dormir', 'A recuperação de <b>PV</b> sobe um nível (ex.: dobrada vira triplicada).', 'Uma refeição variada e saudável.')}
        ${prato('Prato Energético', 'Dormir', 'A recuperação de <b>PE</b> sobe um nível (ex.: dobrada vira triplicada).', 'Comida que deixa a mente desperta e concentrada.')}
        ${prato('Prato Rápido', 'Revisar Caso', '<b>+5</b> em um teste de perícia.', 'Fácil de preparar, mas ainda nutritivo: sobra mais tempo pro trabalho.')}
      </div>
      <p class="mec-obs">O efeito do prato só vale se o personagem também fizer a ação indicada no mesmo interlúdio.</p>`)}
    ${this.bloco('Dormir', `
      <p>Uma noite de sono ou um cochilo. O personagem recupera <b>PV e PE</b> a partir do seu <b>limite de PE por rodada</b> (Tabela 1.2), e a qualidade do lugar multiplica esse valor. Exemplo: com NEX 35% o limite é 7, então uma noite normal devolve 7 PV e 7 PE.</p>
      <table class="mec-tabela">
        <thead><tr><th>Condição</th><th>Recupera</th><th>Exemplo de lugar</th></tr></thead>
        <tbody>
          <tr><td><b>Precária</b></td><td>Metade</td><td>Dentro do carro, barraca de acampamento</td></tr>
          <tr><td><b>Normal</b></td><td>Igual ao limite de PE</td><td>Quarto simples com cama e banheiro</td></tr>
          <tr><td><b>Confortável</b></td><td>O dobro</td><td>Hotel ou pousada três estrelas</td></tr>
          <tr><td><b>Luxuosa</b></td><td>O triplo</td><td>Hotel de luxo, serviço vip, comida de alto nível</td></tr>
        </tbody>
      </table>
      <p>A condição disponível depende do <b>limite de crédito</b> do grupo e de onde vocês estão. Numa cidade pequena, por exemplo, nem com crédito alto dá pra ter luxo.</p>
      <p class="mec-obs">Só dá pra dormir uma vez por interlúdio.</p>`)}
    <div class="mec-acoes">
      ${acao('Relaxar', 'SAN', `<p>O personagem faz algo que acha gostoso pra descansar a cabeça. Funciona como <b>Dormir</b>, com a mesma tabela de condições, mas recupera <b>Sanidade</b> no lugar de PV e PE.</p><p>Em grupo rende mais: cada personagem que também relaxar no mesmo interlúdio dá <b>+1 SAN</b> extra a todos os participantes.</p><p class="mec-obs">Uma vez por interlúdio.</p>`)}
      ${acao('Exercitar-se', '+1d6', `<p>Correr, puxar ferro, treinar golpes. Rende um bônus de <b>+1d6</b> pra usar em um teste de <b>Agilidade, Força ou Vigor</b> até o fim da missão.</p><p class="mec-obs">Dá pra juntar vários bônus, até um total igual ao seu Vigor, mas só um por teste.</p>`)}
      ${acao('Ler', '+1d6', `<p>Um livro, artigo ou material útil pras suas perícias ou pro caso (meme da internet não conta). Rende <b>+1d6</b> pra usar em um teste de <b>Intelecto ou Presença</b> até o fim da missão.</p><p class="mec-obs">Dá pra juntar vários bônus, até um total igual ao seu Intelecto, mas só um por teste.</p>`)}
      ${acao('Manutenção', 'Itens', `<p>Consertar um item quebrado. Os PV do item voltam ao máximo.</p>`)}
      ${acao('Revisar Caso', 'Pistas', `<p>Repassar anotações e pistas. Escolha uma cena de investigação que já aconteceu e faça o teste de perícia que fizer sentido, como se estivesse lá de novo. Por exemplo: rever as fotos do local com Percepção. A DT segue as regras de <b>Ações de Investigação</b>.</p><p>Se passar, o personagem acha uma pista daquela cena que tinha escapado. Se não sobrou nenhuma, o mestre confirma que vocês já encontraram tudo.</p><p class="mec-obs">Dá pra usar essa ação duas vezes no mesmo interlúdio.</p>`)}
    </div>
    ${this.bloco('Combos que valem a pena', `
      <p>Como são só duas ações, o jeito de render mais é juntar um prato com a ação que ele potencializa:</p>
      <ul class="mec-lista">
        <li><b>Prato Favorito + Relaxar:</b> recupera mais Sanidade.</li>
        <li><b>Prato Nutritivo + Dormir:</b> recupera mais Vida.</li>
        <li><b>Prato Energético + Dormir:</b> recupera mais Esforço.</li>
        <li><b>Prato Rápido + Revisar Caso:</b> +5 no teste pra achar a pista.</li>
      </ul>`)}
    `;
  },
  patentes() {
    return `
    ${this.bloco('Patentes da Ordem', `
      <p>Conforme você acumula <b>Prestígio</b> (PP) cumprindo missões, sobe de patente dentro da Ordem. Cada patente libera um <b>limite de itens</b> por categoria (I a IV) e um nível de <b>crédito</b> para requisitar equipamento.</p>
      <table class="mec-tab"><tr><th>Patente</th><th>Prestígio</th><th>Itens (I / II / III / IV)</th><th>Crédito</th></tr>
      ${PATENTES.map(p => `<tr><td>${esc(p.nome)}</td><td>${p.pp}</td><td>${p.limite.join(' / ')}</td><td>${esc(p.credito)}</td></tr>`).join('')}</table>
      <p class="mec-obs">Ao escolher a patente na aba Inventário da ficha, os limites de itens e o crédito são preenchidos automaticamente.</p>`)}
    `;
  },
};

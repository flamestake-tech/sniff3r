// ===== Arquivos Secretos 11 (Arthur Cervero e as estradas) =====
// O pacote é quase todo de conto, entrevista e missão. Conteúdo de jogador: a origem Gaudério Abutre.
// As regalias para veículos e a regra opcional Limite de Dados ficam em js/mecanicas.js.
// Textos escritos com palavras próprias; custos, dados e condições conforme o livro.
const AS11 = 'Arquivos Secretos 11';

window.LIVROS_EXTRA = window.LIVROS_EXTRA || [];
LIVROS_EXTRA.push({ nome: AS11, cls: 'fas11', img: 'img/livros/arquivos-secretos-11.jpg', nota: 'Arquivos Secretos 11 (Arthur Cervero e as estradas): pacote de conteúdo oficial de Ordem Paranormal, descrito com palavras próprias.' });

(function () {
  const o = {
    nome: 'Gaudério Abutre', fonte: AS11,
    desc: 'Você rodou com os Gaudérios Abutres. O motoclube ficou para trás, mas o lema continua guiando você: "A gente morre por quem a gente ama".',
    pericias: ['luta', 'pilotagem'], periciasTxt: '', poder: 'Fraternidade Gaudéria',
    poderDesc: 'Uma vez por rodada, quando um aliado adjacente é alvo de um ataque ou efeito, você pode gastar 1 PE para trocar de lugar com ele e virar o alvo. Se fizer isso, no seu próximo turno recebe +2 em testes de ataque contra o agressor.',
  };
  ORIGENS.push(o);
  HABILIDADES.push({ grupo: 'Origens', sub: 'Origens', nome: o.poder, desc: `(${o.nome}) ${o.poderDesc}`, fonte: AS11 });
})();

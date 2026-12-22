// ===== Catálogo base (nomes e estatísticas do livro; descrições resumidas) =====

// [nome, proficiência, tipo, empunhadura, dano, crítico, mult, tipoDano, alcance, categoria, espaços, munição, desc]
// AMEACAS_BASE fica em ameacas-dados.js

function novaAmeaca() {
  return {
    nome: 'Nova ameaça', elemento: 'Sangue', vd: 0, tipo: 'Criatura', tamanho: 'Médio', imagem: '',
    presenca: '', sentidos: '', iniciativa: 0, percepcao: 0, defesa: 10, fortitude: 0, reflexos: 0, vontade: 0,
    pv: 10, resistencias: '', vulnerabilidades: '', imunidades: '', deslocamento: '9m', elementos2: [], periciasL: [], presencaDano: '', fonte: '',
    attrs: { agi: 1, for: 1, int: 1, pre: 1, vig: 1 }, pericias: '',
    habilidades: [], acoes: [], enigma: '', desc: '',
  };
}

const SKINS = {
  Cores: [['Ametista', '#8a2be2'], ['Esmeralda', '#90ee90'], ['Lápis Lazuli', '#0055cc'], ['Obsidiana', '#111'], ['Quartzo', '#fff'], ['Rubi', '#ff0a54']],
  Relíquias: [['Anfitrião', '#7d3cff', '#2ad2a0'], ['O Deus da Morte', '#3a0a0a', '#e02020'], ['O Diabo', '#8b0000', '#ff4040'], ['Máscara do Desespero', '#555', '#e0a030']],
  Elementos: [['Conhecimento', '#e6a800'], ['Energia', '#9b30ff'], ['Morte', '#111'], ['Sangue', '#8b0000'], ['Medo', '#0b0b3a']],
  Orgulho: [['Progresso', 'orgulho:progresso'], ['LGBTQIAPN+', 'orgulho:arco'], ['Lésbica', 'orgulho:lesbica'], ['Gay', 'orgulho:gay'], ['Bissexual', 'orgulho:bi'], ['Transgênero', 'orgulho:trans'], ['Queer', 'orgulho:queer'],
    ['Intersexual', 'orgulho:inter'], ['Assexual', 'orgulho:ace'], ['Pansexual', 'orgulho:pan'], ['Não Binário', 'orgulho:nb'], ['Agênero', 'orgulho:agenero'], ['Arromântico', 'orgulho:aro'], ['Demissexual', 'orgulho:demi'], ['Gênero Fluido', 'orgulho:fluido']],
};

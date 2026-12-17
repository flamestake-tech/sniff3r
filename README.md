# Fichas de Ordem Paranormal — versão simples

Site estático (HTML + CSS + JS puro, sem Node/npm/build) pronto para o GitHub Pages, com Firebase para login Google e dados compartilhados.

## Como publicar

1. **Firebase** (projeto `crispro-c5107` ou outro):
   - *Authentication → Método de login*: ative **Google**.
   - *Authentication → Configurações → Domínios autorizados*: adicione `SEU-USUARIO.github.io`.
   - *Firestore Database*: crie o banco (modo produção) e, em **Regras**, cole o conteúdo de `firestore.rules` e publique.
   - *Configurações do projeto → Seus apps → Web*: copie o objeto `firebaseConfig`.
2. Abra `firebase-config.js` e cole os valores (`apiKey`, `appId`, etc.). Ali também dá para mudar o nome do site (`SITE_NOME`).
3. Suba todos os arquivos desta pasta para um repositório no GitHub e ative *Settings → Pages → Deploy from branch (main / root)*.

Enquanto o `apiKey` estiver como `COLE_SUA_API_KEY`, o site funciona em **modo local**: tudo fica salvo só no navegador (dá para exportar/importar backup pelo menu do avatar).

## O que tem

- **Agentes**: lista (limite 50) com menu Compartilhar / Duplicar / Portrait / Deletar; criação em 4 etapas (Atributos, Origem, Classe, Toques Finais).
- **Ficha**: atributos (lápis para editar, clique para rolar), Sobrevivendo ao Horror (Determinação), Nível, NEX, PE/turno, deslocamento, barras de Vida/Sanidade/Esforço, Defesa/Bloqueio/Esquiva, perícias com dropdown de atributo e treino (0/5/10/15), abas Combate, Habilidades, Rituais, Inventário e Descrição, skins de dados, configurações (privada, mestre edita, qualquer um edita, link de Stream).
- **Rolagens**: card no canto da tela com a cor do dado; ataques mostram ATAQUE | DANO com o detalhe no tooltip. Se o agente estiver numa campanha, a rolagem vai para os Resultados do mestre.
- **Campanhas** (limite 20): convite por link (com Resetar), adicionar agentes, foto de capa, editar; **Escudo do Mestre** com Agentes, Combates (iniciativa, turnos, rodada, dano/cura em ameaças), Investigação (com “visível para jogadores”), Relatórios, Dados (público/privado e dados salvos) e Anotações.
- **Ameaças** e **Homebrew** (limite 50): ameaças, habilidades, rituais e itens próprios, que aparecem em “Minhas …” nos catálogos da ficha e no montador de combate.

## Observações

- As imagens são comprimidas e guardadas dentro dos documentos do Firestore (sem Firebase Storage), então use imagens de tamanho normal.
- O catálogo traz nomes e estatísticas do livro com descrições resumidas. As ameaças oficiais vêm só com VD/tipo/tamanho: use “Duplicar para Homebrew” e preencha a ficha completa.
- As regras impedem que alguém edite ficha alheia sem permissão, mas qualquer pessoa logada consegue *ler* uma ficha se tiver o link (a opção “Ficha privada” esconde na interface).

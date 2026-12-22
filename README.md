# Sniff3r — fichas de Ordem Paranormal RPG

> **Projeto de fã, não oficial.** Ordem Paranormal é uma criação de Rafael Lange (Cellbit), publicada pela Jambô Editora. Este site não tem ligação com eles nem com o C.R.I.S., e não tem fins lucrativos.

O Sniff3r é uma plataforma de fichas para jogar Ordem Paranormal com os amigos. O layout segue o do C.R.I.S. (crisordemparanormal.com), que está sendo encerrado, mas o código foi todo reescrito do zero. Os textos de regras e descrições estão resumidos com palavras próprias.

Obrigado aos desenvolvedores do C.R.I.S. por anos de mesas organizadas.

## Como funciona

É um site estático: HTML, CSS e JavaScript puro, sem Node, npm ou etapa de build. Roda direto no GitHub Pages.

- **Login e dados:** Firebase (login com Google + Firestore). As imagens ficam comprimidas dentro dos próprios documentos, sem Firebase Storage.
- **Modo local:** sem configuração do Firebase, o site roda só no navegador (os dados ficam no `localStorage`). Dá pra exportar e importar backup pelo menu do avatar.

## Publicar

### 1. Firebase

No [Console do Firebase](https://console.firebase.google.com/):

1. **Authentication → Método de login:** ative o **Google**.
2. **Authentication → Configurações → Domínios autorizados:** adicione `SEU-USUARIO.github.io`.
3. **Firestore Database:** crie o banco em modo produção. Em **Regras**, cole o conteúdo de `firestore.rules` e clique em **Publicar**.
4. **Configurações do projeto → Seus apps → Web:** copie o objeto `firebaseConfig`.

### 2. Configuração do site

Copie `firebase-config.exemplo.js` para `firebase-config.js` e cole os valores do `firebaseConfig` (`apiKey`, `appId` etc.). Ali também dá pra mudar o nome que aparece no cabeçalho (`SITE_NOME`).

A configuração web do Firebase não é segredo: quem protege os dados são as regras do Firestore e a lista de domínios autorizados.

### 3. GitHub Pages

Suba os arquivos para a raiz de um repositório e ative **Settings → Pages → Deploy from a branch → main / (root)**.

Ao atualizar o site, suba os arquivos novos por cima. O pacote de atualização não traz `firebase-config.js`, pra não apagar a configuração que já está no repositório.

## O que tem

- **Agentes:** criação em 4 etapas (atributos, origem, classe, toques finais), ficha completa com perícias, ataques, habilidades, rituais, inventário e descrição; barras de Vida, Sanidade e Esforço; Sobrevivendo ao Horror (Determinação e nível).
- **Ferramentas na ficha:** personalização (cores e dados), mecânicas úteis em pop-up, calculadora, compartilhar e configurações (ficha privada, mestre edita, qualquer um edita, retrato para stream).
- **Rolagens:** com som e skins de dado; numa campanha, vão para o log do mestre (públicas ou privadas).
- **Campanhas:** convite por link, capa, escudo do mestre com agentes, combates por iniciativa, investigação, relatórios, dados salvos e anotações.
- **Ameaças:** catálogo do livro e de Sobrevivendo ao Horror, com fundo por elemento.
- **Homebrew:** ameaças, habilidades, rituais e itens próprios (até 100 por usuário), com link de compartilhar.
- **Mecânicas úteis:** regras básicas, elementos, interlúdio e patentes.
- **Importar do C.R.I.S.:** fichas e campanhas pelo link.

## Privacidade

- Ninguém edita a ficha de outra pessoa sem permissão (dono, "mestre edita" ou "qualquer um edita").
- **Ficha privada:** só o dono e o mestre da campanha conseguem abrir. As outras fichas abrem por quem tiver o link, inclusive sem login, para o retrato do OBS funcionar.
- **Homebrew:** a sua lista é só sua; um item compartilhado abre para quem estiver logado e tiver o link.

## Livros

- **Ordem Paranormal RPG** (livro de regras)
- **Sobrevivendo ao Horror**
- **Arquivos Secretos 01** (Agatha e os Transtornados): origens, poderes de ocultista, trilha Maledictólogo, poderes gerais, poderes paranormais de Sangue, rituais, itens e o anulado (`js/arquivos-secretos.js`). Imagens dos livros novos ficam em `img/`, carregadas só quando aparecem na tela.
- **Arquivos Secretos 02** (Hexatombe): poderes de classe, gerais, paranormais e de Intenção, 4 rituais, armas e itens amaldiçoados, recursos, melhoria Acoplável e as criaturas (`js/arquivos-secretos-02.js`). As regras do Hexatombe ficam numa aba própria em Mecânicas.
- **Arquivos Secretos 03** (Hexatombe, parte 2): poderes de classe, gerais, paranormais e de Sacrifício, trilha geral Performático, armas, itens e a armadura dos Couraças (`js/arquivos-secretos-03.js`). Em Mecânicas: Veículos, Criar Ameaças, paixão, animais treinados e mais regras do Hexatombe.
- **Arquivos Secretos 04** (a Produção do Anfitrião): origens, poderes de combatente, especialista e ocultista, poderes gerais, poderes paranormais de Energia, ritual Backup, trilha Granadeiro Blaster, granadas, lançador de granadas e o simulacro (`js/arquivos-secretos-04.js`).
- **Arquivos Secretos 05** (a Transmissão e os Alheios): origens, poderes de classe, poderes gerais, poderes paranormais (incluindo os de Transmissão), trilha Criptologista do Oculto, itens amaldiçoados e as criaturas Alheias (`js/arquivos-secretos-05.js`).
- **Arquivos Secretos 06** (as Indústrias Panacea): origens, poderes de classe, poderes gerais, poderes paranormais, ritual Hesitação Forçada, itens, melhorias para medicamentos, venenos (aba própria nos itens), criaturas e o pessoal da Panacea em Realidade (`js/arquivos-secretos-06.js`). Doenças e a regra Evolução Modular ficam em Mecânicas.
- **Arquivos Secretos 07** (Vampiros): origens, ritual Vampirismo, itens, trilhas Monstruoso para Especialista e Ocultista e as criaturas Incinerado, Stryzga e Apóstata, com uma ficha por estágio (`js/arquivos-secretos-07.js`). As regras debaixo d'água ficam em Mecânicas.
- **Arquivos Secretos 09** (Hell Hunters): origens, poderes de combatente, trilhas Incursor e Piloto de Drone, armas, proteções, drones com modificações e itens (`js/arquivos-secretos-09.js`). As regalias para veículos ficam em Mecânicas.
- **Arquivos Secretos 11** (Arthur Cervero e as estradas): origem Gaudério Abutre (`js/arquivos-secretos-11.js`). Regalias para veículos e a regra Limite de Dados ficam em Mecânicas.
- **Suplemento da Comunidade β-0.5.17** (NÃO OFICIAL, organizado por MidnightDH): origens, trilhas, poderes, rituais, itens e criaturas feitos por fãs (`js/comunidade-1.js` e `js/comunidade-1-ameacas.js`). Livros com `comunidade: true` em `LIVROS_EXTRA` aparecem só no lado Comunidade da chave do carrossel.
- **Expandindo a Fenda v0.78** (NÃO OFICIAL, de João "Portill" Portilho): origens e poderes de origem (`js/comunidade-2.js`), trilhas, poderes de classe, gerais e estilos (`js/comunidade-2-classes.js`), poderes paranormais, armas, itens, venenos e maldições (`js/comunidade-2-itens.js`) e 338 rituais (`js/comunidade-2-rituais.js`). As regras novas do suplemento ficaram de fora.

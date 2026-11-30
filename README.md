# Alento

> Um lugar calmo para ler a Palavra.

Alento é um aplicativo mobile de leitura bíblica feito com React Native e Expo. Ele acolhe quem lê a Bíblia nas tradições **evangélica** e **católica**: a pessoa escolhe a tradição ao abrir o app e o aplicativo passa a mostrar o conjunto de livros e as versões dessa tradição.

O nome vem de *alento*: ânimo, conforto, fôlego. A ideia é uma leitura sem pressa, com visual leve e texto fácil de ler.

**Status:** em desenvolvimento. A tradição evangélica já lê **texto bíblico real** (via API, com cache local). A tradição católica ainda usa **texto de exemplo**.

## Objetivo

Este projeto tem dois objetivos:

1. **Produto:** oferecer uma leitura da Bíblia simples e acolhedora, que respeita o cânon de cada tradição (66 livros na evangélica e 73 na católica).
2. **Portfólio:** praticar e demonstrar uma arquitetura mobile organizada, com separação entre interface, estado e acesso a dados.

## Funcionalidades atuais

- [x] Escolha de tradição (evangélica ou católica) na primeira abertura
- [x] Preferência salva no aparelho, com validação ao carregar
- [x] Lista de livros por testamento, respeitando o cânon da tradição (66 ou 73 livros)
- [x] Lista de capítulos e tela de leitura com navegação entre capítulos
- [x] Configurações: trocar a tradição e a versão a qualquer momento
- [x] Texto bíblico real na tradição evangélica (Almeida 1911 e NVI), via API
- [x] Cache local dos capítulos: o que já foi aberto volta a abrir sem internet
- [x] Linha de copyright da versão exibida na leitura
- [ ] Mensagem clara de "sem conexão" na leitura
- [ ] Texto bíblico da tradição católica
- [ ] Versículo diário, devocional e liturgia do dia (planejados, veja [IDEIAS.md](./IDEIAS.md))

## Tecnologias

- [React Native](https://reactnative.dev/) e [Expo](https://expo.dev/)
- JavaScript
- [React Navigation](https://reactnavigation.org/) (native stack)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) para preferências e cache
- Context API do React para o estado global
- `fetch` para consumir a API de texto bíblico

## Como rodar

Pré-requisitos: [Node.js](https://nodejs.org/) (versão LTS) e o app **Expo Go** no celular, na versão compatível com o SDK do projeto.

```bash
git clone https://github.com/Theuss-fer/Alento-app.git
cd Alento-app
npm install
npx expo start
```

Leia o QR code com o Expo Go. O celular e o computador precisam estar na mesma rede Wi-Fi (ou use `npx expo start --tunnel`). A API usada não exige token.

## Estrutura do projeto

```
App.js                      Provedores e navegação
src/
  navigation/               RootNavigator (fluxo: escolha de tradição -> app)
  screens/                  Tradição, Home, Livros, Capítulos, Leitura, Configurações
  components/               Componentes reutilizáveis (Card, Screen)
  context/                  TraditionContext (tradição e versão, salvas no aparelho)
  services/                 bibleService (acesso ao texto: API com cache ou JSON local)
  data/
    versoes.js              Catálogo de tradições e versões (com a fonte de cada uma)
    livros.js               Lista dos 73 livros, com filtro por tradição
    apiLivros.js            Mapa dos livros para as abreviações e capítulos da API
    biblias/                Texto local em JSON, um arquivo por livro, por versão
  theme/                    Cores, espaçamentos e raios (paleta creme e verde-sálvia)
```

## Decisões técnicas

- **Independente de versão e de fonte.** As telas nunca sabem de onde vem o texto: elas só chamam o `bibleService` (`getCapitulos`, `getCapitulo`). Cada versão do catálogo declara sua `fonte` (`'api'` ou `'local'`), então adicionar uma versão ou trocar a origem do texto não exige mexer na interface.
- **Cache local.** Cada capítulo buscado na API é guardado no aparelho. Como o texto bíblico não muda, o cache não expira: a leitura fica rápida e funciona offline para o que já foi aberto.
- **Dependência de API de terceiros.** A API original que o projeto usava anunciou o encerramento em 01/08/2026, e hoje o app usa uma continuação mantida pela comunidade. Por isso o app depende do cache, da fonte configurável por versão e, no futuro, de uma versão de reserva embutida.
- **Dados corrigidos localmente.** A API informa o número de capítulos errado para Tito e Filemom; a tabela local (`apiLivros.js`) corrige esses valores e também evita uma chamada extra à rede.
- **Cânon por tradição.** Existe uma lista única de 73 livros, com os 7 deuterocanônicos marcados. A tradição evangélica é essa lista filtrada, em vez de duas listas para manter.
- **Navegação condicional.** O `RootNavigator` mostra a tela de escolha de tradição enquanto não há tradição salva e troca para o app sozinho quando ela é definida. Um estado de carregamento evita que essa tela apareça por um instante para quem já escolheu.
- **Preferências validadas.** O que vem do `AsyncStorage` só é aceito se a tradição existir e a versão pertencer a ela.
- **Tema centralizado.** Cores, espaçamentos e raios ficam em `src/theme`, e as telas não usam valores soltos.

## Fonte do texto bíblico e direitos autorais

- **Tradição evangélica:** o texto vem da API [ABíbliaDigital](https://abibliadigital.api.br), projeto comunitário. As versões disponíveis no app são **Almeida 1911** e **NVI**.
- **Tradição católica:** por enquanto, texto de exemplo em `src/data/biblias`. O plano é usar uma tradução em domínio público ou com licença aberta, com a origem e a licença confirmadas antes do uso.

Sobre licenças:
- A licença MIT da API cobre o **código dela**, não os textos bíblicos.
- A **NVI** pertence à Biblica/Editora Vida. Este repositório não distribui o texto: o app o exibe a partir da API, com a indicação de copyright. Não há licença própria, então publicar nas lojas exigiria autorização da editora.
- A **Almeida 1911** é uma edição antiga, provavelmente de domínio público, mas os direitos da edição fornecida pela API ainda precisam ser confirmados.
- Versões como NVT, NTLH, Ave-Maria, Pastoral e Jerusalém também têm direitos autorais e só entrariam com autorização.

## Roadmap

As ideias e a ordem de prioridade estão em [IDEIAS.md](./IDEIAS.md). Em resumo: mensagem de "sem conexão", versículo diário, devocional, texto da tradição católica, liturgia do dia, planos de leitura, orações e favoritos.

## Autor

Feito por [Matheus Barros Ferreira](https://github.com/Theuss-fer).

# Ideias do Alento

Lista viva de ideias e decisões. Regra de uso: ideia nova entra em **Para analisar**, em uma linha, sem implementar na hora. Quando for aprovada, vai para **Planejadas**, em ordem de prioridade. Ao terminar, passa para **Feitas**. O que for descartado fica registrado com o motivo.

## Planejadas (em ordem de prioridade)

1. **Mensagem de "sem conexão" na leitura.** Hoje a tela diz "Capítulo indisponível nesta versão" tanto quando o capítulo não existe quanto quando a internet falha. O `getCapitulo` deve distinguir três resultados (texto, não existe, erro de rede), e a tela mostra uma mensagem para cada um, com botão "Tentar de novo" no caso de rede.
2. **Versículo diário** na Home. Lista de referências **por tradição** (sem texto), escolhida pelo dia do ano, com o texto vindo da versão selecionada. Atenção: a numeração dos Salmos na Vulgata (base de algumas traduções católicas) difere da moderna, então as referências católicas precisam ser conferidas na versão usada.
3. **Devocional do dia**, ligado ao versículo diário: referência, reflexão curta, oração e uma pergunta para pensar. Conteúdo próprio e curto (começar com poucos devocionais escritos à mão), guardado em dados locais.
4. **Texto bíblico da tradição católica.** Verificar a origem e a licença do BCOL (SourceForge) ou extrair e revisar a tradução de Figueiredo (domínio público, mas só há digitalizações em PDF, em português antigo). Começar com poucos livros (João, Salmos, Sabedoria); os demais continuam como "Sem texto nesta versão".
5. **Liturgia do dia (católica), em fases:**
   - Fase 1: cartão "Liturgia de hoje" que abre a página oficial (CNBB ou outra fonte confiável). Não depende de dados nem de licença.
   - Fase 2: usar só as **referências** das leituras do dia e mostrar o texto da versão católica escolhida. Pesquisa: a Catholic Readings API (gratuita, MIT, JSON estático) entrega as referências de cada dia, mas **em inglês, com o calendário dos EUA e dados só de 2025 e 2026**; seguir o calendário brasileiro (CNBB) exigiria outra fonte ou dados próprios.
   - Fase 3 (talvez nunca): texto oficial da liturgia. Pertence à CNBB e só com autorização.
6. **Planos diários de leitura** (ex.: um livro em 21 dias). Guardar só as referências de cada dia e o progresso no aparelho, sem depender de licença de texto.
7. **Orações** (criar, listar, marcar como respondida) e **favoritos**.

## Para analisar

- **Resumo por capítulo.** Gerado com IA, de forma descritiva (o que o capítulo narra, sem interpretação), marcado como "gerado por IA" e revisado. Gerar uma vez e guardar. A chave da IA não pode ficar no app, então precisa de backend (o projeto da IA Cristã em Spring Boot pode servir).
- **Devocional gerado por IA**, via o mesmo backend, como evolução do devocional com conteúdo próprio.
- **Versão padrão da evangélica.** A Almeida 1911 usa português antigo (`valle`, `oleo`); avaliar outra versão como padrão (a ordem no catálogo define).
- **Versão de reserva embutida** para a tradição evangélica, caso a API fique fora do ar, e/ou hospedar uma cópia própria da API.
- **Autenticação e sincronização** (Firebase Auth e Firestore). Avaliar se vale para o escopo do portfólio.
- **Ajustes de leitura:** voltar ao topo ao trocar de capítulo, tamanho da fonte, "continuar de onde parou".
- **Lista de livros:** mostrar "Sem texto nesta versão" nos livros que a versão ainda não tem.
- **Modo escuro**, mantendo a paleta creme e verde-sálvia como padrão.

## Pendências de acabamento

- Remover a versão de exemplo da tradição evangélica (e o registro dela em `biblias/index.js`), agora que existem versões reais
- Prints das telas no README
- Ícone e splash definitivos (os atuais são do template)
- Trocar `com.seunome.alento` no `app.json` pelo identificador do pacote definitivo (não muda depois de publicado)
- Mover o `Screen` para `src/components`, se ainda estiver em `src/screens`

## Feitas

- [x] Tema centralizado (cores, espaçamentos, raios) e componentes `Card` e `Screen`
- [x] Escolha de tradição na primeira abertura, com preferência salva e validada
- [x] Navegação condicional (escolha de tradição ou Home) com tela de carregamento
- [x] Dados dos livros: 66 (evangélica) e 73 (católica) a partir de uma lista única
- [x] `bibleService` independente de versão e de fonte (`api` ou `local`)
- [x] Telas de Livros, Capítulos e Leitura (anterior e próximo, copyright da versão)
- [x] Configurações: trocar tradição e versão
- [x] Texto real da tradição evangélica via API (Almeida 1911 e NVI), com cache local e leitura offline dos capítulos já abertos
- [x] Mapa de livros da API com os capítulos de Tito e Filemom corrigidos

## Descartadas

- **Copiar e colar capítulos de versões com copyright** (NVI, NTLH, Ave-Maria, Pastoral etc.). Motivo: direitos autorais das editoras; o caminho é API ou texto livre.
- **Usar a API original e o token dela.** Motivo: o projeto original foi encerrado em 01/08/2026; o app usa a continuação comunitária, que não exige token.

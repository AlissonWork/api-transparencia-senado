# Diário de bordo — Transparência Senado

Registro semanal da ação de extensão (projeto individual de Alisson dos Santos Nascimento). É o
registro que:

- **comprova as 28 horas** de execução autônoma por integrante (as horas de extensão que acontecem
  fora dos encontros de sexta);
- alimenta a dimensão **D4 da rubrica** (registro do processo);
- é conferido contra a **autoavaliação** de cada um em 04/12;
- vira matéria-prima dos indicadores de **condições de desenvolvimento** e **impacto na formação**.

## Como preencher

- **Uma entrada por semana**, mesmo nas semanas em que nada andou — principalmente nessas.
- **Cinco linhas bastam.** Diário longo não é lido nem pela própria equipe.
- **Escreva no dia.** Diário reconstruído em novembro é ficção, e se percebe.
- Quando um papel mudar de mão, registre aqui.
- Obstáculo é informação, não desculpa: anote o que travou e por quanto tempo.

---

## Entradas

### Semana de 18/09

**Quem trabalhou e quanto:** Alisson — 1:30h

**O que foi feito:**

- Leitura das diretrizes da disciplina e organização da estrutura inicial do repositório.
- Escolha da Trilha A e definição do problema focado na transparência dos gastos do Senado Federal para o cidadão comum.

**Obstáculo:** Atraso na definição da equipa e do escopo. Resolvido com a decisão de assumir o projeto de forma individual.

**Contato com o público:** Nenhum ainda.

**Evidência coletada:** Nenhuma.

**Próxima semana:** Finalizar o rascunho do plano de ação e registar a entrada do diário referente ao dia 25/09.

---

### Semana de 25/09

**Quem trabalhou e quanto:** Alisson — 6h (3h em 25/09, 3h em 27/09)

**O que foi feito:**

- 25/09: documentos da disciplina movidos para `disciplina/` e README do projeto criado na raiz.
- 25/09: plano de ação preenchido: problema, público, fontes (CEAPS em domínio público, base
  atualizada em 23/09/2026), cronograma e indicadores.
- 25/09: público definido: vizinhos do bairro e clientes, adultos que não programam. Duas pessoas
  identificadas (um vizinho e um cliente).
- 27/09: ambiente preparado (Node 24 LTS, pnpm, Docker) e banco de produção criado no Supabase.
- 27/09: monorepo criado (pnpm workspaces, TypeScript) com a API Fastify respondendo `GET /health`
  e o primeiro teste automatizado (Vitest). Entrou na `main` pelo PR #3 (issue #2).
- 27/09: Postgres local com Docker Compose e pacote `packages/db` com Prisma.
- 27/09: modelagem do banco a partir dos dados reais do Senado (14.455 despesas de 88 senadores em
  2026), documentada em `docs/banco-de-dados.md`. Remuneração dos senadores incluída no escopo do
  Marco 2.

**Obstáculo:**

- A primeira escolha de público ("cidadãos") era genérica demais. Resolvido trocando por um grupo
  concreto do convívio direto, mais fácil de alcançar.
- A versão "latest" do Prisma era uma release candidate (8.0.0-rc) que trazia 319 pacotes
  estranhos ao projeto. Resolvido fixando a versão estável 7.10.0 (~30 min).
- A porta do Postgres no Docker não ficou acessível no Windows. Resolvido recriando o container.

**Contato com o público:** nenhum ainda. Duas pessoas identificadas para a primeira conversa.

**Evidência coletada:** nenhuma.

**Próxima semana:** implementar o schema no Prisma, a sincronização com o Senado e a rota de gastos
de um senador por ano; publicar a API (Marco 1, 02/10) e preparar a primeira conversa, marcada para
08/10, com uma das duas pessoas.

---

### Semana de 02/10

**Quem trabalhou e quanto:** Alisson — 6h30 (1h30 em 29/09, 2h em 01/10, 3h em 02/10)

**O que foi feito:**

- 29/09: schema do banco implementado no Prisma (senadores, categorias, despesas, sincronizações e
  remunerações), migration inicial e cliente do banco com o adapter do Postgres. Entrou na `main`
  pelo PR #14 (issue #4).
- 29/09: VS Code configurado (autosave, Prettier, formatador do Prisma) e `.prettierrc` no projeto.
- 01/10: segunda migration (tipo do documento da despesa) e início do sync: busca e validação das
  despesas da CEAPS com Zod, descartando o campo `detalhamento` (dado pessoal de assessores).
- 02/10: sync gravando senadores, categorias e despesas numa transação: 14.563 despesas de 89
  senadores, com soma (R$ 23.191.729,08) idêntica à da fonte.
- 02/10: rota `GET /senadores/{codigo}/gastos?ano=`; o total do senador 5926 (R$ 362.234,49) confere
  com o resumo oficial do Senado. Testes de integração com banco de teste separado (5 testes).
- 02/10: README com o passo a passo para rodar localmente, ficha do Marco 1 e plano ajustado.
- 04/10: README seguido do zero num clone novo do repositório: instalação, banco, sync (14.563
  despesas), rota de gastos e os 5 testes funcionaram. Entrega do Marco 1 marcada com a tag `v0.1.0`.

**Obstáculo:**

- 28/09 sem avanço no projeto; o atraso foi compensado em 29/09 e 01/10.
- O banco respondia "Authentication failed" porque outro container Postgres, de outro projeto,
  ocupava a porta 5432. Resolvido parando o outro container (~20 min).
- Um colega seguiu o README num clone limpo, em outra máquina, e o `corepack enable pnpm` falhou com
  "operação não permitida" (Node em pasta protegida do Windows). README corrigido com a causa e duas
  saídas: terminal como administrador ou `npm install -g pnpm@12.6.0`.
- A publicação na internet saiu do Marco 1 por orientação do professor e passou para o Marco 3;
  plano e ficha do marco ajustados.

**Contato com o público:** nenhum ainda. Primeira conversa marcada para 08/10.

**Evidência coletada:** nenhuma.

**Próxima semana:** sync dos senadores pela API legislativa (partido, UF, quem está em exercício),
primeira conversa com o público em 08/10 e as rotas que o portal vai usar (Marco 2).

---

### Semana de 09/10

**Quem trabalhou e quanto:** Alisson — 3h (2h em 07/10, 1h em 08/10)

**O que foi feito:**

- 07/10: issues do Marco 2 organizadas no milestone "Marco 2" (13/11): máscara de CPF (#5), CI (#7),
  sync dos senadores (#17), rotas de lista e perfil (#18), portal React (#19), uso pelo público (#20)
  e LICENSE (#21).
- 07/10: máscara de CPF no sync, antes de gravar no banco (LGPD): CPF vira `***.456.789-**` e CNPJ
  só tem a pontuação padronizada. Função pura com 5 testes Vitest, os primeiros do pacote `sync`.
  Entrou na `main` pelo PR #23 (fecha #5).
- 07/10: conferência no banco depois do sync: nenhum CPF de fornecedor nos dados de 2026 e 3
  despesas com documento de 13 dígitos (provável CNPJ digitado sem um zero na origem), mantidas como
  vieram.
- 07/10: licença MIT adicionada ao repositório (PR #24, fecha #21).
- 08/10: workflow de CI no GitHub Actions (instalação limpa, Postgres temporário, migrations, build
  e testes) na branch `chore/ci-github-actions`.
- 08/10: email ao vizinho com os Campos 1 e 3 do plano de ação e três perguntas (prova dos nove).

**Obstáculo:**

- O teste do valor vazio pegou um erro na primeira versão da máscara: tudo que não tinha 11 dígitos
  era formatado como CNPJ, e o vazio virava `../-`. Resolvido tratando só os formatos conhecidos
  (11 e 14 dígitos) e devolvendo o resto sem alteração (~15 min).
- A primeira conversa, planejada para ser pessoalmente, foi feita por email.

**Contato com o público:** email enviado ao vizinho em 08/10, sem resposta até o fim da semana.

**Evidência coletada:** registro do envio em `disciplina/evidencias.csv`.

**Próxima semana:** abrir o PR da CI, cobrar a resposta do email e começar o sync dos senadores pela
API legislativa (#17).

---

### Semana de 16/10

**Quem trabalhou e quanto:** Alisson — 2h30 (30min em 13/10; 2h em 15/10 e 16/10)

**O que foi feito:**

- 13/10: PR #25 aberto com a CI (fecha #7); primeira execução do workflow no GitHub Actions.
- 13/10: conversa pessoal com o vizinho para pedir a resposta do email de 08/10.
- 15/10 e 16/10: sync dos senadores pela API legislativa (fecha #17): nome completo, partido, UF,
  foto (em https) e quem está em exercício, validados com Zod. A API legislativa tem 81 senadores
  em exercício e a CEAPS de 2026 tem 89: os 8 a mais exerceram o mandato em parte do ano (por
  exemplo, suplentes) e ficam com `em_exercicio = false`.

**Obstáculo:** o email de 08/10 ficou sem resposta até 13/10; a conversa pessoal foi a forma de
retomar o contato, e a resposta chegou no dia seguinte.

**Contato com o público:** conversa pessoal com o vizinho em 13/10. Em 14/10 ele respondeu por email
as três perguntas da prova dos nove:

1. Que problema o projeto resolve: "Fica mais fácil de acompanhar os políticos em quem eu penso em
   votar." Explicou com as próprias palavras e não apontou palavra difícil.
2. O que perguntaria sobre os gastos: "Qual maior gasto deles."
3. Se usaria: "Sim, para ficar melhor informado sobre esses assuntos."

Resultado: ele entendeu os Campos 1 e 3 sem explicação oral, e o item da prova dos nove foi marcado
no `plano-de-acao.md`. A pergunta dele ("qual o maior gasto") confirma o que o portal precisa
mostrar primeiro: os gastos por categoria, do maior para o menor.

**Evidência coletada:** print da resposta, sem nome e email, em
`disciplina/evidencias/2026-10-14-resposta-vizinho.png`, e registro em `disciplina/evidencias.csv`.

**Próxima semana:** rotas de lista e perfil de senadores (#18) e início do portal React (#19).

---

### Semana de 23/10

**Quem trabalhou e quanto:** Alisson — 3h (2h em 19/10; 1h em 21/10)

**O que foi feito:**

- 19/10: rota `GET /senadores?ano=` com o total gasto no ano por senador, do maior para o menor,
  e filtros por UF, partido e em exercício. A lista mostra os 89 senadores da CEAPS, inclusive
  quem saiu do cargo, porque esconder o gasto de quem saiu iria contra a transparência (#18).
- 19/10: primeira camada de repository na API: as consultas ao banco saem da rota, que fica só com
  validação e respostas HTTP.
- 21/10: rota `GET /senadores/{codigo}` com o perfil do senador e os anos em que ele tem despesa,
  para o seletor de ano do portal; README atualizado com as rotas novas (#18).

**Aprendizado:** a diferença entre uma API CRUD e uma API de consulta; por que somar no banco
(`groupBy`) em vez de no JavaScript; o problema N+1 (uma consulta por senador); e por que a lista
parte dos senadores e não das despesas: quem não gastou nada precisa aparecer com zero, e não sumir.

**Obstáculo:** com dois arquivos de teste usando o mesmo banco, um apagaria os dados do outro se
rodassem ao mesmo tempo. Resolvido rodando um arquivo de teste por vez (`fileParallelism: false`).
Na rota de perfil, a validação lia `request.query` em vez de `request.params`, e todas as
chamadas davam 400; os testes de sucesso pegaram o erro, e o teste do código inválido passava
por acaso (falso positivo).

**Contato com o público:** nenhum novo nesta semana.

**Evidência coletada:** nenhuma nova.

**Próxima semana:** portal React (#19) com a lista de senadores e a página de perfil; mostrar ao
vizinho e ao cliente (#20).

---

### Semana de 30/10

**Quem trabalhou e quanto:** Alisson — 7h (2h30 em 24/10; 2h30 em 26/10; 2h em 30/10)

**O que foi feito:**

- 23/10: design do portal escolhido a partir de rascunhos: visual de portal público, cantos retos,
  cores claras, fonte legível (Atkinson Hyperlegible), barra de acessibilidade, tabela no computador
  e cards no celular. Nome "De Olho na Cota" e paleta verde-petróleo ainda provisórios.
- 24/10: esqueleto do portal em `apps/web` (Vite, React, Tailwind e React Router) com o layout
  comum, a página "Sobre os dados" e a página de "não encontrada"; `pnpm dev` passou a subir a API
  e o portal juntos. A API passou a liberar o portal pelo CORS, com teste de que outro site não é
  liberado (#19).
- 26/10: página inicial com a lista de senadores do ano, do maior para o menor gasto, faixa de
  resumo, busca por nome e filtros por estado, partido e "só quem está no cargo". Os filtros ficam
  no endereço (`/?uf=CE`), então o link pode ser enviado já filtrado (#19).
- 26/10: página do perfil do senador com o seletor de ano, o total gasto, a posição entre os
  senadores, a frase com o maior gasto, os gastos por categoria (gráfico de 10 quadradinhos), os
  colegas do mesmo estado e o link para conferir no site do Senado (#19).
- 30/10: acabamento do portal (#19, PR #35): o tamanho de letra escolhido fica salvo no navegador,
  os botões A− e A+ ficam apagados no limite, contorno de foco para quem navega pelo teclado e os
  primeiros testes do `apps/web` (formatação de valores, gráfico de quadradinhos e avisos, com
  Vitest, jsdom e Testing Library). O modo de alto contraste foi descartado.
- 30/10: nomes curtos das categorias de gasto (#11, PR #36): o perfil passou a mostrar
  "Passagens" ou "Material de escritório" em vez do nome oficial de duas linhas. A função
  `semearCategorias` grava as 8 categorias e pode rodar várias vezes sem duplicar.
- 30/10: conferência do total da senadora Soraya Thronicke com o site do Senado (ver Obstáculo).

**Aprendizado:** o que é CORS e por que o navegador bloqueia uma página de ler outra origem; por
que o estado do React muda com `setNivel` e não com uma variável comum; `useEffect` com limpeza;
união discriminada para os estados carregando, erro e pronto; filtros guardados no endereço com
`useSearchParams`; `Promise.all` para fazer duas buscas ao mesmo tempo; e o `key` para o React
recriar um componente ao trocar de senador. Em 30/10: testar componente React sem navegador (jsdom
e Testing Library), função falsa (`vi.fn`) para conferir o clique em "Tentar de novo", Prisma falso
para testar sem banco, e operação idempotente com `upsert` (rodar duas vezes dá o mesmo resultado).

**Obstáculo:**

- O teste "não libera um site qualquer" falhou: com a origem passada como texto, o `@fastify/cors`
  manda o cabeçalho para qualquer site. Resolvido passando uma lista de origens (~15 min). O teste
  do caso negativo foi o que pegou o erro.
- 30/10: o total de 2026 da senadora Soraya Thronicke no portal ficou R$ 15.264,87 abaixo do site
  do Senado. A diferença inteira estava em Transporte e Aluguel: eram notas lançadas pelo Senado depois do último sync (16/10). Não era erro no código; o dado
  local estava desatualizado. Solução: rodar o sync de novo antes de mostrar ao público.

**Contato com o público:** nenhum novo nesta semana.

**Evidência coletada:** nenhuma nova.

**Próxima semana:** acabamento do portal (alto contraste, celular e build na CI) e mostrar o portal
pessoalmente ao vizinho e ao cliente (#20), registrando o retorno no `evidencias.csv`.

---

### Semana de 06/11

**Quem trabalhou e quanto:** Alisson — 0h

**O que foi feito:** nada nesta semana; o projeto ficou parado.

**Obstáculo:** a pausa atrasou a apresentação do portal ao público, que estava prevista para 07 a
10/11.

**Contato com o público:** nenhum. A apresentação do portal ao vizinho e ao cliente, prevista para
esta semana, ficou para a semana seguinte.

**Evidência coletada:** nenhuma nova.

**Próxima semana:** mostrar o portal ao vizinho e registrar o retorno (#20); começar a investigação
da remuneração dos senadores; fechar `marco-2.md` e marcar a tag `v0.2.0` até 13/11.

---

### Semana de 13/11

**Quem trabalhou e quanto:** Alisson — 5h (3h em 11/11; 2h em 12/11)

**O que foi feito:**

- 11/11: conferência do que faltava para o Marco 2: o #11 entrou na `main` em 30/10 (PR #36) e, do
  milestone, só a #20 (uso pelo público) segue aberta. Diário das semanas de 30/10 e 06/11 e
  `marco-2.md` atualizados.
- 11/11: sync rodado de novo (16.505 despesas). O total da senadora conferida em 30/10 bateu com o
  site do Senado: a diferença era só sync desatualizado.
- 11/11: investigação da folha de pagamento do Senado: os senadores aparecem nela pelo nome
  completo, então o salário entrou no Marco 2.
- 11/11 e 12/11: sync do salário (`apps/sync/src/folha.ts`): converte o dinheiro em texto
  ("46.366,19") para número, valida as linhas com Zod e grava 902 linhas dos 81 senadores em
  exercício, com testes unitários.
- 12/11: rota `GET /senadores/{codigo}/remuneracao?ano=` com 4 testes de integração, e seção
  "Salário" no perfil do senador.
- 12/11: portal ajustado para celular (sem rolagem lateral de 320 a 1280 px) e nova identidade
  visual: logo da lupa com estrela, paleta verde, amarela e azul, favicon e guia em
  `docs/identidade/`. Tudo entrou na `main` pelo PR #38.
- 12/11: o portal foi mostrado ao vizinho numa chamada de vídeo, e ele respondeu por email (#20).

**Aprendizado:** comparar textos de fontes diferentes exige normalizar antes (acento, maiúscula,
espaços e partículas como "de"), e um teste deve provar o que diz: um teste passava sem conferir
de verdade que um campo era descartado, porque o campo nem estava no dado de entrada. Também: um
`git push` de branch nova precisa de `-u origin <branch>` para ligar a branch local à remota, e
depois do Rebase and merge a branch local só sai com `git branch -D`, porque os commits ganham
hashes novos na `main`.

**Obstáculo:** um nome de senadora tinha "DE" na folha e não no cadastro (resolvido normalizando,
81 de 81); valores nulos na folha pararam o primeiro sync (nulo vira zero, com teste). As outras
novidades planejadas (cota por estado, comparação, mapa) ficaram para o Marco 3.

**Contato com o público:** 12/11, chamada de vídeo com o vizinho do bairro mostrando o portal
(lista, ranking e perfil de uma senadora). No mesmo dia ele respondeu por email: descobriu que uma
senadora "gasta muito dinheiro", acha que "o portal serve seu propósito", entendeu a parte do
salário e "mandaria, principalmente em época de eleição". O cliente ainda não usou o portal.

**Evidência coletada:** prints da chamada e da resposta, sem o nome dele, em
`disciplina/evidencias/2026-11-12-*.png`, e duas linhas no `disciplina/evidencias.csv`.

**Próxima semana:** Marco 3: publicar a API e o portal na internet, contar visitantes, sync
automático diário, mostrar ao cliente e começar a cota por estado.

---

### Semana de 20/11

**Quem trabalhou e quanto:** Alisson — 0h

**O que foi feito:** Nada no código nem nos documentos nesta semana. A tag `v0.2.0` e a apresentação do Marco 2 foram
em 13/11 (semana anterior).

**Obstáculo:** uma demanda grande do trabalho ocupou a semana inteira e não sobrou tempo para o
projeto. O tempo parado foi compensado na semana seguinte, que concentrou o fechamento do Marco 3.

**Contato com o público:** nenhum nesta semana.

**Evidência coletada:** nenhuma.

**Próxima semana:** ler a devolutiva do Marco 2, terminar as novidades do portal e publicar a API e o
portal na internet.

---

### Semana de 27/11

**Quem trabalhou e quanto:** Alisson — 16h (4h em 23/11; 5h em 25/11; 6h em 26/11; 1h em 27/11)

**O que foi feito:**

- 23/11: devolutiva do Marco 2 lida; a ficha `marco-2.md` ficou sem as marcas de rascunho.
- 23/11: rota `GET /sincronizacao`, que devolve a data do último sync que deu certo, com 4 testes, e
  o rodapé do portal passou a mostrar "Atualizado em DD/MM".
- 23/11: a tabela do salário mês a mês foi descartada (o subsídio é fixo e o líquido quase não muda)
  e trocada pelos **gastos da cota mês a mês** no perfil: a rota de gastos ganhou `porMes` e o
  perfil, uma tabela com barras, com o maior mês destacado.
- 25/11: página **Comparar** (`/comparar?a=&b=`): dois senadores lado a lado, com o estado guardado
  no endereço (link compartilhável) e a lógica de juntar categorias e meses separada da tela, com
  testes. Os botões A-/A+ ficaram só no computador, porque no celular causavam rolagem lateral.
- 25/11: o portal mostrava 92 senadores "no cargo" contra 81 cadeiras. Não era erro no código: o
  banco estava desatualizado desde 12/11. Depois do sync, o perfil passou a mostrar o selo de
  suplente em exercício.
- 26/11: hospedagem decidida comparando Vercel, Render, Fly.io e Azure: tudo na Vercel, com o
  banco no Supabase. Banco de produção criado (3 migrations e sync: 17.388 despesas, 92 senadores e
  902 linhas de salário), API publicada como função _serverless_ e portal na CDN (PRs #45 e #46).
- 26/11: senha do banco trocada, porque tinha aparecido numa conversa durante o deploy.
- 26/11: README com os endereços públicos, a seção "Hospedagem e deploy" (diagrama, porquê da
  Vercel, CI e CD) e a página do portal; coleção do Bruno com o ambiente de produção.
- 26/11: documentação interativa da API com Swagger em `/docs` (PR #47), gerada dos mesmos schemas
  Zod que validam as requisições, e a `main` passou a exigir o check "testes" para aceitar PR.
- 27/11: o link do portal publicado foi enviado ao cliente, que usou o portal sozinho no celular
  (#20), e esta ficha do Marco 3 foi preenchida com as evidências.

**Aprendizado:** a diferença entre site estático (arquivos prontos na CDN) e função _serverless_
(código que liga quando chega requisição), e por que uma função precisa de um _pooler_ de conexões
com o banco (porta 6543) enquanto o sync usa a conexão direta (5432). Também: variável `VITE_` entra
no build, então trocar o valor exige novo deploy; um caractere como `#` na senha quebra a URL e vai
codificado (`%23`); e guardar o estado da página no endereço deixa qualquer tela compartilhável.

**Obstáculo:** o deploy da API levou cerca de 3h de erros em sequência: o Supabase pausado por
falta de uso, a senha com `#`, a Vercel sem achar o arquivo de entrada, o cache pulando a geração do
Prisma, o pacote do banco apontando para `.ts`, o `await` no `listen()` travando a inicialização e
a `DATABASE_URL` colada com defeito. Cada um foi resolvido lendo o log da Vercel, e os ajustes estão
explicados no README. O sync segue manual, do PC; automatizá-lo uma vez por dia é o próximo passo.

**Contato com o público:** 27/11, às 17h12, o link do portal publicado
(<https://de-olho-na-cota.vercel.app>) foi enviado ao cliente por WhatsApp, com 3 tarefas (achar um
senador do seu estado, ver em que ele mais gastou e comparar dois senadores) e 4 perguntas. Ele fez
as tarefas sozinho, no próprio celular, sem ninguém do projeto por perto: às 17h16 mandou o print da
tela Comparar com dois senadores escolhidos por ele e às 17h17 respondeu que conseguiu fazer as 3
coisas ("Sim"), que nada ficou confuso ("Não"), que o que mais chamou atenção foi a "Facilidade de
usar o site" e que usaria de novo ou mostraria para alguém ("Sim"). Com isso, as duas pessoas de
fora do plano (o vizinho e o cliente) já usaram o portal, e o cliente usou o endereço público.

**Evidência coletada:** prints sem o nome e a foto do contato, em `disciplina/evidencias/`:
[mensagem enviada](evidencias/2026-11-27-mensagem-ao-cliente.png),
[tela Comparar no celular dele](evidencias/2026-11-27-cliente-comparar.png) e
[respostas às 4 perguntas](evidencias/2026-11-27-resposta-cliente.png); três linhas no
`disciplina/evidencias.csv`.

**Próxima semana:** socialização e autoavaliação em 04/12 (demonstração ao vivo consultando o
senador de alguém da plateia, com plano B gravado). Antes disso: contador de acessos para medir os
visitantes únicos, cache HTTP nas respostas da API, sync automático diário e divulgação do link no
LinkedIn.

---

### Semana de 04/12

**Quem trabalhou e quanto:** Alisson — __h (__h em 30/11; __h em 03/12)

**O que foi feito:**

- 30/11: teste no GitHub Actions mostrou que os servidores do GitHub alcançam a API do Senado (a
  nuvem usada no desenvolvimento recebia 403). Com isso o sync diário pôde sair do PC.
- 30/11: o sync passou a escolher os anos pela data (o ano atual e, em janeiro, também o anterior,
  por causa dos reembolsos atrasados), com 8 testes, no lugar do ano 2026 fixo no código.
- 03/12: rota `GET /anos` e o portal passaram a mostrar o ano mais recente com dados. Sync diário
  automático pelo GitHub Actions às 03:00 de Fortaleza; a primeira execução gravou 17.654
  despesas, 91 senadores e 1.070 linhas de salário no banco de produção.
- 03/12: cache HTTP nas respostas da API (a CDN da Vercel guarda por 1 hora, já que os dados mudam
  uma vez por dia) e contador de acessos no portal (`GET /acessos`: visitas no total, no mês e
  visitantes únicos, por origem, sem guardar IP). No celular, a barra de acessibilidade some
  (PR #51 e seguinte).
- 03/12: roteiro da socialização e autoavaliação preenchidos.

**Aprendizado:** como o cabeçalho `Cache-Control` divide o trabalho entre o navegador (`max-age`)
e a CDN (`s-maxage`), por que uma resposta de erro não pode ir para o cache, e que `Vary: Origin`
evita que a CDN entregue a um site a resposta feita para outro. Também a diferença entre
`localStorage` (lembra o navegador, serve para visitantes únicos) e `sessionStorage` (some ao fechar
a aba, serve para contar visitas).

**Obstáculo:** a primeira versão do contador contava só 1 vez por navegador, e o número parecia
parado; foi trocada para contar visitas e visitantes únicos. A migração do banco de produção falhou
duas vezes por erro de comando no terminal (variável em linha separada), resolvido no mesmo dia.

**Contato com o público:** divulgação do link do portal no LinkedIn, com `?origem=linkedin` para
contar quem veio de lá. Resultado: __ visitas e __ visitantes únicos até __/12 (a preencher com
`GET /acessos`).

**Evidência coletada:** print de `https://api-transparencia-senado.vercel.app/acessos`, a salvar em
`disciplina/evidencias/2026-12-04-acessos.png`, e uma linha de contagem no `evidencias.csv`.

**Próxima semana:** encerramento em 11/12 (devolutiva das notas). O portal e o sync diário
continuam no ar depois da disciplina.

---

## O que conta como evidência

| Serve                                     | Não serve                                       |
| :---------------------------------------- | :---------------------------------------------- |
| Mensagem de alguém de fora que usou       | Captura de tela rodando na sua máquina          |
| Registro de acessos ao endereço público   | "Divulgamos nas redes", sem número              |
| Lista de presença ou inscrição em oficina | Retorno de colega da própria turma              |
| Retorno escrito, mesmo curto              | Número coletado uma vez, no dia da apresentação |

Guarde as evidências numa pasta do repositório, com data no nome do arquivo. Evidência é subproduto
de rotina, não tarefa da última semana.

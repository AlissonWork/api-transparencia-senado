# Autoavaliação — Alisson

Entrega em 04/12, junto da socialização. Dimensão **D5** da rubrica. Tudo o que está aqui pode ser
conferido no [diário de bordo](diario-de-bordo.md), nas fichas dos marcos e no histórico do
repositório.

- **Nome:** Alisson dos Santos Nascimento
- **Equipe e trilha:** individual, Trilha A (API pública de dados abertos)

---

## Parte 1 — O que você fez

**1. Qual era o seu papel declarado no plano? Ele mudou durante o semestre? Por quê?**

O plano (Campo 5) declara os três papéis para mim, porque o projeto é individual: desenvolvimento e
publicação, contato com o público e registro. Não mudou. O que mudou foi o peso de cada um: até o
Marco 2 quase todo o tempo foi de desenvolvimento, e a partir de 27/11 o contato com o público e a
publicação passaram na frente, porque o Marco 3 exigia o produto no ar e usado por alguém de fora.

**2. As três coisas mais substanciais que *você* produziu ou conduziu.**

1. **A API e o sync com o Senado.** Monorepo TypeScript com API Fastify + Zod em camadas, banco
   PostgreSQL com Prisma e um sync que baixa da API do Senado as despesas da cota, os senadores e a
   folha de pagamento. Rotas documentadas com Swagger em `/docs`, testes automatizados e CI
   obrigatório na `main`. Onde: `apps/api`, `apps/sync`, `packages/db`, PRs no GitHub.
2. **A publicação e a operação do produto.** Portal na CDN e API como função _serverless_ na
   Vercel, banco no Supabase (26/11, PRs #45 e #46); sync diário automático pelo GitHub Actions;
   cache HTTP e contador de acessos (03/12, PR #51). Onde: README, seção "Hospedagem e deploy";
   diário das semanas de 27/11 e 04/12.
3. **O teste com o público.** Conversa e e-mail com o vizinho (08/10 e 14/10), teste guiado por
   chamada de vídeo (12/11) e envio do link publicado ao cliente, que usou sozinho no celular
   (27/11). Onde: `evidencias.csv` e `disciplina/evidencias/`.

**3. Quanto tempo, aproximadamente, a ação consumiu por semana?**

Pelo diário, foram cerca de 50h30 até 27/11, mais __h na semana de 04/12, contra as 28h de
execução autônoma previstas. A distribuição foi irregular: entre 2h e 7h na maioria das semanas,
duas semanas paradas (06/11 e 20/11) e uma semana concentrada de 16h (27/11), que compensou a
semana parada antes do Marco 3.

## Parte 2 — O que aconteceu com a ação

**1. Retome os indicadores do plano.**

| Indicador | Planejado | Obtido |
| :-- | :-- | :-- |
| Visitantes únicos no endereço público | 20 | Não medido até 27/11 (o portal foi publicado em 26/11 sem contador). Com o contador de 03/12: __ visitantes únicos e __ visitas até __/12, __ vindas do LinkedIn. |
| Retorno escrito de pessoas de fora que usaram | 2, de vizinhos e de clientes | 2, um de cada perfil: o vizinho (12/11, e-mail) e o cliente (27/11, WhatsApp), mais um retorno do vizinho antes do portal (14/10). |

**2. Onde a diferença foi maior? Qual é a explicação?**

Na contagem de visitantes. A explicação é sobre a ação e sobre mim, não sobre o público: deixei a
publicação para o último marco e publiquei sem pensar em como medir. O contador só entrou em 03/12,
um dia antes da socialização, então a medida cobre poucos dias de divulgação. O alcance também
ficou nas 2 pessoas do plano, porque o contato foi um a um e o link só foi divulgado no fim.

**3. Alguém de fora usou o que vocês fizeram? Como vocês sabem disso?**

Sim, as duas pessoas do plano. O vizinho usou o portal numa chamada de vídeo em 12/11 e respondeu
às perguntas por e-mail. O cliente recebeu só o link publicado em 27/11 e, sem ninguém do projeto
por perto, mandou o print da tela Comparar com dois senadores escolhidos por ele e respondeu às
perguntas. Os prints estão em `disciplina/evidencias/`, sem nome nem foto.

**4. O que o público disse que vocês não esperavam ouvir?**

O vizinho disse que mandaria o portal para outras pessoas "principalmente em época de eleição". Eu
pensava no portal como consulta do dia a dia, e ele viu uso no momento de decidir o voto. O cliente
destacou a "Facilidade de usar o site", mais do que qualquer número.

## Parte 3 — O que aconteceu com você

**1. O que você não sabia fazer em agosto e sabe agora?**

Fastify, Zod e TypeScript num projeto inteiro (eu conhecia JavaScript e Express); escrever testes
de rota com banco de teste isolado e manter um CI que barra o merge; publicar uma API
_serverless_ com banco gerenciado (pooler de conexões, variáveis de ambiente, logs da Vercel);
automatizar uma tarefa com GitHub Actions; e usar cache HTTP na CDN. Também aprendi a trabalhar
com GitHub Flow: branch, PR com descrição e merge com o check verde.

**2. Qual foi o erro que custou mais tempo? O que você faria diferente?**

Deixar a publicação para o fim. O portal só foi para a internet em 26/11, e o deploy custou cerca de
3h de erros em sequência (Supabase pausado, senha com `#` na URL, arquivo de entrada que a Vercel
não achava, `await` no `listen()` travando a função). Como foi feito na véspera do Marco 3, não
sobrou tempo para medir acessos nem para divulgar. Faria ao contrário: publicaria uma rota simples
logo depois do Marco 1, já com o contador, e deixaria o deploy automático rodar a cada PR durante o
semestre.

**3. O que faltou para a ação sair melhor?**

Tempo: as semanas de 06/11 e 20/11 ficaram paradas (a de 20/11 por uma demanda grande do trabalho). E acesso: o
ambiente de desenvolvimento na nuvem não alcança a API do Senado (erro 403), então o sync rodou
manualmente do meu PC até 30/11, quando descobri que o GitHub Actions alcança.

**4. Alguma coisa nesta disciplina mudou o que você pensa sobre o que dado público é, ou sobre
para quem você programa?**

O dado da cota é público, mas na prática não é acessível para quem não programa: são milhares de
notas por ano, e a pessoa desiste. Publicar o dado não basta; é preciso responder à pergunta que a
pessoa faz ("em que o meu senador mais gastou?"). E o teste com o cliente mostrou que, para esse
público, a facilidade de uso pesa mais que a quantidade de informação.

## Parte 4 — A equipe

Projeto individual: todo o trabalho (código, publicação, contato com o público e registro) foi
feito por mim, como está no Campo 5 do plano e no diário. Não houve divisão de tarefas para
descrever.

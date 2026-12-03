# Socialização — De Olho na Cota

Apresentação aberta ao público externo em **04/12**. Com a autoavaliação individual
([autoavaliacao-alisson.md](autoavaliacao-alisson.md)), fecha a N3. Projeto individual de Alisson
dos Santos Nascimento, Trilha A.

A folha de registro do público, no fim deste arquivo, também é entregue **impressa** ao professor no
dia.

---

## Roteiro

Dimensionado para 10 minutos; escala se o tempo do dia for outro. A demonstração é o bloco maior.

| | O que dizer | O nosso conteúdo | Tempo |
| :-- | :-- | :-- | :-- |
| 1 | O problema, com a pessoa dentro dele | Um morador de bairro de Fortaleza, que não programa, quer saber em que os senadores do Ceará gastaram a cota parlamentar. O dado é público, mas vem em milhares de notas de todos os 81 senadores: ele teria de baixar, filtrar e somar sozinho, e desiste. | 1 min |
| 2 | O que é o produto e onde está no ar | **De Olho na Cota**: um portal que mostra quanto cada senador gastou da cota no ano, em quê e mês a mês, além do salário, e compara dois senadores. No ar em <https://de-olho-na-cota.vercel.app>, com API aberta em <https://api-transparencia-senado.vercel.app/docs>. Os dados vêm do Senado e se atualizam sozinhos todo dia às 03:00. | 1 min |
| 3 | Demonstração ao vivo, do ponto de vista de quem usa | Roteiro abaixo: pedir à plateia o estado de alguém, achar um senador, ver em que ele mais gastou e comparar com outro. | 3 min |
| 4 | Quem de fora usou, e o que essa pessoa disse | Duas pessoas do plano usaram. O **vizinho do bairro** (12/11, por chamada de vídeo) respondeu que mandaria para outras pessoas, "principalmente em época de eleição". O **cliente** (27/11) usou sozinho, no próprio celular, só com o link: fez as 3 tarefas e disse que o que mais chamou a atenção foi a "Facilidade de usar o site". Contador: __ visitas e __ visitantes únicos (__ vindos do LinkedIn) até __/12, lidos em `/acessos`. | 2 min |
| 5 | O que não deu certo, e o que aprendemos | (1) A meta de 20 visitantes únicos ficou sem medida até o Marco 3: o portal foi publicado em 26/11 sem contador, que só entrou em 03/12. Faria ao contrário: publicar logo depois do Marco 2, já contando. (2) O alcance ficou nas 2 pessoas do plano, porque o contato foi um a um e o link só foi divulgado no fim. (3) A semana de 20/11 ficou parada por causa do trabalho, e por isso a cota por estado, o mapa e os descontos do salário foram cortados. (4) O deploy levou cerca de 3h de erros seguidos; cada um foi resolvido lendo o log e está explicado no README. | 2 min |
| 6 | O que fica no ar depois de 11/12, e com quem falar | O portal, a API e o sync diário continuam no ar (Vercel e Supabase, plano gratuito). O código é aberto no GitHub (AlissonWork/api-transparencia-senado), com issues para sugestões. Contato: Alisson, pelo LinkedIn ou pelo GitHub. | 1 min |

## Roteiro da demonstração

Do ponto de vista de quem usa, no celular espelhado ou no navegador do computador:

1. Abrir <https://de-olho-na-cota.vercel.app> e mostrar a lista: todos os senadores do ano, do que
   mais gastou para o que menos gastou, e a data "Atualizado em" no rodapé.
2. Perguntar a alguém da plateia de que estado é e filtrar a lista por esse estado.
3. Abrir o perfil de um dos senadores: total do ano, em que categoria mais gastou, os gastos mês a
   mês (com o maior mês destacado) e o salário.
4. Ir em **Comparar**, escolher um segundo senador e mostrar os dois lado a lado; copiar o endereço
   e mostrar que o link abre a mesma comparação.
5. Fechar em `/acessos` da API: quantas visitas o portal teve e quantas vieram do LinkedIn.

**Plano B para queda de rede:** gravação de tela da demonstração (passos 1 a 5) em
`disciplina/evidencias/2026-12-04-demonstracao.mp4` (a gravar antes) e os prints do Marco 3 em
`disciplina/evidencias/`.

## Convites

| Quem convidamos (vínculo) | Como convidamos | Data | Confirmou? |
| :-- | :-- | :-- | :-- |
| Vizinho do bairro | | | |
| Cliente | | | |
| Contatos do LinkedIn | Post com o link do portal | | — |

## Registro do público externo

Preencher **durante** o evento. Registrar o vínculo, não o nome completo; contato só com
autorização, e nunca no repositório.

| Nome ou vínculo | Como soube da ação | Contato, se autorizar |
| :-- | :-- | :-- |
| | | |
| | | |
| | | |
| | | |
| | | |

**Total de pessoas de fora presentes:**

## Depois da apresentação

Escrever no mesmo dia; vira linha do `evidencias.csv` e entra no diário.

- **A pergunta que não soubemos responder:**
- **O que alguém de fora disse que não esperávamos ouvir:**
- **O que mudaríamos no produto por causa do que ouvimos hoje:**

## Antes do dia

- [ ] Convidamos ao menos uma pessoa de fora, com antecedência.
- [ ] A demonstração foi ensaiada no tempo previsto, do início ao fim.
- [ ] Temos plano B gravado para o caso de a rede cair.
- [x] O bloco sobre o que não deu certo está no roteiro.
- [ ] A folha de registro está impressa.
- [ ] A autoavaliação está pronta.

import { existsSync } from 'node:fs'
import { criarPrisma } from '@ts/db'
import {
  buscarDespesas,
  buscarSenadoresEmExercicio,
  type DespesaSenado,
} from './senado.js'
import { mascararDocumento } from './mascarar.js'
import { SEM_CATEGORIA, gerarSlug, semearCategorias } from './categorias.js'
import { sincronizarRemuneracoes } from './folha.js'
import { anosParaSincronizar } from './anos.js'

// Carrega o .env da raiz (DATABASE_URL), igual ao prisma.config.ts
const env = new URL('../../../.env', import.meta.url)
if (existsSync(env)) process.loadEnvFile(env)

const prisma = criarPrisma()

// A data da fonte tem valores absurdos: só aceitamos se o ano fizer sentido
function lerData(texto: string | null) {
  if (!texto) return null
  const data = new Date(texto)
  const ano = data.getUTCFullYear()
  return ano >= 2000 && ano <= 2100 ? data : null
}

// 1. SENADORES: um upsert por senador que aparece nas despesas
async function gravarSenadores(despesas: DespesaSenado[]) {
  const nomes = new Map(despesas.map((d) => [d.codSenador, d.nomeSenador]))
  for (const [codigo, nome] of nomes) {
    await prisma.senador.upsert({
      where: { codigo },
      update: { nome },
      create: { codigo, nome },
    })
  }
  return nomes.size
}

// 1b. SENADORES EM EXERCÍCIO: completa partido, UF e foto pela API legislativa
async function gravarSenadoresEmExercicio() {
  const senadores = await buscarSenadoresEmExercicio()
  await prisma.$transaction(
    async (tx) => {
      // Todo mundo vira "fora do cargo" e sem suplência; logo abaixo, os 81
      // atuais voltam a true (e o suplente ganha o nome do titular).
      // Assim, quem saiu do Senado fica com false sem precisarmos saber quem foi.
      await tx.senador.updateMany({
        data: { emExercicio: false, suplenteDe: null },
      })
      for (const s of senadores) {
        await tx.senador.upsert({
          where: { codigo: s.codigo },
          update: { ...s, emExercicio: true },
          create: { ...s, emExercicio: true },
        })
      }
    },
    { timeout: 30_000 },
  )
  return senadores.length
}

// 2. CATEGORIAS: acha ou cria cada uma e devolve o mapa "nome oficial → id"
async function gravarCategorias(despesas: DespesaSenado[]) {
  const nomes = new Set(
    despesas.map((d) => d.tipoDespesa?.trim() || SEM_CATEGORIA),
  )
  const ids = new Map<string, number>()
  for (const nomeOficial of nomes) {
    const categoria = await prisma.categoria.upsert({
      where: { nomeOficial },
      update: {}, // já existe: não mexe
      create: { nomeOficial, slug: gerarSlug(nomeOficial) },
    })
    ids.set(nomeOficial, categoria.id)
  }
  return ids
}

// 3. DESPESAS: apaga o ano e insere tudo de novo, numa transação
async function gravarDespesas(
  ano: number,
  despesas: DespesaSenado[],
  categorias: Map<string, number>,
) {
  const linhas = despesas.map((d) => ({
    id: d.id,
    senadorCodigo: d.codSenador,
    categoriaId: categorias.get(d.tipoDespesa?.trim() || SEM_CATEGORIA)!,
    ano: d.ano,
    mes: d.mes,
    tipoDocumento: d.tipoDocumento,
    fornecedor: d.fornecedor,
    cpfCnpj: mascararDocumento(d.cpfCnpj),
    documento: d.documento,
    data: lerData(d.data),
    valor: d.valorReembolsado.toFixed(2), // texto "1850.40": Decimal sem erro de arredondamento
  }))

  await prisma.$transaction(
    async (tx) => {
      await tx.despesa.deleteMany({ where: { ano } })
      // em blocos de 1000, para não estourar o limite de parâmetros do Postgres
      for (let i = 0; i < linhas.length; i += 1000) {
        await tx.despesa.createMany({ data: linhas.slice(i, i + 1000) })
      }
    },
    { timeout: 120_000 }, // 2 minutos: o padrão (5 s) é pouco para 14 mil linhas
  )
  return linhas.length
}

// Um ano: registra o início, faz as etapas e registra o fim (ok ou erro)
async function sincronizarAno(ano: number) {
  const execucao = await prisma.sincronizacao.create({
    data: { fonte: 'despesas', ano, status: 'executando' },
  })

  try {
    const despesas = await buscarDespesas(ano)
    const totalSenadores = await gravarSenadores(despesas)
    const categorias = await gravarCategorias(despesas)
    const total = await gravarDespesas(ano, despesas, categorias)
    const remuneracoes = await sincronizarRemuneracoes(prisma, ano)

    await prisma.sincronizacao.update({
      where: { id: execucao.id },
      data: { status: 'ok', registros: total, finalizadaEm: new Date() },
    })
    console.log(
      `${ano}: ${total} despesas, ${totalSenadores} senadores, ` +
        `${categorias.size} categorias e ${remuneracoes} remunerações`,
    )
  } catch (erro) {
    await prisma.sincronizacao.update({
      where: { id: execucao.id },
      data: { status: 'erro', erro: String(erro), finalizadaEm: new Date() },
    })
    throw erro
  }
}

// Execução: o que vale para todos os anos roda uma vez; depois, ano por ano
try {
  const emExercicio = await gravarSenadoresEmExercicio()
  console.log(`${emExercicio} senadores em exercício atualizados`)
  await semearCategorias(prisma)

  for (const ano of anosParaSincronizar(new Date())) {
    await sincronizarAno(ano)
  }
} finally {
  await prisma.$disconnect()
}

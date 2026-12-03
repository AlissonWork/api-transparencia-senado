import { afterAll, beforeEach, describe, expect, it } from 'vitest'
import { criarPrisma } from '@ts/db'
import { buildApp } from '../build-app.js'

// Banco SÓ de teste: os dados daqui são apagados a cada teste
const URL_TESTE =
  'postgresql://senado:senado@localhost:5432/transparencia_teste'
process.env.DATABASE_URL = URL_TESTE

const prisma = criarPrisma(URL_TESTE)
const app = buildApp()

let categoriaId: number

// Antes de CADA teste: banco limpo + 1 senador e 1 categoria (as FKs da despesa).
// Ordem de apagar: primeiro quem aponta (despesa), depois quem é apontado.
beforeEach(async () => {
  await prisma.despesa.deleteMany()
  await prisma.remuneracao.deleteMany()
  await prisma.categoria.deleteMany()
  await prisma.senador.deleteMany()

  await prisma.senador.create({ data: { codigo: 1, nome: 'SENADOR TESTE' } })
  const categoria = await prisma.categoria.create({
    data: { nomeOficial: 'Passagens aéreas', slug: 'passagens' },
  })
  categoriaId = categoria.id
})

afterAll(async () => {
  await app.close()
  await prisma.$disconnect()
})

// Cria uma despesa de 10,00 por ano da lista (o id é a posição + 1)
async function criarDespesas(anos: number[]) {
  await prisma.despesa.createMany({
    data: anos.map((ano, i) => ({
      id: i + 1,
      senadorCodigo: 1,
      categoriaId,
      ano,
      mes: 1,
      fornecedor: 'FORNECEDOR TESTE',
      cpfCnpj: '00.000.000/0001-00',
      valor: '10.00',
    })),
  })
}

describe('GET /anos', () => {
  it('devolve lista vazia antes do primeiro sync', async () => {
    const res = await app.inject({ method: 'GET', url: '/anos' })

    expect(res.statusCode).toBe(200)
    expect(res.json()).toEqual({ anos: [] })
  })

  it('devolve os anos do mais recente para o mais antigo', async () => {
    // gravados fora de ordem: prova que quem ordena é a rota, não a inserção
    await criarDespesas([2025, 2027, 2026])

    const res = await app.inject({ method: 'GET', url: '/anos' })

    expect(res.statusCode).toBe(200)
    expect(res.json()).toEqual({ anos: [2027, 2026, 2025] })
  })

  it('conta cada ano uma vez só, mesmo com várias despesas nele', async () => {
    await criarDespesas([2026, 2026, 2026, 2025])

    const res = await app.inject({ method: 'GET', url: '/anos' })

    expect(res.json()).toEqual({ anos: [2026, 2025] })
  })
})

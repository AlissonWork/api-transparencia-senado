import type { FastifyInstance } from 'fastify'
import { criarPrisma } from '@ts/db'

export async function rotasAnos(app: FastifyInstance) {
  const prisma = criarPrisma()
  app.addHook('onClose', () => prisma.$disconnect())

  const doc = {
    tags: ['Sistema'],
    summary: 'Anos que têm despesas no banco',
    description:
      'Do mais recente para o mais antigo. Lista vazia antes do primeiro sync.',
  }

  app.get('/anos', { schema: doc }, async () => {
    // distinct: uma linha por ano, em vez de uma por despesa (são ~17 mil)
    const linhas = await prisma.despesa.findMany({
      distinct: ['ano'],
      select: { ano: true },
      orderBy: { ano: 'desc' },
    })

    return { anos: linhas.map((l) => l.ano) }
  })
}

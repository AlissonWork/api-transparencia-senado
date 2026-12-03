import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { criarPrisma } from '@ts/db'
import { paraDoc, respostaErro } from '../docs.js'

// De onde a pessoa veio. Lista fechada: o banco só guarda estes textos,
// e ninguém consegue gravar lixo (ou um texto enorme) pela API.
// Não guardamos IP nem nada que identifique a pessoa (LGPD).
export const ORIGENS = [
  'linkedin',
  'whatsapp',
  'instagram',
  'google',
  'direto',
  'outro',
] as const

const corpoSchema = z.object({ origem: z.enum(ORIGENS) })

export async function rotasAcessos(app: FastifyInstance) {
  const prisma = criarPrisma()
  app.addHook('onClose', () => prisma.$disconnect())

  const docRegistrar = {
    tags: ['Acessos'],
    summary: 'Registra uma visita ao portal',
    description:
      'O portal chama 1 vez por navegador (primeira visita). Guarda só a origem e a data.',
    body: paraDoc(corpoSchema),
    response: {
      204: { description: 'Visita registrada (resposta sem corpo)' },
      400: { description: 'Origem inválida', ...respostaErro },
    },
  }

  app.post('/acessos', { schema: docRegistrar }, async (request, reply) => {
    const corpo = corpoSchema.safeParse(request.body)
    if (!corpo.success) {
      return reply.status(400).send({
        error: {
          code: 'PARAMETROS_INVALIDOS',
          message: `Envie { "origem": ... } com um destes valores: ${ORIGENS.join(', ')}`,
        },
      })
    }

    await prisma.acesso.create({ data: { origem: corpo.data.origem } })
    // 204 No Content: deu certo e não há nada para devolver
    return reply.status(204).send()
  })

  const docContar = {
    tags: ['Acessos'],
    summary: 'Quantos visitantes o portal teve',
    description:
      'Total e a conta por origem (ex.: quantos vieram do LinkedIn). Origem sem visita aparece com 0.',
  }

  app.get('/acessos', { schema: docContar }, async () => {
    // groupBy: o banco conta (GROUP BY origem) e devolve poucas linhas,
    // em vez de trazer cada visita para o Node contar.
    const grupos = await prisma.acesso.groupBy({
      by: ['origem'],
      _count: { _all: true },
    })

    // Começa tudo em 0 e preenche com o que o banco contou
    const porOrigem: Record<string, number> = Object.fromEntries(
      ORIGENS.map((o) => [o, 0]),
    )
    for (const g of grupos) porOrigem[g.origem] = g._count._all

    const total = Object.values(porOrigem).reduce((soma, n) => soma + n, 0)
    return { total, porOrigem }
  })
}

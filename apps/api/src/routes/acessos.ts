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

const corpoSchema = z.object({
  origem: z.enum(ORIGENS),
  // true = 1ª vez deste navegador no portal. É o que conta visitantes únicos.
  primeiraVisita: z.boolean().default(false),
})

// Primeiro instante do mês ATUAL no horário de Fortaleza (UTC-3, sem horário
// de verão). Ex.: 03/12/2026 17h em Fortaleza -> 01/12/2026 00:00 em Fortaleza,
// que é 01/12/2026 03:00 em UTC (o banco guarda em UTC).
// Recebe "agora" como parâmetro para o teste poder fixar a data.
export function inicioDoMes(agora: Date) {
  const emFortaleza = new Date(agora.getTime() - 3 * 60 * 60 * 1000)
  return new Date(
    Date.UTC(emFortaleza.getUTCFullYear(), emFortaleza.getUTCMonth(), 1, 3),
  )
}

export async function rotasAcessos(app: FastifyInstance) {
  const prisma = criarPrisma()
  app.addHook('onClose', () => prisma.$disconnect())

  const docRegistrar = {
    tags: ['Acessos'],
    summary: 'Registra uma visita ao portal',
    description:
      'O portal chama 1 vez por visita (cada aba aberta; trocar de página ou dar F5 na mesma aba não conta de novo). Guarda só a origem e a data.',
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

    await prisma.acesso.create({ data: corpo.data })
    // 204 No Content: deu certo e não há nada para devolver
    return reply.status(204).send()
  })

  const docContar = {
    tags: ['Acessos'],
    summary: 'Quantas visitas o portal teve',
    description:
      'total: visitas desde o início; mes: visitas no mês atual (horário de Fortaleza); visitantesUnicos: navegadores diferentes; porOrigem: visitas por origem (ex.: quantas vieram do LinkedIn), com 0 para origem sem visita.',
  }

  app.get('/acessos', { schema: docContar }, async () => {
    // groupBy: o banco conta (GROUP BY origem) e devolve poucas linhas,
    // em vez de trazer cada visita para o Node contar.
    // As 3 consultas saem juntas (Promise.all), em vez de uma esperar a outra
    const [grupos, mes, visitantesUnicos] = await Promise.all([
      prisma.acesso.groupBy({ by: ['origem'], _count: { _all: true } }),
      prisma.acesso.count({
        where: { criadoEm: { gte: inicioDoMes(new Date()) } },
      }),
      prisma.acesso.count({ where: { primeiraVisita: true } }),
    ])

    // Começa tudo em 0 e preenche com o que o banco contou
    const porOrigem: Record<string, number> = Object.fromEntries(
      ORIGENS.map((o) => [o, 0]),
    )
    for (const g of grupos) porOrigem[g.origem] = g._count._all

    const total = Object.values(porOrigem).reduce((soma, n) => soma + n, 0)
    return { total, mes, visitantesUnicos, porOrigem }
  })
}

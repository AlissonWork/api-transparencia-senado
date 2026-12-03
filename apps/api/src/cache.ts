import type { FastifyInstance } from 'fastify'

// Os dados só mudam 1 vez por dia (sync às 03:00 de Fortaleza).
// Então a mesma resposta pode ser reaproveitada em vez de ir ao banco toda vez.
//
// - max-age=300: o NAVEGADOR de cada pessoa guarda por 5 minutos.
// - s-maxage=3600: a CDN da Vercel (cache compartilhado, perto do usuário)
//   guarda por 1 hora. Nesse tempo a função da API nem é chamada.
// - stale-while-revalidate=86400: passada a 1 hora, a CDN ainda entrega a
//   cópia velha na hora (rápido) e busca uma nova por trás, por até 1 dia.
export const CACHE_LEITURA =
  'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400'

// Caminhos que NUNCA vão para o cache:
// /health tem de dizer se a API está no ar AGORA; /docs muda a cada deploy;
// /acessos é um contador, e cache faria o número parecer parado.
const SEM_CACHE = ['/health', '/docs', '/acessos']

export function registrarCache(app: FastifyInstance) {
  // onSend roda depois da rota, logo antes de a resposta sair:
  // nessa hora já sabemos o método, o caminho e o status.
  app.addHook('onSend', async (request, reply, payload) => {
    const caminho = request.url.split('?')[0]
    const ehExcecao = SEM_CACHE.some(
      (p) => caminho === p || caminho.startsWith(`${p}/`),
    )

    // Só leitura que deu certo. Um erro (400, 404, 500) no cache
    // ficaria "preso" por 1 hora mesmo depois de resolvido.
    if (request.method === 'GET' && reply.statusCode === 200 && !ehExcecao) {
      reply.header('cache-control', CACHE_LEITURA)
    } else {
      reply.header('cache-control', 'no-store')
    }

    return payload
  })
}

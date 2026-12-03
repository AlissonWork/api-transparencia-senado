import { API_URL } from './config'
import { lerPreferencia, salvarPreferencia } from './preferencias'

// Mesma lista da API (apps/api/src/routes/acessos.ts)
export type Origem =
  | 'linkedin'
  | 'whatsapp'
  | 'instagram'
  | 'google'
  | 'direto'
  | 'outro'

const ORIGENS: Origem[] = [
  'linkedin',
  'whatsapp',
  'instagram',
  'google',
  'direto',
  'outro',
]

// Descobre de onde a pessoa veio. Função pura (só recebe texto e devolve
// texto), por isso dá para testar sem navegador.
//
// 1º o link: quem divulga põe ?origem=linkedin no endereço. É o jeito
//    confiável, porque o app do LinkedIn e o do WhatsApp muitas vezes
//    abrem o site sem dizer de onde veio.
// 2º o referrer: o endereço da página anterior, que o navegador informa.
// 3º sem nada: a pessoa digitou o endereço ou abriu por um app → "direto".
export function descobrirOrigem(url: string, referrer: string): Origem {
  const params = new URL(url).searchParams
  const doLink = (params.get('origem') ?? params.get('utm_source') ?? '')
    .trim()
    .toLowerCase()
  if (ORIGENS.includes(doLink as Origem)) return doLink as Origem

  if (!referrer) return 'direto'

  let host: string
  try {
    host = new URL(referrer).hostname
  } catch {
    return 'outro' // referrer estranho, que nem é um endereço
  }

  if (host === new URL(url).hostname) return 'direto' // veio do próprio portal
  if (host.endsWith('linkedin.com') || host === 'lnkd.in') return 'linkedin'
  if (host.includes('whatsapp')) return 'whatsapp'
  if (host.endsWith('instagram.com')) return 'instagram'
  if (/(^|\.)google\./.test(host)) return 'google'
  return 'outro'
}

const CHAVE = 'ja-visitou'

// Conta VISITANTES (1 por navegador), e não cada página aberta:
// a marca no localStorage impede contar a mesma pessoa de novo.
export function registrarVisita() {
  if (lerPreferencia(CHAVE, '') === 'sim') return

  // Marca ANTES de enviar: se o código rodar 2 vezes seguidas,
  // a segunda já encontra a marca e não conta em dobro.
  salvarPreferencia(CHAVE, 'sim')

  const origem = descobrirOrigem(window.location.href, document.referrer)
  fetch(`${API_URL}/acessos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ origem }),
    keepalive: true, // termina o envio mesmo se a pessoa fechar a aba
  }).catch(() => {
    // falhou (API fora, sem internet): tenta de novo na próxima visita
    salvarPreferencia(CHAVE, '')
  })
}

// GET /acessos
export type Contagem = { total: number; porOrigem: Record<Origem, number> }

export async function buscarContagem(): Promise<Contagem> {
  const res = await fetch(`${API_URL}/acessos`)
  if (!res.ok) throw new Error(`A API respondeu ${res.status}`)
  return res.json()
}

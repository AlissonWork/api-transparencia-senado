import { describe, expect, it } from 'vitest'
import { anosParaSincronizar } from './anos.js'

// Datas em ISO com "Z" no final: o "Z" quer dizer UTC, então o teste
// dá o mesmo resultado no seu PC (Fortaleza) e no servidor do GitHub.
const dia = (iso: string) => new Date(`${iso}T12:00:00Z`)

describe('anosParaSincronizar', () => {
  it('fora de janeiro, busca só o ano atual', () => {
    expect(anosParaSincronizar(dia('2026-11-30'))).toEqual([2026])
  })

  it('em janeiro, busca o ano atual e o anterior (reembolsos atrasados)', () => {
    expect(anosParaSincronizar(dia('2027-01-15'))).toEqual([2027, 2026])
  })

  // Valores-limite: o primeiro e o último dia em que a regra vale...
  it('vale já no dia 1º de janeiro', () => {
    expect(anosParaSincronizar(dia('2027-01-01'))).toEqual([2027, 2026])
  })

  it('vale até 31 de janeiro', () => {
    expect(anosParaSincronizar(dia('2027-01-31'))).toEqual([2027, 2026])
  })

  // ...e o primeiro dia em que ela deixa de valer
  it('em 1º de fevereiro, volta a buscar só o ano atual', () => {
    expect(anosParaSincronizar(dia('2027-02-01'))).toEqual([2027])
  })

  it('em 31 de dezembro, ainda não puxa o ano seguinte', () => {
    expect(anosParaSincronizar(dia('2026-12-31'))).toEqual([2026])
  })

  // O ano atual vem primeiro: é o que o portal mostra, então atualiza antes
  it('devolve o ano atual antes do anterior', () => {
    const [primeiro] = anosParaSincronizar(dia('2027-01-10'))
    expect(primeiro).toBe(2027)
  })

  // Fuso: 31/12 às 22h em Fortaleza já é 1º/01 em UTC
  it('decide pelo dia em UTC, não pelo fuso local', () => {
    const virada = new Date('2027-01-01T01:00:00Z') // 31/12 22h em Fortaleza
    expect(anosParaSincronizar(virada)).toEqual([2027, 2026])
  })
})

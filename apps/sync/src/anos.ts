// Quais anos o sync busca, a partir da data de hoje.
// Recebe a data (em vez de usar new Date() aqui dentro) para o teste
// poder escolher o dia.
export function anosParaSincronizar(hoje: Date): number[] {
  const ano = hoje.getUTCFullYear()
  const janeiro = hoje.getUTCMonth() === 0 // getMonth começa em 0

  // Em janeiro ainda chegam reembolsos de dezembro: busca o ano anterior também
  return janeiro ? [ano, ano - 1] : [ano]
}

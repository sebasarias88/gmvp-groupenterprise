const CURRENCIES = [
  ["USD", "Dólar"],
  ["EUR", "Euro"],
  ["GBP", "Libra"],
  ["MXN", "Peso mexicano"],
  ["BRL", "Real"],
  ["CAD", "Dólar canadiense"],
] as const;

export type Rate = { code: string; label: string; value: string };

/**
 * Exchange rates against the Colombian peso, refreshed every hour on the server.
 * Source: open.er-api.com (free, no API key). Returns an empty list if it fails.
 */
export async function getRates(): Promise<Rate[]> {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/COP", { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return [];
    const { rates = {} } = (await res.json()) as { rates?: Record<string, number> };
    return CURRENCIES.filter(([code]) => rates[code] > 0).map(([code, label]) => ({
      code,
      label,
      value: (1 / rates[code]).toLocaleString("es-CO", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    }));
  } catch {
    return [];
  }
}

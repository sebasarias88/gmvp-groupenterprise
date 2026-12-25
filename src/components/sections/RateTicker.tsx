import { getRates } from "@/lib/rates";

/** Live reference rates. Rendered on the server and moved with CSS only. */
export async function RateTicker() {
  const rates = await getRates();
  return (
    <div>
      <div aria-hidden className="h-3 bg-gradient-to-r from-red via-red-bright via-75% to-gold" />
      {rates.length > 0 && (
        <section aria-label="Tasas de cambio de referencia" className="ticker flex overflow-hidden border-b border-line py-4">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="ticker-track flex min-w-full shrink-0 justify-around">
              {rates.map((r) => (
                <li key={r.code} className="mx-7 whitespace-nowrap font-semibold tabular-nums">
                  {r.label} <span className="ml-1.5 text-red">$ {r.value}</span>
                </li>
              ))}
              <li className="mx-7 whitespace-nowrap text-muted">Tasas de referencia en pesos colombianos</li>
            </ul>
          ))}
        </section>
      )}
    </div>
  );
}

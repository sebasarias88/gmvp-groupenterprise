"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight } from "lucide-react";
import { investmentRules } from "@/content/invest";
import { cn } from "@/lib/cn";
import { ShareSlider } from "./ShareSlider";

const { minShares, maxShares, horizonMonths, dividendEveryMonths, firstDividendMonth, buybackFromMonth, sharePrice, installmentOptions } = investmentRules;

const modes = [
  ["cash", "De contado"],
  ["installments", "Por cuotas"],
] as const;

const pct = (month: number) => `${(month / horizonMonths) * 100}%`;
const money = (v: number) => v.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

function initialShares(param: string | null) {
  const n = Math.round(Number(param));
  return param && n >= minShares && n <= maxShares ? n : minShares;
}

/**
 * Investor route: the visitor picks how many shares and how to pay, and sees the
 * 60-month horizon with title, dividend and buyback milestones.
 * Amounts only appear when a share price is configured in content/invest.ts.
 */
export function InvestorSimulator() {
  const params = useSearchParams();
  const [shares, setShares] = useState(() => initialShares(params.get("acciones")));
  const [mode, setMode] = useState<"cash" | "installments">("cash");
  const [installments, setInstallments] = useState(installmentOptions[1] ?? installmentOptions[0]);

  const titleMonth = mode === "cash" ? 0 : installments;
  const dividendMonths: number[] = [];
  for (let month = Math.max(firstDividendMonth, titleMonth + 1); month <= horizonMonths; month += dividendEveryMonths) dividendMonths.push(month);

  const results = [
    { label: "Recibes tu título", value: titleMonth === 0 ? "Al pagar" : `Mes ${titleMonth}` },
    { label: "Pagos de dividendos*", value: String(dividendMonths.length) },
    { label: "Posible recompra", value: `Mes ${buybackFromMonth}` },
  ];

  return (
    <div className="grid overflow-hidden rounded-[18px] lg:grid-cols-[1fr_1.35fr]">
      <div className="space-y-8 bg-white p-5 sm:p-10">
        <ShareSlider id="shares" value={shares} onChange={setShares} />
        <fieldset>
          <legend className="mb-3 text-lg font-bold">¿Cómo quieres pagarlas?</legend>
          <div className="grid grid-cols-2 gap-1 rounded-[12px] bg-mist p-1">
            {modes.map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={mode === value}
                onClick={() => setMode(value)}
                className={cn("rounded-[9px] px-2 py-3.5 font-bold transition-colors", mode === value ? "bg-red text-white" : "hover:text-red")}
              >
                {label}
              </button>
            ))}
          </div>
          <AnimatePresence initial={false}>
            {mode === "installments" && (
              <m.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeOut" }} className="overflow-hidden">
                <div className="grid grid-cols-2 gap-2 pt-3">
                  {installmentOptions.map((n) => (
                    <button
                      key={n}
                      type="button"
                      aria-pressed={installments === n}
                      onClick={() => setInstallments(n)}
                      className={cn("rounded-[9px] border-[1.5px] px-2 py-3 font-semibold transition-colors", installments === n ? "border-red text-red" : "border-line hover:border-red")}
                    >
                      {n} cuotas
                    </button>
                  ))}
                </div>
              </m.div>
            )}
          </AnimatePresence>
          <p className="mt-4 leading-relaxed text-muted">
            {mode === "cash"
              ? "Pagar de contado te da descuentos en los servicios de las compañías del grupo."
              : "Recibes tu título al pagar la última cuota. Mensualmente te enviamos tu estado de cuenta."}
          </p>
        </fieldset>
        <p className="border-t border-line pt-5">
          {sharePrice ? <span className="text-3xl font-extrabold tracking-[-0.04em]">{money(shares * sharePrice)}</span> : "Consulta el valor vigente por acción con un asesor."}
        </p>
      </div>

      <div className="bg-mist p-5 sm:p-10">
        <h3 className="text-lg font-bold">Tu horizonte de {horizonMonths} meses</h3>
        <div className="relative mx-4 mt-20 h-1.5 rounded-full bg-line-strong" aria-hidden>
          <span className="absolute inset-0 origin-left rounded-full bg-red transition-transform duration-700 ease-expo" style={{ transform: `scaleX(${titleMonth / horizonMonths})` }} />
          <span className="absolute -bottom-5 -top-12 border-l-2 border-dashed border-ink/50" style={{ left: pct(buybackFromMonth) }}>
            <span className="absolute -top-1 left-2 whitespace-nowrap text-sm font-semibold">Recompra posible</span>
          </span>
          {dividendMonths.map((month) => (
            <span key={month} className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-gold" style={{ left: pct(month) }} />
          ))}
          <span className="absolute top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-red font-bold text-white transition-[left] duration-700 ease-expo" style={{ left: pct(titleMonth) }}>T</span>
        </div>
        <div className="mt-7 flex justify-between text-[0.95rem] text-muted">
          <span>Mes 0</span>
          <span>Mes {horizonMonths}</span>
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem]">
          <li className="flex items-center gap-2"><span className="h-4 w-4 rounded-full bg-red" aria-hidden />Título</li>
          <li className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-gold" aria-hidden />Dividendos</li>
        </ul>

        <dl aria-live="polite" className="mt-8 grid gap-x-5 sm:grid-cols-3">
          {results.map((r) => (
            <div key={r.label} className="flex items-baseline justify-between gap-4 border-t border-line-strong py-4 sm:block">
              <dt className="text-muted">{r.label}</dt>
              <dd className="whitespace-nowrap text-2xl font-extrabold tracking-[-0.04em] sm:mt-1 sm:text-3xl">{r.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          *Estimación ilustrativa: dividendos cada {dividendEveryMonths} meses una vez pagadas las acciones y cumplido el primer ciclo de año operacional. Los dividendos dependen de los resultados de la compañía; la recompra depende de su capacidad financiera y de la junta directiva.
        </p>
        <Link href="/contacto" className="btn btn-red mt-7 max-sm:w-full">
          Hablar con un asesor <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
      </div>
    </div>
  );
}

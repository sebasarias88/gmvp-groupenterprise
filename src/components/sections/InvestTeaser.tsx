"use client";

import { useState } from "react";
import Link from "next/link";
import { investmentRules } from "@/content/invest";
import { ShareSlider } from "./ShareSlider";

const { dividendEveryMonths, buybackFromMonth, horizonMonths } = investmentRules;
const milestones = [
  { value: `Cada ${dividendEveryMonths} meses`, label: "pago de dividendos, tras el primer ciclo" },
  { value: `Mes ${buybackFromMonth}`, label: "posible recompra del grupo" },
  { value: `Mes ${horizonMonths}`, label: "horizonte autorizado" },
];

export function InvestTeaser() {
  const [shares, setShares] = useState(40);
  return (
    <section className="bg-brand text-white">
      <div className="shell grid gap-10 py-18 md:py-28 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-20">
        <div>
          <h2 className="title-lg">Mira la ruta de tu inversión</h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed">
            Elige cuántas acciones quieres y cómo pagarlas. Te mostramos cuándo recibes tu título, tus dividendos y la ventana de recompra.
          </p>
        </div>
        <div className="rounded-[18px] bg-white p-5 text-ink sm:p-10">
          <ShareSlider id="teaser-shares" value={shares} onChange={setShares} />
          <dl className="mt-7 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
            {milestones.map((item) => (
              <div key={item.value} className="flex flex-col-reverse justify-end">
                <dt className="text-[0.95rem] leading-snug text-muted">{item.label}</dt>
                <dd className="mb-1 text-xl font-extrabold tracking-[-0.03em]">{item.value}</dd>
              </div>
            ))}
          </dl>
          <Link href={`/invertir?acciones=${shares}#simulador`} className="btn btn-red mt-7 w-full">Simular con {shares} acciones</Link>
        </div>
      </div>
    </section>
  );
}

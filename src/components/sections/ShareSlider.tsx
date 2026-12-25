"use client";

import type { CSSProperties } from "react";
import { investmentRules } from "@/content/invest";

const { minShares, maxShares } = investmentRules;

export function ShareSlider({ id, value, onChange }: { id: string; value: number; onChange: (value: number) => void }) {
  const fill = `${((value - minShares) / (maxShares - minShares)) * 100}%`;
  return (
    <div>
      <label htmlFor={id} className="block text-lg font-bold">¿Cuántas acciones quieres?</label>
      <p className="mt-2 flex items-baseline gap-3">
        <span className="text-[4.4rem] font-extrabold leading-none tracking-[-0.05em] text-red md:text-[5.2rem]">{value}</span>
        <span className="text-muted">acciones</span>
      </p>
      <input
        id={id}
        type="range"
        min={minShares}
        max={maxShares}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range mt-3 w-full rounded-full"
        style={{ "--fill": fill } as CSSProperties}
      />
      <div className="mt-1 flex justify-between text-[0.95rem] text-muted">
        <span>Mínimo {minShares}</span>
        <span>Máximo {maxShares}</span>
      </div>
    </div>
  );
}

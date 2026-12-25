"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Accordion } from "@/components/core/Accordion";
import { faqs } from "@/content/site";

const normalize = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

/** FAQ list with instant, accent-insensitive search. */
export function FaqSearch() {
  const [query, setQuery] = useState("");
  const q = normalize(query.trim());
  const results = q ? faqs.filter((f) => normalize(`${f.q} ${f.a}`).includes(q)) : faqs;

  return (
    <div>
      <label className="relative mb-7 block">
        <span className="sr-only">Buscar en preguntas frecuentes</span>
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-red" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Busca: dividendos, cuotas, título…"
          className="w-full rounded-[10px] border-[1.5px] border-[var(--line)] bg-white py-4 pl-12 pr-4 text-base outline-none transition-colors placeholder:text-muted focus:border-red"
        />
      </label>
      {results.length ? <Accordion key={q} items={results} /> : <p className="py-8 text-lg text-muted">No encontramos resultados. Escríbenos y te respondemos personalmente.</p>}
    </div>
  );
}

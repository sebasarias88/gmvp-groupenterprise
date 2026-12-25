"use client";

import { useId, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

/** Accessible accordion with animated height. */
export function Accordion({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();

  return (
    <div className="border-b border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="border-t border-line">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-5 py-5 text-left text-lg font-bold tracking-[-0.015em] hover:text-red md:text-xl"
              >
                {item.q}
                <Plus className={cn("h-6 w-6 shrink-0 text-red transition-transform duration-300", isOpen && "rotate-45")} aria-hidden />
              </button>
            </h3>
            <div id={`${id}-${i}`}>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <m.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                    <p className="max-w-3xl pb-6 text-lg leading-relaxed text-muted">{item.a}</p>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </div>
  );
}

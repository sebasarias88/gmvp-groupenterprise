import type { CSSProperties } from "react";
import { slogan } from "@/content/site";
import { cn } from "@/lib/cn";
import { order } from "@/lib/style";

/** The four words of the slogan as a staircase that ends on the next section. */
export function SloganSteps() {
  return (
    <section aria-label="Nuestro lema" className="shell">
      <ol className="grid items-end md:grid-cols-2 md:gap-4 xl:grid-cols-4">
        {slogan.map((s, i) => (
          <li
            key={s.word}
            data-reveal="up"
            style={{ ...order(i), "--step": i } as CSSProperties}
            className={cn(
              "border-t-8 bg-mist p-6 max-md:ml-[calc(var(--step)*14px)] md:h-full md:p-7 xl:h-auto xl:min-h-[calc(330px+var(--step)*54px)]",
              i === slogan.length - 1 ? "border-gold" : "border-red",
            )}
          >
            <h3 className="font-display text-[2.6rem] leading-none tracking-[-0.022em] md:text-5xl">{s.word}</h3>
            <p className="mt-4 leading-relaxed text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

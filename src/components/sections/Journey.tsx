import { investor } from "@/content/site";
import { cn } from "@/lib/cn";

/** The investor's route: a line that draws itself, vertical on phones. */
export function Journey() {
  const last = investor.journey.length - 1;
  return (
    <ol data-reveal="line" className="grid gap-9 lg:grid-cols-5 lg:gap-7">
      {investor.journey.map((j, i) => (
        <li key={j.title} className="relative pl-16 lg:pl-0 lg:pt-16">
          {i < last && (
            <span
              aria-hidden
              className={cn(
                "rail absolute -bottom-9 left-[18.5px] top-0 w-[3px] max-lg:[--from-x:1] max-lg:[--from-y:0] lg:-right-7 lg:bottom-auto lg:left-0 lg:top-[18.5px] lg:h-[3px] lg:w-auto",
                i === last - 1 ? "bg-gradient-to-b from-red to-gold lg:bg-gradient-to-r" : "bg-red",
              )}
            />
          )}
          <span className={cn("absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border-[3px] bg-white font-extrabold", i === last ? "border-gold" : "border-red")}>{i + 1}</span>
          <h3 className="pt-1 text-2xl font-extrabold tracking-[-0.035em] lg:pt-0">{j.title}</h3>
          <p className="mt-2 max-w-md leading-relaxed text-muted">{j.text}</p>
        </li>
      ))}
    </ol>
  );
}

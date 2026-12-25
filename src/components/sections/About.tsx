import { facts, manifesto, pillars } from "@/content/site";
import { order } from "@/lib/style";

const [statement, idea] = manifesto.split(". ");

export function About() {
  return (
    <section className="shell section">
      <div className="grid gap-10 lg:grid-cols-[1.75fr_1fr] lg:gap-20">
        <div data-reveal="up">
          <h2 className="title-lg">{statement}.</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{idea}</p>
        </div>
        <dl data-reveal="up" style={order(1)} className="border-b border-line lg:self-end">
          {facts.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-4 border-t border-line py-4">
              <dt className="text-muted">{f.label}</dt>
              <dd className="whitespace-nowrap text-3xl font-extrabold tracking-[-0.045em] text-red md:text-4xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-14 grid gap-9 md:mt-20 md:grid-cols-3 md:gap-8">
        {pillars.map((p, i) => (
          <div key={p.title} data-reveal="up" style={order(i)} className="border-t-[3px] border-red pt-5">
            <h3 className="text-2xl font-extrabold tracking-[-0.035em]">{p.title}</h3>
            <p className="mt-2.5 leading-relaxed text-muted">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

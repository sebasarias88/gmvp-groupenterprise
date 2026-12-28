import Image from "next/image";
import Link from "next/link";
import { building, containerYard, handshakeContract, plane, sky } from "@/assets/images";
import { companies, hero } from "@/content/site";
import { order } from "@/lib/style";

const bars = {
  credifinanzas: { image: handshakeContract, position: "35% 50%", height: "33%" },
  construcciones: { image: building, position: "46% 30%", height: "51%" },
  coexval: { image: containerYard, position: "58% 50%", height: "70%" },
  "gmvp-air": { image: sky, position: "30% 50%", height: "89%" },
} as const;

/** The slogan on one line and the group's companies as a rising bar chart. */
export function Hero() {
  return (
    <section className="shell pt-8 md:pt-10">
      <h1 className="title-slogan rise">
        {hero.slogan} <span className="text-red">{hero.accent}</span>
      </h1>
      <div className="grid gap-x-12 lg:grid-cols-[minmax(0,25rem)_1fr]">
        <div className="rise pt-6 md:pt-10 lg:pb-20 lg:pt-16" style={order(1)}>
          <p className="max-w-xl text-lg leading-relaxed text-muted">{hero.intro}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-wrap">
            <Link href="/invertir" className="btn btn-red">Invierte en tu futuro</Link>
            <Link href="/grupo" className="btn btn-line">Conoce el grupo</Link>
          </div>
        </div>

        <div className="mt-10 flex h-[320px] items-end gap-2 sm:h-[460px] sm:gap-4 lg:mt-14 lg:h-[500px]">
          {companies.map((c, i) => {
            const bar = bars[c.slug];
            return (
              <Link key={c.slug} href={`/portafolio#${c.slug}`} aria-label={c.name} className="group flex h-full flex-1 flex-col justify-end">
                <span className="bar relative block overflow-hidden rounded-t-[10px] sm:rounded-t-[14px]" style={{ height: bar.height, ...order(i) }}>
                  <Image
                    src={bar.image}
                    alt=""
                    fill
                    loading="eager"
                    sizes="(min-width:1024px) 420px, 45vw"
                    quality={60}
                    className="object-cover transition-transform duration-700 ease-expo group-hover:scale-105"
                    style={{ objectPosition: bar.position }}
                  />
                  {c.slug === "gmvp-air" && (
                    <span className="climb absolute inset-x-[5%] top-[13%]">
                      <Image src={plane} alt="" sizes="(min-width:640px) 260px, 24vw" loading="eager" className="fly h-auto w-full" />
                    </span>
                  )}
                </span>
                <span className="hidden py-3 font-bold tracking-[-0.02em] group-hover:text-red sm:block">{c.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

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

        <div className="relative mt-8 pt-14 sm:pt-24 lg:mt-0 lg:pt-28">
          <div className="flex h-[300px] items-end gap-2 sm:h-[430px] sm:gap-4 lg:h-[450px]">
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
                  </span>
                  <span className="hidden py-3 font-bold tracking-[-0.02em] group-hover:text-red sm:block">{c.name}</span>
                </Link>
              );
            })}
          </div>
          <div className="climb pointer-events-none absolute right-0 top-0 w-[84%] max-w-[360px] sm:-right-4 sm:max-w-[600px] lg:-right-8 lg:top-10">
            <div className="fly">
              <Image src={plane} alt="" sizes="(min-width:640px) 600px, 84vw" loading="eager" className="hover-air h-auto w-full drop-shadow-[0_22px_18px_rgba(43,12,16,0.16)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

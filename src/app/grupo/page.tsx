import type { Metadata } from "next";
import Image from "next/image";
import { boardroom, officeMeeting } from "@/assets/images";
import { PageHero } from "@/components/sections/PageHero";
import { about } from "@/content/site";
import { order } from "@/lib/style";

export const metadata: Metadata = {
  title: "El Grupo",
  description: "Historia, misión, visión, valores corporativos y objetivo estratégico de GMVP Group Enterprise S.A.S.",
  alternates: { canonical: "/grupo" },
};

export default function GroupPage() {
  return (
    <>
      <PageHero image={boardroom} position="70% 60%" title="Una matriz que crea valor." intro={about.history} />

      <section className="shell grid gap-5 pt-14 md:grid-cols-2 md:pt-20">
        <div data-reveal="up" className="bg-brand rounded-[14px] p-6 text-white sm:p-10">
          <h2 className="title-md">Misión</h2>
          <p className="mt-4 text-lg leading-relaxed md:text-xl">{about.mission}</p>
        </div>
        <div data-reveal="up" style={order(1)} className="rounded-[14px] border-2 border-red p-6 sm:p-10">
          <h2 className="title-md">Visión</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted md:text-xl">{about.vision}</p>
        </div>
      </section>

      <section className="shell section grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div data-reveal="up">
          <h2 className="title-lg">Valores corporativos</h2>
          <ul className="mt-8 border-b border-line">
            {about.values.map((v) => (
              <li key={v} className="border-t border-line py-4 text-xl font-bold tracking-[-0.025em] md:text-2xl">{v}</li>
            ))}
          </ul>
        </div>
        <div data-reveal="grow" className="flex flex-col">
          <div className="grow relative min-h-[260px] overflow-hidden rounded-[14px] sm:min-h-[380px]">
            <Image src={officeMeeting} alt="Equipo reunido en una sala de juntas" fill sizes="(min-width:1024px) 660px, 92vw" className="object-cover" />
          </div>
          <p className="mt-6 text-lg leading-relaxed text-muted">{about.culture}</p>
        </div>
      </section>

      <section className="bg-mist">
        <div className="shell section">
          <h2 data-reveal="up" className="title-lg max-w-3xl">Administración basada en valor</h2>
          <div className="mt-10 grid gap-x-14 gap-y-9 md:mt-14 md:grid-cols-2">
            {about.objective.map((p, i) => (
              <p key={p} data-reveal="up" style={order(i % 2)} className="border-t-[3px] border-red pt-5 text-lg leading-relaxed">{p}</p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

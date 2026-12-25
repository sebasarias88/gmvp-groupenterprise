import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { containerYard } from "@/assets/images";
import { CompanyPhoto } from "@/components/sections/CompanyPhoto";
import { PageHero } from "@/components/sections/PageHero";
import { ParentCard } from "@/components/sections/ParentCard";
import { companies } from "@/content/site";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Portafolio de compañías",
  description: "GMVP Credifinanzas, GMVP Construcciones e Inmobiliaria, Coexval y GMVP Air: las compañías del grupo.",
  alternates: { canonical: "/portafolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        image={containerYard}
        position="60% 50%"
        title="Inversiones en movimiento."
        intro="Gestionamos activamente un portafolio de compañías en Colombia. Cada una opera con autonomía y se fortalece con las sinergias del grupo."
      />
      <section className="shell pb-18 pt-14 md:pb-28 md:pt-20">
        <h2 className="sr-only">Compañías del grupo</h2>
        <ParentCard />
        <div className="mt-14 space-y-16 md:mt-20 md:space-y-24">
          {companies.map((c, i) => (
            <article key={c.slug} id={c.slug} data-reveal="grow" className="group grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-14">
              <CompanyPhoto company={c} sizes="(min-width:1376px) 750px, (min-width:1024px) 57vw, 92vw" className={cn("h-[250px] sm:h-[380px] lg:col-span-7 lg:h-[470px]", i % 2 === 1 && "lg:order-2")} />
              <div className="lg:col-span-5">
                <p className="text-lg text-muted">{c.sector}</p>
                <h3 className="title-lg mt-1 lg:text-5xl xl:text-[3.7rem]">{c.name}</h3>
                <p className="mt-2 text-lg font-semibold leading-snug text-red">{c.legalName}</p>
                <p className="mt-4 text-lg leading-relaxed text-muted">{c.text}</p>
                {c.website && (
                  <a href={c.website} target="_blank" rel="noopener noreferrer" className="btn btn-red mt-6">
                    Visitar sitio <ArrowUpRight className="h-5 w-5" aria-hidden />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-mist">
        <div className="shell grid gap-5 py-16 md:py-24 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
          <h2 className="title-md">Criterio de inversión</h2>
          <p data-reveal="up" className="text-2xl font-semibold leading-snug tracking-[-0.025em] md:text-[2.1rem]">
            Antes de sumar una compañía al grupo analizamos su rentabilidad, operatividad, trayectoria y competitividad, su equipo gerencial y la calidad de sus productos y servicios.
          </p>
        </div>
      </section>
    </>
  );
}

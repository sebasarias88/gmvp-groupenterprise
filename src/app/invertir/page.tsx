import type { Metadata } from "next";
import { Suspense } from "react";
import { teamTable } from "@/assets/images";
import { FaqSearch } from "@/components/sections/FaqSearch";
import { InvestorSimulator } from "@/components/sections/InvestorSimulator";
import { Journey } from "@/components/sections/Journey";
import { PageHero } from "@/components/sections/PageHero";
import { faqs, investor, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Invertir",
  description:
    "Conviértete en accionista de GMVP Group Enterprise: desde 10 hasta 100 acciones, de contado o por cuotas, con dividendos cada cuatro meses.",
  alternates: { canonical: "/invertir" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function InvestPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageHero image={teamTable} position="50% 60%" title="Sé dueño de tu futuro." intro={investor.profile} />

      <section className="shell section grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <h2 data-reveal="up" className="title-lg">Socios para crecer juntos</h2>
        <div data-reveal="up">
          <p className="text-lg leading-relaxed text-muted md:text-xl">{investor.seeking}</p>
          <a href={site.phoneHref} className="btn btn-line mt-7">Llámanos: {site.phone}</a>
        </div>
      </section>

      <section id="simulador" className="bg-brand">
        <div className="shell py-18 md:py-24">
          <div className="mb-9 grid gap-4 text-white md:mb-12 lg:grid-cols-[1fr_1.35fr] lg:items-end">
            <h2 className="title-lg">Diseña tu inversión</h2>
            <p className="max-w-xl text-lg leading-relaxed lg:pl-10">Elige cuántas acciones y cómo pagarlas. Te mostramos cuándo recibes tu título, tus dividendos y la ventana de recompra.</p>
          </div>
          <Suspense
            fallback={
              <div role="status" className="h-[1150px] rounded-[18px] bg-white/90 motion-safe:animate-pulse lg:h-[600px]">
                <span className="sr-only">Cargando simulador…</span>
              </div>
            }
          >
            <InvestorSimulator />
          </Suspense>
        </div>
      </section>

      <section className="shell section">
        <h2 data-reveal="up" className="title-lg mb-10 md:mb-14">Paso a paso</h2>
        <Journey />
      </section>

      <section className="bg-mist">
        <div className="shell section grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div data-reveal="up">
            <h2 className="title-md">Nuestros accionistas</h2>
            <p className="mt-5 text-xl font-medium leading-normal tracking-[-0.015em] md:text-2xl md:leading-normal">{investor.shareholders}</p>
          </div>
          <div data-reveal="up">
            <h2 className="title-md">Qué evaluamos antes de invertir</h2>
            <ul className="mt-5 border-b border-line-strong">
              {investor.criteria.map((c) => (
                <li key={c} className="border-t border-line-strong py-3.5 text-lg font-semibold">{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="preguntas" className="shell section grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <h2 className="title-lg">Resolvemos tus dudas</h2>
        <FaqSearch />
      </section>
    </>
  );
}

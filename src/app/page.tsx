import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Accordion } from "@/components/core/Accordion";
import { About } from "@/components/sections/About";
import { Companies } from "@/components/sections/Companies";
import { Hero } from "@/components/sections/Hero";
import { InvestTeaser } from "@/components/sections/InvestTeaser";
import { Journey } from "@/components/sections/Journey";
import { RateTicker } from "@/components/sections/RateTicker";
import { SloganSteps } from "@/components/sections/SloganSteps";
import { faqs } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <RateTicker />
      <About />
      <Companies />
      <SloganSteps />
      <InvestTeaser />
      <section className="shell section">
        <h2 data-reveal="up" className="title-lg mb-10 md:mb-14">Invertir con claridad</h2>
        <Journey />
      </section>
      <section className="shell grid gap-8 pb-18 md:pb-28 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div data-reveal="up">
          <h2 className="title-lg">Lo que más nos preguntan</h2>
          <Link href="/invertir#preguntas" className="mt-4 inline-flex items-center gap-2 py-2 font-bold text-red underline-offset-4 hover:underline">
            Ver todas las preguntas <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
        </div>
        <Accordion items={faqs.slice(0, 5)} />
      </section>
    </>
  );
}

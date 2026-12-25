import Link from "next/link";
import { companies } from "@/content/site";
import { cn } from "@/lib/cn";
import { order } from "@/lib/style";
import { CompanyPhoto } from "./CompanyPhoto";
import { ParentCard } from "./ParentCard";

export function Companies() {
  return (
    <section className="shell pb-18 md:pb-28">
      <div data-reveal="up" className="mb-10 grid gap-5 md:mb-14 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
        <h2 className="title-lg">Un grupo, cinco compañías</h2>
        <p className="text-lg leading-relaxed text-muted">
          Compañías operativas que buscan ser líderes de mercado de forma rentable, con sinergias que nos permiten trabajar como un verdadero grupo empresarial.
        </p>
      </div>
      <ParentCard />
      <div className="mt-10 grid gap-x-7 gap-y-11 md:mt-12 md:grid-cols-12 md:gap-y-14">
        {companies.map((c, i) => (
          <Link
            key={c.slug}
            href={`/portafolio#${c.slug}`}
            data-reveal="grow"
            style={order(i % 2)}
            className={cn("group block", i % 3 === 0 ? "md:col-span-7" : "md:col-span-5")}
          >
            <CompanyPhoto company={c} sizes="(min-width:1376px) 760px, (min-width:768px) 58vw, 92vw" className="h-[250px] sm:h-[340px] lg:h-[430px]" />
            <h3 className="title-md mt-5 group-hover:text-red">{c.name}</h3>
            <p className="mt-1 font-semibold leading-snug text-red">{c.legalName}</p>
            <p className="mt-2.5 max-w-lg leading-relaxed text-muted">{c.text}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

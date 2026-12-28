import Image from "next/image";
import Link from "next/link";
import { sky } from "@/assets/images";
import { companies, disclaimer, site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";

const link = "inline-block py-1.5 [overflow-wrap:anywhere] hover:text-red";

export function Footer() {
  return (
    <footer>
      <section className="relative isolate overflow-hidden">
        <Image src={sky} alt="" fill sizes="100vw" quality={60} className="-z-10 object-cover object-[50%_40%]" />
        <div className="shell flex flex-col items-center py-20 text-center md:py-28">
          <h2 className="title-page">¿Listo para invertir en tu futuro?</h2>
          <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:flex-row">
            <Link href="/contacto" className="btn btn-red">Hablemos</Link>
            <a href={whatsappLink("Hola, me interesa conocer cómo invertir en GMVP Group Enterprise.")} target="_blank" rel="noopener noreferrer" className="btn btn-white">
              Escribir por WhatsApp
            </a>
          </div>
        </div>
      </section>

      <div className="shell pb-24 pt-14 md:pb-10 md:pt-18">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr]">
          <div className="max-lg:col-span-2">
            <Logo className="h-[84px] md:h-[104px]" />
          </div>
          <nav aria-label="Pie de página">
            <p className="mb-2 font-bold">Navegación</p>
            <ul className="text-muted">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={link}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="mb-2 font-bold">Compañías</p>
            <ul className="text-muted">
              {companies.map((c) => (
                <li key={c.slug}>
                  <Link href={`/portafolio#${c.slug}`} className={link}>{c.brandName}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="max-lg:col-span-2">
            <p className="mb-2 font-bold">Contacto</p>
            <ul className="text-muted">
              <li className="py-1.5">{site.address.city}, {site.address.country}</li>
              <li><a href={site.phoneHref} className={link}>{site.phone}</a></li>
              <li><a href={`mailto:${site.emails.management}`} className={link}>{site.emails.management}</a></li>
              <li><a href={`mailto:${site.emails.info}`} className={link}>{site.emails.info}</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-6 text-sm leading-relaxed text-muted">
          <p className="max-w-4xl">{disclaimer}</p>
          <div className="mt-4 flex flex-col justify-between gap-x-8 gap-y-2 md:flex-row">
            <p>© {new Date().getFullYear()} {site.legalName} Todos los derechos reservados.</p>
            <Link href="/privacidad" className={link}>Política de tratamiento de datos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

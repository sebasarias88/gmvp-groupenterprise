import Link from "next/link";
import { whatsappLink } from "@/lib/whatsapp";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70svh] flex-col justify-center py-20">
      <p className="text-xl font-bold text-red">Error 404</p>
      <h1 className="title-page mt-3">Esta página no existe.</h1>
      <p className="mt-5 max-w-md text-lg text-muted">Pero tu próxima inversión sí. Volvamos al inicio.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn btn-red">Ir al inicio</Link>
        <a href={whatsappLink("Hola, necesito ayuda con la página web.")} target="_blank" rel="noopener noreferrer" className="btn btn-line">Escribir por WhatsApp</a>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { whatsappLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-[70] border-b border-line bg-white">
        <div className="shell flex items-center justify-between gap-6 py-3">
          <Link href="/" aria-label="GMVP Group Enterprise, inicio">
            <Logo />
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
            {site.nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn("border-b-2 py-2 font-semibold transition-colors", active ? "border-red text-red" : "border-transparent hover:text-red")}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/invertir" className="btn btn-red max-sm:hidden">
              Quiero invertir
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              className="relative grid h-12 w-12 place-items-center rounded-[10px] border-[1.5px] border-line lg:hidden"
            >
              <span className={cn("absolute h-0.5 w-5 rounded bg-ink transition-transform duration-300", open ? "rotate-45" : "-translate-y-1")} />
              <span className={cn("absolute h-0.5 w-5 rounded bg-ink transition-transform duration-300", open ? "-rotate-45" : "translate-y-1")} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-[65] flex flex-col justify-between gap-8 overflow-y-auto bg-white px-5 pb-8 pt-28 sm:px-8 lg:hidden"
          >
            <nav aria-label="Móvil">
              {[{ href: "/", label: "Inicio" }, ...site.nav].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn("flex items-center justify-between border-b border-line py-4 text-[1.65rem] font-bold tracking-[-0.025em]", pathname === item.href && "text-red")}
                >
                  {item.label}
                  <ArrowUpRight className="h-6 w-6 text-red" aria-hidden />
                </Link>
              ))}
            </nav>
            <a href={whatsappLink("Hola, me interesa conocer cómo invertir en GMVP Group Enterprise.")} target="_blank" rel="noopener noreferrer" className="btn btn-red">
              Escríbenos por WhatsApp
            </a>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

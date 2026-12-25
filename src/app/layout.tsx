import type { Metadata, Viewport } from "next";
import "./globals.css";
import { display, sans } from "./fonts";
import { site } from "@/content/site";
import { MotionProvider } from "@/components/core/MotionProvider";
import { WhatsAppButton } from "@/components/core/WhatsAppButton";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Fondo de inversión de capital privado`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "fondo de inversión",
    "capital privado",
    "invertir en Colombia",
    "acciones",
    "dividendos",
    "Bogotá",
    "GMVP",
  ],
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.slogan}`,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  slogan: site.slogan,
  email: site.emails.management,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.address.city,
    addressCountry: "CO",
  },
  subOrganization: [{ "@type": "Organization", name: "GMVP Credifinanzas S.A.S.", url: "https://gmvpcredifinanzas.com" }],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${sans.variable} ${display.variable}`} data-scroll-behavior="smooth">
      <body className="min-h-screen">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-[10px] focus:bg-red focus:px-4 focus:py-2 focus:text-white">
          Saltar al contenido
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppButton
            phone={site.whatsapp}
            message="Hola, me interesa conocer cómo invertir en GMVP Group Enterprise."
            teaser="¿Quieres invertir en tu futuro? Escríbenos."
          />
        </MotionProvider>
      </body>
    </html>
  );
}

# GMVP Group Enterprise

Sitio web de **gmvpgroupenterprise.com**, reconstruido desde cero con el contenido del sitio original.

Concepto visual: **En ascenso**. Blanco con rojo de marca; las compañías del grupo forman una gráfica que sube y el avión la sigue. El dorado es solo acento. Tipografía: Onest para textos y títulos, Fraunces para el eslogan y los títulos de página.

## Lo que incluye

- Portada con el eslogan en una sola línea, barras que crecen y avión que asciende con el scroll
- **Tasas de cambio** frente al peso, actualizadas cada hora en el servidor (`src/lib/rates.ts`); si la fuente falla, la franja no se muestra
- Compañía matriz y cuatro compañías (GMVP Air marcada como "En proyecto")
- Lema “Sueña · Crea · Avanza · Es posible” en escalera
- **Simulador del inversionista** (10 a 100 acciones, contado o cuotas); acepta `/invertir?acciones=40`
- FAQ con buscador sin tildes + JSON-LD FAQPage

**Páginas:** `/` · `/grupo` · `/portafolio` · `/invertir` · `/contacto` · `/privacidad`

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS 4** (tokens de diseño en `src/app/globals.css`, bloque `@theme`)
- Animaciones en **CSS puro**, activadas por un solo `IntersectionObserver` (`data-reveal` → `data-in`)
- **Motion** (con `LazyMotion`) solo donde hay interacción: menú, simulador, preguntas y formulario
- Fuentes autoalojadas con `next/font/local` (dos archivos, 51 KB en total)
- `lucide-react` para iconos

## Arrancar

```bash
yarn install
yarn dev        # http://localhost:3000
yarn build && yarn start
yarn lint
```

## Estructura

```
src/
  app/                  rutas (App Router), metadata, sitemap, robots, OG image, api/
  components/
    core/               MotionProvider, RevealObserver, Accordion, ContactForm, WhatsAppButton
    layout/             Header, Footer, Logo
    sections/           Hero, Companies, SloganSteps, Journey, InvestorSimulator…
  content/              ⭐ TODOS los textos y datos del sitio (editar aquí)
  lib/                  utilidades (cn, rates, whatsapp, style, motion-features)
```

## Formulario de contacto

`/api/contact` envía el correo con **Resend** si existen estas variables (ver `.env.example`):

```
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=   # opcional, dominio verificado en Resend
```

Si no están configuradas, el formulario abre WhatsApp con el mensaje prellenado (nunca se pierde un contacto).

## Despliegue (Vercel)

1. Sube el repo a GitHub y crea el proyecto en Vercel (framework: Next.js).
2. Agrega las variables de entorno.
3. En *Domains* agrega `gmvpgroupenterprise.com` y `www.gmvpgroupenterprise.com` y apunta los DNS (A `76.76.21.21` / CNAME `cname.vercel-dns.com`).
4. Las URLs viejas de WordPress ya redirigen (301) a las nuevas: ver `next.config.ts`.

## Accesibilidad y rendimiento

- Respeta `prefers-reduced-motion` (todo aparece en su estado final, sin movimiento).
- Enlace “Saltar al contenido”, foco visible, menú, simulador y preguntas usables con teclado.
- SEO: metadata por página, Open Graph generado, JSON-LD, `sitemap.xml` y `robots.txt`.

## Pendientes con el cliente

- [ ] Confirmar correo principal (hoy: gerencia@) y si el +57 313 694 0102 tiene WhatsApp
- [ ] “Grupo Empresarial Kapital One S.A.S.” aparecía en las FAQ originales: se generalizó a “el grupo”; confirmar
- [ ] Valor por acción y planes de cuotas reales → `src/content/invest.ts` (`sharePrice`, `installmentOptions`)
- [ ] Fotos reales de Construcciones, Coexval y GMVP Air; hoy se usan imágenes 3D
- [ ] Cuando GMVP Air tenga permiso de operación: quitar `status` y ajustar el texto en `src/content/site.ts`
- [ ] Revisión legal del texto de privacidad y del disclaimer

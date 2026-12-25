import Image, { type StaticImageData } from "next/image";
import { order } from "@/lib/style";

const bars = [0.42, 0.61, 0.81, 1];

/** Inner-page hero: the photo is cut into the same rising bars as the home page. */
export function PageHero({ title, intro, image, position = "50% 50%" }: { title: string; intro: string; image: StaticImageData; position?: string }) {
  return (
    <section className="shell grid gap-x-14 gap-y-9 pt-10 md:pt-14 lg:grid-cols-[1.15fr_1fr] lg:items-end">
      <div className="lg:pb-16">
        <h1 className="title-page rise">{title}</h1>
        <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl" style={order(1)}>{intro}</p>
      </div>
      <div className="bar relative h-[240px] sm:h-[340px] lg:h-[440px]">
        <svg aria-hidden className="absolute h-0 w-0">
          <clipPath id="rising-bars" clipPathUnits="objectBoundingBox">
            {bars.map((h, i) => (
              <rect key={h} x={i * 0.2575} y={1 - h} width={0.2275} height={h + 0.1} rx={0.02} ry={0.026} />
            ))}
          </clipPath>
        </svg>
        <Image src={image} alt="" fill preload sizes="(min-width:1024px) 610px, 92vw" className="object-cover [clip-path:url(#rising-bars)]" style={{ objectPosition: position }} />
      </div>
    </section>
  );
}

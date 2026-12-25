import Image from "next/image";
import { airliner, building, containerYard, handshakeContract } from "@/assets/images";
import type { companies } from "@/content/site";
import { cn } from "@/lib/cn";

const photos = {
  credifinanzas: { image: handshakeContract, position: "50% 40%" },
  construcciones: { image: building, position: "50% 12%" },
  coexval: { image: containerYard, position: "50% 50%" },
  "gmvp-air": { image: airliner, position: "60% 50%" },
} as const;

type Company = (typeof companies)[number];

export function CompanyPhoto({ company, className, sizes }: { company: Company; className?: string; sizes: string }) {
  const { image, position } = photos[company.slug];
  return (
    <div className={cn("grow relative overflow-hidden rounded-[14px]", className)}>
      <Image src={image} alt="" fill sizes={sizes} className="object-cover transition-transform duration-700 ease-expo group-hover:scale-[1.04]" style={{ objectPosition: position }} />
      {company.status && <span className="absolute left-4 top-4 rounded-[8px] bg-white px-3.5 py-2.5 text-[0.95rem] font-bold leading-none text-red-deep">{company.status}</span>}
    </div>
  );
}

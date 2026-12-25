import { cn } from "@/lib/cn";

/** Official logo. A plain SVG file: no image optimization needed. */
export function Logo({ className }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/logo.svg" alt="GMVP Group Enterprise S.A.S" width={3060} height={1950} className={cn("h-[54px] w-auto md:h-[64px]", className)} />;
}

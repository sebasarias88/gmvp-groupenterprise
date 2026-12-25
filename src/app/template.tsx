import type { ReactNode } from "react";
import { RevealObserver } from "@/components/core/RevealObserver";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <RevealObserver />
    </>
  );
}

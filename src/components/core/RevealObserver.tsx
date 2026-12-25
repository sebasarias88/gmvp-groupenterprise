"use client";

import { useEffect } from "react";

/**
 * One observer for the whole page: marks each `data-reveal` block with `data-in`
 * the first time it is visible and stops watching it. Sections stay server components.
 * Lives in template.tsx, so it runs again after every navigation.
 */
export function RevealObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-in", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}

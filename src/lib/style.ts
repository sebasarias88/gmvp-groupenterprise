import type { CSSProperties } from "react";

/** Position of an item in a staggered animation (read as --i in globals.css). */
export const order = (i: number) => ({ "--i": i }) as CSSProperties;

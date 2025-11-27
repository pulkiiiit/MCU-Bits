"use client"
import { useEffect, useMemo, useState } from "react";

// Tailwind’s default breakpoints. Change to match your tailwind.config if needed.
const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

type BreakpointKey = keyof typeof BREAKPOINTS;

export type ScreenSize = {
  width: number;
  height: number;
  /** width < breakpoint */
  lessThan: (bp: BreakpointKey) => boolean;
  /** width >= breakpoint */
  greaterThanOrEq: (bp: BreakpointKey) => boolean;
  /** min <= width < max */
  between: (min: BreakpointKey, max: BreakpointKey) => boolean;
  /** current named breakpoint */
  breakpoint: BreakpointKey | null;
};

export default function useScreenSize(): ScreenSize {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const update = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const helpers = useMemo(() => {
    const lessThan = (bp: BreakpointKey) => size.width < BREAKPOINTS[bp];
    const greaterThanOrEq = (bp: BreakpointKey) =>
      size.width >= BREAKPOINTS[bp];
    const between = (min: BreakpointKey, max: BreakpointKey) =>
      size.width >= BREAKPOINTS[min] && size.width < BREAKPOINTS[max];

    // find current breakpoint label
    const breakpoint =
      (Object.keys(BREAKPOINTS) as BreakpointKey[])
        .reverse()
        .find((bp) => size.width >= BREAKPOINTS[bp]) ?? null;

    return { lessThan, greaterThanOrEq, between, breakpoint };
  }, [size.width]);

  return { ...size, ...helpers };
}

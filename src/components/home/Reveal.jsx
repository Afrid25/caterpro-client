"use client";

import { useEffect, useRef } from "react";
import { inView } from "motion";
import { animate } from "motion/mini";

const DURATION = 0.4;
const RISE = "translateY(16px)";

/**
 * Shows its content once with a short fade, and a small rise from tablet up.
 * The HTML arrives visible. Only content still below the screen is hidden and then shown,
 * so nothing depends on JavaScript and nothing on screen flickers.
 */
export function Reveal({ delay = 0, className, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isReduced || element.getBoundingClientRect().top < window.innerHeight) return undefined;

    const isWide = window.matchMedia("(min-width: 768px)").matches;
    element.style.opacity = "0";
    const stop = inView(element, () => {
      const frames = isWide
        ? { opacity: [0, 1], transform: [RISE, "translateY(0px)"] }
        : { opacity: [0, 1] };
      animate(element, frames, { duration: DURATION, delay, ease: "easeOut" });
      stop();
    });
    return () => {
      stop();
      element.style.opacity = "";
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, type HTMLAttributes } from "react";

type ScrollRevealProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "h2" | "li" | "section";
};

export function ScrollReveal({ as: Element = "div", ...props }: ScrollRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<"" | "pending" | "shown">("");

  useEffect(() => {
    const element = ref.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || motion.matches || !("IntersectionObserver" in window)) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setState("shown");
        observer.disconnect();
      } else if (entry.boundingClientRect.top >= window.innerHeight) {
        setState("pending");
      } else {
        setState("");
      }
    });
    observer.observe(element);

    const reset = () => {
      observer.disconnect();
      setState("");
    };
    motion.addEventListener("change", reset);
    return () => {
      motion.removeEventListener("change", reset);
      observer.disconnect();
    };
  }, []);

  return (
    <Element
      {...props}
      ref={(element: HTMLElement | null) => {
        ref.current = element;
      }}
      data-reveal={state}
    />
  );
}

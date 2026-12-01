"use client";

import { useEffect } from "react";

/** Fades in `[data-reveal]` elements as they scroll into view. */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const element = entry.target as HTMLElement;
        if (entry.isIntersecting) {
          if (element.dataset.reveal === "pending") {
            element.dataset.reveal = "shown";
          }
          observer.unobserve(element);
        } else if (
          element.dataset.reveal === "" &&
          entry.boundingClientRect.top > 0
        ) {
          // Only hide what is still below the viewport, to avoid any flash.
          element.dataset.reveal = "pending";
        }
      }
    });

    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      elements.forEach((element) => (element.dataset.reveal = ""));
    };
  }, []);

  return null;
}

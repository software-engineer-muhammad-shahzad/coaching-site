"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";

export function ApproachMotion({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(section);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({
        defaults: { ease: "power3.out", immediateRender: false },
        scrollTrigger: { trigger: section, start: "top 85%", once: true },
      })
        .from("[data-approach-heading]", { y: 18, opacity: 0.72, duration: 0.72, clearProps: "transform,opacity" })
        .from("[data-approach-rule]", { scaleX: 0, duration: 0.72, clearProps: "transform" }, 0.12);

      for (const card of section.querySelectorAll("[data-approach-card]")) {
        const copy = card.querySelectorAll("[data-approach-copy]");
        const prompt = card.querySelector("[data-approach-prompt]");
        const accent = card.querySelector("[data-approach-accent]");

        gsap.timeline({
          defaults: { ease: "power3.out", immediateRender: false },
          scrollTrigger: { trigger: card, start: "top 88%", once: true },
        })
          .from(copy, { y: 12, opacity: 0.72, duration: 0.6, stagger: 0.09, clearProps: "transform,opacity" })
          .from(prompt, { y: 10, opacity: 0.78, duration: 0.65, clearProps: "transform,opacity" }, 0.16)
          .from(accent, { scaleY: 0, duration: 0.64, clearProps: "transform" }, 0.22);
      }
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={sectionRef} aria-labelledby="page-details" className="section border-t border-line bg-linear-to-br from-paper via-cream to-sand">
      {children}
    </section>
  );
}

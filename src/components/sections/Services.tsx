"use client";

import { ScrollReveal } from "@/components/ScrollReveal";
import type { PointerEvent } from "react";
import Image from "next/image";
import { services } from "@/content/site";

function moveCard(event: PointerEvent<HTMLElement>) {
  if (
    event.pointerType !== "mouse" ||
    !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches
  ) {
    return;
  }

  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
  const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));

  card.style.setProperty("--card-x", String(x));
  card.style.setProperty("--card-y", String(y));
  card.dataset.tracking = "true";
}

function resetCard(event: PointerEvent<HTMLElement>) {
  delete event.currentTarget.dataset.tracking;
}

export function Services({ heading: Heading = "h2" }: { heading?: "h1" | "h2" } = {}) {
  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="container-page">
        <ScrollReveal className="max-w-2xl">
          <p className="eyebrow">Coaching</p>
          <Heading id="services-title" className="heading-2">
            Support for the change you are facing
          </Heading>
        </ScrollReveal>
        <ul className="mt-8 grid gap-5 md:mt-10 md:grid-cols-3 lg:gap-7">
          {services.map((service) => (
            <ScrollReveal
              as="li"
              key={service.title}
              className="service-card mx-auto w-full max-w-md md:max-w-none"
              onPointerMove={moveCard}
              onPointerLeave={resetCard}
              onPointerCancel={resetCard}
            >
              <div className="theme-card service-card-surface h-full overflow-hidden rounded-3xl border border-line bg-paper shadow-[0_10px_30px_#48301a0d]">
                {/* Decorative: the heading and text carry the meaning. */}
                <div className="overflow-hidden">
                  <Image
                    src={service.image}
                    alt=""
                    width={900}
                    height={600}
                    sizes="(min-width: 72rem) 22rem, (min-width: 48rem) 31vw, (min-width: 33rem) 28rem, calc(100vw - 2.5rem)"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl">{service.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{service.text}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

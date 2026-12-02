import Link from "next/link";
﻿import Image from "next/image";
import { highlights } from "@/content/site";
import { HeroParallax } from "@/components/ScrollMotion";
import { TalkLink } from "@/components/TalkLink";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="border-b border-line bg-linear-to-br from-paper via-cream to-sand">
      <div className="container-page grid items-center gap-8 py-10 sm:py-14 md:grid-cols-[1.12fr_1fr] md:gap-10 lg:gap-16 lg:py-16">
        <div className="hero-copy">
          <p className="eyebrow">One-to-one life coaching with Pam</p>
          <h1
            id="hero-title"
            className="mt-4 max-w-[15ch] text-[clamp(2.5rem,5.7vw,4.75rem)] leading-[1.04] text-evergreen"
          >
            Find your footing in a season of change
          </h1>
          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-muted sm:text-lg">
            When life changes, it’s easy to lose sight of what you’re good at and what matters to you. In one-to-one life coaching, we’ll talk through what’s on your mind, reconnect with strengths you already have, and find a next step you feel ready to take.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <TalkLink className="talk-link-hero" />
            <Link href="/services" className="btn btn-secondary">
              Explore coaching
            </Link>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-sm font-medium text-sage">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-sage" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <HeroParallax>
          <Image
            src="/images/hero-photo.webp"
            alt="A footpath winding through grassy hills at sunrise"
            width={1122}
            height={1402}
            sizes="(min-width: 72rem) 34rem, (min-width: 48rem) 46vw, (min-width: 35rem) 34rem, calc(100vw - 2.5rem)"
            loading="eager"
            fetchPriority="high"
            className="aspect-[6/5] w-full object-cover object-[50%_56%] md:aspect-[5/6]"
          />
        </HeroParallax>
      </div>
    </section>
  );
}

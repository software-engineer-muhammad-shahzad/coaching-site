import Image from "next/image";
import { bookingHref, bookingLabel, highlights } from "@/content/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="border-b border-line bg-linear-to-br from-paper via-cream to-sand">
      <div className="container-page grid items-center gap-8 py-10 sm:py-14 md:grid-cols-[1.12fr_1fr] md:gap-10 lg:gap-16 lg:py-16">
        <div>
          <p className="eyebrow">One-to-one life coaching with Pam</p>
          <h1
            id="hero-title"
            className="mt-4 max-w-[15ch] text-[clamp(2.5rem,5.7vw,4.75rem)] leading-[1.04] text-evergreen"
          >
            Find your footing when life changes
          </h1>
          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-muted sm:text-lg">
            If change has left you feeling stuck or second-guessing yourself, we can slow down, reconnect with your strengths, and find a next step that feels right for you.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href={bookingHref} className="btn btn-primary">
              {bookingLabel}
            </a>
            <a href="#services" className="btn btn-secondary">
              Explore coaching
            </a>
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

        <Image
          src="/images/hero-photo.webp"
          alt="A footpath winding through grassy hills at sunrise"
          width={1122}
          height={1402}
          sizes="(min-width: 72rem) 32rem, (min-width: 48rem) 46vw, (min-width: 35rem) 32rem, calc(100vw - 2.5rem)"
          loading="eager"
          fetchPriority="high"
          className="mx-auto aspect-[6/5] w-full max-w-[34rem] rounded-t-[45%] rounded-b-3xl object-cover object-[50%_56%] ring-1 ring-line shadow-[0_18px_44px_#48301a20] max-md:order-first md:aspect-[5/6]"
        />
      </div>
    </section>
  );
}

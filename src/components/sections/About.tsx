import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal";
import { site } from "@/content/site";

export function About({ heading: Heading = "h2" }: { heading?: "h1" | "h2" } = {}) {
  return (
    <section id="about" aria-labelledby="about-title" className="section bg-mist">
      <div className="container-page grid items-center gap-8 md:grid-cols-[2fr_3fr] lg:gap-20">
        <ScrollReveal>
          <Image
            src="/images/about-photo.webp"
            alt="Two ceramic cups on a table between chairs in a sunlit room"
            width={960}
            height={1200}
            sizes="(min-width: 72rem) 26rem, (min-width: 48rem) 38vw, (min-width: 33rem) 28rem, calc(100vw - 2.5rem)"
            className="mx-auto aspect-[4/3] w-full max-w-md rounded-3xl object-cover md:aspect-[5/6] ring-1 ring-line shadow-[0_12px_36px_#25382d16]"
          />
        </ScrollReveal>
        <ScrollReveal className="about-copy">
          <p className="eyebrow">Life coach</p>
          <Heading id="about-title" className="heading-2">
            Hello, I’m {site.name}
          </Heading>
          <div className="about-bio mt-5 max-w-prose space-y-4 leading-relaxed text-muted sm:text-lg">
            <p>
              I became a social worker because I wanted to help people recognize what they’re capable of. That same belief guides my work as a life coach today. When life feels difficult, it’s easy to lose sight of abilities you’ve relied on before. We can take time to notice them again and think about how they might help you now.
            </p>
            <p>
              I earned my bachelor’s degree in social work in 2007 and my master’s degree in social work in 2011, both from the University of Toledo. I’m currently working toward independent social work licensure (LISW).
            </p>
            <h2 className="text-2xl text-evergreen">What a session feels like</h2>
            <p>
              Clients have told me it feels like sitting in my living room for a casual conversation. We’ll talk at your pace about what’s on your mind and what you’d like to change.
            </p>
            <p className="border-l-2 border-sage/50 pl-4 font-semibold text-sage">Reaching out for support takes strength.</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

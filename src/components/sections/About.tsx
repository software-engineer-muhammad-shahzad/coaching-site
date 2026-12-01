import Image from "next/image";
import { site } from "@/content/site";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section bg-mist">
      <div className="container-page grid items-center gap-8 md:grid-cols-[2fr_3fr] lg:gap-20">
        <div data-reveal="" className="order-2 md:order-1">
          <Image
            src="/images/about-photo.webp"
            alt="Two ceramic cups on a table between chairs in a sunlit room"
            width={960}
            height={1200}
            sizes="(min-width: 72rem) 26rem, (min-width: 48rem) 38vw, (min-width: 33rem) 28rem, calc(100vw - 2.5rem)"
            className="mx-auto aspect-[4/3] w-full max-w-md rounded-3xl object-cover md:aspect-[5/6] ring-1 ring-line shadow-[0_12px_36px_#25382d16]"
          />
        </div>
        <div data-reveal="" className="about-copy order-1 md:order-2">
          <p className="eyebrow">Meet your coach</p>
          <h2 id="about-title" className="heading-2">
            Hello, I’m {site.name}
          </h2>
          <div className="about-bio mt-5 max-w-prose space-y-4 leading-relaxed text-muted sm:text-lg">
            <p>
              I’m a life coach with a background in social work. I earned my bachelor’s (2007) and master’s (2011) degrees in social work from the University of Toledo. I entered the field to help people see what they’re capable of, and that still guides my work today.
            </p>
            <p>
              Clients have described talking with me as sitting in my living room having a casual conversation. We’ll take time to talk about what’s going on, notice strengths you may have lost sight of, and find a practical step you feel ready to take.
            </p>
            <p className="border-l-2 border-sage/50 pl-4 font-semibold text-sage">Reaching out for support takes strength.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

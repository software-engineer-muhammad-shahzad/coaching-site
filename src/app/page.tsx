import { ScrollReveal } from "@/components/ScrollReveal";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { aboutCoachingHref, navLinks, site } from "@/content/site";

const summaries = {
  "/services": "Explore one-to-one coaching for life changes, confidence, and decisions about what comes next.",
  "/process": "See what an initial conversation can cover and how coaching turns a broad concern into a manageable next step.",
  "/resources": "Try short exercises for sorting through change, noticing your strengths, and choosing a next step.",
  "/faq": "Find answers about what you can bring to coaching, what a session feels like, and when to reach out.",
  "/contact": "Learn what to include when contacting Pam about one-to-one life coaching.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.brand,
  description: site.description,
  url: site.url,
  ...(site.email ? { email: site.email } : {}),
};

export default function Home() {
  return (
    <>
      <Hero />
      <section id="about" aria-labelledby="home-about-title" className="section bg-mist">
        <div className="container-page grid items-center gap-8 md:grid-cols-2 lg:gap-16">
          <ScrollReveal>
            <Image
              src="/images/about-photo.webp"
              alt="Two ceramic cups on a table between chairs in a sunlit room"
              width={960}
              height={1200}
              sizes="(min-width: 72rem) 32rem, (min-width: 48rem) 46vw, calc(100vw - 2.5rem)"
              className="aspect-[4/3] w-full rounded-3xl object-cover"
            />
          </ScrollReveal>
          <ScrollReveal>
            <h2 id="home-about-title" className="heading-2 text-evergreen">Hi, I’m Pam.</h2>
            <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">
              I came to life coaching through social work and a belief that people often have more strengths than they can see in a hard moment. Clients have told me our conversations feel like sitting together in my living room.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/about" className="btn btn-secondary">Meet Pam</Link>
              <Link href={aboutCoachingHref} className="btn btn-secondary">About the practice</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
      <div className="container-page section small-card-group grid gap-6 sm:grid-cols-2">
        {navLinks.map(({ href, label }) => {
          if (href === "/about" || href === aboutCoachingHref) return null;

          return (
            <ScrollReveal as="section" id={href.slice(1)} key={href} className="theme-card small-card motion-card rounded-3xl border border-line bg-cream p-6 sm:p-8">
              <h2 className="text-2xl text-evergreen">
                <Link href={href} className="hover:underline underline-offset-4">
                  {label}
                </Link>
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{summaries[href]}</p>
            </ScrollReveal>
          );
        })}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}

import { ScrollReveal } from "@/components/ScrollReveal";
import { site } from "@/content/site";

export function Contact({ heading: Heading = "h2" }: { heading?: "h1" | "h2" } = {}) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section pt-4! sm:pt-8!">
      <div className="container-page">
        <ScrollReveal
          className="theme-card grid items-center gap-6 rounded-[2rem] bg-linear-to-br from-action to-action-hover px-6 py-10 text-on-action shadow-[0_16px_40px_#653b2926] sm:px-10 md:grid-cols-[minmax(0,1fr)_auto] md:gap-8 md:py-14 lg:px-14"
        >
          <div>
            <Heading id="contact-title" className="text-3xl leading-tight sm:text-4xl lg:text-5xl">
              Let’s start with a conversation
            </Heading>
            <p className="mt-3 max-w-[49ch] leading-relaxed sm:text-lg">
              Tell me what brought you here or ask a question about life coaching. I look forward to meeting you and hearing what you’d like to work on.
            </p>
          </div>
          {site.email ? (
            <a
              href={`mailto:${site.email}?subject=Life%20coaching%20inquiry`}
              className="btn justify-self-start bg-paper text-ink hover:bg-mist focus-visible:outline-current!"
            >
              Email Pam
            </a>
          ) : (
            <p className="max-w-[20ch] border-l border-current/40 pl-4 text-sm font-medium">Contact details are coming soon.</p>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}

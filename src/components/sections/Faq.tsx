import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";
import { bookingHref, faqGroups } from "@/content/site";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="faq-section">
      <div className="faq-hero border-b border-line">
        <div className="container-page grid items-center gap-7 py-10 sm:py-14 md:grid-cols-[1.3fr_1fr] lg:gap-16">
          <ScrollReveal>
            <h1 id="faq-title" className="max-w-[14ch] text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.08] text-evergreen">
              Frequently asked questions
            </h1>
            <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-muted">
              Find out what to expect from coaching with Pam and how to take the first step.
            </p>
          </ScrollReveal>
          <ScrollReveal className="overflow-hidden rounded-3xl rounded-tr-[4rem] ring-1 ring-line">
            <Image
              src="/images/service-clarity-photo.webp"
              alt=""
              width={900}
              height={600}
              sizes="(min-width: 72rem) 27rem, (min-width: 48rem) 42vw, calc(100vw - 2.5rem)"
              className="aspect-[2/1] w-full object-cover md:aspect-[16/10]"
            />
          </ScrollReveal>
        </div>
      </div>
      <div className="container-page py-9 sm:py-12 lg:py-16">
        <div className="grid gap-9 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
          <nav aria-label="FAQ topics" className="theme-card self-start rounded-3xl border border-line bg-paper p-4 lg:sticky lg:top-28">
            <p className="px-3 text-sm font-semibold text-evergreen">Jump to a topic</p>
            <ul className="mt-2 flex flex-wrap gap-1 lg:grid">
              {faqGroups.map(({ id, title }) => (
                <li key={id}>
                  <a href={`#${id}`} className="faq-topic-link block rounded-xl bg-mist px-3 py-2.5 text-sm font-medium text-evergreen lg:bg-transparent">
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="small-card-group grid gap-9 sm:gap-12">
            {faqGroups.map(({ id, title, questions }) => (
              <section key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-title`}>
                <h2 id={`${id}-title`} className="text-2xl text-evergreen sm:text-3xl">{title}</h2>
                <div className="faq-list theme-card small-card mt-4 rounded-3xl border border-line bg-paper">
                  {questions.map(({ question, answer }) => (
                    <details key={question} name={`faq-${id}`} className="faq">
                      <summary className="faq-question">
                        <span>{question}</span>
                        <span aria-hidden="true" className="faq-icon" />
                      </summary>
                      <p className="faq-answer theme-card-inset">{answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
            <section aria-labelledby="faq-contact-title" className="theme-card flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line bg-mist p-6 sm:p-8">
              <h2 id="faq-contact-title" className="text-2xl text-evergreen">Still have a question?</h2>
              <Link href={bookingHref} className="btn btn-primary">Ask Pam a question</Link>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}

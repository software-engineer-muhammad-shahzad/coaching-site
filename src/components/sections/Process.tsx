import { ScrollReveal } from "@/components/ScrollReveal";
import { steps } from "@/content/site";

export function Process({ heading: Heading = "h2" }: { heading?: "h1" | "h2" } = {}) {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="section bg-linear-to-br from-forest to-forest-deep text-on-forest"
    >
      <div className="container-page">
        <ScrollReveal className="max-w-2xl">
          <p className="eyebrow text-forest-accent!">How it works</p>
          <Heading id="process-title" className="heading-2">
            From a conversation to a first step
          </Heading>
        </ScrollReveal>

        <ol role="list" className="process-timeline small-card-group mt-9 grid gap-5 md:mt-12 md:grid-cols-3">
          {steps.map(({ title, text }, index) => (
            <li key={title} className="process-step">
              <ScrollReveal className="process-step-content">
                <span className="process-marker">
                  <span className="sr-only">Step </span>{index + 1}
                </span>
                <div className="theme-card small-card rounded-2xl border border-on-forest/20 bg-on-forest/5 p-5 sm:p-6">
                  <h3 className="text-xl leading-tight sm:text-2xl">{title}</h3>
                  <p className="mt-3 leading-relaxed text-on-forest/90">{text}</p>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

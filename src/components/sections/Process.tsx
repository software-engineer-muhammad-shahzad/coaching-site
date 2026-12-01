import { steps } from "@/content/site";

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="section bg-linear-to-br from-sage to-evergreen text-cream"
    >
      <div className="container-page">
        <div data-reveal="" className="max-w-2xl">
          <p className="eyebrow text-sand!">How it works</p>
          <h2 id="process-title" className="heading-2">
            From a conversation to a first step
          </h2>
        </div>

        <ol role="list" className="process-timeline mt-9 grid gap-5 md:mt-12 md:grid-cols-3">
          {steps.map(({ title, text }, index) => (
            <li key={title} className="process-step">
              <div data-reveal="" className="process-step-content">
                <span className="process-marker">
                  <span className="sr-only">Step </span>{index + 1}
                </span>
                <div className="rounded-2xl border border-cream/20 bg-cream/5 p-5 sm:p-6">
                  <h3 className="text-xl leading-tight sm:text-2xl">{title}</h3>
                  <p className="mt-3 leading-relaxed text-cream/90">{text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

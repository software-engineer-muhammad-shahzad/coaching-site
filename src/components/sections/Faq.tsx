import { faqs } from "@/content/site";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section faq-section">
      <div className="container-page grid gap-7 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div data-reveal="">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title" className="heading-2">Common questions</h2>
        </div>
        <div data-reveal="" className="grid gap-3">
          {faqs.map(({ question, answer }) => (
            <details key={question} name="faq" className="faq">
              <summary className="faq-question">
                <span>{question}</span>
                <span aria-hidden="true" className="faq-icon" />
              </summary>
              <p className="faq-answer">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

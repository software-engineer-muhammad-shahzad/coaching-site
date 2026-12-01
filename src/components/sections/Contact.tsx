import { site } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section pt-4! sm:pt-8!">
      <div className="container-page">
        <div
          data-reveal=""
          className="grid items-center gap-6 rounded-[2rem] bg-linear-to-br from-clay to-clay-dark px-6 py-10 text-white shadow-[0_16px_40px_#653b2926] sm:px-10 md:grid-cols-[minmax(0,1fr)_auto] md:gap-8 md:py-14 lg:px-14"
        >
          <div>
            <h2 id="contact-title" className="text-3xl leading-tight sm:text-4xl lg:text-5xl">
              Let’s start with a conversation
            </h2>
            <p className="mt-3 max-w-[49ch] leading-relaxed text-cream sm:text-lg">
              Tell me what’s on your mind, what you’d like to change, or what
              you’re curious about. I’d love to hear from you.
            </p>
          </div>
          {site.email ? (
            <a
              href={`mailto:${site.email}?subject=Life%20coaching%20inquiry`}
              className="btn justify-self-start bg-cream text-ink hover:bg-white focus-visible:outline-white!"
            >
              Email Pam
            </a>
          ) : (
            <p className="max-w-[20ch] border-l border-cream/40 pl-4 text-sm font-medium text-cream">Contact details are coming soon.</p>
          )}
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ResourceTimeline } from "@/components/ResourceTimeline";
import { ScrollReveal } from "@/components/ScrollReveal";
import { bookingHref, site } from "@/content/site";

const title = "Resources | " + site.brand;
const description =
  "Try three self-guided life coaching exercises for navigating change, reconnecting with your strengths, and taking a manageable next step.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/resources" },
  openGraph: {
    type: "website",
    url: "/resources",
    title,
    description,
    siteName: site.brand,
    locale: "en_US",
  },
};

const exercises = [
  {
    id: "navigate-change",
    title: "Find your footing during a change",
    intro: "When several things feel urgent, write down what’s on your mind. Use these prompts to sort through the list.",
    prompts: [
      "What has changed, and which part is taking up the most space in my day?",
      "What needs my attention this week? What can wait or be shared with someone else?",
      "What is one thing I can do about the most immediate concern?",
    ],
  },
  {
    id: "reconnect-with-strengths",
    title: "Reconnect with your strengths",
    intro: "Think of one challenge you handled in the past, even if you only remember a small part going well.",
    prompts: [
      "What did I do that helped? What support did I ask for or accept?",
      "What strength did that action show, such as patience, persistence, or asking a clear question?",
      "Where could I put that same strength to work this week?",
    ],
  },
  {
    id: "choose-a-next-step",
    title: "Choose one next step",
    intro: "Copy these lines into a notebook or notes app and fill them in for one goal you want to work on.",
    prompts: [
      "I want to make progress on ___.",
      "This week, I’ll spend ___ minutes doing ___ on ___.",
      "If ___ gets in the way, I’ll make the step smaller by ___.",
      "Afterward, I’ll write down what helped and what I’d change next time.",
    ],
  },
];

export default function ResourcesPage() {
  return (
    <>
      <section aria-labelledby="resources-title" className="section bg-linear-to-br from-paper via-cream to-sand">
        <div className="container-page grid items-center gap-8 md:grid-cols-[1.2fr_1fr] lg:gap-16">
          <ScrollReveal className="max-w-3xl">
            <h1 id="resources-title" className="heading-2 text-evergreen">Life coaching resources</h1>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-muted">
              Pick the exercise that fits what you’re facing today. A few quiet minutes and somewhere to jot down your thoughts are enough to get started.
            </p>
          </ScrollReveal>
          <div className="resource-hero-image mx-auto w-full max-w-xl overflow-hidden rounded-t-[42%] rounded-b-3xl shadow-[0_18px_42px_#48301a24]">
            <Image
              src="/images/about-photo.webp"
              alt="Two cups on a table in a sunlit room"
              width={960}
              height={1200}
              sizes="(min-width: 72rem) 29rem, (min-width: 48rem) 44vw, calc(100vw - 2.5rem)"
              className="aspect-[16/9] w-full object-cover object-[50%_58%] md:aspect-[4/3]"
            />
          </div>
        </div>
      </section>
      <div className="container-page section grid gap-6">
        <ResourceTimeline exercises={exercises.map(({ id, title }) => ({ id, title }))}>
          {exercises.map(({ id, title, intro, prompts }) => (
            <section key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-title`} data-resource-exercise={id} className="theme-card small-card resource-exercise relative rounded-3xl border border-line bg-paper p-6 sm:p-8">
              <span data-resource-marker="" aria-hidden="true" className="absolute start-[-1.5rem] top-8 size-2.5 rounded-full bg-sage ring-4 ring-cream sm:start-[-2rem]" />
              <h2 id={`${id}-title`} className="text-2xl text-evergreen sm:text-3xl">{title}</h2>
              <p className="mt-3 max-w-prose leading-relaxed text-muted">{intro}</p>
              <ol className="theme-card-inset mt-5 list-decimal space-y-3 rounded-2xl bg-mist py-5 pe-5 ps-10 leading-relaxed text-evergreen marker:font-semibold marker:text-sage sm:pe-6">
                {prompts.map((prompt) => <li key={prompt}>{prompt}</li>)}
              </ol>
            </section>
          ))}
        </ResourceTimeline>
        <ScrollReveal className="mt-2 lg:ps-[19rem]">
          <Link href={bookingHref} className="btn btn-primary">Talk it through with Pam</Link>
        </ScrollReveal>
      </div>
    </>
  );
}

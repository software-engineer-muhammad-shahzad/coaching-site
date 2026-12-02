import type { Metadata } from "next";
import Link from "next/link";
import { ApproachMotion } from "@/components/ApproachMotion";
import { ScrollReveal } from "@/components/ScrollReveal";
import { About } from "@/components/sections/About";
import { site } from "@/content/site";

const title = "Meet Pam | " + site.brand;
const path = "/about";

const description = "Get to know Pam and the strengths-based approach she brings to coaching.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: "website",
    url: path,
    title,
    siteName: site.brand,
    description,
    locale: "en_US",
  },
};

const examples = [
  {
    title: "Start with something you've already done",
    text: "Think of a recent moment when you handled something difficult, even imperfectly. We can look at what you did, who helped, and which of those resources you could use again.",
    prompt: "What did I do that helped, even a little?",
  },
  {
    title: "Make room for your own judgment",
    text: "When you feel pulled toward several choices, we can talk through what matters to you and what each choice would ask of you in daily life.",
    prompt: "Which choice fits the way I want my everyday life to feel?",
  },
];

export default function AboutPage() {
  return (
    <>
      <About heading="h1" />
      <ApproachMotion>
        <div className="container-page grid items-start gap-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 xl:gap-x-20">
          <div className="lg:col-start-1 lg:row-start-1 lg:pt-3">
            <h2 id="page-details" data-approach-heading="" className="max-w-[17ch] text-[clamp(2rem,4.3vw,3.75rem)] leading-[1.1] text-evergreen">
              What a strengths-based approach looks like
            </h2>
            <div aria-hidden="true" data-approach-rule="" className="mt-5 h-0.5 w-16 origin-left rounded-full bg-clay/65" />
          </div>
          <div className="small-card-group grid min-w-0 gap-5 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            {examples.map(({ title, text, prompt }) => (
              <div key={title} data-approach-card="" className="theme-card small-card motion-card rounded-3xl border border-line bg-paper p-5 shadow-[0_12px_32px_#3028200b] sm:p-7">
                <h3 data-approach-copy="" className="text-2xl leading-tight text-evergreen">{title}</h3>
                <p data-approach-copy="" className="mt-3 max-w-prose leading-relaxed text-muted">{text}</p>
                <p data-approach-prompt="" className="theme-card-inset relative mt-5 overflow-hidden rounded-xl bg-mist px-4 py-3 text-sm leading-relaxed text-evergreen sm:text-base">
                  <span aria-hidden="true" data-approach-accent="" className="absolute inset-y-0 start-0 w-0.5 origin-top bg-sage/60" />
                  <strong className="font-semibold text-sage">Ask yourself</strong>
                  <span className="mt-1 block">{prompt}</span>
                </p>
              </div>
            ))}
          </div>
          <ScrollReveal className="lg:col-start-1 lg:row-start-2">
            <Link href="/process" className="btn btn-primary">See how coaching works</Link>
          </ScrollReveal>
        </div>
      </ApproachMotion>
    </>
  );
}

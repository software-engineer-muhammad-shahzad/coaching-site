import type { Metadata } from "next";
import Link from "next/link";
import { PageDetails } from "@/components/PageDetails";
import { ScrollReveal } from "@/components/ScrollReveal";
import { aboutCoachingHref, site } from "@/content/site";

const title = "About the practice | " + site.brand;
const description =
  "Learn how Pam’s one-to-one life coaching helps you draw on your strengths and take manageable steps through life changes.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: aboutCoachingHref },
  openGraph: {
    type: "website",
    url: aboutCoachingHref,
    title,
    description,
    siteName: site.brand,
    locale: "en_US",
  },
};

export default function AboutCoachingPage() {
  return (
    <>
      <section aria-labelledby="about-practice-title" className="section bg-linear-to-br from-paper via-cream to-sand">
        <div className="container-page">
          <ScrollReveal className="max-w-3xl">
            <h1 id="about-practice-title" className="heading-2 text-evergreen">About the practice</h1>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-muted">
              Life Coaching with Pam is a one-to-one practice for people navigating change, rebuilding confidence, or deciding what comes next. In a relaxed conversation, we’ll make time to talk through what’s happening and look at what you already have to work with.
            </p>
            <Link href="/about" className="btn btn-secondary meet-pam-link mt-6">Meet Pam</Link>
          </ScrollReveal>
        </div>
      </section>
      <PageDetails
        heading="What we can work on together"
        items={[
          {
            title: "Make sense of a change",
            text: "When a new role, responsibility, or routine changes how your days feel, we can sort through what feels hardest and choose one thing you’d like to address first.",
          },
          {
            title: "Put your strengths to work",
            text: "We can look at how you’ve handled challenges before and identify one ability or source of support you can draw on this week.",
          },
        ]}
        href="/process"
        linkLabel="See how coaching works"
      />
    </>
  );
}

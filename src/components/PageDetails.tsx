import { ScrollReveal } from "@/components/ScrollReveal";
import Link from "next/link";

type PageDetailsProps = {
  heading: string;
  items: { title: string; text: string }[];
  href: string;
  linkLabel: string;
  cardClassName?: string;
};

export function PageDetails({ heading, items, href, linkLabel, cardClassName = "" }: PageDetailsProps) {
  return (
    <section aria-labelledby="page-details" className="section border-t border-line bg-paper">
      <div className="container-page">
        <ScrollReveal as="h2" id="page-details" className="heading-2">{heading}</ScrollReveal>
        <div className="small-card-group mt-7 grid gap-5 md:grid-cols-2">
          {items.map(({ title, text }) => (
            <ScrollReveal key={title} className={`theme-card small-card motion-card rounded-3xl border border-line bg-cream p-6 sm:p-8 ${cardClassName}`.trimEnd()}>
              <h3 className="text-2xl text-evergreen">{title}</h3>
              <p className="mt-3 max-w-prose leading-relaxed text-muted">{text}</p>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal className="mt-7">
          <Link href={href} className="btn btn-primary">{linkLabel}</Link>
        </ScrollReveal>
      </div>
    </section>
  );
}

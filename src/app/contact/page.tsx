import type { Metadata } from "next";
import { PageDetails } from "@/components/PageDetails";
import { Contact } from "@/components/sections/Contact";
import { site } from "@/content/site";

const title = "Contact | " + site.brand;
const path = "/contact";

const description = "Learn what to include when contacting Pam about one-to-one life coaching.";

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

export default function ContactPage() {
  return (
    <>
      <Contact heading="h1" />
      <PageDetails
        heading="What to include in your first message"
        items={[
          {
            title: "A little about what brought you here",
            text: "A sentence or two is enough. Share a change you're going through, a decision you're weighing, or something you'd like to feel more confident about. Share as much as you're comfortable with.",
          },
          {
            title: "Any questions you have",
            text: "If you're curious about availability, fees, or what a first conversation involves, include those questions in your note.",
          },
        ]}
        href="/faq"
        linkLabel="Read common questions"
      />
    </>
  );
}

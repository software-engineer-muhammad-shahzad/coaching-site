import type { Metadata } from "next";
import { PageDetails } from "@/components/PageDetails";
import { Services } from "@/components/sections/Services";
import { site } from "@/content/site";

const title = "Coaching | " + site.brand;
const path = "/services";

const description = "Explore one-to-one coaching for life changes, confidence, and decisions about what comes next.";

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

export default function ServicesPage() {
  return (
    <>
      <Services heading="h1" />
      <PageDetails
        heading="What you could bring to a session"
        cardClassName="session-example-card"
        items={[
          {
            title: "A change with too many moving parts",
            text: "If a new role or change in your routine has left you overwhelmed, we can sort what needs your attention this week from what can wait.",
          },
          {
            title: "A decision you keep revisiting",
            text: "We can look at what makes the decision difficult and identify one piece of information or one conversation that would help you move forward.",
          },
        ]}
        href="/contact"
        linkLabel="Talk with Pam"
      />
    </>
  );
}

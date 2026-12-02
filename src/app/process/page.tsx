import type { Metadata } from "next";
import { PageDetails } from "@/components/PageDetails";
import { Process } from "@/components/sections/Process";
import { site } from "@/content/site";

const title = "How it works | " + site.brand;
const path = "/process";

const description = "See what an initial conversation can cover and how coaching turns a broad concern into a manageable next step.";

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

export default function ProcessPage() {
  return (
    <>
      <Process heading="h1" />
      <PageDetails
        heading="What a small next step can look like"
        items={[
          {
            title: "Bring a situation from your week",
            text: "Say you've been wanting to change your routine but feel stretched thin. We might look at one day that felt especially crowded and what made it hard to get time for yourself.",
          },
          {
            title: "Try something you can revisit",
            text: "You might decide to protect fifteen minutes on one day. In a later conversation, we can look at what helped you follow through and adjust the plan around what happened.",
          },
        ]}
        href="/contact"
        linkLabel="Start a conversation"
      />
    </>
  );
}

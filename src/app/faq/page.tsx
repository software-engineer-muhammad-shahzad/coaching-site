import type { Metadata } from "next";
import { Faq } from "@/components/sections/Faq";
import { site } from "@/content/site";

const title = "FAQ | " + site.brand;
const path = "/faq";

const description = "Find answers about what you can bring to coaching, what a session feels like, and when to reach out.";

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

export default function FaqPage() {
  return <Faq />;
}

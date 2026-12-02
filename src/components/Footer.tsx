import Image from "next/image";
import Link from "next/link";
﻿import { cacheLife } from "next/cache";
import { bookingHref, navLinks, site } from "@/content/site";
import { TalkLink } from "@/components/TalkLink";
import { BackToTop } from "@/components/BackToTop";

// Cached so the page stays static; the year refreshes on revalidation.
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="site-footer [&_a]:focus-visible:outline-current">
      <div className="container-page">
        <div className="footer-content grid items-start gap-7 py-9 sm:grid-cols-2 lg:grid-cols-[1fr_1.2fr_1fr] lg:gap-10 lg:py-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="footer-brand inline-flex rounded-full" aria-label={site.brand}>
              <Image src="/images/pam-coaching-logo.svg" alt="" width={184} height={64} unoptimized />
            </Link>
            <p className="mt-4 max-w-[30ch] text-base leading-relaxed text-(--footer-muted)">
              One-to-one life coaching for clarity and confident change.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="footer-label">Explore</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4">
              {navLinks.filter(({ href }) => href !== bookingHref).map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="footer-link">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="footer-contact-title" className="footer-contact min-w-0 rounded-3xl p-5 sm:p-6">
            <h2 id="footer-contact-title" className="text-2xl">Get in touch</h2>
            <TalkLink className="mt-4" />
            {site.email && (
              <a href={`mailto:${site.email}`} className="footer-link mt-2 max-w-full wrap-anywhere">
                {site.email}
              </a>
            )}
          </section>
        </div>

        <div className="border-t border-(--footer-line) py-5 pe-16 text-sm leading-relaxed text-(--footer-muted)">
          <p>&copy; <CopyrightYear /> {site.brand}.</p>
        </div>
      </div>

      <BackToTop />
    </footer>
  );
}

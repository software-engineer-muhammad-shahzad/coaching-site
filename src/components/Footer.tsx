import { cacheLife } from "next/cache";
import { navLinks, site } from "@/content/site";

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
        <div className="grid gap-x-8 gap-y-6 py-9 sm:grid-cols-[1fr_1fr] lg:grid-cols-[1.35fr_1fr_0.85fr] lg:gap-x-12 lg:py-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#main" className="inline-block font-serif text-2xl leading-tight font-medium tracking-tight sm:text-3xl">
              {site.brand}
            </a>
            <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-(--footer-muted)">
              One-to-one life coaching for clarity and confident change.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="footer-label">Explore</p>
            <ul className="mt-2 grid grid-cols-2 gap-x-3">
              {navLinks.filter(({ href }) => href !== "#contact").map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className="footer-link">{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="footer-label">Get in touch</p>
            <a
              href={site.email ? `mailto:${site.email}` : "#contact"}
              className="footer-link mt-2 gap-2 font-semibold"
            >
              <span className="min-w-0 wrap-anywhere">{site.email ?? "Contact Pam"}</span>
              <svg aria-hidden="true" className="shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12h15m-6-6 6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-2 border-t border-(--footer-line) pt-5 pb-20 text-xs leading-relaxed text-(--footer-muted) sm:justify-between">
          <p>&copy; <CopyrightYear /> {site.brand}.</p>
          <p>Coaching is not a substitute for medical or mental health care.</p>
        </div>
      </div>

      <a
        href="#"
        aria-label="Back to top"
        className="back-to-top fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex size-12 items-center justify-center rounded-full border border-(--footer-line) bg-(--footer-bg) text-(--footer-ink) shadow-lg transition-colors hover:bg-(--footer-ink) hover:text-(--footer-bg)"
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19V5m-6 6 6-6 6 6" />
        </svg>
      </a>
    </footer>
  );
}

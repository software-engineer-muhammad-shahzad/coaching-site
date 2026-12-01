"use client";

import { useEffect, useRef, useState } from "react";
import { useChromeTheme } from "@/components/ChromeTheme";
import { MobileMenu } from "@/components/MobileMenu";
import { bookingHref, bookingLabel, navLinks, site } from "@/content/site";

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const { dark, toggleAppearance } = useChromeTheme();

  useEffect(() => {
    const header = headerRef.current;
    const sections = navLinks.flatMap(({ href }) => {
      const section = document.getElementById(href.slice(1));
      return section ? [section] : [];
    }).reverse();
    let frame = 0;

    const update = () => {
      setScrolled(window.scrollY > 12);
      const boundary = (header?.getBoundingClientRect().bottom ?? 0) + 32;
      const current = sections.find(
        (section) => section.getBoundingClientRect().top <= boundary,
      );
      setActive(current ? `#${current.id}` : "");
    };
    const scheduleUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    const resize = new ResizeObserver(scheduleUpdate);
    const main = document.getElementById("main");
    if (main) resize.observe(main);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <header ref={headerRef} className="site-header" data-scrolled={scrolled}>
      <div className="header-layout">
        <a href="#main" className="header-brand" aria-label={site.brand}>
          <span className="font-serif text-2xl font-semibold leading-none tracking-tight sm:text-[1.75rem]">
            {site.name}
          </span>
          <span className="header-brand-caption">Coaching</span>
        </a>

        <nav aria-label="Main" className="header-navigation">
          <ul className="flex items-center gap-4 xl:gap-6">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <a href={href} aria-current={active === href ? "location" : undefined} className="header-link header-desktop-link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button type="button" className="header-icon" aria-label="Dark theme" aria-pressed={dark} title="Toggle light and dark theme" onClick={toggleAppearance}>
            <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              {dark ? (
                <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>
              ) : (
                <path d="M20.5 15A8.5 8.5 0 0 1 9 3.5 8.5 8.5 0 1 0 20.5 15Z" />
              )}
            </svg>
          </button>
          <a href={bookingHref} className="header-booking header-desktop-booking">
            {bookingLabel}
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
          </a>
          <MobileMenu active={active} />
        </div>
      </div>
    </header>
  );
}

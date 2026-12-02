"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useChromeTheme } from "@/components/ChromeTheme";
import { MobileMenu } from "@/components/MobileMenu";
import { TalkLink } from "@/components/TalkLink";
import { navLinks, site } from "@/content/site";

export function Header() {
  const active = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const { dark, toggleAppearance } = useChromeTheme();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="header-layout">
        <Link href="/" className="header-brand" aria-label={site.brand}>
          <Image src="/images/pam-coaching-logo.svg" alt="" width={184} height={64} unoptimized />
        </Link>

        <nav aria-label="Main" className="header-navigation">
          <ul className="flex items-center gap-4 xl:gap-6">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} aria-current={active === href ? "page" : undefined} className="header-link header-desktop-link">
                  {label}
                </Link>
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
          <TalkLink className="header-desktop-booking" />
          <MobileMenu active={active} />
        </div>
      </div>
    </header>
  );
}

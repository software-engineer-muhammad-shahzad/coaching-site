"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function BackToTop() {
  const pathname = usePathname();
  const linkRef = useRef<HTMLAnchorElement>(null);
  const [visiblePath, setVisiblePath] = useState<string | null>(null);

  useEffect(() => {
    const footer = linkRef.current?.closest("footer");
    if (!footer || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      setVisiblePath(entry.isIntersecting ? pathname : null);
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <a
      ref={linkRef}
      href="#"
      aria-label="Back to top"
      data-footer-visible={visiblePath !== null && visiblePath === pathname}
      className="back-to-top fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex size-12 items-center justify-center rounded-full border border-(--footer-line) bg-(--footer-bg) text-(--footer-ink) shadow-lg"
    >
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5m-6 6 6-6 6 6" />
      </svg>
    </a>
  );
}

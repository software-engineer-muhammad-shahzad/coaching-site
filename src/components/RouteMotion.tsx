"use client";

import { useAnimate } from "motion/react";
import { useEffect, type ReactNode } from "react";

export function RouteMotion({ children }: { children: ReactNode }) {
  const [scope, animate] = useAnimate<HTMLDivElement>();

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !scope.current) return;

    const entrance = animate(
      scope.current,
      { y: [10, 0], opacity: [0.84, 1] },
      { type: "spring", stiffness: 200, damping: 28, mass: 0.8 },
    );

    const finish = () => entrance.complete();
    preference.addEventListener("change", finish);
    return () => {
      preference.removeEventListener("change", finish);
      entrance.stop();
    };
  }, [animate, scope]);

  return <div ref={scope} className="route-content">{children}</div>;
}

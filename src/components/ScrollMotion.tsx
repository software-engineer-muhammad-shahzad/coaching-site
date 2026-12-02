"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import type { ReactNode } from "react";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 38,
    skipInitialAnimation: true,
  });

  return <motion.div aria-hidden="true" className="reading-progress" style={{ scaleX }} />;
}

export function HeroParallax({ children }: { children: ReactNode }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], ["0%", "5%"]);

  return (
    <div className="hero-image mx-auto w-full max-w-[34rem] rounded-t-[45%] rounded-b-3xl max-md:order-first">
      <div className="overflow-hidden rounded-[inherit] ring-1 ring-line shadow-[0_18px_44px_#48301a20]">
        <motion.div className="hero-parallax-image" style={{ y, scale: 1.12 }}>
          {children}
        </motion.div>
      </div>
    </div>
  );
}

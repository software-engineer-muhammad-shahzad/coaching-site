"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useEffect, useRef, useState, type ReactNode } from "react";

type ExerciseLink = { id: string; title: string };

export function ResourceTimeline({ exercises, children }: {
  exercises: ExerciseLink[];
  children: ReactNode;
}) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string>();

  useEffect(() => {
    const timeline = timelineRef.current;
    const progress = progressRef.current;
    if (!timeline || !progress) return;

    gsap.registerPlugin(ScrollTrigger);
    const cards = Array.from(timeline.querySelectorAll<HTMLElement>("[data-resource-exercise]"));
    let activeId: string | undefined;

    const updateActiveExercise = () => {
      const readingLine = window.innerHeight * 0.42 - timeline.getBoundingClientRect().top;
      const current = cards.findLast((card) => card.offsetTop <= readingLine)?.dataset.resourceExercise;
      if (current !== activeId) {
        activeId = current;
        setActive(current);
      }
    };

    const scrollSpy = ScrollTrigger.create({
      trigger: timeline,
      start: "top bottom",
      end: "bottom top",
      onUpdate: updateActiveExercise,
      onRefresh: updateActiveExercise,
    });

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(progress, { scaleY: 0 }, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: timeline,
          start: "clamp(top 78%)",
          end: "clamp(bottom 45%)",
          scrub: 0.45,
        },
      });

      for (const exercise of cards) {
        const heading = exercise.querySelectorAll("h2, p");
        const prompts = exercise.querySelectorAll("li");
        const marker = exercise.querySelector("[data-resource-marker]");

        gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: exercise, start: "top 84%", once: true },
        })
          .fromTo(marker, { scale: 0.7 }, { scale: 1, duration: 0.65, ease: "back.out(2)", immediateRender: false })
          .from(heading, { y: 10, opacity: 0.8, duration: 0.5, stagger: 0.07, immediateRender: false }, 0)
          .from(prompts, { y: 6, opacity: 0.8, duration: 0.4, stagger: 0.06, immediateRender: false }, 0.12);
      }
    });

    return () => {
      scrollSpy.kill();
      media.revert();
    };
  }, []);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-12">
      <nav aria-label="On this page" className="theme-card resource-index self-start rounded-3xl border border-line bg-paper p-4 sm:p-5 lg:sticky lg:top-28">
        <p className="px-3 text-sm font-semibold text-evergreen">Jump to an exercise</p>
        <ul className="mt-3 grid gap-1">
          {exercises.map(({ id, title }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                className="resource-index-link block rounded-xl px-3 py-2.5 text-sm leading-relaxed text-muted hover:bg-mist hover:text-evergreen"
              >
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div ref={timelineRef} className="small-card-group relative grid min-w-0 gap-6 ps-5 sm:gap-8 sm:ps-7">
        {children}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 start-0 w-0.5 rounded-full bg-line">
          <div ref={progressRef} className="h-full origin-top rounded-full bg-sage" style={{ transform: "scaleY(0)" }} />
        </div>
      </div>
    </div>
  );
}

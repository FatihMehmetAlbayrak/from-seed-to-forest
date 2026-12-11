"use client";

import { useEffect, useRef, useState } from "react";
import { STAGES } from "@/data/stages";
import GrowthStage from "./GrowthStage";
import MediaFrame from "./MediaFrame";

export default function GrowthStory() {
  const [activeStage, setActiveStage] = useState(0);
  const [isStoryInView, setIsStoryInView] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const intersectingRef = useRef<Set<number>>(new Set());
  const progressRef = useRef<number>(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const updateScrollProgress = () => {
      const rect = section.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const totalScrollable = Math.max(1, rect.height - viewportH * 0.65);
      const raw = (viewportH * 0.35 - rect.top) / totalScrollable;
      progressRef.current = Math.max(0, Math.min(1, raw));
    };

    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress, { passive: true });

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsStoryInView(entry.isIntersecting);
        }
      },
      { threshold: 0.02 }
    );
    sectionObserver.observe(section);

    const articles = Array.from(
      section.querySelectorAll<HTMLElement>("article[data-stage]")
    );
    if (articles.length === 0) {
      return () => {
        window.removeEventListener("scroll", updateScrollProgress);
        window.removeEventListener("resize", updateScrollProgress);
        sectionObserver.disconnect();
      };
    }

    const pickClosestStage = () => {
      if (intersectingRef.current.size === 0) return;
      const viewportCenter = window.innerHeight * 0.5;
      let bestIdx = -1;
      let bestDistance = Infinity;

      for (const idx of intersectingRef.current) {
        const el = articles[idx];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const center = (rect.top + rect.bottom) * 0.5;
        const distance = Math.abs(center - viewportCenter);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIdx = idx;
        }
      }

      if (bestIdx !== -1) {
        setActiveStage(bestIdx);
      }
    };

    const stageObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const idx = Number(entry.target.getAttribute("data-stage"));
          if (Number.isNaN(idx)) continue;
          if (entry.isIntersecting) {
            intersectingRef.current.add(idx);
          } else {
            intersectingRef.current.delete(idx);
          }
        }
        pickClosestStage();
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0, 0.25, 0.5],
      }
    );

    articles.forEach((el) => stageObserver.observe(el));
    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
      sectionObserver.disconnect();
      stageObserver.disconnect();
    };
  }, []);

  const currentStage = STAGES[activeStage] ?? STAGES[0];

  return (
    <section
      ref={sectionRef}
      id="yasam-dongusu"
      aria-label="Tohumun yaşam döngüsü"
      style={{ backgroundColor: currentStage.bgVar }}
      className="relative w-full border-t border-[var(--color-border)] transition-colors duration-500 motion-reduce:transition-none"
    >
      <div className="editorial-container grid grid-cols-1 gap-8 py-12 lg:grid-cols-[45%_55%] lg:items-start lg:gap-12 lg:py-0">
        {/* Shared Media Column: Top of story on mobile, sticky right column on desktop */}
        <div className="order-1 lg:order-2 lg:sticky lg:top-24 lg:py-24">
          <MediaFrame
            stage={currentStage.stage}
            media={currentStage.media}
            isActive={isStoryInView}
            progressRef={progressRef}
          />
        </div>

        {/* Text Stages Column: Natural scroll flow */}
        <div className="order-2 lg:order-1">
          {STAGES.map((stage, idx) => (
            <GrowthStage
              key={stage.id}
              stageData={stage}
              index={idx}
              total={STAGES.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
